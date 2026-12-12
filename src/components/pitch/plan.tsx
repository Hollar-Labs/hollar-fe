import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { PitchHeading } from "./heading";

const PHASES = [
  ["Days 1 to 5", "Escrow contract", [
    "Soroban contract: deposit for a handle, claim with Hollar's approval, refund after 30 days",
    "Tests and deployment on testnet",
  ]],
  ["Days 6 to 10", "Pay, verify, claim", [
    "Pay page: pick X, type a handle, pay with Stellar Wallets Kit",
    "Verify with X on Hollar, then claim",
    "Sponsored accounts with USDC for new users",
  ]],
  ["Days 11 to 15", "Launch and first users", [
    "Mainnet launch with USDC",
    "Public page of pending payments",
    "First 25 users, open-source code and a demo video",
  ]],
] as const;

const MEASURES = [
  ["Handles verified and claimed", "25"],
  ["USDC payments to handles on mainnet", "50"],
  ["Payments sent before the owner joined, then claimed", "10"],
  ["Funds lost or stuck in escrow", "0"],
  ["Refund of an unclaimed payment, shown on testnet with a short timer", "1"],
];

export function Plan() {
  return (
    <Section id="plan" className="bg-bone/[0.035] py-[120px]">
      <PitchHeading max="15ch">In 15 days, anyone can pay an X handle on mainnet.</PitchHeading>
      <div className="mt-[60px] grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
        {PHASES.map(([days, title, items]) => (
          <Card key={days} className="gap-3 rounded-[32px] p-7">
            <span className="font-display text-base font-semibold text-flare-soft">{days}</span>
            <h3 className="text-[22px]">{title}</h3>
            <ul className="flex list-disc flex-col gap-1.5 pl-[18px] text-mute">
              {items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card
        tone="solid"
        className="mt-4 rounded-[32px] p-8 font-display text-[clamp(20px,2.2vw,27px)] leading-[1.3] font-semibold tracking-[-0.01em]"
      >
        Goal by day 15: someone pays @sam on X before Sam has joined, and Sam verifies his X account
        on Hollar and claims it with 0 XLM.
      </Card>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-collapse text-base">
          <thead>
            <tr>
              <th className="border-b border-bone/12 px-3 py-3.5 text-left text-sm font-semibold text-mute-2">
                Success measure, checked on a public stats page
              </th>
              <th className="border-b border-bone/12 px-3 py-3.5 text-right text-sm font-semibold text-mute-2">
                Target by day 15
              </th>
            </tr>
          </thead>
          <tbody>
            {MEASURES.map(([k, v]) => (
              <tr key={k}>
                <td className="border-b border-bone/8 px-3 py-3.5">{k}</td>
                <td className="border-b border-bone/8 px-3 py-3.5 text-right font-display text-[22px] font-semibold">
                  {v}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
