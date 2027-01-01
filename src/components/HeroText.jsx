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
      const words = select(".story-word").map((word) => [...word.children]); // letters of each word
      const parts = select(".story-part");
      const texts = select(".story-text");
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isPhone: "(max-width: 767.98px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions: { isDesktop, reduceMotion } }) => {
          // Phones: each word fades and rises once, followed by its text
          if (!isDesktop) {
            if (reduceMotion) return;
            parts.forEach((part, i) => {
              gsap.from(texts[i].children, {
                opacity: 0,
                y: 28,
                duration: 0.8,
                stagger: 0.3,
                ease: "power3.out",
                scrollTrigger: { trigger: part, start: "top 80%", once: true },
              });
            });
            return;
          }

          // Desktop: letters never move, they only go out of focus and come into focus
          const shown = { opacity: 1, filter: "blur(0px)" };
          const hidden = { opacity: 0, filter: "blur(12px)" };
          const enter = { duration: 0.7, stagger: 0.06, delay: 0.38, ease: "power2.out" };
          const leave = { duration: 0.35, stagger: 0.03, ease: "power1.in" };

          const show = (current) =>
            words.forEach((letters, i) => {
              const isCurrent = i === current;
              gsap.to(letters, {
                ...(isCurrent ? shown : hidden),
                ...(reduceMotion ? { duration: 0 } : isCurrent ? enter : leave),
                overwrite: true,
              });
            });

          gsap.set(words.flat(), hidden);

          texts.forEach((text, i) => {
            ScrollTrigger.create({
              // "Then" shows once its place is almost locked. After that, the word
              // changes at the moment the next text comes in from the bottom.
              trigger: i === 0 ? sectionRef.current : text,
              start: i === 0 ? "top 15%" : "top bottom",
              onEnter: () => show(i),
              onLeaveBack: () => show(i - 1),
            });
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="px-6 py-20 md:px-16 md:py-0">
      <div className="mx-auto max-w-6xl md:grid md:grid-cols-2 md:gap-20">
        {/* Desktop only: one big word that stays in place. Phones show it above each text */}
        <div aria-hidden="true" className="hidden md:block">
          <div className="sticky top-0 grid h-svh content-center font-heading text-[clamp(6rem,13vw,12rem)] leading-none tracking-[-0.02em] sideways:text-title">
            {story.map(({ word }) => (
              <span key={word} className="story-word [grid-area:1/1]">
                {[...word].map((letter, i) => (
                  <span key={i}>{letter}</span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop: a full screen of space before each text, so one leaves at the top
            just as the next arrives from the bottom. The space at the end lets the
            last text leave too, while its word stays in place */}
        <div className="flex flex-col gap-20 md:gap-0 md:pb-[100svh]">
          {story.map(({ word, text }) => (
            <div key={word} className="story-part md:pt-[100svh]">
              <div className="story-text">
                <h2 className="mb-4 text-title md:sr-only">{word}</h2>
                <p className="text-2xl leading-normal lg:text-3xl lg:leading-normal">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroText;
