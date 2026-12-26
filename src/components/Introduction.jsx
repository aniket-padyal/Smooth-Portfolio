import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import DeveloperCard from "./DeveloperCard";

gsap.registerPlugin(useGSAP);

const VIEWS = ["code", "preview"];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Position inside the card, ignoring any animation currently applied
const positionIn = (card, el) => {
  let x = 0;
  let y = el.offsetHeight / 2;
  for (let node = el; node && node !== card; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
};

const fontSize = (el) => parseFloat(getComputedStyle(el).fontSize);

const Introduction = () => {
  const sectionRef = useRef(null);
  const typing = useRef(null); // plays once on load
  const morph = useRef(null); // code (0) to finished card (1)
  const [view, setView] = useState(() => (prefersReducedMotion() ? "preview" : "code"));

  useGSAP(
    () => {
      const select = gsap.utils.selector(sectionRef);
      const [card] = select(".dev-card");
      const [caret] = select(".code-caret");
      const lines = select(".code-line");

      // 1. Code turns into the card: each value travels from its place in the code
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });
      tl.fromTo(".dev-code", { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, 0);

      // Bottom line first, so the texts never cross on the way down
      select("[data-to]").reverse().forEach((target, i) => {
        const [source] = select(`[data-from="${target.dataset.to}"]`);
        const start = 0.14 * i;

        tl.fromTo(
          target,
          {
            x: () => positionIn(card, source).x - positionIn(card, target).x,
            y: () => positionIn(card, source).y - positionIn(card, target).y,
            scale: () => fontSize(source) / fontSize(target),
            transformOrigin: "left center",
          },
          { x: 0, y: 0, scale: 1, duration: 1 },
          start
        ).fromTo(target, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, start);
      });

      tl.fromTo(
        ".dev-photo",
        { clipPath: "inset(0% 0% 100% 0% round 18px)" },
        { clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 1.1 },
        0.2
      ).fromTo(".dev-photo img", { scale: 1.12 }, { scale: 1, duration: 1.3 }, 0.2);

      morph.current = tl;

      // 2. On load the code types itself, then becomes the card
      const caretToEnd = () => {
        const last = lines[lines.length - 1];
        gsap.set(caret, { x: last.offsetLeft + last.offsetWidth + 2, y: last.offsetTop });
      };

      if (prefersReducedMotion()) {
        tl.progress(1);
        caretToEnd();
      } else {
        tl.progress(1).progress(0);

        const type = gsap.timeline({
          onComplete: () => {
            setView("preview");
            tl.play();
          },
        });

        type.from(".dev-stage", { y: 28, opacity: 0, duration: 0.8, ease: "power3.out" });
        gsap.set(lines, { clipPath: "inset(0% 100% 0% 0%)" });

        lines.forEach((line) => {
          const letters = line.textContent.length;
          const step = { duration: letters * 0.035, ease: `steps(${letters})` };

          type
            .set(caret, { x: line.offsetLeft, y: line.offsetTop })
            .to(line, { clipPath: "inset(0% 0% 0% 0%)", ...step })
            .to(caret, { x: line.offsetLeft + line.offsetWidth + 2, ...step }, "<");
        });

        type.to({}, { duration: 0.6 }); // a moment to read it
        typing.current = type;
      }

      // Measure again when the card changes size
      const handleResize = () => {
        const progress = tl.progress();
        tl.progress(0).invalidate().progress(progress);
        if (!typing.current?.isActive()) caretToEnd();
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    },
    { scope: sectionRef }
  );

  const show = (next) => {
    // Clicking during the typing skips to the end of it
    if (typing.current?.isActive()) typing.current.progress(1, true).kill();

    setView(next);
    const forward = next === "preview";

    if (prefersReducedMotion()) morph.current.progress(forward ? 1 : 0);
    else if (forward) morph.current.timeScale(1).play();
    else morph.current.timeScale(1.3).reverse();
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="flex min-h-svh w-full items-center justify-center px-6 pb-10 pt-22"
    >
      <div className="dev-stage flex w-[min(22.5rem,46svh,100%)] flex-col items-center gap-7">
        <DeveloperCard />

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
              className={`relative w-24 cursor-pointer rounded-full py-2 capitalize transition-colors ${
                view === option ? "font-medium text-ink" : "text-muted hover:text-ink"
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
