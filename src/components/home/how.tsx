import { Section } from "@/components/ui/section";

const STEPS = [
  {
    title: "Someone pays your handle",
    body: "On Hollar, a client picks the platform, types your handle and pays in USDC from their Stellar wallet. No address to ask for.",
    tint: "bg-flare/16",
    stroke: "#FF9C72",
    width: 2.2,
    path: <path d="M5 12h14M13 6l6 6-6 6" />,
  },
  {
    title: "It waits safely for you",
    body: "The money sits in an escrow contract on Stellar, locked to your handle. If nobody claims it in 30 days, it goes back to the sender.",
    tint: "bg-flare/16",
    stroke: "#FF9C72",
    width: 2.2,
    path: (
      <>
        <rect x="4" y="10" width="16" height="10" rx="3" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
  },
  {
    title: "Verify, then claim",
    body: "Verify the account through Hollar, with X, Telegram or an email code, and the funds move to your wallet. Hollar covers the XLM reserve.",
    tint: "bg-[rgba(123,224,160,.14)]",
    stroke: "#7BE0A0",
    width: 2.4,
    path: <path d="M5 13l4 4L19 7" />,
  },
];

export function How() {
  return (
    <Section id="how" narrow>
      <h2 className="max-w-[13ch] text-[clamp(40px,5vw,72px)] tracking-[-0.055em]">
        Pay a handle. Verify to claim.
      </h2>
      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
        {STEPS.map((s) => (
          <div
            key={s.title}
            className="flex flex-col gap-4 rounded-[32px] border border-bone/8 bg-bone/4 p-8 shadow-[0_20px_50px_-34px_rgba(0,0,0,.55)]"
          >
            <span className={`flex size-[52px] items-center justify-center rounded-2xl ${s.tint}`}>
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke={s.stroke}
                strokeWidth={s.width}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {s.path}
              </svg>
            </span>
            <h3 className="text-[25px]">{s.title}</h3>
            <p className="text-mute">{s.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
