import { Section } from "@/components/ui/section";
import { PitchHeading } from "./heading";

const WINS = ["Two-time ETHGlobal winner", "Core DAO Game Jam winner", "MagicBlock Solana Blitz v10 winner"];
const ALUM = ["Arcium Fellowship alumnus", "Turbin3", "Stellar Kasol Buildstation"];

export function Team() {
  return (
    <Section id="team" className="bg-bone/[0.035] py-[120px]">
      <PitchHeading max="15ch">Built by a founder who ships and wins.</PitchHeading>
      <div className="mt-[60px] flex flex-wrap items-start gap-x-14 gap-y-8">
        <div
          aria-hidden="true"
          className="flex size-40 items-center justify-center rounded-[44px] bg-[linear-gradient(160deg,#FF6A35,#E2360A)] font-display text-[72px] font-semibold text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_30px_60px_-24px_rgba(255,79,31,.7)]"
        >
          S
        </div>
        <div className="flex-[1_1_420px]">
          <h3 className="text-4xl">Sam</h3>
          <p className="mt-2 text-mute">
            Founder and lead developer · Stellar ambassador ·{" "}
            <a href="https://github.com/ifeelsam" className="text-bone">
              github.com/ifeelsam
            </a>
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 text-[15px] font-semibold">
            {WINS.map((w) => (
              <span key={w} className="rounded-full bg-bone px-4 py-2.5 text-night">
                {w}
              </span>
            ))}
            {ALUM.map((a) => (
              <span key={a} className="rounded-full border border-bone/14 bg-bone/[0.07] px-4 py-2.5">
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
