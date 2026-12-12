import type { Metadata } from "next";
import { Ask } from "@/components/pitch/ask";
import { History } from "@/components/pitch/history";
import { Impact } from "@/components/pitch/impact";
import { Market } from "@/components/pitch/market";
import { Model } from "@/components/pitch/model";
import { PitchHero } from "@/components/pitch/hero";
import { Plan } from "@/components/pitch/plan";
import { Problem } from "@/components/pitch/problem";
import { Roadmap } from "@/components/pitch/roadmap";
import { Risks } from "@/components/pitch/risks";
import { SectionNav } from "@/components/pitch/section-nav";
import { Solution } from "@/components/pitch/solution";
import { Team } from "@/components/pitch/team";
import { Traction } from "@/components/pitch/traction";
import { SiteFooter } from "@/components/site-footer";

const title = "Hollar pitch";
const description =
  "The Hollar pitch: pay a social handle in USDC on Stellar, held in escrow until the owner verifies and claims.";

export const metadata: Metadata = {
  title,
  description,
  // A page-level openGraph replaces the inherited one, so point at the root image explicitly.
  openGraph: { title, description, siteName: "Hollar", type: "website", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function PitchPage() {
  return (
    <main className="theme-orange overflow-hidden">
      <PitchHero />
      <SectionNav />
      <Problem />
      <History />
      <Market />
      <Solution />
      <Impact />
      <Traction />
      <Model />
      <Plan />
      <Roadmap />
      <Risks />
      <Team />
      <Ask />
      <SiteFooter />
    </main>
  );
}
