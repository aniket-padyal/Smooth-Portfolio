import CopyEmail from "./CopyEmail";
import GlowText from "./GlowText";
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
          className="relative mt-5 whitespace-nowrap before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-[''] font-heading text-[min(8.8vw,7rem,15svh)] leading-tight tracking-[-0.02em] motion-reduce:hover:text-accent pointer-coarse:active:text-accent"
        >
          <GlowText>{contact.email}</GlowText>
        </a>
      </div>

      <p
        aria-hidden="true"
        className="select-none text-center font-heading text-[min(25vw,30svh)] leading-none tracking-[-0.02em] text-ink/10 [@media(max-height:500px)]:hidden"
      >
        <GlowText>aniket.dev</GlowText>
      </p>

      {/* One line on wide screens. On phones the year moves to a second line */}
      <div className="mt-4 flex shrink-0 flex-wrap items-center gap-2 md:gap-x-8 border-t border-line py-4 text-sm">
        <p className="order-last w-full text-muted md:order-none md:mr-auto md:w-auto">© {year} aniket.dev</p>
        <ul className="flex gap-4 md:gap-6">
          {contact.links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 transition-colors phone:py-3 hover:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto md:ml-0">
          <CopyEmail />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
