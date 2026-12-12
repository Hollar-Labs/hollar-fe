import Image from "next/image";
import type { ReactNode } from "react";
import { discordPath, githubPath, telegramPath, xPath } from "@/lib/brand-icons";

export type Platform = "x" | "telegram" | "email" | "github" | "discord";

// Ring colour, badge background, and the real platform logo drawn inside the badge.
// `size` is the logo's share of the badge; Telegram's logo is its own circle so it fills it.
const PLATFORMS: Record<
  Platform,
  { color: string; badgeBg?: string; size: string; glyph: ReactNode }
> = {
  x: { color: "#F6EFE9", size: "58%", glyph: <path d={xPath} fill="#0C0806" /> },
  telegram: {
    color: "#2AABEE",
    badgeBg: "#fff",
    size: "100%",
    glyph: <path d={telegramPath} fill="#2AABEE" />,
  },
  email: {
    color: "#E8912A",
    size: "62%",
    glyph: (
      <>
        <rect x="4.5" y="6.5" width="15" height="11" rx="2" fill="none" stroke="#fff" strokeWidth="2" />
        <path d="M5.5 8l6.5 5 6.5-5" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </>
    ),
  },
  github: { color: "#8B949E", size: "62%", glyph: <path d={githubPath} fill="#fff" /> },
  discord: { color: "#5865F2", size: "66%", glyph: <path d={discordPath} fill="#fff" /> },
};

// Sample people for the illustrations. Real portraits from Pexels, cropped square (see README).
export const PEOPLE = {
  sam: "/avatars/sam.jpg",
  acme: "/avatars/acme.jpg",
  mia: "/avatars/mia.jpg",
  kai: "/avatars/kai.jpg",
  dao: "/avatars/dao.jpg",
  lena: "/avatars/lena.jpg",
  nine: "/avatars/nine.jpg",
} as const;

export type Person = keyof typeof PEOPLE;

// Round portrait with a coloured platform ring and a small platform badge.
export function Avatar({
  person,
  platform,
  size = 40,
  className = "",
}: {
  person: Person;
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
      <Image
        src={PEOPLE[person]}
        alt=""
        width={size * 2}
        height={size * 2}
        unoptimized
        className="block size-full rounded-full object-cover"
      />
      {p && (
        <span
          className="absolute -right-[5px] -bottom-[5px] flex items-center justify-center rounded-full border-2 border-night transition-colors duration-700"
          style={{ width: badge, height: badge, background: p.badgeBg ?? p.color }}
        >
          <svg viewBox="0 0 24 24" width={p.size} height={p.size} aria-hidden="true">
            {p.glyph}
          </svg>
        </span>
      )}
    </span>
  );
}

export { PLATFORMS };
