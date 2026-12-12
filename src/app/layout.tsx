import type { Metadata } from "next";
import { Geist, Inter, Instrument_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hollar",
  description:
    "Get paid in USDC by anyone, anywhere, at the handle you already use. No wallet address, no XLM, no setup. Built on Stellar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable} ${geist.variable}`}>
      <body>{children}</body>
    </html>
  );
}
