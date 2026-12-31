import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Each example is drawn in its finished state. "build" adds the movement that leads
// to it, which then plays slowly back and forth while the example is on screen.
const useLoop = (ref, build) => {
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Put every step in its starting position, not only the first one
        const prepare = () => {
          if (tl.totalTime() === 0) tl.totalTime(tl.duration(), true).totalTime(0, true);
        };

        const tl = gsap.timeline({
          repeat: -1,
          yoyo: true,
          repeatDelay: 0.6, // rests at both ends
          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            toggleActions: "play pause resume pause", // rests while off screen
            // Measure again if the size changes
            invalidateOnRefresh: true,
            onRefresh: () => prepare(),
          },
        });
        build(tl, gsap.utils.selector(ref));
        prepare();
        tl.timeScale(0.5); // slow and calm
      });
    },
    { scope: ref }
  );
};

// The desktop blocks are paler, and the moving ones have an edge, so they stay
// easy to tell apart while they pass over each other
const desktopBlock = "desktop-block rounded-md bg-line/55";
const phoneBlock = "phone-block rounded-[4px] bg-line ring-2 ring-surface md:rounded-md";

// The blocks of a desktop layout travel into a phone layout
export const LayoutDemo = () => {
  const ref = useRef(null);

  useLoop(ref, (tl, select) => {
    const from = select(".desktop-block");

    select(".phone-block").forEach((target, i) => {
      const start = from[i];

      tl.fromTo(
        target,
        {
          x: () => start.offsetLeft - target.offsetLeft,
          y: () => start.offsetTop - target.offsetTop,
          scaleX: () => start.offsetWidth / target.offsetWidth,
          scaleY: () => start.offsetHeight / target.offsetHeight,
          transformOrigin: "left top",
        },
        { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 1.2, ease: "power3.inOut" },
        0.3 + i * 0.12
      );
    });
  });

  return (
    <div ref={ref} aria-hidden="true" className="relative flex h-full items-end gap-4 md:gap-5">
      <div className="grid h-full flex-1 grid-cols-3 grid-rows-[8%_1fr] gap-1.5 rounded-lg border border-muted/60 p-2 md:gap-4 md:rounded-xl md:p-4">
        <span className={`col-span-3 ${desktopBlock}`} />
        <span className={desktopBlock} />
        <span className={desktopBlock} />
        <span className={desktopBlock} />
      </div>
      <div className="grid h-[86%] w-[22%] grid-rows-[7%_1fr_1fr_1fr] gap-1 rounded-lg border border-accent p-1.5 md:gap-2.5 md:rounded-xl md:p-2.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={phoneBlock} />
        ))}
      </div>
    </div>
  );
};

// The curve is drawn from the same GSAP ease that moves the dot, so they always match
const EASE = "power2.inOut";
const [LEFT, TOP, WIDTH, HEIGHT] = [6, 8, 248, 84];
const curve = Array.from({ length: 41 }, (_, i) => {
  const time = i / 40;
  return `${LEFT + time * WIDTH} ${TOP + HEIGHT - gsap.parseEase(EASE)(time) * HEIGHT}`;
}).join("L");

export const MotionDemo = () => {
  const ref = useRef(null);

  useLoop(ref, (tl, select) => {
    const dot = select(".motion-dot");
    tl.fromTo(dot, { x: -WIDTH }, { x: 0, duration: 1.8, ease: "none" }, 0.2) // time passes evenly
      .fromTo(dot, { y: HEIGHT }, { y: 0, duration: 1.8, ease: EASE }, 0.2); // the movement eases
  });

  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 260 100" preserveAspectRatio="xMinYMid" fill="none" className="h-full w-full">
      <path d={`M${LEFT} ${TOP}V${TOP + HEIGHT}H${LEFT + WIDTH}`} className="stroke-line" />
      <path d={`M${curve}`} strokeWidth="1.25" className="stroke-muted" />
      <circle cx={LEFT + WIDTH} cy={TOP} r="5" className="motion-dot fill-accent" />
    </svg>
  );
};

// A request types itself, then its answer appears
const REQUEST = "GET /projects";

export const RequestDemo = () => {
  const ref = useRef(null);

  useLoop(ref, (tl, select) => {
    tl.fromTo(
      select(".request"),
      { clipPath: "inset(0% 100% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: `steps(${REQUEST.length})` },
      0.2
    ).fromTo(
      select(".answer"),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.2 },
      "+=0.35"
    );
  });

  return (
    <code
      ref={ref}
      aria-hidden="true"
      className="flex h-full flex-col justify-center gap-1 whitespace-nowrap font-mono text-xs leading-4 md:gap-2 md:text-sm"
    >
      <span className="request w-fit">
        <span className="text-accent">GET</span>
        {REQUEST.slice(3)}
      </span>
      <span className="answer text-muted">200 OK</span>
      <span className="answer">{'[ { "title": "Maestrino" } ]'}</span>
    </code>
  );
};
