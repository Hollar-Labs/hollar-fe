import { X_URL } from "@/lib/links";

export function Traction() {
  return (
    <section
      id="traction"
      className="bg-[radial-gradient(40%_70%_at_15%_50%,rgba(255,79,31,.35),rgba(255,79,31,0)_70%)] bg-[#120A07] px-[max(4vw,16px)] py-[120px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-[72px] gap-y-6">
        <div className="bg-gradient-to-b from-[#FFB27A] to-[#FF9C72] bg-clip-text font-display text-[clamp(128px,17vw,240px)] leading-[.85] font-semibold tracking-[-0.065em] text-transparent">
          60+
        </div>
        <div className="flex-[1_1_420px]">
          <h2 className="max-w-[18ch] text-[clamp(34px,3.8vw,52px)] tracking-[-0.04em]">
            Followers on day one, before a line of product code.
          </h2>
          <p className="mt-4 max-w-[34em] text-[17px] text-mute">
            Our X account,{" "}
            <a href={X_URL} className="text-bone">
              @holllar_
            </a>
            , passed 60 followers on the day it launched. These followers are the first group we
            will onboard, alongside builders reached through Stellar Ambassador Chapters, Superteam
            Thailand, Superteam India and Turbin3.
          </p>
        </div>
      </div>
    </section>
  );
}
