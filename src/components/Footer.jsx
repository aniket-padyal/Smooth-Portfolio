import CopyEmail from "./CopyEmail";
import { contact, developer } from "../data/constant";

// Shows 2027 now, and moves on by itself each new year after that
const year = Math.max(2027, new Date().getFullYear());

// The Get In Touch page already shows the contact details, so it only gets this thin line
const SmallFooter = () => (
  <footer className="mx-auto max-w-6xl px-6 md:px-16">
    <div className="flex h-20 items-center justify-between border-t border-line text-sm text-muted">
      <p>© {year} aniket.dev</p>
      <p>{developer.city}</p>
    </div>
  </footer>
);

// Sticks to the bottom of the screen behind the page, so the page lifts off it like a cover.
// It must never be taller than the screen, or its top would stay hidden.
const Footer = ({ isSmall }) => {
  if (isSmall) return <SmallFooter />;

  // Keyboard users: moving to a link that is still covered scrolls down to show it
  const uncover = (e) => {
    if (e.target.matches(":focus-visible")) {
      window.scrollTo(0, document.documentElement.scrollHeight);
    }
  };

  return (
    <footer
      onFocus={uncover}
      className="bottom-0 -z-10 flex h-svh flex-col overflow-hidden bg-bg px-6 pt-20 [[data-theme=dark]_&]:bg-surface motion-safe:sticky md:px-16 [@media(max-height:500px)]:pt-14"
    >
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <h2 className="font-body text-base tracking-normal text-muted">Let's work together</h2>
        <a
          href={`mailto:${contact.email}`}
          className="mt-5 whitespace-nowrap font-heading text-[min(8.8vw,7rem,15svh)] leading-tight tracking-[-0.02em] transition-colors hover:text-accent"
        >
          {contact.email}
        </a>
        <div className="mt-6">
          <CopyEmail />
        </div>
      </div>

      <p
        aria-hidden="true"
        className="select-none text-center font-heading text-[min(25vw,30svh)] leading-none tracking-[-0.02em] text-ink/10 [@media(max-height:500px)]:hidden"
      >
        aniket.dev
      </p>

      <div className="mt-4 flex h-18 shrink-0 items-center justify-between border-t border-line text-sm">
        <p className="text-muted">© {year} aniket.dev</p>
        <ul className="flex gap-6">
          {contact.links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 transition-colors hover:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
