import type { ReactNode } from "react";

const tones = {
  glass:
    "border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,.08)]",
  "glass-strong":
    "border border-white/16 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,.1)]",
  flare:
    "border border-[rgba(255,120,70,.35)] bg-[linear-gradient(160deg,rgba(255,90,36,.28),rgba(255,90,36,.06)_60%)] shadow-[inset_0_1px_0_rgba(255,255,255,.12)]",
  solid:
    "bg-[linear-gradient(160deg,#FF6A35,#E2360A)] text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.35)]",
  dashed: "border-[1.5px] border-dashed border-white/16",
} as const;

export function Card({
  tone = "glass",
  className = "",
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col ${tones[tone]} ${className}`}>{children}</div>
  );
}
