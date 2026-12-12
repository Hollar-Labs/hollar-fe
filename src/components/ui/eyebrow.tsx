import type { ReactNode } from "react";

// Glass pill with a glowing flare dot, sits above hero headlines.
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] py-[7px] pr-3.5 pl-2 text-sm text-[#E9DED5]">
      <span className="flex size-[22px] items-center justify-center rounded-full bg-flare/20">
        <span className="size-2 rounded-full bg-flare shadow-[0_0_12px_#FF5A24]" />
      </span>
      {children}
    </div>
  );
}
