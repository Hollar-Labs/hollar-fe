import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { PitchHeading, Source } from "./heading";

const STAGES = [
  {
    title: "Instaward build",
    sub: "15 days · $5,000",
    items: ["Pay any X handle", "Escrow contract", "Verify with X and claim"],
    gate: "Gate: 25 handles, 50 payments",
    now: true,
  },
  {
    title: "Follow-on 1",
    sub: "Instaward follow-on",
    items: ["Telegram and email handles", "Private mode on Stellar Private Payments", "Passkey wallets"],
    gate: "Gate: three platforms live, private demo on testnet",
  },
  {
    title: "Follow-on 2",
    sub: "Up to $15,000 in Instawards in total",
    items: ["Local cash-out in Southeast Asia through a SEP-24 anchor", "Hold and spend USDC"],
    gate: "Gate: first local cash-out",
  },
  {
    title: "SCF Build",
    sub: "Up to $150,000",
    items: ["GitHub and Discord handles", "Cards", "Merchant payments and finance"],
    gate: "Integration track application",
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
        {STAGES.map((s) => (
          <Card
            key={s.title}
            tone={s.now ? "solid" : s.strong ? "glass-strong" : "glass"}
            className="gap-2.5 rounded-[28px] p-7"
          >
            <h3 className="text-[23px]">{s.title}</h3>
            <span className={`text-sm font-semibold ${s.now ? "text-ember-2" : "text-mute-2"}`}>{s.sub}</span>
            <ul className={`flex list-disc flex-col gap-1.5 pl-[18px] text-[15px] ${s.now ? "" : "text-[#D9CBC0]"}`}>
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <span
              className={`mt-auto border-t pt-3.5 text-sm ${s.now ? "border-ember/25" : "border-white/10 text-mute-2"}`}
            >
              {s.gate}
            </span>
          </Card>
        ))}
      </div>
      <Source>
        Private mode uses Stellar Private Payments, which is unaudited and testnet-only today, so it
        ships on testnet first. Sources: Stellar developer docs · Instaward rules · SCF Build Award.
      </Source>
    </Section>
  );
}
