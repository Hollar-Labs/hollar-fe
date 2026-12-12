import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";

const SMALL = [
  { title: "Paid before you join", body: "Anyone can pay a handle that isn't on Hollar yet. Every payment is an invitation." },
  { tag: "Coming next", title: "Private by design", body: "A private mode on Stellar Private Payments, so a public handle doesn't expose your income." },
  { tag: "Coming next", title: "Cash out locally", body: "Move dollars to local money through Stellar anchors in Southeast Asia." },
];

export function Features() {
  return (
    <Section className="bg-night-2">
      <h2 className="max-w-[15ch] text-[clamp(40px,5vw,72px)] tracking-[-0.045em]">
        Built for people paid from across the world.
      </h2>
      <p className="mt-[22px] max-w-[36em] text-[19px] text-mute">
        Freelancers, developers, designers, creators, bounty hunters and digital nomads. Starting in
        Southeast Asia.
      </p>

      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-4">
        <Card tone="solid" className="gap-3 rounded-[32px] p-10">
          <span className="font-display text-[96px] leading-none font-bold tracking-[-0.06em]">0</span>
          <h3 className="text-[26px]">characters to get wrong</h3>
          <p className="text-ember-2">
            Your handle replaces a 56-character address and the memo exchanges ask for. Nothing to
            copy, nothing to lose.
          </p>
        </Card>
        <Card tone="glass-strong" className="gap-3 rounded-[32px] p-10">
          <span className="bg-gradient-to-b from-[#FFB27A] to-[#FF4F1F] bg-clip-text font-display text-[96px] leading-none font-bold tracking-[-0.06em] text-transparent">
            0 XLM
          </span>
          <h3 className="text-[26px]">needed to get paid</h3>
          <p className="text-mute">
            Hollar sponsors your Stellar account and its USDC trustline, so you can receive before
            you&apos;ve bought a single token.
          </p>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {SMALL.map((c) => (
          <Card key={c.title} className="gap-3 rounded-[32px] p-8">
            {c.tag && <Tag tone="soft">{c.tag}</Tag>}
            <h3 className="text-[23px]">{c.title}</h3>
            <p className="text-mute">{c.body}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
