import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "../data/constant";

const Navbar = () => {
  const { key } = useLocation();
  const menuButton = useRef(null);

  // Remembers which visit the menu was opened on, so any page change closes it
  const [openedOn, setOpenedOn] = useState(null);
  const isMenuOpen = openedOn === key;

  const toggleMenu = () => setOpenedOn(isMenuOpen ? null : key);

  // Escape closes the menu
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKey = (e) => {
      if (e.key !== "Escape") return;
      setOpenedOn(null);
      menuButton.current.focus();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isMenuOpen]);

  return (
    <>
      {/* Outside the nav so the blend works against the page: dark on light, light on dark */}
      <Link
        to="/"
        aria-label="aniket.dev, home"
        className="fixed left-6 top-6 z-50 font-heading text-4xl leading-[0.95] tracking-[-0.02em] text-white mix-blend-difference"
      >
        aniket.dev
      </Link>

      <nav aria-label="Main" className="fixed right-0 top-0 z-50 px-6 py-5">
        {/* Menu Toggle Button */}
        <button
          ref={menuButton}
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="menu-card"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="relative z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ink p-6 text-surface"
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
          className={`absolute right-4 top-4 min-w-55 rounded-2xl bg-ink px-7 py-5 text-surface transition-all duration-300 ease-out motion-reduce:transition-none ${
            isMenuOpen
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-95 opacity-0"
          }`}
        >
          <h2 className="mb-4 cursor-default text-2xl">Menu</h2>

          <ul className="flex flex-col gap-3 text-xl">
            {navLinks.map(({ label, to }) => (
              <li
                key={to}
                className={`transition-all duration-300 motion-reduce:transition-none ${
                  isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                }`}
              >
                <NavLink to={to} className="transition-opacity hover:opacity-70">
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
