import { Section } from "@/components/ui/section";
import { PitchHeading } from "./heading";

const RISKS = [
  ["Holding money for people who haven't joined", "Funds sit in a Soroban contract, not a Hollar wallet. Only a verified claim or the 30-day refund can move them. At launch each unclaimed payment is capped (for example $100), and every pending payment is listed publicly."],
  ["Hollar is the one who verifies", "A claim needs Hollar's signed approval after the owner verifies, so the approval key is protected in a managed key service, claims are rate-limited per handle, and the design leaves room for more independent verifiers later."],
  ["Depending on social platforms", "Platforms are only used to prove who owns a handle. If one changes its sign-in, the money stays safe in the contract, and owners can verify through another linked method, or senders get their money back after 30 days."],
  ["Stellar Private Payments isn't audited yet", "Private mode stays on testnet until SPP is audited. Public handle payments go live on mainnet now."],
  ["Local rules on crypto payments", "Hollar never asks merchants to accept crypto directly. Local currency comes through licensed anchors and partners in each country."],
];

export function Risks() {
  return (
    <Section id="risks" className="py-[120px]">
      <PitchHeading max="15ch">The risks, and how we handle each one.</PitchHeading>
      <div className="mt-11 flex flex-col">
        {RISKS.map(([t, b]) => (
          <div
            key={t}
            className="flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 py-[26px] last:border-b"
          >
            <h3 className="flex-[1_1_320px] text-[22px]">{t}</h3>
            <p className="flex-[1.4_1_420px] text-mute">{b}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
