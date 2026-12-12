"use client";

import { useEffect, useState } from "react";
import { Avatar, type Person, type Platform } from "@/components/avatar";
import { Mark } from "@/components/logo";
import { Odometer } from "./odometer";

type Item = {
  id: string;
  name: string;
  note: string;
  amount: number;
  person: Person;
  platform: Platform;
};

const LENA: Item = { id: "lena", name: "@lena_dev", note: "Code review", amount: 500, person: "lena", platform: "github" };
const NINE: Item = { id: "nine", name: "@studio_nine", note: "Brand shoot", amount: 350, person: "nine", platform: "x" };
const ACME: Item = { id: "acme", name: "@acme_studio", note: "Logo redesign", amount: 400, person: "acme", platform: "x" };
const MIA: Item = { id: "mia", name: "@mia", note: "Villa split", amount: 120, person: "mia", platform: "telegram" };
const DAO: Item = { id: "dao", name: "@dao_grants", note: "Bounty payout", amount: 750, person: "dao", platform: "discord" };

const BASE = [LENA, NINE]; // what is already in the account
const INCOMING = [ACME, MIA, DAO]; // arrive one by one, newest on top
const START = 850;
const FINAL_ITEMS = [DAO, MIA, ACME, LENA, NINE]; // also the server-rendered state

const usd = (n: number) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2 });

function Row({ item, fresh }: { item: Item; fresh: boolean }) {
  return (
    <div className={`grid ${fresh ? "anim-row-in" : ""}`} style={{ gridTemplateRows: "1fr" }}>
      <div className="min-h-0 overflow-hidden">
        <div
          className={`-mx-2 flex items-center gap-3 rounded-2xl border-b border-bone/6 px-2 py-2.5 ${fresh ? "anim-row-flash" : ""}`}
        >
          <Avatar person={item.person} platform={item.platform} size={38} />
          <div className="flex-1 leading-[1.3]">
            {item.name}
            <div className="text-xs text-mute-2">{item.note}</div>
          </div>
          <b className="font-semibold text-[#7BE0A0]">+{usd(item.amount)}</b>
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-[2] flex h-12 items-center justify-between px-8 text-[13px] font-semibold">
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden="true" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx=".8" />
          <rect x="4.5" y="4.7" width="3" height="6.3" rx=".8" />
          <rect x="9" y="2.3" width="3" height="8.7" rx=".8" />
          <rect x="13.5" y="0" width="3" height="11" rx=".8" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" aria-hidden="true">
          <rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45" />
          <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" />
          <rect x="23" y="4" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".45" />
        </svg>
      </span>
    </div>
  );
}

// A phone that plays one short story on a loop: a payment lands as a notification, the balance
// rolls up, and the payment drops into the activity list. After three it fades and starts over.
export function PhoneMock() {
  const [items, setItems] = useState<Item[]>(FINAL_ITEMS);
  const [balance, setBalance] = useState(2120);
  const [toast, setToast] = useState<{ item: Item; leaving: boolean } | null>(null);
  const [pulse, setPulse] = useState<{ key: number; delta: number } | null>(null);
  const [freshId, setFreshId] = useState<string | null>(null);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Reduced motion keeps the finished state and never starts the loop.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let dead = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const t = setTimeout(() => {
          timers.delete(t);
          resolve();
        }, ms);
        timers.add(t);
      });

    (async () => {
      await wait(2200); // let people see the finished screen first
      while (!dead) {
        setFading(true);
        await wait(550);
        setItems(BASE);
        setBalance(START);
        setToast(null);
        setPulse(null);
        setFreshId(null);
        await wait(60); // let the reset land before the transitions come back
        setFading(false);
        await wait(1300);

        let total = START;
        for (const p of INCOMING) {
          if (dead) return;
          setToast({ item: p, leaving: false });
          await wait(750);
          total += p.amount;
          setBalance(total);
          setItems((cur) => [p, ...cur]);
          setFreshId(p.id);
          setPulse({ key: Date.now(), delta: p.amount });
          await wait(2150);
          setToast((t) => (t ? { ...t, leaving: true } : t));
          await wait(450);
          setToast(null);
          await wait(1000);
        }
        await wait(3200);
      }
    })();

    return () => {
      dead = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="anim-float relative h-[656px] w-[320px] flex-none rounded-[56px] bg-[linear-gradient(150deg,#6B5F57,#1A1512_35%,#0A0706_60%,#4A403A)] p-[3px] shadow-[0_70px_120px_-50px_rgba(0,0,0,.8),0_0_0_1px_rgba(246,239,233,.12)]">
      <div className="h-full rounded-[53px] bg-[#050302] p-2.5">
        <div className="relative h-full overflow-hidden rounded-[44px] bg-gradient-to-b from-[#1A110D] to-[#0E0907] text-left text-bone">
          <div className="absolute top-3 left-1/2 z-[5] -ml-[46px] h-7 w-[92px] rounded-[20px] bg-black" />
          <StatusBar />

          {/* Notification banner: drops in with a little overshoot, then slides away. */}
          {toast && (
            <div
              key={`${toast.item.id}-${toast.leaving ? "out" : "in"}`}
              className={`${toast.leaving ? "anim-toast-out" : "anim-toast-in"} absolute top-[50px] right-2.5 left-2.5 z-[4] flex items-center gap-3 rounded-[22px] border border-bone/10 bg-[#2A1E18]/95 p-3 shadow-[0_18px_40px_-16px_rgba(0,0,0,.8)] backdrop-blur-md`}
            >
              <span className="flex size-9 flex-none items-center justify-center rounded-[10px] bg-[#120A06]">
                <Mark size={22} />
              </span>
              <div className="min-w-0 flex-1 text-sm leading-[1.3]">
                <div className="flex items-baseline justify-between text-xs text-mute-2">
                  <span>Hollar</span>
                  <span>now</span>
                </div>
                <b className="font-semibold">You got {usd(toast.item.amount)}</b>
                <div className="truncate text-xs text-mute">
                  from {toast.item.name} · {toast.item.note}
                </div>
              </div>
              <Avatar person={toast.item.person} platform={toast.item.platform} size={36} />
            </div>
          )}

          <div
            className={`flex h-full flex-col gap-3.5 px-[18px] pt-[58px] pb-6 transition-opacity duration-500 ${fading ? "opacity-0" : "opacity-100"}`}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-lg font-semibold tracking-[-0.04em]">
                <Mark size={20} />
                hollar
              </span>
              <Avatar person="sam" size={32} />
            </div>

            <div className="relative rounded-3xl">
              {pulse && (
                <span
                  key={`ping-${pulse.key}`}
                  aria-hidden="true"
                  className="anim-card-ping pointer-events-none absolute inset-0 rounded-3xl"
                />
              )}
              <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#FF7A45,#E2360A)] px-[18px] py-4 text-ember shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_16px_30px_-16px_rgba(255,79,31,.8)]">
                {pulse && (
                  <span
                    key={`sheen-${pulse.key}`}
                    aria-hidden="true"
                    className="anim-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  />
                )}
                {pulse && (
                  <span
                    key={`delta-${pulse.key}`}
                    aria-hidden="true"
                    className="anim-delta absolute top-3.5 right-3.5 rounded-full bg-ember/12 px-2 py-0.5 text-[13px] font-semibold"
                  >
                    +{usd(pulse.delta)}
                  </span>
                )}
                <div className="text-[13px] text-ember/72">Balance</div>
                <div className="mt-0.5 text-[40px] font-semibold tracking-[-0.045em]">
                  <Odometer value={balance} lineHeight={44} instant={fading} />
                </div>
                <div className="text-[13px] text-ember/72">USDC on Stellar</div>
              </div>
            </div>

            <div className="mt-0.5 flex items-center justify-between text-[13px] text-mute-2">
              <span>Received</span>
              <span>Today</span>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-hidden text-sm [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]">
              {items.map((it) => (
                <Row key={it.id} item={it} fresh={it.id === freshId} />
              ))}
            </div>
          </div>

          <div className="absolute bottom-2 left-1/2 z-[2] h-1 w-[110px] -translate-x-1/2 rounded-full bg-bone/35" />
        </div>
      </div>
    </div>
  );
}
