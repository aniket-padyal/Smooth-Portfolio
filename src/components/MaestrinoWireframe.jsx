// A drawing of the Maestrino home page. The numbers match the pixels of
// maestrino.webp (1917 x 906), so the drawing lines up with the real screen.
const ICONS = [1489, 1544, 1599, 1654, 1709];

// Center x, center y, width, height, tilt
const CARDS = [
  [268, 272, 215, 250, -8],
  [895, 198, 178, 226, 2],
  [1620, 287, 205, 255, 7],
  [325, 738, 172, 218, 4],
  [1052, 770, 210, 262, -2],
  [1645, 725, 175, 218, -6],
];

const MaestrinoWireframe = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1917 906"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    strokeWidth="3"
    className="absolute inset-0 h-full w-full bg-surface"
  >
    {/* Top bar */}
    <path d="M0 81H1917" className="stroke-line" />
    <rect x="175" y="26" width="126" height="30" rx="6" className="fill-line" />
    {ICONS.map((x) => (
      <circle key={x} cx={x} cy="41" r="13" className="stroke-muted/60" />
    ))}

    {/* Picture boxes, each with a cross */}
    {CARDS.map(([x, y, width, height, tilt]) => {
      const right = width / 2;
      const bottom = height / 2;
      return (
        <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
          <path
            d={`M${-right} ${-bottom}L${right} ${bottom}M${right} ${-bottom}L${-right} ${bottom}`}
            className="stroke-line"
          />
          <rect x={-right} y={-bottom} width={width} height={height} className="stroke-muted/60" />
        </g>
      );
    })}

    {/* Headline */}
    <rect x="435" y="436" width="1035" height="126" className="stroke-accent" />
    <text
      x="460"
      y="540"
      fontSize="129"
      textLength="985"
      strokeWidth="2"
      className="stroke-ink font-heading"
    >
      From the fan to the fans.
    </text>
  </svg>
);

export default MaestrinoWireframe;
