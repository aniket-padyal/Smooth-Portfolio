import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { story } from "../data/constant";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HeroText = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const select = gsap.utils.selector(sectionRef);
      const words = select(".story-word");
      const mm = gsap.matchMedia();

      // Desktop: the big word changes when the next part reaches the middle of the screen
      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions: { isDesktop, reduceMotion } }) => {
          if (!isDesktop) return;

          const distance = reduceMotion ? 0 : 28;
          const show = (current, duration = reduceMotion ? 0 : 0.5) =>
            words.forEach((word, i) =>
              gsap.to(word, {
                autoAlpha: i === current ? 1 : 0,
                y: Math.sign(i - current) * distance, // past words sit above, coming ones below
                duration,
                ease: "power2.out",
                overwrite: true,
              })
            );

          show(0, 0);
          select(".story-part").forEach((part, i) => {
            if (i === 0) return;
            ScrollTrigger.create({
              trigger: part,
              start: "top center",
              onEnter: () => show(i),
              onLeaveBack: () => show(i - 1),
            });
          });
        }
      );

      // Each part of the story fades and rises once
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        select(".story-text").forEach((text) => {
          gsap.from(text, {
            opacity: 0,
            y: 32,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: text.parentElement, start: "top 85%", once: true },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="px-6 py-24 md:px-16 md:py-0">
      <div className="mx-auto max-w-6xl md:grid md:grid-cols-2 md:gap-12">
        {/* Desktop only: one big word that stays in place. Phones show it above each text */}
        <div aria-hidden="true" className="hidden md:block">
          <div className="sticky top-0 grid h-svh content-center font-heading text-[clamp(6rem,13vw,12rem)] leading-none tracking-[-0.02em]">
            {story.map(({ word }) => (
              <span key={word} className="story-word [grid-area:1/1]">
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* The 15svh padding lines up the first and last part with the big word */}
        <div className="flex flex-col gap-20 md:gap-0 md:py-[15svh]">
          {story.map(({ word, text }) => (
            <div key={word} className="story-part md:flex md:h-[70svh] md:items-center">
              <div>
                <div className="story-text">
                  <h2 className="mb-4 text-6xl md:sr-only">{word}</h2>
                  <p className="text-2xl leading-normal lg:text-3xl lg:leading-normal">{text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroText;
