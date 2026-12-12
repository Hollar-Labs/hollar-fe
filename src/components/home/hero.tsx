import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui/button";
import { X_URL } from "@/lib/links";
import { LeftCards, RightCards } from "./hero-cards";
import { PayWidget } from "./pay-widget";
import { PhoneMock } from "./phone-mock";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-[max(4vw,16px)] pt-5 pb-24">
      <div aria-hidden="true" className="absolute -top-[20%] -left-[10%] h-[90%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(255,79,31,.42),rgba(255,79,31,0)_65%)]" />
      <div aria-hidden="true" className="absolute top-[10%] -right-[12%] h-[80%] w-[60%] rounded-full bg-[radial-gradient(circle,rgba(255,150,90,.16),rgba(255,150,90,0)_65%)]" />
      <div aria-hidden="true" className="absolute -bottom-[30%] left-[30%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(circle,rgba(255,79,31,.24),rgba(255,120,60,0)_65%)]" />

      <SiteHeader
        narrow
        links={[
          { href: "#handles", label: "Handles" },
          { href: "#how", label: "How it works" },
          { href: "/pitch", label: "Pitch" },
        ]}
        cta={{ href: X_URL, label: "Get early access" }}
      />

      <div className="relative mx-auto mt-[88px] flex max-w-[1180px] flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-bone/14 bg-bone/[0.06] py-1.5 pr-3.5 pl-1.5 text-sm font-medium text-[#E9DED5] shadow-[0_6px_20px_-12px_rgba(0,0,0,.55)]">
          <span className="rounded-full bg-[linear-gradient(160deg,#FF7A45,#E2360A)] px-2.5 py-[3px] text-xs text-ember">
            New
          </span>
          Get paid by your social handle, on Stellar
        </div>
        <h1 className="mt-7 max-w-[12ch] text-[clamp(52px,7.6vw,112px)] leading-[.96] tracking-[-0.06em]">
          Your handle is your dollar account.
        </h1>
        <p className="mt-[26px] max-w-[34em] text-xl leading-normal text-mute">
          Anyone can pay you in USDC by the handle you already use. Verify the account on Hollar to
          claim it. No wallet address, no XLM, no setup.
        </p>

        <PayWidget />
        <p className="mt-3 text-[13px] text-mute-2">
          X at launch. Telegram and email next, then GitHub and Discord.
        </p>
        <div className="mt-[30px] flex flex-wrap justify-center gap-3">
          <ButtonLink href={X_URL}>Get early access</ButtonLink>
          <ButtonLink href="/pitch" variant="glass">
            Read the pitch
          </ButtonLink>
        </div>

        <div className="mt-20 flex w-full flex-wrap items-center justify-center gap-7">
          <LeftCards />
          <PhoneMock />
          <RightCards />
        </div>
        <p className="mt-[18px] text-[13px] text-mute-2">
          Animated illustration with sample people, names and amounts.
        </p>
      </div>
    </section>
  );
}
