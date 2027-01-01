import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import DeveloperCard from "./DeveloperCard";
import { CARD_START, isOpening, playOpening } from "../scrollEffects/opening";

gsap.registerPlugin(useGSAP);

const VIEWS = ["cover", "preview"];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Introduction = () => {
  const sectionRef = useRef(null);
  const intro = useRef(null); // plays once on load
  const settle = useRef(null); // cover (0) to finished card (1)
  const [view, setView] = useState(() => (prefersReducedMotion() ? "preview" : "cover"));

  useGSAP(
    () => {
      const select = gsap.utils.selector(sectionRef);
      const [card] = select(".dev-card");

      // Percent of the card's width in pixels, the same as cqw in the CSS
      const cqw = (amount) => (card.clientWidth * amount) / 100;
      const belowPhoto = () => card.clientHeight - cqw(102.2);

      // 1. The cover settles into the finished card
      const tl = gsap.timeline({ paused: true, defaults: { duration: 1.3, ease: "power3.inOut" } });

      // The photo fills the card, then shrinks into its frame
      tl.fromTo(
        ".dev-frame",
        { clipPath: "inset(0px 0px 0px 0px round 28px)" },
        {
          clipPath: () => {
            const side = Math.round(cqw(3.3)); // whole pixels keep the edge sharp
            return `inset(${side}px ${side}px ${Math.round(belowPhoto())}px ${side}px round 18px)`;
          },
        },
        0
      ).fromTo(
        ".dev-person",
        { y: belowPhoto, scale: 1.22, transformOrigin: "50% 100%" },
        { y: 0, scale: 1 },
        0
      );

      // Each text starts near the top of the cover and glides down behind the person
      const glide = (selector, { top, scale, start }) => {
        const [text] = select(selector);

        tl.fromTo(
          text,
          { y: () => cqw(top) - text.offsetTop, scale, transformOrigin: "left top" },
          { y: 0, scale: 1 },
          start
        ).fromTo(
          text,
          { "--settled": 0 },
          { "--settled": 1, duration: 0.22, ease: "none" },
          start + 0.7 // as it leaves the photo
        );
      };

      glide(".dev-role", { top: 7, scale: 1, start: 0 });
      glide(".dev-name", { top: 17.2, scale: 1.5, start: 0.09 });
      glide(".dev-city", { top: 7, scale: 1, start: 0.15 });

      settle.current = tl;
      let stopOpening;

      // 2. On load the cover rises in, waits a moment, then settles.
      // After a page load it lets the opening go first
      if (prefersReducedMotion()) {
        tl.progress(1);
      } else {
        tl.progress(1).progress(0);
        const hasOpening = isOpening();

        intro.current = gsap
          .timeline({
            paused: hasOpening,
            onComplete: () => {
              setView("preview");
              tl.play();
            },
          })
          .from(
            ".dev-stage",
            { y: 28, opacity: 0, duration: 0.8, ease: "power3.out" },
            hasOpening ? CARD_START : 0
          )
          .to({}, { duration: 0.9 }); // a moment to read it

        if (hasOpening) stopOpening = playOpening(intro.current);
      }

      // Measure again when the card changes size
      const handleResize = () => {
        const progress = tl.progress();
        tl.progress(0).invalidate().progress(1).progress(progress);
      };

      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
        stopOpening?.();
      };
    },
    { scope: sectionRef }
  );

  const show = (next) => {
    // Clicking during the intro skips to the end of it
    if (intro.current?.isActive()) intro.current.progress(1, true).kill();

    setView(next);
    const forward = next === "preview";

    if (prefersReducedMotion()) settle.current.progress(forward ? 1 : 0);
    else if (forward) settle.current.timeScale(1).play();
    else settle.current.timeScale(1.2).reverse();
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="flex min-h-svh w-full items-center justify-center px-6 pb-10 pt-22 sideways:py-5"
    >
      {/* Phones held sideways: the switch sits to the left of the card, which fills the height */}
      <div className="dev-stage flex w-[min(22.5rem,46svh,100%)] flex-col items-center gap-7 phone:gap-5 sideways:w-auto sideways:flex-row-reverse sideways:gap-8">
        <div className="w-full sideways:w-[calc((100svh-2.5rem)/1.5)]">
          <DeveloperCard />
        </div>

        <div role="group" aria-label="Card view" className="relative flex rounded-full bg-line p-1 text-sm">
          <span
            aria-hidden="true"
            className={`absolute inset-y-1 left-1 w-24 rounded-full bg-surface shadow-sm transition-transform duration-300 motion-reduce:transition-none ${
              view === "preview" ? "translate-x-full" : ""
            }`}
          />
          {VIEWS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => show(option)}
              className={`relative w-24 cursor-pointer rounded-full py-2 capitalize transition-colors phone:py-3 ${
                view === option ? "font-medium text-ink" : "text-ink/75 hover:text-ink"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Introduction;
