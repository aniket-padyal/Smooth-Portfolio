import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const SPOT_COUNT = 24; // enough spots for a long, fast move
const SPOT_GAP = 0.12; // distance between two spots, compared with the height of the text
const SPOT_SIZE = 0.6; // radius of a spot, compared with the height of the text

// Footer text that glows where the cursor passes. A second, orange copy lies exactly on top
// and is hidden. The cursor leaves soft round spots behind, and the orange only shows through those.
const GlowText = ({ children }) => {
  const glowRef = useRef(null);

  useGSAP(() => {
    // Only for a mouse or trackpad, and not with reduced motion
    gsap.matchMedia().add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const glow = glowRef.current;
      const area = glow.closest("footer");
      const spots = Array.from({ length: SPOT_COUNT }, () => ({ x: 0, y: 0, light: 0 }));
      let next = 0;
      let last = null;
      let radius = 0;

      // Cuts the visible spots out of the orange copy
      const draw = () => {
        const mask = spots
          .filter(({ light }) => light > 0)
          .map(
            ({ x, y, light }) =>
              `radial-gradient(circle ${radius}px at ${x}px ${y}px, rgb(0 0 0 / ${light}), transparent)`
          )
          .join(",");

        glow.style.opacity = mask ? 1 : 0;
        glow.style.maskImage = mask || "none";
        if (!mask) gsap.ticker.remove(draw); // nothing left to fade, so stop working
      };

      const addSpot = (x, y) => {
        const spot = spots[next];
        next = (next + 1) % SPOT_COUNT;
        gsap.killTweensOf(spot);
        Object.assign(spot, { x: Math.round(x), y: Math.round(y), light: 0.01 });
        gsap
          .timeline()
          .to(spot, { light: 0.7, duration: 0.15, ease: "power1.out" })
          .to(spot, { light: 0, duration: 1.4, ease: "power1.inOut" });
      };

      const handleMove = (e) => {
        const box = glow.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        radius = Math.round(box.height * SPOT_SIZE);

        const isNear =
          x > -radius && x < box.width + radius && y > -radius && y < box.height + radius;
        if (!isNear) {
          last = null;
          return;
        }

        gsap.ticker.add(draw); // adding it twice is fine, GSAP keeps only one

        // The first spot appears right where the cursor comes in, from any side
        if (!last) {
          addSpot(x, y);
          last = { x, y };
          return;
        }

        // A fast mouse skips over pixels, so fill the way from the last spot evenly
        const gap = box.height * SPOT_GAP;
        const from = last;
        const steps = Math.min(Math.floor(Math.hypot(x - from.x, y - from.y) / gap), SPOT_COUNT / 2);
        if (steps === 0) return;

        for (let i = 1; i <= steps; i++) {
          addSpot(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps);
        }
        last = { x, y };
      };

      const handleLeave = () => {
        last = null;
      };

      area.addEventListener("pointermove", handleMove);
      area.addEventListener("pointerleave", handleLeave);

      return () => {
        area.removeEventListener("pointermove", handleMove);
        area.removeEventListener("pointerleave", handleLeave);
        gsap.ticker.remove(draw);
        gsap.killTweensOf(spots);
        glow.style.opacity = 0;
      };
    });
  });

  return (
    <span className="relative inline-block">
      {children}
      <span
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none text-accent opacity-0"
      >
        {children}
      </span>
    </span>
  );
};

export default GlowText;
