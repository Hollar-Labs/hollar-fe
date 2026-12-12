import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { PitchHeading } from "./heading";

const STEPS = [
  ["Pick", "On Hollar, the sender chooses a platform and types a handle: @sam on X."],
  ["Pay", "They pay USDC from any Stellar wallet, connected through Stellar Wallets Kit."],
  ["Hold", "A Soroban escrow contract locks the payment to that platform and handle."],
  ["Verify", "Sam signs in with X on Hollar, or Telegram, or an email code. Hollar approves the claim."],
  ["Claim", "The USDC moves to Sam's wallet, or to a new account Hollar sponsors for him."],
];

const POINTS = [
  ["Every handle, one account", "X at launch, then Telegram and email, then GitHub and Discord. Each linked handle pays into the same account."],
  ["Zero setup for the person being paid", "No seed phrase to start, no XLM to buy, no address to share. Existing wallets connect through Stellar Wallets Kit."],
  ["Funds live in a contract, not with us", "Only a verified claim or the 30-day refund can move a payment. Every pending payment is listed publicly."],
  ["Private next", "A private mode on Stellar Private Payments, so a public handle no longer means public income."],
];

export function Solution() {
  return (
    <Section id="solution" className="bg-night-2 py-[120px]">
      <PitchHeading
        max="16ch"
        lead="Anyone can pay you through the social account they already know you by. You prove it's yours on Hollar, and the money is released to you."
      >
        Pay a handle. Verify to claim. That&apos;s the whole product.
      </PitchHeading>

      <div className="mt-[60px] grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-3">
        {STEPS.map(([k, v], i) => {
          const last = i === STEPS.length - 1;
          return (
            <Card
              key={k}
              tone={last ? "solid" : "glass-strong"}
              className="gap-2 rounded-3xl bg-white/5 p-6"
            >
              <b className={`font-display text-base font-bold ${last ? "" : "text-flare-soft"}`}>{k}</b>
              <p className={`text-[15px] ${last ? "" : "text-mute"}`}>{v}</p>
            </Card>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-3 text-[15px] text-mute">
        <Card tone="dashed" className="rounded-3xl px-6 py-5">
          <span>
            <b className="text-bone">Already verified:</b> later payments to that handle go straight
            to Sam&apos;s wallet.
          </span>
        </Card>
        <Card tone="dashed" className="rounded-3xl px-6 py-5">
          <span>
            <b className="text-bone">Never claimed:</b> the contract refunds the sender after 30
            days.
          </span>
        </Card>
      </div>

      <div className="mt-[60px] grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-12 gap-y-7">
        {POINTS.map(([t, b]) => (
          <div key={t} className="border-t border-white/12 pt-[18px]">
            <h3 className="text-[22px]">{t}</h3>
            <p className="mt-1.5 text-mute">{b}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
