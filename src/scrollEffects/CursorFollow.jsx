import { useEffect, useRef } from "react";
import gsap from "gsap";

const CursorFollow = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });

    const handleMouseMove = (e) => {
      gsap.set(cursor, { opacity: 1 }); // hidden until the mouse first moves
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // White with a "difference" blend: black on light backgrounds, white on dark ones
  return (
    <div
      className="cursor hidden pointer-fine:block opacity-0 w-2 h-2 fixed top-0 left-0 z-0 bg-white mix-blend-difference rounded-full pointer-events-none"
      ref={cursorRef}
    ></div>
  );
};

export default CursorFollow;
