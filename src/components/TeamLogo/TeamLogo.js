import React, { useRef } from "react";

// Team emblem drawn in SVG: a shield in the team's two colors + a white symbol.
// viewBox is 100×110, the symbol sits around the point (50, 55).

const SHIELD = "M50 5 L90 18 V52 C90 78 72 96 50 105 C28 96 10 78 10 52 V18 Z";
const INK = "#0b0b14"; // dark details (pupils, nose…)
const MIRROR = "matrix(-1 0 0 1 100 0)"; // reflect the left half to the right

const star = (cx, cy, outer, inner) =>
  Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

const Symbol = ({ name, dark }) => {
  switch (name) {
    case "owl":
      return (
        <g>
          <polygon points="24,34 37,30 33,44" fill="#fff" />
          <polygon points="76,34 63,30 67,44" fill="#fff" />
          <circle cx="38" cy="52" r="12" fill="#fff" />
          <circle cx="62" cy="52" r="12" fill="#fff" />
          <circle cx="39" cy="53" r="5.5" fill={INK} />
          <circle cx="61" cy="53" r="5.5" fill={INK} />
          <polygon points="45,63 55,63 50,73" fill="#fbbf24" />
          <path d="M30 78 Q50 90 70 78" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      );
    case "fox":
      return (
        <g>
          <polygon points="26,28 42,44 58,44 74,28 72,60 50,84 28,60" fill="#fff" />
          <polygon points="30,34 39,44 33,46" fill={dark} />
          <polygon points="70,34 61,44 67,46" fill={dark} />
          <polygon points="36,56 46,58 38,61" fill={INK} />
          <polygon points="64,56 54,58 62,61" fill={INK} />
          <circle cx="50" cy="77" r="3.5" fill={INK} />
        </g>
      );
    case "claw":
      return (
        <g stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none">
          <path d="M34 30 Q30 56 40 82" />
          <path d="M50 26 Q46 56 54 86" />
          <path d="M66 30 Q62 56 68 80" />
        </g>
      );
    case "bolt":
      return <polygon points="58,22 32,60 48,60 40,90 70,48 54,48 64,22" fill="#fff" />;
    case "target":
      return (
        <g stroke="#fff" fill="none" strokeLinecap="round">
          <circle cx="50" cy="56" r="21" strokeWidth="5" />
          <circle cx="50" cy="56" r="9" strokeWidth="4" />
          <path d="M50 26 V40 M50 72 V86 M20 56 H34 M66 56 H80" strokeWidth="5" />
          <circle cx="50" cy="56" r="2.5" fill="#fff" stroke="none" />
        </g>
      );
    case "stripes": {
      const half = (
        <g stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M20 38 C34 40 42 48 40 58" />
          <path d="M20 54 C30 55 35 60 33 67" />
          <path d="M26 70 C32 71 36 75 34 81" />
        </g>
      );
      return (
        <g>
          {half}
          <g transform={MIRROR}>{half}</g>
          <polygon points="43,70 57,70 50,80" fill="#fff" />
        </g>
      );
    }
    case "wings": {
      const wing = (
        <path
          d="M47 48 C38 36 24 32 14 36 C24 40 28 45 30 49 C22 49 18 53 16 57 C26 56 33 58 38 61 C32 62 29 65 28 68 C36 67 42 66 47 64 Z"
          fill="#fff"
        />
      );
      return (
        <g>
          {wing}
          <g transform={MIRROR}>{wing}</g>
          <polygon points="50,36 56,52 50,84 44,52" fill="#fff" />
          <circle cx="50" cy="46" r="2.2" fill={INK} />
        </g>
      );
    }
    case "snake":
      return (
        <g>
          <path d="M64 34 C38 26 28 46 46 54 C64 62 62 82 34 80" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
          <circle cx="66" cy="34" r="8" fill="#fff" />
          <circle cx="68" cy="32" r="1.8" fill={INK} />
          <path d="M73 36 L81 34 M73 36 L80 40" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case "crown":
      return (
        <g>
          <polygon points="24,72 24,40 37,55 50,32 63,55 76,40 76,72" fill="#fff" />
          <rect x="24" y="74" width="52" height="8" rx="2" fill="#fff" />
          <circle cx="37" cy="64" r="3.5" fill={dark} />
          <circle cx="50" cy="62" r="4" fill={dark} />
          <circle cx="63" cy="64" r="3.5" fill={dark} />
        </g>
      );
    default:
      return <polygon points={star(50, 57, 27, 11)} fill="#fff" />;
  }
};

let counter = 0;

const TeamLogo = ({ team, size = 80, className = "" }) => {
  const id = useRef(null);
  if (id.current === null) id.current = `team-logo-${++counter}`;
  const [dark, light] = team && team.colors ? team.colors : ["#2a2a36", "#6b6b80"];

  return (
    <svg
      className={`team-logo ${className}`}
      width={size}
      height={Math.round(size * 1.1)}
      viewBox="0 0 100 110"
      role="img"
      aria-label={team ? `${team.name} logo` : "Team logo"}
    >
      <defs>
        <linearGradient id={id.current} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <path d={SHIELD} fill={`url(#${id.current})`} />
      <path d="M50 5 L90 18 V52 C90 58 89 63 87 68 C70 50 30 50 13 68 C11 63 10 58 10 52 V18 Z" fill="#fff" opacity="0.10" />
      <path d={SHIELD} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2.5" transform="translate(50 55) scale(0.9) translate(-50 -55)" />
      <Symbol name={team ? team.symbol : "star"} dark={dark} />
    </svg>
  );
};

export default TeamLogo;
