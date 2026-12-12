import { Logo } from "@/components/logo";
import type { NavLink } from "@/components/site-header";

export function SiteFooter({ links = [] }: { links?: NavLink[] }) {
  return (
    <footer className="border-t border-white/8 bg-night px-[max(4vw,16px)] pt-9 pb-12">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <Logo size={28} className="text-2xl" />
        {links.length > 0 && (
          <nav aria-label="Footer" className="flex flex-wrap gap-5 text-[15px]">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-mute-2 no-underline">
                {l.label}
              </a>
            ))}
          </nav>
        )}
        <p className="text-[13px] text-mute-2">© 2026 Hollar. In development, not yet live.</p>
      </div>
    </footer>
  );
}
