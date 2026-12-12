import { Avatar, FACES, type Platform } from "@/components/avatar";
import { Section } from "@/components/ui/section";

const HANDLES: {
  name: string;
  tag: string;
  body: string;
  platforms: Platform[];
  featured?: boolean;
}[] = [
  {
    name: "X",
    tag: "At launch",
    body: "Anyone can pay @sam on X. Sam signs in with X on Hollar to claim it.",
    platforms: ["x"],
    featured: true,
  },
  {
    name: "Telegram",
    tag: "Next",
    body: "Get paid by communities and clients who only know your Telegram name. Verify with Telegram to claim.",
    platforms: ["telegram"],
  },
  {
    name: "Email",
    tag: "Next",
    body: "For people with no social account at all. Verify with a one-time code to claim.",
    platforms: ["email"],
  },
  {
    name: "GitHub and Discord",
    tag: "Later",
    body: "Bounties paid to the username on the commit, and DAO payouts to the name in the server.",
    platforms: ["github", "discord"],
  },
];

export function Handles() {
  return (
    <Section id="handles" narrow className="border-t border-bone/8 bg-[#120A07]">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <h2 className="max-w-[12ch] text-[clamp(40px,5vw,72px)] tracking-[-0.055em]">
          One account. Every handle you have.
        </h2>
        <p className="flex-[0_1_440px] text-[19px] text-mute">
          Clients pay you wherever they know you. Every handle you verify points to the same Hollar
          account, so all your income lands in one place.
        </p>
      </div>
      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
        {HANDLES.map((h) => (
          <div
            key={h.name}
            className={`flex min-h-[230px] flex-col gap-4 rounded-[28px] p-7 ${h.featured ? "bg-[linear-gradient(160deg,#FF7A45,#E2360A)] text-ember" : "bg-bone/5"}`}
          >
            <div className="flex items-center gap-2">
              {h.platforms.map((p) => (
                <Avatar key={p} face={FACES.sam} platform={p} size={52} />
              ))}
              <span
                className={`ml-auto rounded-full px-2.5 py-1 text-xs font-medium ${h.featured ? "bg-bone text-[#120A06]" : "border border-bone/12 bg-bone/4 text-[#E9DED5]"}`}
              >
                {h.tag}
              </span>
            </div>
            <h3 className="text-[28px]">{h.name}</h3>
            <p className={`text-[15px] ${h.featured ? "text-ember/76" : "text-mute"}`}>{h.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
