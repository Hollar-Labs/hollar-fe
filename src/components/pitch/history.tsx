import { Section } from "@/components/ui/section";
import { PitchHeading, Source } from "./heading";

const EVENTS = [
  ["For years", "Missing memos lose payments on Stellar", "SDF calls memo-less deposits to exchanges a long-standing issue that leaves users thinking their funds are lost, and asks exchanges to flag memo-required accounts."],
  ["May 2022", "\"Lumen Limbo\" gets a name", "Stellar's community blog describes payments bouncing between two exchanges forever because neither has the right memo."],
  ["2023", "The World Bank counts the online workforce", "It finds 154 million to 435 million online gig workers, with demand rising faster in developing countries than in rich ones."],
  ["Jul 2024", "Thailand opens its doors to nomads", "The Destination Thailand Visa launches for remote workers and freelancers earning from abroad, and draws more than 35,000 applicants in its first year."],
  ["2025", "Southeast Asia nears $100 billion a year from abroad", "Money sent to the region is projected at nearly $100 billion, growing more than 8% a year."],
  ["Aug 2026", "Stellar ships a privacy primitive", "Stellar Private Payments enters developer preview on testnet, giving payments counterparty-level privacy."],
  ["Oct 2026", "Stablecoins reach Thai checkouts", "An app in a government-backed pilot lets foreign visitors in Thailand turn USDT and USDC into baht and pay at PromptPay QR codes."],
  ["Dec 2026", "Hollar", "The missing piece: a way to get those dollars in, starting with nothing but a social handle."],
];

export function History() {
  return (
    <Section id="history" className="bg-bone/[0.035] py-[120px]">
      <PitchHeading
        max="16ch"
        lead="Crypto payments have always started with an address. Meanwhile the people paid online became one of the largest workforces on earth."
      >
        The problem is old. The market around it just exploded.
      </PitchHeading>
      <div className="mt-[60px] flex flex-col border-l-2 border-bone/12">
        {EVENTS.map(([when, title, body], i) => {
          const now = i === EVENTS.length - 1;
          return (
            <div
              key={when}
              className={`relative flex flex-wrap gap-x-6 gap-y-1 pl-8 ${now ? "" : "pb-[34px]"}`}
            >
              <span
                className={`absolute top-1.5 -left-[9px] size-4 rounded-full ${now ? "bg-flare shadow-[0_0_16px_#FF5A24]" : "border-2 border-[#7A6D64] bg-bone/[0.035]"}`}
              />
              <span
                className={`flex-[0_0_130px] font-display text-lg font-semibold ${now ? "text-flare-soft" : "text-mute-2"}`}
              >
                {when}
              </span>
              <div className="flex-[1_1_420px]">
                <h3 className="text-[22px]">{title}</h3>
                <p className="mt-1.5 text-mute">{body}</p>
              </div>
            </div>
          );
        })}
      </div>
      <Source className="mt-7">
        Sources: SDF, Fixing memo-less payments · Stellar Community, Help! I forgot my Stellar memo ·
        World Bank, Working Without Borders · IMI Daily · Mpost · Stellar developer docs · Crowdfund
        Insider.
      </Source>
    </Section>
  );
}
