import { Mark } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { X_URL } from "@/lib/links";

export function Cta() {
  return (
    <section className="px-[max(4vw,16px)] pt-5 pb-[120px]">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[44px] bg-[radial-gradient(60%_80%_at_50%_0%,#FF8A55,#FF4F1F_45%,#C92E07)] px-10 py-24 text-center text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.4),0_40px_100px_-40px_rgba(255,79,31,.7)]">
        <div className="mb-7 flex justify-center">
          <Mark size={64} solid="#1A0B04" />
        </div>
        <h2 className="mx-auto max-w-[13ch] text-[clamp(40px,5.4vw,80px)] tracking-[-0.05em]">
          Claim your handle before someone pays it.
        </h2>
        <p className="mx-auto mt-[22px] max-w-[32em] text-[19px] text-ember-2">
          Hollar is in development. Follow along on X for early access, and be among the first
          handles paid on Stellar.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href={X_URL} variant="dark" size="xl">
            Follow @holllar_
          </ButtonLink>
          <ButtonLink href="/pitch" variant="glass-on-flare" size="xl">
            Read the pitch
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
