import { Cta } from "@/components/home/cta";
import { Features } from "@/components/home/features";
import { Handles } from "@/components/home/handles";
import { Hero } from "@/components/home/hero";
import { How } from "@/components/home/how";
import { Stellar } from "@/components/home/stellar";
import { SiteFooter } from "@/components/site-footer";
import { X_URL } from "@/lib/links";

export default function Home() {
  return (
    <main className="theme-orange overflow-hidden">
      <Hero />
      <Handles />
      <How />
      <Features />
      <Stellar />
      <Cta />
      <SiteFooter
        narrow
        links={[
          { href: "#handles", label: "Handles" },
          { href: "#how", label: "How it works" },
          { href: "/pitch", label: "Pitch" },
          { href: X_URL, label: "X" },
        ]}
      />
    </main>
  );
}
