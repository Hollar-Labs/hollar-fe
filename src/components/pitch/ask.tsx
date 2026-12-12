import { Mark } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { X_URL } from "@/lib/links";

export function Ask() {
  return (
    <section id="ask" className="bg-bone/[0.035] px-[max(4vw,16px)] pt-6 pb-[120px]">
      <div className="relative mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-[72px] gap-y-8 overflow-hidden rounded-[44px] bg-[radial-gradient(60%_90%_at_80%_0%,#FF8A55,#FF4F1F_45%,#C92E07)] p-[clamp(48px,7vw,104px)] text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_40px_100px_-40px_rgba(0,0,0,.7)]">
        <div className="flex-[1.3_1_460px]">
          <h2 className="max-w-[15ch] text-[clamp(40px,4.8vw,68px)] tracking-[-0.045em]">
            Hollar is being built right now.
          </h2>
          <p className="mt-5 max-w-[32em] text-[19px] text-ember/76">
            In 15 days, anyone will be able to pay an X handle on Stellar mainnet and its owner will
            claim it with a sign-in. Telegram, email, privacy and local cash-out come next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={X_URL} size="xl">
              Follow @holllar_
            </ButtonLink>
            <ButtonLink href="/" variant="glass-on-flare" size="xl">
              See the home page
            </ButtonLink>
          </div>
        </div>
        <div className="flex flex-[0_1_auto] justify-center">
          <Mark size={180} solid="#1A0B04" />
        </div>
      </div>
    </section>
  );
}
