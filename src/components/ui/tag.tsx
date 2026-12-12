import type { ReactNode } from "react";

const tones = {
  flare: "bg-flare text-ember",
  soft: "bg-flare/16 text-flare-soft",
  glass: "bg-white/8 text-[#D9CBC0]",
} as const;

export function Tag({
  tone = "glass",
  children,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <span className={`self-start rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}
