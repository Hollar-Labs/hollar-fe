import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";

export type NavLink = { href: string; label: string };

export function SiteHeader({
  links,
  cta,
  narrow,
}: {
  links: NavLink[];
  cta: NavLink;
  narrow?: boolean;
}) {
  return (
    <header
      className={`sticky top-4 z-20 mx-auto flex items-center gap-5 rounded-full border border-bone/14 bg-bone/[0.06] py-2.5 pr-2.5 pl-5 shadow-[0_1px_0_rgba(246,239,233,.05),0_16px_40px_-20px_rgba(0,0,0,.5)] backdrop-blur-[24px] backdrop-saturate-[1.6] ${narrow ? "max-w-[1180px]" : "max-w-[1240px]"}`}
    >
      <Logo className="text-[25px]" />
      <nav aria-label="Main" className="ml-auto flex flex-wrap items-center gap-6 text-[15px] font-medium">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="hidden text-mute no-underline sm:inline">
            {l.label}
          </a>
        ))}
        <ButtonLink href={cta.href} size="md">
          {cta.label}
        </ButtonLink>
      </nav>
    </header>
  );
}
