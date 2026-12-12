import type { ReactNode } from "react";
import { Avatar } from "@/components/avatar";

function GlassCard({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`rounded-3xl border border-bone/14 bg-bone/[0.06] px-5 py-[18px] shadow-[0_24px_50px_-28px_rgba(0,0,0,.6)] backdrop-blur-[20px] ${className}`}
    >
      {children}
    </div>
  );
}

// Cards floating to the left of the phone: money waiting, and who paid.
export function LeftCards() {
  return (
    <div className="anim-float flex flex-[0_1_260px] flex-col gap-3.5 text-left" style={{ animationDelay: "-2s" }}>
      <GlassCard>
        <div className="text-[13px] text-mute-2">Held in escrow on Stellar</div>
        <div className="mt-0.5 text-[26px] font-semibold tracking-[-0.03em]">$400.00</div>
        <div className="mt-1 text-[13px] text-mute">Refunds to the sender after 30 days if unclaimed</div>
      </GlassCard>
      <GlassCard className="flex items-center gap-3">
        <Avatar person="kai" platform="telegram" size={40} />
        <div className="leading-[1.3]">
          <div className="font-semibold">@kai paid you</div>
          <div className="text-[13px] text-mute">waiting for you to verify</div>
        </div>
      </GlassCard>
    </div>
  );
}

// Cards floating to the right: verified claim, and the handles behind one account.
export function RightCards() {
  return (
    <div className="anim-float flex flex-[0_1_260px] flex-col gap-3.5 text-left" style={{ animationDelay: "-4.5s" }}>
      <GlassCard>
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-[rgba(123,224,160,.14)]">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="#7BE0A0"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <b className="font-semibold">Verified with X</b>
        </div>
        <div className="mt-2 text-[13px] text-mute">Funds released to your wallet. You needed 0 XLM.</div>
      </GlassCard>
      <GlassCard>
        <div className="text-[13px] text-mute-2">Linked handles</div>
        <div className="mt-2.5 flex gap-2.5">
          <Avatar person="sam" platform="x" size={36} />
          <Avatar person="sam" platform="telegram" size={36} />
          <Avatar person="sam" platform="email" size={36} />
        </div>
        <div className="mt-2.5 text-[13px] text-mute">One account behind all of them</div>
      </GlassCard>
    </div>
  );
}
