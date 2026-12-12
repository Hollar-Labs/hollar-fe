"use client";

import { useEffect, useState } from "react";
import { Avatar, FACES, type Platform } from "@/components/avatar";
import { X_URL } from "@/lib/links";

const PLATFORMS: { name: string; platform: Platform; handle: string }[] = [
  { name: "X", platform: "x", handle: "@sam" },
  { name: "Telegram", platform: "telegram", handle: "@sam" },
  { name: "Email", platform: "email", handle: "sam@example.com" },
  { name: "GitHub", platform: "github", handle: "@sam" },
];

// Glass "pay any handle" bar. The platform, avatar ring and handle rotate every 2.4s.
export function PayWidget() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % PLATFORMS.length), 2400);
    return () => clearInterval(t);
  }, []);
  const p = PLATFORMS[i];

  return (
    <div
      aria-label="Pay any handle"
      className="mt-10 flex w-full max-w-[560px] items-center gap-3 rounded-[26px] border border-bone/14 bg-bone/[0.06] py-2.5 pr-2.5 pl-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6),inset_0_1px_0_rgba(246,239,233,.1)] backdrop-blur-[24px] backdrop-saturate-[1.6]"
    >
      <Avatar face={FACES.sam} platform={p.platform} size={48} />
      <div className="flex-1 text-left leading-tight">
        <div className="text-[13px] text-mute-2">Pay on {p.name}</div>
        <div className="text-[21px] font-semibold tracking-[-0.02em]">{p.handle}</div>
      </div>
      <a
        href={X_URL}
        className="inline-flex min-h-[52px] flex-none items-center rounded-[18px] bg-gradient-to-b from-[#FF7A45] to-[#F0420F] px-[26px] font-medium text-ember no-underline shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_12px_26px_-10px_rgba(255,79,31,.7)]"
      >
        Pay
      </a>
    </div>
  );
}
