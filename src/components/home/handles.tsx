import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";

const HANDLES = [
  {
    tag: "At launch",
    name: "X",
    body: (
      <>
        Anyone can pay <b className="text-bone">@sam</b> on X. Sam verifies his X account on Hollar
        to claim it.
      </>
    ),
    cta: "Verify with X to claim",
    featured: true,
  },
  {
    tag: "Next",
    name: "Telegram",
    body: "Get paid by communities, groups and clients who only know your Telegram name.",
    cta: "Verify with Telegram to claim",
  },
  {
    tag: "Next",
    name: "Email",
    body: "For clients who would rather type an email than anything else. Works for people with no social account at all.",
    cta: "Verify with a one-time code to claim",
  },
  {
    tag: "Later",
    name: "GitHub and Discord",
    body: "Bounties paid to the username on the commit, and DAO payouts to the name in the server.",
    cta: "Verify with the platform to claim",
  },
];

export function Handles() {
  return (
    <Section id="handles">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <h2 className="max-w-[13ch] text-[clamp(40px,5vw,72px)] tracking-[-0.045em]">
          One account. Every handle you have.
        </h2>
        <p className="flex-[0_1_440px] text-[19px] text-mute">
          Clients pay you wherever they know you. Every handle you link points to the same Hollar
          account, so all your income lands in one place.
        </p>
      </div>
      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
        {HANDLES.map((h) => (
          <Card
            key={h.name}
            tone={h.featured ? "flare" : "glass"}
            className="min-h-[210px] gap-3.5 rounded-[28px] p-7"
          >
            <Tag tone={h.featured ? "flare" : "glass"}>{h.tag}</Tag>
            <h3 className="text-[30px]">{h.name}</h3>
            <p className={`text-[15px] ${h.featured ? "text-[#D9CBC0]" : "text-mute"}`}>{h.body}</p>
            <p
              className={`mt-auto font-display text-[15px] font-semibold ${h.featured ? "text-[#FFB08A]" : "text-[#D9CBC0]"}`}
            >
              {h.cta}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
