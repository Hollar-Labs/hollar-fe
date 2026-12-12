import { Mark } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { X_URL } from "@/lib/links";

export function Cta() {
  return (
    <section className="px-[max(4vw,16px)] pt-6 pb-[120px]">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[44px] bg-[linear-gradient(160deg,#FF7A45,#E2360A)] px-10 py-[104px] text-center text-ember">
        <div
          aria-hidden="true"
          className="absolute -top-[40%] left-[10%] h-[110%] w-[80%] rounded-full bg-[radial-gradient(circle,rgba(255,214,180,.55),rgba(255,214,180,0)_62%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-[10%] -bottom-1/2 h-full w-[60%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.2),rgba(255,255,255,0)_62%)]"
        />
        <div className="relative flex flex-col items-center">
          <Mark size={64} solid="#1A0B04" />
          <h2 className="mt-7 max-w-[13ch] text-[clamp(40px,5.4vw,80px)] tracking-[-0.06em]">
            Claim your handle before someone pays it.
          </h2>
          <p className="mt-[22px] max-w-[32em] text-[19px] text-ember/76">
            Hollar is in development. Follow along on X for early access, and be among the first
            handles paid on Stellar.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={X_URL} size="xl">
              Follow @holllar_
            </ButtonLink>
            <ButtonLink href="/pitch" variant="glass-on-flare" size="xl">
              Read the pitch
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
