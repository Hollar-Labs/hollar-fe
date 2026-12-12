import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";

export type NavLink = { href: string; label: string };

export function SiteHeader({
  links,
  cta,
}: {
  links: NavLink[];
  cta: NavLink;
}) {
  return (
    <header className="sticky top-4 z-20 mx-auto flex max-w-[1240px] items-center gap-5 rounded-full border border-white/12 bg-white/[0.06] py-2.5 pr-2.5 pl-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_20px_40px_-24px_rgba(0,0,0,.6)] backdrop-blur-[20px]">
      <Logo className="text-[25px]" />
      <nav aria-label="Main" className="ml-auto flex flex-wrap items-center gap-[22px] text-[15px]">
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
