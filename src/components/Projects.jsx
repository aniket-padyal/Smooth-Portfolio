import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/constant";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// These screens stay dark in both modes, so their colors are fixed.
// Every second one is slightly lighter, to show where one ends and the next begins.
const SCREEN_COLORS = ["bg-[#12110f]", "bg-[#1c1a17]"];

const Projects = () => {
  const stackRef = useRef(null);
  const covers = useRef([]); // covers[i] is the scroll distance where screen i gets covered

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const screens = gsap.utils.toArray(".project-screen", stackRef.current);

        // While the next screen slides up, the one behind it sinks back and dims
        covers.current = screens.slice(1).map((nextScreen, i) => {
          const tween = gsap.to(screens[i].querySelector(".project-panel"), {
            scale: 0.92,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: nextScreen,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          });
          return tween.scrollTrigger;
        });

        return () => {
          covers.current = [];
        };
      });
    },
    { scope: stackRef }
  );

  // Keyboard users: going back to a link that is covered brings its screen back
  const uncover = (e, i) => {
    const cover = covers.current[i];
    if (cover && window.scrollY > cover.start && e.target.matches(":focus-visible")) {
      window.scrollTo(0, cover.start);
    }
  };

  return (
    <section>
      {/* Each screen sticks to the top, so the next one slides over it.
          The space above each screen keeps the previous one still for a moment */}
      <div ref={stackRef} className="relative bg-[#0b0a09]">
        {/* The heading stays above the pictures and leaves together with the last screen.
            It sits next to the logo, or below it on phones */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="top-0 h-svh px-6 pt-20 motion-safe:sticky md:pt-7 md:text-center [@media(max-height:500px)]:pt-20 [@media(max-height:500px)]:text-left">
            <h2 className="text-title text-[#f5f2ec] md:text-3xl sideways:text-2xl">Selected work</h2>
          </div>
        </div>

        {projects.map(({ id, title, tag, image, link }, i) => (
          <article
            key={id}
            onFocus={(e) => uncover(e, i)}
            className="project-screen top-0 h-svh overflow-hidden bg-[#0b0a09] text-[#f5f2ec] motion-safe:sticky motion-safe:not-first-of-type:mt-[45svh] motion-safe:not-first-of-type:rounded-t-3xl motion-safe:not-first-of-type:shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.6)]"
          >
            <div
              className={`project-panel flex h-full flex-col justify-center px-6 pb-6 pt-36 md:px-16 md:pb-8 md:pt-22 [@media(max-height:500px)]:pb-3 [@media(max-height:500px)]:pl-42 [@media(max-height:500px)]:pr-22 [@media(max-height:500px)]:pt-4 ${
                SCREEN_COLORS[i % 2]
              }`}
            >
              {/* As wide as possible while the whole screenshot still fits the height.
                  Short phones cut a little off the bottom instead, to keep space under the heading */}
              <div className="mx-auto w-full md:w-[min(100%,(100svh-15.5rem)*2.116)] [@media(max-height:500px)]:w-[min(100%,(100svh-8.5rem)*2.116)]">
                <div className="aspect-4/3 w-full max-h-[calc(100svh-20.5rem)] overflow-hidden rounded-xl sideways:max-h-none md:max-h-none md:aspect-[1917/906] md:rounded-2xl [@media(max-height:500px)]:aspect-[1917/906]">
                  {/* Slightly larger than the frame, to hide the scrollbar in the screenshots */}
                  <img
                    src={image}
                    alt={`${title} home page`}
                    loading="lazy"
                    className="origin-left scale-[1.02] object-top md:object-left-top"
                  />
                </div>

                <div className="mt-6 md:flex md:items-end md:justify-between md:gap-10 [@media(max-height:500px)]:mt-2 [@media(max-height:500px)]:flex [@media(max-height:500px)]:items-end [@media(max-height:500px)]:justify-between">
                  <div>
                    <h3 className="text-4xl phone:text-[2rem] phone:leading-[1.05] md:text-5xl sideways:text-2xl">{title}</h3>
                    <p className="mt-3 max-w-xl text-base text-[#a39b90] [@media(max-height:500px)]:mt-1 [@media(max-height:500px)]:text-sm">
                      {tag}
                    </p>
                  </div>

                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex shrink-0 items-center gap-1.5 py-1.5 text-base text-[#ff7a3d] underline-offset-4 hover:underline phone:py-2.5 md:mt-0"
                  >
                    Visit site<span className="sr-only">: {title}</span>
                    <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
