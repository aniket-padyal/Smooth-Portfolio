import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/constant";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WhatIBuild = () => {
  const pageRef = useRef(null);

  // Each project fades in and rises gently, once
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".project-item", pageRef.current).forEach((item) => {
          gsap.from(item, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: { trigger: item.parentElement, start: "top 85%", once: true },
          });
        });
      });
    },
    { scope: pageRef }
  );

  return (
    <section ref={pageRef} className="mx-auto max-w-6xl px-6 pb-20 pt-28 md:px-16 md:pb-40 md:pt-48 sideways:pb-20 sideways:pt-28">
      <h1 className="text-title md:text-8xl sideways:text-title">What I Build</h1>

      <div className="mt-12 flex flex-col gap-20 md:mt-20 md:gap-40 sideways:mt-12 sideways:gap-20">
        {projects.map(({ id, title, tag, image, link }, i) => (
          <article key={id} className="group">
            <div className="project-item">
              <div className="aspect-4/3 overflow-hidden rounded-xl border border-line md:aspect-[1917/906] md:rounded-2xl">
                {/* The picture opens the site too. The keyboard skips it, because "Visit site" does the same */}
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  className="block h-full transition-transform duration-700 ease-out motion-safe:group-has-[a:focus-visible]:scale-[1.035] motion-safe:pointer-fine:group-has-[a:hover]:scale-[1.035] motion-reduce:transition-none"
                >
                  {/* Slightly larger than the frame, to hide the scrollbar in the screenshots */}
                  <img
                    src={image}
                    alt={`${title} home page`}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="origin-left scale-[1.02] object-top md:object-left-top"
                  />
                </a>
              </div>

              <div className="mt-6 md:mt-8 md:flex md:items-end md:justify-between md:gap-10">
                <div>
                  <h2 className="text-4xl phone:text-[2rem] phone:leading-[1.05] md:text-5xl">{title}</h2>
                  <p className="mt-3 text-base text-muted">{tag}</p>
                </div>
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="draw-line mt-2 inline-flex shrink-0 items-center gap-1.5 py-1.5 text-base text-accent phone:py-2.5 phone:[--line-bottom:0.5rem] md:mt-0"
                >
                  Visit site<span className="sr-only">: {title}</span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-400 ease-out motion-safe:group-has-[a:focus-visible]:translate-x-0.5 motion-safe:group-has-[a:focus-visible]:-translate-y-0.5 motion-safe:pointer-fine:group-has-[a:hover]:translate-x-0.5 motion-safe:pointer-fine:group-has-[a:hover]:-translate-y-0.5 motion-reduce:transition-none"
                  />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhatIBuild;
