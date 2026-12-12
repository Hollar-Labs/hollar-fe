import { Section } from "@/components/ui/section";

const SMALL = [
  { title: "Paid before you join", body: "Anyone can pay a handle that isn't on Hollar yet. Every payment is an invitation." },
  { tag: "Coming next", title: "Private by design", body: "A private mode on Stellar Private Payments, so a public handle doesn't expose your income." },
  { tag: "Coming next", title: "Cash out locally", body: "Move dollars to local money through Stellar anchors in Southeast Asia." },
];

export function Features() {
  return (
    <Section narrow className="border-t border-bone/8 bg-bone/4">
      <h2 className="max-w-[14ch] text-[clamp(40px,5vw,72px)] tracking-[-0.055em]">
        Built for people paid from across the world.
      </h2>
      <p className="mt-[22px] max-w-[36em] text-[19px] text-mute">
        Freelancers, developers, designers, creators, bounty hunters and digital nomads. Starting in
        Southeast Asia.
      </p>

      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-4">
        <div className="flex flex-col gap-3 rounded-[32px] bg-[linear-gradient(160deg,#FF7A45,#E2360A)] p-10 text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.3)]">
          <span className="text-[104px] leading-none font-semibold tracking-[-0.07em]">0</span>
          <h3 className="text-[26px]">characters to get wrong</h3>
          <p className="text-ember/74">
            Your handle replaces a 56-character address and the memo exchanges ask for. Nothing to
            copy, nothing to lose.
          </p>
        </div>
        <div className="flex flex-col gap-3 rounded-[32px] bg-bone/5 p-10">
          <span className="text-[104px] leading-none font-semibold tracking-[-0.07em] text-[#7BE0A0]">
            0 XLM
          </span>
          <h3 className="text-[26px]">needed to get paid</h3>
          <p className="text-mute">
            Hollar sponsors your Stellar account and its USDC trustline, so you can receive before
            you&apos;ve bought a single token.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {SMALL.map((c) => (
          <div key={c.title} className="flex flex-col gap-3 rounded-[32px] bg-bone/5 p-8">
            {c.tag && (
              <span className="self-start rounded-full bg-flare/16 px-2.5 py-1 text-xs font-medium text-[#E2360A]">
                {c.tag}
              </span>
            )}
            <h3 className="text-[23px]">{c.title}</h3>
            <p className="text-mute">{c.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
