import type { ReactNode } from "react";

export type Platform = "x" | "telegram" | "email" | "github" | "discord";

// Ring and badge colour per platform, plus the glyph drawn inside the badge.
const PLATFORMS: Record<Platform, { color: string; glyph: ReactNode }> = {
  x: {
    color: "#F6EFE9",
    glyph: <path d="M7 7l10 10M17 7L7 17" stroke="#0C0806" strokeWidth="2.6" strokeLinecap="round" />,
  },
  telegram: {
    color: "#2AABEE",
    glyph: <path d="M4.5 11.5l14-6-3.5 13-3.6-4.2-2.4 2.4.3-3.7z" fill="#fff" />,
  },
  email: {
    color: "#E8912A",
    glyph: (
      <>
        <rect x="4.5" y="6.5" width="15" height="11" rx="2" fill="none" stroke="#fff" strokeWidth="2" />
        <path d="M5.5 8l6.5 5 6.5-5" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </>
    ),
  },
  github: {
    color: "#8B949E",
    glyph: (
      <path
        d="M9 8l-4 4 4 4M15 8l4 4-4 4"
        fill="none"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  discord: {
    color: "#5865F2",
    glyph: (
      <path
        d="M5 7.5a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 7.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3v-3h0A2 2 0 0 1 5 14z"
        fill="#fff"
      />
    ),
  },
};

const HAIR = {
  short: "M11.5 16c0-6.5 3.8-10 8.5-10s8.5 3.5 8.5 10c-1.8-3-4.8-4.4-8.5-4.4s-6.7 1.4-8.5 4.4z",
  long: "M11 17.5c0-7.5 4-11.5 9-11.5s9 4 9 11.5v9c-1.7-1.6-2.8-5.4-3-8.6-1.8.8-3.8 1.1-6 1.1s-4.2-.3-6-1.1c-.2 3.2-1.3 7-3 8.6z",
};

export type Face = {
  bg: string;
  shirt: string;
  skin: string;
  hair: string;
  style: "short" | "long" | "curls" | "bun";
};

// Sample people used across the home page illustration.
export const FACES = {
  sam: { bg: "#FFE1D3", shirt: "#FF5A24", skin: "#C68B5E", hair: "#1E1A17", style: "short" },
  acme: { bg: "#FFE9DB", shirt: "#F6EFE9", skin: "#F1C7A3", hair: "#7A4E31", style: "long" },
  mia: { bg: "rgba(123,224,160,.14)", shirt: "#2FBF83", skin: "#E8B48F", hair: "#2B1B14", style: "bun" },
  kai: { bg: "#DDF1FC", shirt: "#2AABEE", skin: "#DDA77E", hair: "#3A2A20", style: "curls" },
  dao: { bg: "#FFF3CF", shirt: "#E9B52F", skin: "#8D5A3B", hair: "#141110", style: "curls" },
  lena: { bg: "#FFE2E7", shirt: "#E2576F", skin: "#F5D0B5", hair: "#B98A4E", style: "long" },
  nine: { bg: "#E7E9EE", shirt: "#BFB1A6", skin: "#B07A52", hair: "#26201C", style: "short" },
} satisfies Record<string, Face>;

function Portrait({ face }: { face: Face }) {
  return (
    <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true" className="block">
      <rect width="40" height="40" fill={face.bg} />
      <path d="M5 41c1.2-8.5 7.2-12.6 15-12.6S33.8 32.5 35 41z" fill={face.shirt} />
      <rect x="17" y="21" width="6" height="8" rx="3" fill={face.skin} opacity=".88" />
      <circle cx="20" cy="16.5" r="7.6" fill={face.skin} />
      {face.style === "curls" ? (
        <g fill={face.hair}>
          {[
            [13, 13, 4],
            [16.5, 9.5, 4.2],
            [23.5, 9.5, 4.2],
            [27, 13, 4],
            [20, 8.2, 4.2],
          ].map(([cx, cy, r]) => (
            <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      ) : (
        <>
          {face.style === "bun" && <circle cx="20" cy="5.5" r="3.4" fill={face.hair} />}
          <path d={face.style === "long" ? HAIR.long : HAIR.short} fill={face.hair} />
        </>
      )}
    </svg>
  );
}

// Round portrait with a coloured platform ring and a small platform badge.
export function Avatar({
  face,
  platform,
  size = 40,
  className = "",
}: {
  face: Face;
  platform?: Platform;
  size?: number;
  className?: string;
}) {
  const p = platform ? PLATFORMS[platform] : undefined;
  const badge = Math.round(size * 0.4);
  return (
    <span
      className={`relative block flex-none rounded-full p-0.5 transition-[border-color] duration-700 ${className}`}
      style={{ width: size, height: size, border: p ? `2px solid ${p.color}` : undefined }}
    >
      <span className="block size-full overflow-hidden rounded-full">
        <Portrait face={face} />
      </span>
      {p && (
        <span
          className="absolute -right-[5px] -bottom-[5px] flex items-center justify-center rounded-full border-2 border-night transition-colors duration-700"
          style={{ width: badge, height: badge, background: p.color }}
        >
          <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden="true">
            {p.glyph}
          </svg>
        </span>
      )}
    </span>
  );
}

export { PLATFORMS };
