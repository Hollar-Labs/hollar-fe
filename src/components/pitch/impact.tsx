import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { PitchHeading } from "./heading";

const ITEMS = [
  ["Pay-ins", "Real USDC volume", "Income from foreign clients settles on Stellar instead of card rails, bank wires or other chains."],
  ["Social-native", "A new audience", "People on X, Telegram and beyond reach Stellar through the identity they already use every day."],
  ["Privacy", "A consumer app on Stellar Private Payments", "A real consumer product on Stellar's new privacy primitive, built with its compliance controls."],
  ["Anchors", "Demand for cash-out", "Dollars earned on Stellar need local exits, which sends users and volume to Stellar anchors in the region."],
  ["Open source", "Reusable building blocks", "The escrow contract is open source, so any Stellar wallet or app can let people pay a social handle."],
];

const BLOCKS = [
  "Soroban escrow contract",
  "USDC on Stellar",
  "Sponsored reserves",
  "Stellar Wallets Kit",
  "Stellar Private Payments",
  "SEP-24 anchors",
];

export function Impact() {
  return (
    <Section id="impact" className="py-[120px]">
      <PitchHeading
        max="15ch"
        lead="Hollar's growth loop is Stellar's growth loop: a sender pays a handle, its owner claims it, and Stellar gains a funded account holding USDC."
      >
        Every payment to a new handle grows Stellar.
      </PitchHeading>

      <div className="mt-[60px] grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4">
        <Card tone="flare" className="gap-2.5 rounded-[32px] p-8">
          <span className="font-display text-[38px] leading-none font-semibold tracking-[-0.035em]">
            1 claim = 1 account
          </span>
          <h3 className="text-[21px]">New accounts with USDC</h3>
          <p className="text-[#D9CBC0]">
            Each claimed handle becomes a new Stellar account with a USDC trustline. Our 12-month
            target of 10,000 handles means 10,000 of them.
          </p>
        </Card>
        {ITEMS.map(([k, t, b]) => (
          <Card key={k} className="gap-2.5 rounded-[32px] p-8">
            <span className="font-display text-[38px] leading-none font-semibold tracking-[-0.035em] text-flare-soft">
              {k}
            </span>
            <h3 className="text-[21px]">{t}</h3>
            <p className="text-mute">{b}</p>
          </Card>
        ))}
      </div>

      <div aria-label="Stellar building blocks used" className="mt-10 flex flex-wrap gap-2.5 text-[15px] font-semibold">
        {BLOCKS.map((b) => (
          <span key={b} className="rounded-full border border-bone/16 bg-bone/[0.04] px-4 py-2.5">
            {b}
          </span>
        ))}
      </div>
    </Section>
  );
}
