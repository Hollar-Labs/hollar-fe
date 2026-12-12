import { Mark } from "@/components/logo";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { X_URL } from "@/lib/links";

const CHIPS = ["Built on Stellar", "USDC", "Southeast Asia first"];

const DETAILS = [
  ["From", "@acme_studio"],
  ["Held in", "Escrow on Stellar"],
  ["To claim", "Verify X on Hollar"],
  ["XLM needed", "0"],
];

const STAGES = ["Sent", "Held for @sam", "Verified, claimed"];

export function PitchHero() {
  return (
    <section className="relative bg-[radial-gradient(48%_60%_at_76%_50%,rgba(255,79,31,.5),rgba(255,79,31,0)_70%),radial-gradient(36%_40%_at_10%_6%,rgba(255,150,90,.15),rgba(255,150,90,0)_70%)] px-[max(4vw,16px)] pt-5 pb-28">
      <SiteHeader
        links={[
          { href: "/", label: "Home" },
          { href: "#ask", label: "The ask" },
        ]}
        cta={{ href: X_URL, label: "Follow @holllar_" }}
      />
      <div className="mx-auto mt-[72px] flex max-w-[1240px] flex-wrap items-center gap-14">
        <div className="min-w-0 flex-[1_1_540px]">
          <Eyebrow>Instaward pitch</Eyebrow>
          <h1 className="mt-[26px] max-w-[12ch] text-[clamp(52px,6.6vw,96px)] leading-[.95] tracking-[-0.05em]">
            Get paid in dollars to your social handle.
          </h1>
          <p className="mt-[26px] max-w-[32em] text-xl leading-normal text-mute">
            Hollar lets anyone pay you in USDC by your X, Telegram or email handle. The money waits
            in an escrow contract on Stellar until you verify the account through Hollar and claim
            it, with no XLM and no setup.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5 text-[15px] font-semibold">
            {CHIPS.map((c) => (
              <span key={c} className="rounded-full border border-white/12 bg-white/[0.07] px-4 py-2">
                {c}
              </span>
            ))}
            <span className="rounded-full bg-gradient-to-b from-[#FF6A35] to-[#F0420F] px-4 py-2 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35)]">
              Instaward ask: $5,000
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_380px] flex-col items-center">
          <div
            aria-label="Example of a Hollar payment"
            className="w-full max-w-[440px] rounded-[32px] border border-white/16 bg-white/[0.07] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,.16),0_60px_100px_-40px_rgba(0,0,0,.85)] backdrop-blur-[22px]"
          >
            <div className="flex items-center justify-between font-display text-lg font-semibold">
              Payment to @sam on X
              <Mark size={28} />
            </div>
            <div className="mt-6 font-display text-[64px] leading-none font-bold tracking-[-0.045em]">
              $400.00
            </div>
            <div className="mt-1.5 text-sm text-mute-2">USDC on Stellar</div>
            <div className="mt-6 grid grid-cols-[auto_1fr] gap-x-[18px] gap-y-2.5 border-t border-dashed border-white/16 pt-5 text-[15px]">
              {DETAILS.map(([k, v]) => (
                <div key={k} className="contents">
                  <span className="text-mute-2">{k}</span>
                  <b className="text-right font-semibold">{v}</b>
                </div>
              ))}
            </div>
            <div className="mt-[22px] flex gap-2 text-center text-[13px]">
              {STAGES.map((s, i) => (
                <span
                  key={s}
                  className={`flex-1 rounded-xl px-1.5 py-2.5 ${i === 2 ? "bg-gradient-to-b from-[#FF6A35] to-[#F0420F] font-semibold text-white" : "bg-white/[0.06] text-mute-2"}`}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-[18px] text-[13px] text-mute-3">Example with sample names and amounts.</p>
        </div>
      </div>
    </section>
  );
}
