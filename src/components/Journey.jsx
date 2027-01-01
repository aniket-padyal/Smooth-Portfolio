import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { journey } from "../data/constant";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger, useGSAP);

const DESKTOP = "(min-width: 1024px)";
const DOT = 8; // radius of the moving dot
const SWING = 10; // smaller screens: how far the line swings to the right, clear of the text

// Desktop: spreads the jobs evenly, from the bottom left up to the top right.
// Two jobs get the most space between them, more jobs move closer together
const LAST_X = { 2: 62, 3: 75 };
const gaps = Math.max(journey.length - 1, 1);
const stepX = (LAST_X[journey.length] ?? 78) / gaps;
const stepY = (journey.length > 2 ? 32 : 23) / gaps;
const getPlace = (i) => ({
  "--left": `${i * stepX}%`,
  "--top": `${66 - i * stepY}%`,
  "--width": `calc(${stepX}% - 1.5rem)`,
});

// Desktop: the line leaves and arrives flat, with one smooth rise in between
const rise = (from, to) => {
  const middle = (from.x + to.x) / 2;
  return `M${from.x} ${from.y}C${middle} ${from.y} ${middle} ${to.y} ${to.x} ${to.y}`;
};

// Smaller screens: the line runs down and swings gently to the right and back
const swing = (from, to) => {
  const side = from.x + SWING;
  const middle = (from.y + to.y) / 2;
  const bend = (to.y - from.y) / 4;
  return `M${from.x} ${from.y}C${from.x} ${from.y + bend} ${side} ${middle - bend} ${side} ${middle}S${to.x} ${to.y - bend} ${to.x} ${to.y}`;
};

// Measures the waypoints and returns one piece of line from each to the next.
// The last piece goes a little further than the current job, because it is still going.
const getLines = (stage) => {
  const isDesktop = window.matchMedia(DESKTOP).matches;
  const box = stage.getBoundingClientRect();
  const content = stage.querySelector(".journey-content").getBoundingClientRect();
  const points = [...stage.querySelectorAll(".waypoint")].map((waypoint) => {
    const { left, top, width, height } = waypoint.getBoundingClientRect();
    return { x: left - box.left + width / 2, y: top - box.top + height / 2 };
  });

  points.push(
    isDesktop
      ? { x: content.right - box.left - DOT, y: box.height * 0.19 }
      : { x: points[0].x, y: content.bottom - box.top + 64 }
  );
  return points.slice(1).map((to, i) => {
    const from = points[i];
    return { path: isDesktop ? rise(from, to) : swing(from, to), from, to };
  });
};

const Journey = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [lines, setLines] = useState([]);
  const end = lines.at(-1)?.to;

  // Draw the line again whenever the section changes size
  useEffect(() => {
    const observer = new ResizeObserver(([{ target }]) => setLines(getLines(target)));
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  // Everything is drawn in its finished state. The scroll plays the way that leads to it
  useGSAP(
    () => {
      if (!lines.length) return;

      gsap.matchMedia().add(
        {
          isDesktop: `${DESKTOP} and (prefers-reduced-motion: no-preference)`,
          isSmall: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
        },
        ({ conditions: { isDesktop } }) => {
          const select = gsap.utils.selector(stageRef);
          const reached = select(".reached");
          const texts = select(".job-text");
          const { x, y } = lines[0].from;

          const tl = gsap.timeline({
            // On desktop the dot slows down at each waypoint
            defaults: { ease: isDesktop ? "sine.inOut" : "none" },
            scrollTrigger: {
              trigger: sectionRef.current,
              // Smaller screens: the dot stays at about the same height on the screen
              start: isDesktop ? "top top" : `top+=${y} 65%`,
              end: isDesktop ? "bottom bottom" : `top+=${end.y} 65%`,
              scrub: true,
            },
          });

          gsap.set(".traveller", { x, y });

          select(".line-done").forEach((line, i) => {
            const length = line.getTotalLength();
            const start = tl.duration();

            // The dot follows the path while the orange line grows right behind it
            tl.fromTo(
              line,
              { strokeDasharray: length, strokeDashoffset: length },
              { strokeDashoffset: 0, duration: length },
              start
            ).to(".traveller", { motionPath: { path: lines[i].path }, duration: length }, start);

            // Arriving at the next waypoint shows its job
            if (!texts[i + 1]) return;
            const fade = length * 0.2;
            tl.from(reached[i + 1], { opacity: 0, duration: fade / 4 }, start + length - fade / 4)
              .from(texts[i + 1], { opacity: 0, y: 28, duration: fade }, start + length - fade);
          });
        }
      );
    },
    { scope: sectionRef, dependencies: [lines, end], revertOnUpdate: true }
  );

  return (
    <section ref={sectionRef} className="lg:motion-safe:h-[300svh]">
      {/* Desktop: stays still while the taller section scrolls past */}
      <div ref={stageRef} className="relative top-0 overflow-hidden px-6 pb-36 pt-20 md:px-16 md:pt-24 phone:pt-20 lg:h-svh lg:py-0 lg:motion-safe:sticky">
        <svg aria-hidden="true" fill="none" strokeWidth="2" className="absolute inset-0 h-full w-full">
          {lines.map(({ path }, i) => (
            <g key={i}>
              <path d={path} className="stroke-muted/35" />
              <path d={path} className="line-done stroke-accent" />
            </g>
          ))}
        </svg>

        <div className="journey-content relative mx-auto h-full max-w-6xl">
          <h2 className="text-title md:text-7xl md:short:text-5xl lg:absolute lg:left-0 lg:top-[14%]">Journey</h2>

          <ol className="mt-12 flex flex-col gap-32 pl-8 md:mt-20 phone:mt-12 lg:mt-0 lg:block lg:pl-0">
            {journey.map(({ type, title, firm, date }, i) => (
              <li
                key={`${firm} ${title}`}
                style={getPlace(i)}
                className="relative lg:absolute lg:left-(--left) lg:top-(--top) lg:w-(--width)"
              >
                <span
                  aria-hidden="true"
                  className="waypoint absolute -left-8 top-1.5 size-3.5 rounded-full border-2 border-muted bg-bg lg:left-0 lg:top-0"
                >
                  {/* Covers the gray ring once the dot has arrived. The current job is filled */}
                  <span
                    className={`reached absolute -inset-0.5 rounded-full border-2 border-accent ${
                      i === journey.length - 1 ? "bg-accent" : "bg-bg"
                    }`}
                  />
                </span>
                <div className="job-text lg:pt-11 lg:short:pt-8">
                  <p className="text-base text-muted">
                    <span className="font-medium text-ink">{type}</span> · {date}
                  </p>
                  <h3 className="mt-2 text-[2rem] max-lg:text-balance max-lg:leading-[1.05] lg:mt-3 lg:max-w-[7.5em] lg:text-[2.25rem] xl:text-5xl xl:short:text-4xl">
                    {title}
                  </h3>
                  <p className="mt-3 text-base text-muted max-lg:text-[min(1rem,4.7vw)]">{firm}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* On top of the waypoints. Rests at the end of the line; the scroll moves it there */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
          {end && (
            <circle
              key={`${end.x} ${end.y}`}
              r={DOT}
              transform={`translate(${end.x} ${end.y})`}
              className="traveller fill-accent"
            />
          )}
        </svg>
      </div>
    </section>
  );
};

export default Journey;
