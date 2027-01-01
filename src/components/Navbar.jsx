import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "../data/constant";
import { CARD_START, GLIDE_START, endOpening, isOpening, playOpening } from "../scrollEffects/opening";

gsap.registerPlugin(useGSAP);

const TOP_AREA = 16; // the logo only shows this close to the top of the page
const MIN_MOVE = 8; // smaller scroll moves don't hide or show the menu button

const Navbar = () => {
  const { key } = useLocation();
  const navRef = useRef(null);
  const menuButton = useRef(null);
  const logoRef = useRef(null);

  // The opening: the logo starts large in the middle, comes into focus letter by letter,
  // then glides to its place. The menu button fades in at the end
  useGSAP(() => {
    if (!isOpening()) return;

    const logo = logoRef.current;
    const letters = [...logo.children];
    const menu = menuButton.current;
    const scale = Math.min(3.6, window.innerWidth / 200); // smaller on phones

    gsap.set(logo, { transition: "none" }); // only GSAP moves it for now

    const tl = gsap
      .timeline({
        paused: true,
        onComplete: () => {
          gsap.set([logo, menu, ...letters], { clearProps: "all" });
          endOpening();
        },
      })
      .fromTo(
        letters,
        { opacity: 0, filter: "blur(12px)" },
        { opacity: 1, filter: "blur(0px)", duration: 0.45, stagger: 0.03, ease: "power2.out" }
      )
      .fromTo(
        logo,
        {
          // The middle of the screen, then back by half of its own size. Percentages keep
          // it centered even if the font arrives late and changes the width
          x: window.innerWidth / 2 - logo.offsetLeft,
          y: window.innerHeight / 2 - logo.offsetTop,
          xPercent: -50 * scale,
          yPercent: -50 * scale,
          scale,
          transformOrigin: "left top",
        },
        { x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1, duration: 0.9, ease: "power3.inOut" },
        GLIDE_START
      )
      .from(menu, { opacity: 0, duration: 0.4, ease: "none" }, CARD_START);

    return playOpening(tl);
  });

  // Remembers which visit the menu was opened on, so any page change closes it
  const [openedOn, setOpenedOn] = useState(null);
  const isMenuOpen = openedOn === key;

  const toggleMenu = () => setOpenedOn(isMenuOpen ? null : key);

  // The logo has no background, so it hides before any text can scroll behind it
  const [isLogoHidden, setIsLogoHidden] = useState(false);

  // Phones: the menu button hides while scrolling down and comes back while scrolling up
  const [isButtonHidden, setIsButtonHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const y = window.scrollY;
      const isAtTop = y <= TOP_AREA;
      setIsLogoHidden(!isAtTop);

      if (!isAtTop && Math.abs(y - lastY) < MIN_MOVE) return;
      setIsButtonHidden(!isAtTop && y > lastY);
      lastY = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape, or a click anywhere outside the menu, closes it
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKey = (e) => {
      if (e.key !== "Escape") return;
      setOpenedOn(null);
      menuButton.current.focus();
    };

    const handlePointer = (e) => {
      if (!navRef.current.contains(e.target)) setOpenedOn(null);
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("pointerdown", handlePointer);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("pointerdown", handlePointer);
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Outside the nav so the blend works against the page: dark on light, light on dark */}
      <Link
        ref={logoRef}
        to="/"
        aria-label="aniket.dev, home"
        className={`fixed left-6 top-6 z-50 font-heading text-4xl leading-[0.95] tracking-[-0.02em] text-white mix-blend-difference transition-transform duration-200 ease-out before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-[''] focus-visible:translate-y-0 motion-reduce:transition-none ${
          isLogoHidden ? "-translate-y-20" : ""
        }`}
      >
        {[..."aniket.dev"].map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </Link>

      <nav ref={navRef} aria-label="Main">
        {/* Menu button: a solid circle in the theme color, easy to see on light and dark parts
            of the page. While open, only the X shows on top of the card */}
        <button
          ref={menuButton}
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="menu-card"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className={`fixed right-6 top-5 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border transition-[color,background-color,border-color,translate] duration-300 motion-reduce:transition-none ${
            isMenuOpen ? "border-transparent bg-transparent text-surface" : "border-line bg-surface text-ink"
          } ${isButtonHidden && !isMenuOpen ? "phone:not-focus-visible:-translate-y-20" : ""}`}
        >
          <Menu
            size={25}
            className={`absolute transition-all duration-300 ease-in-out motion-reduce:transition-none ${
              isMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
            }`}
          />
          <X
            size={25}
            className={`absolute transition-all duration-300 ease-in-out motion-reduce:transition-none ${
              isMenuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
            }`}
          />
        </button>

        {/* Floating Menu Card. "inert" keeps the closed links away from the keyboard */}
        <div
          id="menu-card"
          inert={!isMenuOpen}
          className={`fixed right-4 top-4 z-40 min-w-55 rounded-2xl bg-ink px-7 py-5 text-surface transition-all duration-300 ease-out motion-reduce:transition-none ${
            isMenuOpen
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-95 opacity-0"
          }`}
        >
          <h2 className="mb-4 cursor-default text-2xl phone:mb-2">Menu</h2>

          <ul className="flex flex-col gap-3 text-xl phone:gap-0">
            {navLinks.map(({ label, to }) => (
              <li
                key={to}
                className={`transition-all duration-300 motion-reduce:transition-none ${
                  isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                }`}
              >
                <NavLink to={to} className="transition-opacity hover:opacity-70 phone:block phone:py-2">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <ThemeToggle />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
