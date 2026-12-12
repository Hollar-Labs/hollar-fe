import { Mark } from "@/components/logo";

// Animation classes are written out in full so Tailwind can see them.
const TOASTS = [
  { amount: "$400.00", from: "@acme_studio on X", loop: "loop-t1" },
  { amount: "$120.00", from: "@mia on Telegram", loop: "loop-t2" },
  { amount: "$750.00", from: "@dao_grants on Discord", loop: "loop-t3" },
];

const BALANCES = [
  { text: "$850.00", loop: "loop-b0 opacity-0" },
  { text: "$1,250.00", loop: "loop-b1 opacity-0" },
  { text: "$1,370.00", loop: "loop-b2 opacity-0" },
  { text: "$2,120.00", loop: "loop-b3" },
];

const ROWS = [
  { name: "@dao_grants", via: "Discord", amount: "+$750.00", initial: "D", bg: "#5865F2", loop: "loop-r3" },
  { name: "@mia", via: "Telegram", amount: "+$120.00", initial: "M", bg: "#2A9FD8", loop: "loop-r2" },
  { name: "@acme_studio", via: "X", amount: "+$400.00", initial: "A", bg: "#3B3530", loop: "loop-r1" },
  { name: "@lena_dev", via: "GitHub", amount: "+$500.00", initial: "L", bg: "#6E5BA8" },
  { name: "@studio_nine", via: "X", amount: "+$350.00", initial: "N", bg: "#3B3530" },
];

const CHIPS = ["X @sam", "Telegram @sam", "Discord sam"];

function Row({ r }: { r: (typeof ROWS)[number] }) {
  return (
    <div className="flex items-center gap-2.5 py-2.5">
      <span
        className="flex size-[34px] flex-none items-center justify-center rounded-full text-xs font-semibold"
        style={{ background: r.bg }}
      >
        {r.initial}
      </span>
      <div className="flex-1 leading-[1.3]">
        {r.name}
        <div className="text-xs text-mute-2">via {r.via}</div>
      </div>
      <b className="font-semibold text-[#7BE0A0]">{r.amount}</b>
    </div>
  );
}

export function PhoneMock() {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-[680px] w-full max-w-[500px] items-center justify-center">
        <div className="absolute size-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,90,36,.5),rgba(255,90,36,0)_68%)]" />
        <div className="relative h-[640px] w-[312px] rounded-[54px] bg-[linear-gradient(150deg,#6B5F57,#1A1512_35%,#0A0706_60%,#4A403A)] p-[3px] shadow-[0_60px_120px_-40px_rgba(0,0,0,.9),0_0_0_1px_rgba(255,255,255,.06)]">
          <div className="h-full rounded-[51px] bg-[#050302] p-2.5">
            <div className="relative flex h-full flex-col gap-3.5 overflow-hidden rounded-[42px] bg-gradient-to-b from-[#1A110D] to-[#0E0907_60%] px-[18px] pt-[58px] pb-[18px] text-bone">
              <div className="absolute top-3 left-1/2 -ml-[46px] h-7 w-[92px] rounded-[20px] bg-black" />

              {TOASTS.map((t) => (
                <div
                  key={t.amount}
                  className={`${t.loop} absolute top-[50px] right-3 left-3 z-[3] flex items-center gap-3 rounded-[20px] border border-white/12 bg-[#241A15] px-3.5 py-3 opacity-0 shadow-[0_20px_40px_-14px_rgba(0,0,0,.9)]`}
                >
                  <span className="flex size-9 flex-none items-center justify-center rounded-xl bg-[#120A06]">
                    <Mark size={22} />
                  </span>
                  <div className="text-sm leading-[1.3]">
                    <b className="font-semibold">You got {t.amount}</b>
                    <div className="text-xs text-mute-2">from {t.from}</div>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-display text-lg font-bold tracking-[-0.03em]">
                  <Mark size={20} />
                  hollar
                </span>
                <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8A55] to-[#E2360A] text-[13px] font-semibold text-white">
                  S
                </span>
              </div>

              <div>
                <div className="text-[13px] text-mute-2">Balance</div>
                <div className="relative mt-0.5 h-[50px] font-display text-[44px] leading-[50px] font-semibold tracking-[-0.035em]">
                  {BALANCES.map((b) => (
                    <span key={b.text} className={`${b.loop} absolute top-0 left-0`}>
                      {b.text}
                    </span>
                  ))}
                </div>
                <div className="text-[13px] text-mute-2">USDC on Stellar</div>
              </div>

              <div className="flex flex-wrap gap-1.5 text-xs font-medium">
                {CHIPS.map((c) => (
                  <span key={c} className="rounded-full border border-white/10 bg-white/[0.07] px-2.5 py-1.5">
                    {c}
                  </span>
                ))}
              </div>

              <div className="mt-0.5 text-[13px] text-mute-2">Activity</div>
              <div className="flex flex-col text-sm">
                {ROWS.map((r) => (
                  <div
                    key={r.name}
                    className={`border-b border-white/[0.07] last:border-b-0 ${r.loop ? `${r.loop} max-h-16 overflow-hidden` : ""}`}
                  >
                    <Row r={r} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-1.5 text-[13px] text-mute-3">Animated illustration with sample names and amounts.</p>
    </div>
  );
}
