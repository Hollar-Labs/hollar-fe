import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { X_URL } from "@/lib/links";
import { PayWidget } from "./pay-widget";
import { PhoneMock } from "./phone-mock";

export function Hero() {
  return (
    <section className="relative bg-[radial-gradient(52%_58%_at_74%_46%,rgba(255,79,31,.55),rgba(255,79,31,0)_70%),radial-gradient(36%_40%_at_12%_8%,rgba(255,150,90,.16),rgba(255,150,90,0)_70%),radial-gradient(70%_50%_at_50%_110%,rgba(255,79,31,.22),rgba(255,79,31,0)_70%)] px-[max(4vw,16px)] pt-5 pb-[120px]">
      <SiteHeader
        links={[
          { href: "#handles", label: "Handles" },
          { href: "#how", label: "How it works" },
          { href: "/pitch", label: "Pitch" },
        ]}
        cta={{ href: X_URL, label: "Get early access" }}
      />

      <div className="mx-auto mt-[72px] flex max-w-[1240px] flex-wrap items-center gap-14">
        <div className="min-w-0 flex-[1_1_500px]">
          <Eyebrow>Building on Stellar</Eyebrow>
          <h1 className="mt-[26px] max-w-[11ch] text-[clamp(52px,7vw,104px)] leading-[.95] tracking-[-0.05em]">
            Your handle is your dollar account.
          </h1>
          <p className="mt-[26px] max-w-[30em] text-xl leading-normal text-mute">
            Get paid in USDC by anyone, anywhere, at the handle you already use. No wallet address,
            no XLM, no setup. Claim it with one sign-in.
          </p>

          <PayWidget />
          <p className="mt-3 text-[13px] text-mute-3">
            X at launch. Telegram and email next, then GitHub and Discord.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={X_URL}>Get early access</ButtonLink>
            <ButtonLink href="/pitch" variant="glass">
              Read the pitch
            </ButtonLink>
          </div>
        </div>

        <div className="min-w-0 flex-[1_1_420px]">
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}
