import { Card } from "@/components/ui/card";
import { GradientText } from "@/components/ui/gradient-text";
import { Section } from "@/components/ui/section";
import { PitchHeading, Source } from "./heading";

const WARN = "self-start rounded-full bg-flare/16 px-2.5 py-1 text-[13px] font-semibold text-flare-soft";
const WELL = "flex min-h-[150px] flex-col justify-center rounded-[20px] border border-white/8 bg-[#140D0A] p-5 text-sm";

export function Problem() {
  return (
    <Section id="problem" className="py-[120px]">
      <PitchHeading
        max="15ch"
        lead="Stablecoins are already a main way to earn for online workers in Southeast Asia. But every payment starts by asking a client to handle a raw wallet address."
      >
        Getting paid in USDC still breaks at the first step.
      </PitchHeading>

      <div className="mt-[60px] grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
        <Card className="gap-3.5 rounded-[32px] p-7">
          <div className={`${WELL} gap-2.5`}>
            <span className="text-mute-2">Pay to</span>
            <div className="font-display text-[15px] leading-[1.45] tracking-[.02em] font-semibold break-all">
              GBXQ7KM2D4NHZ3PL8WT5RYC9V2FJ6EUA
              <span className="rounded-sm bg-flare px-0.5 text-ember">0</span>
              SMK4QLD7XB3PN2HR5TYW8QJLM
            </div>
            <span className={WARN}>Memo missing</span>
          </div>
          <h3 className="text-[22px]">One wrong character loses the money</h3>
          <p className="text-mute">
            The payer copies a 56-character address, plus a memo for exchanges. A typo or a missing
            memo and the payment is lost or stuck.
          </p>
        </Card>

        <Card className="gap-3.5 rounded-[32px] p-7">
          <div className={`${WELL} gap-3`}>
            <div className="flex items-center gap-2.5 font-semibold">
              <span className="rounded-xl bg-white/[0.07] px-3 py-2">Client</span>
              <span className="text-[22px] text-flare">→</span>
              <span className="rounded-xl bg-white/[0.07] px-3 py-2">No wallet yet</span>
            </div>
            <span className={WARN}>Payment can&apos;t be sent</span>
          </div>
          <h3 className="text-[22px]">New people can&apos;t be paid at all</h3>
          <p className="text-mute">
            A client can&apos;t pay someone who has no wallet, and a new Stellar wallet needs XLM
            before it can even hold USDC.
          </p>
        </Card>

        <Card className="gap-3.5 rounded-[32px] p-7">
          <div className={`${WELL} gap-1.5`}>
            {[
              ["From client A", "$1,200"],
              ["From client B", "$850"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between rounded-[10px] bg-white/[0.06] px-2.5 py-1.5">
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
            <div className="flex justify-between rounded-[10px] bg-flare/16 px-2.5 py-1.5 text-flare-soft">
              <span>Visible to</span>
              <b>Everyone</b>
            </div>
          </div>
          <h3 className="text-[22px]">A public address exposes your income</h3>
          <p className="text-mute">
            Share your address once and anyone can follow every payment you receive, from every
            client.
          </p>
        </Card>
      </div>

      <p className="mt-[52px] max-w-[28ch] font-display text-[clamp(26px,2.8vw,38px)] leading-[1.2] font-semibold tracking-[-0.025em]">
        The people who most need dollars from abroad are the ones these problems hit hardest.{" "}
        <GradientText>Hollar removes all three.</GradientText>
      </p>
      <Source>Sample address and amounts. Source: Ripe Money, Circle partner directory.</Source>
    </Section>
  );
}
