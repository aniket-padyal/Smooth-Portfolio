import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LayoutDemo, MotionDemo, RequestDemo } from "./ExpertiseDemos";
import { expertise } from "../data/constant";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DEMOS = { interface: LayoutDemo, motion: MotionDemo, learning: RequestDemo };

// How close the section must be to pull itself in: 0.2 is 40% of the screen height
const PULL = 0.2;
const CENTER = 0.5;

// Fills exactly one screen, with the same space above and below. The texts keep
// their size and the examples share the space that is left. Phones may grow
// a little taller than the screen instead of cramping.
const Expertise = () => {
  const sectionRef = useRef(null);

  // Magnet: if the visitor stops scrolling nearby, the section glides to the center
  useGSAP(
    () => {
      gsap.matchMedia().add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          let hasSettled = false; // after settling it lets go, so nobody gets stuck
          const distance = (progress) => Math.abs(progress - CENTER);

          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top", // so the section is centered at half the progress
            onUpdate: ({ progress }) => {
              if (distance(progress) > PULL) hasSettled = false; // ready to pull again
            },
            snap: {
              snapTo: (progress) => {
                if (hasSettled || distance(progress) > PULL) return progress;
                if (distance(progress) < 0.005) hasSettled = true;
                return CENTER;
              },
              onComplete: ({ progress }) => {
                if (distance(progress) < 0.005) hasSettled = true;
              },
              inertia: false,
              delay: 0.08,
              duration: { min: 0.4, max: 0.9 },
              ease: "power2.inOut",
            },
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="flex min-h-svh flex-col px-6 py-20 short:py-16 phone:py-20 md:px-16 md:py-24 lg:short:py-17"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <h2 className="text-5xl short:text-4xl phone:text-title md:text-7xl lg:short:text-5xl">Expertise</h2>

        {/* The first box is large, the other two sit next to it. Smaller screens show them in one column */}
        <ul className="mt-5 flex flex-1 flex-col gap-3 short:mt-3 short:gap-2 phone:mt-8 phone:gap-3 md:mt-8 md:gap-5 lg:grid lg:grid-cols-[1.25fr_1fr] lg:grid-rows-2 lg:short:mt-5 lg:short:gap-4">
          {expertise.map(({ id, heading, skills }, i) => {
            const Demo = DEMOS[id];
            const isLarge = i === 0;

            return (
              <li
                key={id}
                className={`flex min-w-0 flex-auto flex-col gap-3 rounded-2xl border border-line bg-surface p-4 short:gap-2 short:p-3 phone:gap-3 phone:p-4 md:gap-6 md:rounded-3xl md:p-7 lg:short:gap-4 lg:short:p-5 ${
                  isLarge ? "grow-2 lg:row-span-2" : ""
                }`}
              >
                <div className={`relative flex-1 ${isLarge ? "min-h-20 short:min-h-14" : "min-h-14"}`}>
                  <div className="absolute inset-0">
                    <Demo />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl md:text-4xl lg:short:text-3xl sideways:text-2xl">{heading}</h3>
                  <p className="mt-1.5 text-sm text-muted phone:text-balance phone:text-base md:mt-2.5 md:text-base">
                    {skills.join(", ")}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Expertise;
