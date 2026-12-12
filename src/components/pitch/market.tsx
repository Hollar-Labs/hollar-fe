import { GradientText } from "@/components/ui/gradient-text";
import { Section } from "@/components/ui/section";
import { PitchHeading, Source } from "./heading";

const BIG = "font-display text-[clamp(36px,4.6vw,60px)] leading-[1.05] font-semibold tracking-[-0.04em]";
const STAT = "font-display text-[clamp(40px,4.6vw,60px)] leading-none font-semibold tracking-[-0.04em]";
const LABEL = "flex-[0_0_100px] font-display text-2xl font-semibold";

const STATS = [
  ["40M to 80M", "Digital nomads worldwide, by MBO Partners and Nomads.com estimates."],
  ["About $787B", "What digital nomads spend each year, according to one global study by A Brother Abroad."],
  ["35,000+", "Applicants for Thailand's nomad visa in its first year, making the region a nomad hub."],
];

export function Market() {
  return (
    <Section id="market" className="py-[120px]">
      <PitchHeading
        max="16ch"
        lead="We start with the people Hollar fixes the most for: online workers and digital nomads paid in dollars from abroad, beginning in Southeast Asia."
      >
        Hundreds of millions earn online. Most get paid the hard way.
      </PitchHeading>

      <div aria-label="Market size, not to scale" className="mt-[60px] flex flex-col items-center gap-3.5">
        <div className="flex w-full flex-wrap items-center gap-x-8 gap-y-3 rounded-[32px] border border-bone/12 bg-bone/[0.035] p-9 shadow-[0_20px_50px_-34px_rgba(0,0,0,.45)]">
          <span className={`${LABEL} text-mute-2`}>TAM</span>
          <div className="flex-[1_1_360px]">
            <div className={BIG}>154M to 435M people</div>
            <p className="mt-2 text-mute">
              Online gig workers worldwide, up to 12% of the global labour force (World Bank, 2023).
            </p>
          </div>
        </div>
        <div className="flex w-[86%] max-w-full flex-wrap items-center gap-x-8 gap-y-3 rounded-[32px] bg-[linear-gradient(160deg,#FF7A45,#E2360A)] p-9 text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_30px_70px_-30px_rgba(255,79,31,.45)]">
          <span className={LABEL}>SAM</span>
          <div className="flex-[1_1_320px]">
            <div className={BIG}>About $100B a year</div>
            <p className="mt-2 text-ember-2">
              Money sent to Southeast Asia from abroad, projected for 2025 and growing more than 8% a
              year: the dollar flow Hollar can carry.
            </p>
          </div>
        </div>
        <div className="flex w-[64%] max-w-full flex-wrap items-center gap-x-8 gap-y-3 rounded-[32px] border border-[rgba(255,79,31,.22)] bg-flare/8 p-9">
          <span className={`${LABEL} text-flare-soft`}>SOM</span>
          <div className="flex-[1_1_280px]">
            <div className={`${BIG} text-flare-soft`}>10,000 handles</div>
            <p className="mt-2 text-mute">
              Our target for the first 12 months across Thailand, Indonesia, the Philippines and
              Vietnam, starting with 25 in the 15-day build.
            </p>
          </div>
        </div>
      </div>
      <Source className="mt-3.5 text-center">
        Bands are not to scale. TAM counts people and SAM counts money. SOM is our own target, not
        market data.
      </Source>

      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8 border-t border-bone/10 pt-8">
        {STATS.map(([n, t]) => (
          <div key={n}>
            <div className={STAT}>{n}</div>
            <p className="mt-2.5 text-mute">{t}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-[32px] border border-bone/10 bg-[radial-gradient(60%_120%_at_90%_50%,rgba(255,79,31,.3),rgba(255,79,31,0)_70%)] bg-bone/[0.04] p-10">
        <div className="flex-[1_1_420px]">
          <h3 className="text-[30px]">Nomads alone are a billion-dollar opportunity</h3>
          <p className="mt-2.5 text-[17px] text-mute">
            If just 1% of what digital nomads spend each year moved through Hollar, that would be
            nearly $8 billion in payments a year.
          </p>
        </div>
        <div className="font-display text-[clamp(60px,7.4vw,104px)] leading-none font-semibold tracking-[-0.05em]">
          <GradientText>~$7.9B</GradientText>
        </div>
      </div>
      <Source>
        Sources: World Bank · Mpost · Makerstations, digital nomad statistics · IMI Daily. The $787B
        figure is from one independent study, not official data.
      </Source>
    </Section>
  );
}
