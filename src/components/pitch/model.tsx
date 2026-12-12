import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { PitchHeading } from "./heading";

const STREAMS = [
  ["Cash-out", "A small fee when users move dollars to local money through anchors."],
  ["Cards and merchants", "Card spending, and payments to merchants who are paid by handle or QR code."],
  ["Merchant finance", "Working capital for sellers, based on their real payment history."],
];

export function Model() {
  return (
    <Section id="model" className="py-[120px]">
      <PitchHeading
        max="15ch"
        lead="Receiving and claiming stay free, because every free payment grows the network. Revenue comes from what users do with their dollars afterwards. This is our plan, not yet live."
      >
        Free to get paid. Revenue where the money moves next.
      </PitchHeading>
      <div className="mt-[60px] grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
        <Card tone="flare" className="gap-2.5 rounded-[32px] p-7">
          <h3 className="text-[22px]">Receive: free</h3>
          <p className="text-[#D9CBC0]">Paying and claiming a handle never costs the person being paid.</p>
        </Card>
        {STREAMS.map(([t, b]) => (
          <Card key={t} className="gap-2.5 rounded-[32px] p-7">
            <h3 className="text-[22px]">{t}</h3>
            <p className="text-mute">{b}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
