import { developer } from "../data/constant";

const { name, role, city, photo } = developer;

// One line of JSX, such as name="Aniket Padyal". The value carries a data-from
// attribute so the animation can match it with its place on the finished card.
const Prop = ({ label, value, from, quotes = ['"', '"'] }) => (
  <span className="code-line block w-fit pl-[2ch]">
    {label}
    <span className="text-muted">=</span>
    <span className="text-accent">
      {quotes[0]}
      <span data-from={from}>{value}</span>
      {quotes[1]}
    </span>
  </span>
);

// Sizes use cqw (percent of the card's width), so the whole card scales as one.
const DeveloperCard = () => (
  <div className="dev-card @container relative aspect-2/3 w-full overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_30px_60px_-24px_rgba(60,42,20,0.22)]">
    {/* Code view: decorative, the real text is in the finished view below */}
    <div aria-hidden="true" className="absolute inset-0 flex items-center px-[8cqw]">
      <code className="dev-code relative block whitespace-pre font-mono text-[4.4cqw] leading-[2] [font-variant-ligatures:none]">
        <span className="code-line block w-fit">
          <span className="text-muted">&lt;</span>Developer
        </span>
        <Prop label="name" value={name} from="name" />
        <Prop label="role" value={role} from="role" />
        <Prop label="city" value={city} from="city" />
        <Prop label="photo" value="aniket" quotes={["{", "}"]} />
        <span className="code-line block w-fit text-muted">/&gt;</span>
        <span className="code-caret absolute left-0 top-[0.4em] h-[1.2em] w-0.5 bg-accent" />
      </code>
    </div>

    {/* Finished view */}
    <div className="dev-photo absolute inset-x-[3.3cqw] top-[3.3cqw] h-[98.9cqw] overflow-hidden rounded-[1.125rem] bg-linear-to-b from-photo-top to-photo-bottom">
      <img src={photo} alt={name} width="764" height="810" className="object-bottom" />
    </div>

    <h1 data-to="name" className="absolute bottom-[18cqw] left-[7.8cqw] whitespace-nowrap text-[12.8cqw] leading-none">
      {name}
    </h1>
    <p data-to="role" className="absolute bottom-[8.4cqw] left-[7.8cqw] text-[4.2cqw] font-medium leading-normal">
      {role}
    </p>
    <p data-to="city" className="absolute bottom-[8.4cqw] right-[7.8cqw] text-[4.2cqw] leading-normal text-muted">
      {city}
    </p>
  </div>
);

export default DeveloperCard;
