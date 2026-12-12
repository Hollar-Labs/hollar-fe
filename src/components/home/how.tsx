import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

const icon = {
  fill: "none",
  stroke: "#fff",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const STEPS = [
  {
    title: "Someone pays your handle",
    body: "On Hollar, a client picks the platform, types your handle and pays in USDC from their Stellar wallet. No address to ask for.",
    path: <path d="M5 12h14M13 6l6 6-6 6" />,
  },
  {
    title: "It waits safely for you",
    body: "The money sits in an escrow contract on Stellar, locked to your handle. If nobody claims it in 30 days, it goes back to the sender.",
    path: (
      <>
        <rect x="4" y="10" width="16" height="10" rx="3" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
  },
  {
    title: "Verify, then claim",
    body: "Verify the account through Hollar, with X, Telegram or an email code, and the funds move to your wallet. Hollar covers the XLM reserve, so there's no setup.",
    path: <path d="M5 13l4 4L19 7" />,
  },
];

export function How() {
  return (
    <Section id="how" className="bg-gradient-to-b from-night to-night-2">
      <h2 className="max-w-[14ch] text-[clamp(40px,5vw,72px)] tracking-[-0.045em]">
        Three steps. No wallet address anywhere.
      </h2>
      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
        {STEPS.map((s) => (
          <Card key={s.title} className="gap-4 rounded-[32px] p-8">
            <span className="flex size-14 items-center justify-center rounded-[18px] bg-[linear-gradient(160deg,#FF7A45,#E2360A)] shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_14px_30px_-12px_rgba(255,79,31,.8)]">
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" {...icon}>
                {s.path}
              </svg>
            </span>
            <h3 className="text-[25px]">{s.title}</h3>
            <p className="text-mute">{s.body}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
