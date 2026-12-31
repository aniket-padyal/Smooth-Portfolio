import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import MaestrinoWireframe from "./MaestrinoWireframe";
import { projects } from "../data/constant";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const maestrino = projects.find(({ title }) => title === "Maestrino");

const WireframeReveal = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      // Without animation the section already shows the finished website
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const headings = gsap.utils.toArray(".wire-heading", sectionRef.current);

      // Same soft focus as the Then, Now, Next words
      const showHeading = (current, animate = true) =>
        headings.forEach((heading, i) => {
          const isCurrent = i === current;
          gsap.to(heading, {
            opacity: isCurrent ? 1 : 0,
            filter: isCurrent ? "blur(0px)" : "blur(12px)",
            duration: animate ? (isCurrent ? 0.6 : 0.3) : 0,
            delay: animate && isCurrent ? 0.25 : 0,
            ease: "power1.inOut",
            overwrite: true,
          });
        });

      showHeading(0, false);

      // The line and the edge of the website follow the scroll together.
      // The short pauses at both ends let people see each version.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        })
        .fromTo(".wire-line", { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.1)
        .fromTo(".wire-line", { xPercent: 0 }, { xPercent: 100, duration: 0.7 }, 0.13)
        .fromTo(
          ".wire-website",
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7 },
          0.13
        )
        .to(".wire-line", { opacity: 0, duration: 0.03 }, 0.83)
        .to({}, { duration: 0.14 });

      // The heading changes when the line is halfway
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: () =>
          `top+=${(sectionRef.current.offsetHeight - window.innerHeight) * 0.48} top`,
        onEnter: () => showHeading(1),
        onLeaveBack: () => showHeading(0),
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="h-[220svh] motion-reduce:h-svh md:motion-safe:h-[280svh]">
      {/* Stays still while the taller section scrolls past.
          The max-height classes are for phones held sideways */}
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center px-6 pt-12 [@media(max-height:500px)]:pt-4">
        <div className="w-full md:w-[min(100%,72rem,(100svh-19rem)*2.116)] [@media(max-height:500px)]:w-[min(100%,(100svh-7.5rem)*2.116)]">
          <h2 className="sr-only">From wireframe to finished website</h2>
          <div
            aria-hidden="true"
            className="mb-8 grid whitespace-nowrap font-heading text-[2.75rem] leading-none tracking-[-0.02em] md:mb-10 md:text-7xl [@media(max-height:500px)]:mb-4 [@media(max-height:500px)]:text-center [@media(max-height:500px)]:text-4xl"
          >
            <span className="wire-heading opacity-0 [grid-area:1/1]">From wireframe</span>
            <span className="wire-heading [grid-area:1/1]">To finished website</span>
          </div>

          <div className="relative aspect-4/3 overflow-hidden [@media(max-height:500px)]:aspect-[1917/906] rounded-xl border border-line shadow-[0_30px_60px_-24px_rgba(60,42,20,0.22)] md:aspect-[1917/906] md:rounded-2xl">
            {/* Slightly larger than the frame, to hide the scrollbar in the screenshot */}
            <div className="absolute inset-0 scale-[1.012]">
              <MaestrinoWireframe />
              <img
                src={maestrino.image}
                alt={`${maestrino.title} home page`}
                width="1917"
                height="906"
                loading="lazy"
                className="wire-website absolute inset-0"
              />
              <div className="wire-line absolute inset-0 border-l-2 border-accent opacity-0" />
            </div>
          </div>

          <p className="mt-5 text-base text-muted [@media(max-height:500px)]:hidden">{maestrino.title}</p>
        </div>
      </div>
    </section>
  );
};

export default WireframeReveal;
