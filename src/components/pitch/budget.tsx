import { Section } from "@/components/ui/section";
import { PitchHeading, Source } from "./heading";

const LINES = [
  ["Development", "One builder, 15 days", 3800],
  ["First-payment credits", "$2 for each of the first 125 claims", 250],
  ["Onboarding session", "Demo and sign-up with the community", 250],
  ["Contingency", "XLM price moves and the unplanned", 250],
  ["X login access", "Verifying X accounts for claims", 200],
  ["Hosting, domain, monitoring", "Pay page, verifier, refund job", 150],
  ["Sponsored reserves", "About 1.5 XLM per new account", 100],
] as const;

const TOTAL = LINES.reduce((n, l) => n + l[2], 0);
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function Budget() {
  return (
    <Section id="budget" className="bg-night-2 py-[120px]">
      <PitchHeading max="15ch">$5,000, three quarters of it spent on building.</PitchHeading>
      <div className="mt-[52px] flex flex-col gap-3.5">
        {LINES.map(([name, note, amount]) => (
          <div key={name} className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex-[0_0_240px] font-medium">
              {name}
              <span className="block text-[13px] font-normal text-mute-2">{note}</span>
            </span>
            <div className="h-3.5 flex-[1_1_300px] rounded-[7px] bg-white/[0.06]">
              <div
                className="h-3.5 rounded-[7px] bg-gradient-to-r from-[#FFB27A] to-[#FF4F1F]"
                style={{ width: `${(amount / LINES[0][2]) * 100}%` }}
              />
            </div>
            <b className="flex-[0_0_80px] text-right font-display text-xl font-bold">{usd(amount)}</b>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/12 pt-3.5">
          <span className="flex-[1_1_240px] font-semibold">Total</span>
          <b className="flex-[0_0_80px] text-right font-display text-[22px] font-bold">{usd(TOTAL)}</b>
        </div>
      </div>
      <Source>
        Suggested payout: $2,000 when the escrow contract and pay page are live on mainnet, and
        $3,000 after the end-of-build review.
      </Source>
    </Section>
  );
}
