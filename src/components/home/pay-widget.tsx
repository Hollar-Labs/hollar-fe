// Animation classes are written out in full so Tailwind can see them.
const PLATFORMS = [
  { name: "X", loop: "loop-h1" },
  { name: "Telegram", loop: "loop-h2 opacity-0" },
  { name: "GitHub", loop: "loop-h3 opacity-0" },
  { name: "Discord", loop: "loop-h4 opacity-0" },
];

// Glass "pay any handle" bar. The platform label cycles through loop-h1..h4.
export function PayWidget() {
  return (
    <div
      aria-label="Pay any handle"
      className="mt-9 flex max-w-[500px] items-center gap-2.5 rounded-3xl border border-white/14 bg-white/[0.07] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_30px_60px_-30px_rgba(0,0,0,.7)] backdrop-blur-[18px]"
    >
      <div className="relative h-[52px] w-[132px] flex-none overflow-hidden rounded-2xl border border-white/12 bg-white/8 text-base font-semibold">
        {PLATFORMS.map((p) => (
          <span
            key={p.name}
            className={`${p.loop} absolute inset-0 flex items-center justify-between px-3.5`}
          >
            {p.name}
            <span className="text-xs text-mute-3">▾</span>
          </span>
        ))}
      </div>
      <span className="flex-1 font-display text-[22px] font-medium">@sam</span>
      <a
        href="https://x.com/holllar_"
        className="inline-flex min-h-[52px] flex-none items-center rounded-2xl bg-gradient-to-b from-[#FF6A35] to-[#F0420F] px-[22px] font-semibold text-white no-underline shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_12px_30px_-10px_rgba(255,79,31,.8)]"
      >
        Pay
      </a>
    </div>
  );
}
