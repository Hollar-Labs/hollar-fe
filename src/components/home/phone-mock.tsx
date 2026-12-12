"use client";

import { useEffect, useRef, useState } from "react";
import { Avatar, FACES, type Face, type Platform } from "@/components/avatar";
import { Mark } from "@/components/logo";

const BALANCES = [850, 1250, 1370, 2120];
const usd = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type Item = { name: string; note: string; amount: string; face: Face; platform: Platform };

const ACME: Item = { name: "@acme_studio", note: "Logo redesign", amount: "+$400.00", face: FACES.acme, platform: "x" };
const MIA: Item = { name: "@mia", note: "Villa split", amount: "+$120.00", face: FACES.mia, platform: "telegram" };
const DAO: Item = { name: "@dao_grants", note: "Bounty payout", amount: "+$750.00", face: FACES.dao, platform: "discord" };
const LENA: Item = { name: "@lena_dev", note: "Code review", amount: "+$500.00", face: FACES.lena, platform: "github" };
const NINE: Item = { name: "@studio_nine", note: "Brand shoot", amount: "+$350.00", face: FACES.nine, platform: "x" };

// Toast k shows when the loop is on step k; activity row k appears once step >= k.
const TOASTS = [ACME, MIA, DAO];
const ROWS = [DAO, MIA, ACME]; // shown for steps 3, 2, 1

function Row({ r, last }: { r: Item; last?: boolean }) {
  return (
    <div className={`flex items-center gap-3 py-2.5 ${last ? "" : "border-b border-bone/8"}`}>
      <Avatar face={r.face} platform={r.platform} size={38} />
      <div className="flex-1 leading-[1.3]">
        {r.name}
        <div className="text-xs text-mute-2">{r.note}</div>
      </div>
      <b className="font-semibold text-[#7BE0A0]">{r.amount}</b>
    </div>
  );
}

const EASE = "cubic-bezier(.22,1,.36,1)";

export function PhoneMock() {
  const [step, setStep] = useState(3);
  const [toast, setToast] = useState(false);
  const [amt, setAmt] = useState(2120);
  const cur = useRef(2120);
  const raf = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hide: ReturnType<typeof setTimeout>;
    let s = 3;

    const tween = (to: number, instant: boolean) => {
      cancelAnimationFrame(raf.current);
      if (instant || reduce) {
        cur.current = to;
        setAmt(to);
        return;
      }
      const from = cur.current;
      const t0 = Date.now();
      const frame = () => {
        const k = Math.min(1, (Date.now() - t0) / 1100);
        cur.current = from + (to - from) * (1 - Math.pow(1 - k, 3));
        setAmt(cur.current);
        if (k < 1) raf.current = requestAnimationFrame(frame);
      };
      raf.current = requestAnimationFrame(frame);
    };

    const tick = setInterval(() => {
      s = (s + 1) % 4;
      setStep(s);
      setToast(s > 0);
      tween(BALANCES[s], s === 0);
      clearTimeout(hide);
      hide = setTimeout(() => setToast(false), 2600);
    }, 3800);

    return () => {
      clearInterval(tick);
      clearTimeout(hide);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="relative h-[656px] w-[320px] flex-none rounded-[56px] bg-[linear-gradient(150deg,#6B5F57,#1A1512_35%,#0A0706_60%,#4A403A)] p-[3px] shadow-[0_70px_120px_-50px_rgba(0,0,0,.8),0_0_0_1px_rgba(246,239,233,.12)]">
      <div className="h-full rounded-[53px] bg-[#050302] p-2.5">
        <div className="relative flex h-full flex-col gap-3.5 overflow-hidden rounded-[44px] bg-gradient-to-b from-[#1A110D] to-[#0E0907] px-[18px] pt-[60px] pb-[18px] text-left text-bone">
          <div className="absolute top-3 left-1/2 z-[4] -ml-[46px] h-7 w-[92px] rounded-[20px] bg-black" />

          {TOASTS.map((t, idx) => {
            const on = step === idx + 1 && toast;
            return (
              <div
                key={t.name}
                className="absolute top-[52px] right-3 left-3 z-[3] flex items-center gap-3 rounded-[22px] border border-bone/8 bg-[#241A15] px-3.5 py-3 shadow-[0_18px_40px_-16px_rgba(0,0,0,.7)]"
                style={{
                  opacity: on ? 1 : 0,
                  transform: `translateY(${on ? 0 : -22}px) scale(${on ? 1 : 0.94})`,
                  transition: `opacity .8s ${EASE}, transform .8s ${EASE}`,
                }}
              >
                <Avatar face={t.face} platform={t.platform} size={36} />
                <div className="text-sm leading-[1.3]">
                  <b className="font-semibold">You got {t.amount.slice(1)}</b>
                  <div className="text-xs text-mute-2">
                    {t.name} · {t.note}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-lg font-semibold tracking-[-0.04em]">
              <Mark size={20} />
              hollar
            </span>
            <Avatar face={FACES.sam} size={32} />
          </div>

          <div className="rounded-3xl bg-[linear-gradient(160deg,#FF7A45,#E2360A)] px-[18px] py-4 text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_16px_30px_-16px_rgba(255,79,31,.8)]">
            <div className="text-[13px] text-ember/72">Balance</div>
            <div className="mt-0.5 text-[40px] leading-[1.1] font-semibold tracking-[-0.045em]">{usd(amt)}</div>
            <div className="text-[13px] text-ember/72">USDC on Stellar</div>
          </div>

          <div className="mt-0.5 flex items-center justify-between text-[13px] text-mute-2">
            <span>Received</span>
            <span>Today</span>
          </div>

          <div className="flex flex-col text-sm">
            {ROWS.map((r, idx) => {
              const shown = step >= 3 - idx;
              return (
                <div
                  key={r.name}
                  className="overflow-hidden"
                  style={{
                    maxHeight: shown ? 72 : 0,
                    opacity: shown ? 1 : 0,
                    transform: `translateY(${shown ? 0 : -14}px)`,
                    transition: `max-height .9s ${EASE}, opacity .7s ease .12s, transform .9s ${EASE}`,
                  }}
                >
                  <Row r={r} />
                </div>
              );
            })}
            <Row r={LENA} />
            <Row r={NINE} last />
          </div>
        </div>
      </div>
    </div>
  );
}
