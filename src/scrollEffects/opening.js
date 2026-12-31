// The opening: "aniket.dev" comes into focus in the middle of the screen, then becomes
// the logo while the intro card rises in. Navbar moves the logo, Introduction the card.
// Both timelines start at the same moment, so these times (in seconds) line up.
export const GLIDE_START = 0.75; // the name leaves the middle
export const CARD_START = 1.3; // the name is almost at its place, so the card can rise in

const FONT_WAIT = 600; // longest wait for the heading font, in milliseconds
const SKIP_EVENTS = ["pointerdown", "wheel", "touchmove", "keydown"];

// Plays each time the site is loaded or refreshed on the Home page.
// Moving between pages doesn't load the site again, so it doesn't replay there
let isActive =
  window.location.pathname === "/" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isOpening = () => isActive;
export const endOpening = () => {
  isActive = false;
};

// Waits for the font, then for two drawn frames. A tab opened in the background
// draws nothing, so the opening waits there until the visitor looks at it
const getReady = async () => {
  await Promise.race([
    document.fonts.load('36px "Instrument Serif"').catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, FONT_WAIT)),
  ]);
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
};
const ready = isActive ? getReady() : null;

// Starts a paused timeline of the opening. Any click, scroll or key press plays the rest
// very fast instead of cutting it off. Returns a function that cleans up.
export const playOpening = (timeline) => {
  let isStopped = false;
  const skip = () => timeline.timeScale(8);

  const stop = () => {
    isStopped = true;
    SKIP_EVENTS.forEach((name) => window.removeEventListener(name, skip));
  };

  SKIP_EVENTS.forEach((name) => window.addEventListener(name, skip, { passive: true }));
  ready.then(() => {
    if (!isStopped) timeline.play().then(stop);
  });
  return stop;
};
