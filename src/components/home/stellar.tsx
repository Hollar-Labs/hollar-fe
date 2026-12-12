import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

const FLOW = [
  { label: "Pay", title: "@sam on X", sub: "Sender pays USDC on Hollar" },
  { label: "Hold", title: "Escrow on Stellar", sub: "Locked to the handle" },
  { label: "Verify", title: "Sam proves it's him", sub: "Signs in with X on Hollar" },
  { label: "Claim", title: "In Sam's wallet", sub: "USDC, no XLM needed", last: true },
];

const BLOCKS = [
  { title: "Escrow contract", body: "A Soroban contract holds each payment for its handle until the owner verifies, or refunds it." },
  { title: "USDC on Stellar", body: "Dollars that settle in seconds for a fraction of a cent." },
  { title: "Sponsored reserves", body: "Lets Hollar fund a new user's account so they never touch XLM." },
  { title: "Anchors and privacy", body: "Local cash-out through anchors, and private payments through Stellar Private Payments." },
];

export function Stellar() {
  return (
    <Section
      id="stellar"
      className="bg-[radial-gradient(40%_50%_at_50%_55%,rgba(255,79,31,.28),rgba(255,79,31,0)_70%)]"
      innerClassName="flex flex-col items-center text-center"
    >
      <h2 className="max-w-[15ch] text-[clamp(40px,5vw,72px)] tracking-[-0.045em]">
        Built on Stellar. Settled in seconds.
      </h2>
      <p className="mt-[22px] max-w-[34em] text-[19px] text-mute">
        Every payment is real USDC on Stellar from the moment it is sent. Hollar only checks who
        owns the handle.
      </p>

      <div
        aria-label="How a Hollar payment moves"
        className="mt-[72px] mb-20 flex w-full flex-wrap items-stretch gap-3"
      >
        {FLOW.map((f, i) => (
          <div key={f.label} className="contents">
            {i > 0 && (
              <div aria-hidden="true" className="flex flex-none items-center text-[26px] text-flare">
                &#8594;
              </div>
            )}
            <Card
              tone={f.last ? "solid" : "glass-strong"}
              className={`flex-[1_1_200px] gap-1.5 rounded-3xl p-[22px] text-left ${f.last ? "shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_20px_50px_-20px_rgba(255,79,31,.8)]" : ""}`}
            >
              <span className={`text-[13px] font-semibold ${f.last ? "text-ember-2" : "text-flare-soft"}`}>
                {f.label}
              </span>
              <b className="font-display text-[22px] font-semibold tracking-[-0.02em]">{f.title}</b>
              <span className={`text-sm ${f.last ? "text-ember-2" : "text-mute-2"}`}>{f.sub}</span>
            </Card>
          </div>
        ))}
      </div>

      <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-4 text-left">
        {BLOCKS.map((b) => (
          <Card key={b.title} className="gap-2 rounded-3xl p-6">
            <h3 className="text-xl">{b.title}</h3>
            <p className="text-[15px] text-mute">{b.body}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
