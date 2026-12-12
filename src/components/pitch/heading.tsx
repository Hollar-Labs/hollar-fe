import type { ReactNode } from "react";

export function PitchHeading({
  max = "15ch",
  lead,
  children,
}: {
  max?: string;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <h2
        className="text-[clamp(40px,4.8vw,68px)] tracking-[-0.045em]"
        style={{ maxWidth: max }}
      >
        {children}
      </h2>
      {lead && <p className="mt-[22px] max-w-[36em] text-[19px] text-mute">{lead}</p>}
    </>
  );
}

export function Source({ className = "mt-5", children }: { className?: string; children: ReactNode }) {
  return <p className={`text-[13px] text-mute-3 ${className}`}>{children}</p>;
}
