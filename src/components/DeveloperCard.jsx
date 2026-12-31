import { developer } from "../data/constant";

const { name, role, city, photo } = developer;

// The photo background is light in both modes, so text on the cover is always dark.
// --settled goes from 0 (on the cover) to 1 (on the card) and blends to the theme color.
const textColor = (themeColor, coverColor) => ({
  color: `color-mix(in srgb, var(${themeColor}) calc(var(--settled, 1) * 100%), ${coverColor})`,
});
const inkText = textColor("--color-ink", "#1c1917");
const mutedText = textColor("--color-muted", "#6b645c");

// Both photo layers fill the card and are cut down to the photo frame
const frame =
  "dev-frame absolute inset-0 [clip-path:inset(3.3cqw_3.3cqw_calc(100%-102.2cqw)_3.3cqw_round_1.125rem)]";

// This is the finished card. Introduction.jsx animates it from the cover.
// Sizes use cqw (percent of the card's width), so the whole card scales as one.
const DeveloperCard = () => (
  <div className="dev-card @container relative aspect-2/3 w-full overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_30px_60px_-24px_rgba(60,42,20,0.22)]">
    {/* Back layer: photo background */}
    <div className={`${frame} bg-linear-to-b from-photo-top from-[3.3cqw] to-photo-bottom to-[102.2cqw]`} />

    {/* Middle layer: text, so it can pass behind the person */}
    <h1
      style={inkText}
      className="dev-name absolute bottom-[18cqw] left-[7.8cqw] whitespace-nowrap text-[12.8cqw] leading-none"
    >
      {name}
    </h1>
    <p
      style={inkText}
      className="dev-role absolute bottom-[8.4cqw] left-[7.8cqw] text-[4.2cqw] font-medium leading-normal"
    >
      {role}
    </p>
    <p
      style={mutedText}
      className="dev-city absolute bottom-[8.4cqw] right-[7.8cqw] text-[4.2cqw] leading-normal"
    >
      {city}
    </p>

    {/* Front layer: the person. The photo needs a transparent background */}
    <div className={`${frame} pointer-events-none`}>
      <img
        src={photo}
        alt={name}
        width="764"
        height="810"
        className="dev-person absolute left-[3.3cqw] top-[3.3cqw] h-[98.9cqw] w-[93.4cqw] object-bottom"
      />
    </div>
  </div>
);

export default DeveloperCard;
