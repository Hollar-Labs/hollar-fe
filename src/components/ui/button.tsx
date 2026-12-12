import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  light: "bg-bone text-[#120A06]",
  glass: "border border-white/15 bg-white/[0.06] text-bone",
  dark: "bg-ember text-white",
  "glass-on-flare": "border border-ember/22 bg-white/24 text-ember",
} as const;

const sizes = {
  md: "min-h-[44px] px-5 text-[15px]",
  lg: "min-h-[52px] px-7 text-[17px]",
  xl: "min-h-[54px] px-[30px] text-[17px]",
} as const;

export function ButtonLink({
  href,
  variant = "light",
  size = "lg",
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  children: ReactNode;
}) {
  const cls = `inline-flex items-center rounded-full font-semibold no-underline ${variants[variant]} ${sizes[size]}`;
  return href.startsWith("/") && !href.startsWith("//") ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}
