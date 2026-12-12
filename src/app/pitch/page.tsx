import type { Metadata } from "next";
import { Ask } from "@/components/pitch/ask";
// import { Budget } from "@/components/pitch/budget"; // hidden for now
import { History } from "@/components/pitch/history";
import { Impact } from "@/components/pitch/impact";
import { Market } from "@/components/pitch/market";
import { Model } from "@/components/pitch/model";
import { PitchHero } from "@/components/pitch/hero";
import { Plan } from "@/components/pitch/plan";
import { Problem } from "@/components/pitch/problem";
import { Risks } from "@/components/pitch/risks";
// import { Roadmap } from "@/components/pitch/roadmap"; // hidden for now
import { SectionNav } from "@/components/pitch/section-nav";
import { Solution } from "@/components/pitch/solution";
import { Team } from "@/components/pitch/team";
import { Traction } from "@/components/pitch/traction";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Hollar pitch",
  description:
    "Hollar's $5,000 Instaward pitch: pay a social handle in USDC on Stellar, held in escrow until the owner verifies and claims.",
};

export default function PitchPage() {
  return (
    <main className="overflow-hidden">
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
      {/* Hidden for now: <Roadmap /> <Budget /> */}
      <Risks />
      <Team />
      <Ask />
      <SiteFooter />
    </main>
  );
}
