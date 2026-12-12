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
      narrow
      className="relative overflow-hidden"
      innerClassName="relative flex flex-col items-center text-center"
    >
      <div
        aria-hidden="true"
        className="absolute top-[20%] left-[20%] h-[80%] w-[60%] rounded-full bg-[radial-gradient(circle,rgba(255,79,31,.26),rgba(255,79,31,0)_65%)]"
      />
      <h2 className="relative max-w-[14ch] text-[clamp(40px,5vw,72px)] tracking-[-0.055em]">
        Built on Stellar. Settled in seconds.
      </h2>
      <p className="relative mt-[22px] max-w-[34em] text-[19px] text-mute">
        Every payment is real USDC on Stellar from the moment it is sent. Hollar only checks who
        owns the handle.
      </p>

      <div
        aria-label="How a Hollar payment moves"
        className="relative mt-16 mb-[72px] flex w-full flex-wrap items-stretch gap-3 text-left"
      >
        {FLOW.map((f, i) => (
          <div key={f.label} className="contents">
            {i > 0 && (
              <div aria-hidden="true" className="flex flex-none items-center text-2xl text-flare-soft">
                &#8594;
              </div>
            )}
            <div
              className={`flex flex-[1_1_200px] flex-col gap-1.5 rounded-3xl p-[22px] ${f.last ? "bg-[linear-gradient(160deg,#FF7A45,#E2360A)] text-ember shadow-[0_24px_50px_-24px_rgba(0,0,0,.6)]" : "border border-bone/14 bg-bone/[0.06] shadow-[0_20px_50px_-30px_rgba(0,0,0,.6)] backdrop-blur-[20px]"}`}
            >
              <span className={`text-[13px] font-medium ${f.last ? "text-[#3A1406]" : "text-flare-soft"}`}>
                {f.label}
              </span>
              <b className="text-[22px] font-semibold tracking-[-0.03em]">{f.title}</b>
              <span className={`text-sm ${f.last ? "text-ember/76" : "text-mute-2"}`}>{f.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative grid w-full grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-4 text-left">
        {BLOCKS.map((b) => (
          <div key={b.title} className="flex flex-col gap-2 rounded-3xl border border-bone/8 bg-bone/4 p-6">
            <h3 className="text-xl">{b.title}</h3>
            <p className="text-[15px] text-mute">{b.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
