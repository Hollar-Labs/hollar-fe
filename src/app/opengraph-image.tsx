import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { petalPath, xPath } from "@/lib/brand-icons";

export const alt = "Hollar: your handle is your dollar account";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

const ROTATIONS = [0, 60, 120, 180, 240, 300];

export default async function Image() {
  const [regular, semibold] = await Promise.all([font("Geist-400.ttf"), font("Geist-600.ttf")]);

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          // Two glows drawn as gradients on the container; oversized blob divs get clipped by satori.
          background:
            "radial-gradient(circle 363px at 948px 283px, rgba(255,79,31,.55), rgba(255,79,31,0)), radial-gradient(circle 296px at 216px 630px, rgba(255,150,90,.16), rgba(255,150,90,0)), #0C0806",
          color: "#F6EFE9",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 600, letterSpacing: "-0.05em" }}>
          <svg viewBox="-32 -32 64 64" width="42" height="42">
            <defs>
              <linearGradient id="g" gradientUnits="userSpaceOnUse" x1="-26" y1="-30" x2="24" y2="30">
                <stop offset="0" stopColor="#FFB27A" />
                <stop offset=".45" stopColor="#FF5A24" />
                <stop offset="1" stopColor="#E2360A" />
              </linearGradient>
            </defs>
            <g fill="url(#g)">
              {ROTATIONS.map((r) => (
                <path key={r} d={petalPath} transform={`rotate(${r})`} />
              ))}
              <circle r="4.6" />
            </g>
          </svg>
          hollar
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 640 }}>
            <div style={{ fontSize: 76, lineHeight: 0.98, fontWeight: 600, letterSpacing: "-0.06em" }}>
              Your handle is your dollar account.
            </div>
            <div style={{ fontSize: 24, lineHeight: 1.4, color: "#BFB1A6" }}>
              Get paid in USDC by X, Telegram or email. Verify to claim. Built on Stellar.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 340 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                borderRadius: 26,
                padding: "20px 22px",
                background: "linear-gradient(160deg, #FF7A45, #E2360A)",
                color: "#1A0B04",
                boxShadow: "0 30px 60px -24px rgba(255,79,31,.7)",
              }}
            >
              <div style={{ fontSize: 14, color: "rgba(26,11,4,.72)" }}>Balance</div>
              <div style={{ fontSize: 46, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.045em" }}>$2,120.00</div>
              <div style={{ fontSize: 14, color: "rgba(26,11,4,.72)" }}>USDC on Stellar</div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 16px",
                borderRadius: 22,
                background: "rgba(246,239,233,.07)",
                border: "1px solid rgba(246,239,233,.14)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  width: 40,
                  height: 40,
                  padding: 2,
                  borderRadius: 20,
                  border: "2px solid #F6EFE9",
                }}
              >
                <svg viewBox="0 0 40 40" width="32" height="32" style={{ borderRadius: 16 }}>
                  <rect width="40" height="40" fill="#FFE9DB" />
                  <path d="M5 41c1.2-8.5 7.2-12.6 15-12.6S33.8 32.5 35 41z" fill="#0B0D12" />
                  <rect x="17" y="21" width="6" height="8" rx="3" fill="#F1C7A3" />
                  <circle cx="20" cy="16.5" r="7.6" fill="#F1C7A3" />
                  <path
                    d="M11 17.5c0-7.5 4-11.5 9-11.5s9 4 9 11.5v9c-1.7-1.6-2.8-5.4-3-8.6-1.8.8-3.8 1.1-6 1.1s-4.2-.3-6-1.1c-.2 3.2-1.3 7-3 8.6z"
                    fill="#7A4E31"
                  />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    right: -5,
                    bottom: -5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 17,
                    height: 17,
                    borderRadius: 9,
                    background: "#F6EFE9",
                    border: "2px solid #0C0806",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="9" height="9">
                    <path d={xPath} fill="#0C0806" />
                  </svg>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>You got $400.00</div>
                <div style={{ fontSize: 13, color: "#A89A8F" }}>@acme_studio on X</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, style: "normal", weight: 400 },
        { name: "Geist", data: semibold, style: "normal", weight: 600 },
      ],
    },
  );
}
