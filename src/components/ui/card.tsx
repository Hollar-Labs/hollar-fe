import type { ReactNode } from "react";

const tones = {
  glass: "border border-bone/10 bg-bone/[0.035] shadow-[0_20px_50px_-34px_rgba(0,0,0,.45)]",
  "glass-strong": "border border-bone/16 bg-bone/[0.06]",
  flare:
    "border border-[rgba(255,79,31,.22)] bg-[linear-gradient(160deg,rgba(255,90,36,.14),rgba(255,90,36,.03)_60%)] shadow-[0_20px_50px_-34px_rgba(0,0,0,.45)]",
  solid:
    "bg-[linear-gradient(160deg,#FF7A45,#E2360A)] text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.35)]",
  dashed: "border-[1.5px] border-dashed border-bone/16",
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
