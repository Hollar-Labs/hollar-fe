import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { PitchHeading, Source } from "./heading";

const PHASES = [
  {
    title: "Phase 1",
    sub: "First 15 days",
    items: ["Pay any X handle", "Escrow contract", "Verify with X and claim"],
    gate: "Gate: 25 handles, 50 payments",
    now: true,
  },
  {
    title: "Phase 2",
    sub: "Next",
    items: ["Telegram and email handles", "Private mode on Stellar Private Payments", "Passkey wallets"],
    gate: "Gate: three platforms live, private demo on testnet",
  },
  {
    title: "Phase 3",
    sub: "After that",
    items: ["Local cash-out in Southeast Asia through a SEP-24 anchor", "Hold and spend USDC"],
    gate: "Gate: first local cash-out",
  },
  {
    title: "Phase 4",
    sub: "Scale",
    items: ["GitHub and Discord handles", "Cards", "Merchant payments and finance"],
    gate: "Gate: 10,000 handles",
    strong: true,
  },
];

export function Roadmap() {
  return (
    <Section id="roadmap" className="py-[120px]">
      <PitchHeading max="16ch" lead="Each stage starts only after the one before it meets its gate.">
        X first. More handles, privacy, cash-out and cards follow.
      </PitchHeading>
      <div className="mt-[60px] grid grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-4">
        {PHASES.map((p) => (
          <Card
            key={p.title}
            tone={p.now ? "solid" : p.strong ? "glass-strong" : "glass"}
            className={`gap-2.5 rounded-[28px] p-7 ${p.now ? "" : "shadow-none"}`}
          >
            <h3 className="text-[23px]">{p.title}</h3>
            <span className={`text-sm font-semibold ${p.now ? "text-ember/76" : "text-mute-2"}`}>{p.sub}</span>
            <ul className={`flex list-disc flex-col gap-1.5 pl-[18px] text-[15px] ${p.now ? "" : "text-[#D9CBC0]"}`}>
              {p.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <span
              className={`mt-auto border-t pt-3.5 text-sm ${p.now ? "border-ember/25" : "border-bone/10 text-mute-2"}`}
            >
              {p.gate}
            </span>
          </Card>
        ))}
      </div>
      <Source>
        Private mode uses Stellar Private Payments, which is unaudited and testnet-only today, so it
        ships on testnet first. Source: Stellar developer docs.
      </Source>
    </Section>
  );
}
