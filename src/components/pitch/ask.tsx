import { ButtonLink } from "@/components/ui/button";
import { X_URL } from "@/lib/links";

export function Ask() {
  return (
    <section id="ask" className="bg-night-2 px-[max(4vw,16px)] pt-6 pb-[120px]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-[72px] gap-y-8 rounded-[44px] bg-[radial-gradient(60%_90%_at_80%_0%,#FF8A55,#FF4F1F_45%,#C92E07)] p-[clamp(40px,6vw,88px)] text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.4),0_40px_100px_-40px_rgba(255,79,31,.7)]">
        <div className="flex-[1.2_1_460px]">
          <h2 className="max-w-[15ch] text-[clamp(40px,4.8vw,68px)] tracking-[-0.045em]">
            The ask: a $5,000 Instaward for a 15-day build.
          </h2>
          <p className="mt-5 max-w-[32em] text-[19px] text-ember-2">
            It takes Hollar from a following on X to live handle payments on Stellar mainnet, with
            25 real users and an open-source escrow contract. Follow-ons add Telegram, email,
            privacy and local cash-out, and SCF Build funds cards and merchants.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={X_URL} variant="dark" size="xl">
              Follow @holllar_
            </ButtonLink>
            <ButtonLink href="/" variant="glass-on-flare" size="xl">
              See the home page
            </ButtonLink>
          </div>
        </div>
        <div className="font-display text-[clamp(80px,11vw,160px)] leading-[.9] font-bold tracking-[-0.06em]">
          $5,000
        </div>
      </div>
    </section>
  );
}
