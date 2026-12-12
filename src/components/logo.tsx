import Link from "next/link";
import { useId } from "react";
import { petalPath } from "@/lib/brand-icons";

// Six-point star with an open centre. `solid` fills with a flat colour, default is the flare gradient.
export function Mark({
  size = 30,
  solid,
  className,
}: {
  size?: number;
  solid?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <svg
      viewBox="-32 -32 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      className={`flex-none ${className ?? ""}`}
    >
      {!solid && (
        <defs>
          <linearGradient
            id={id}
            gradientUnits="userSpaceOnUse"
            x1="-26"
            y1="-30"
            x2="24"
            y2="30"
          >
            <stop offset="0" stopColor="#FFB27A" />
            <stop offset=".45" stopColor="#FF5A24" />
            <stop offset="1" stopColor="#E2360A" />
          </linearGradient>
        </defs>
      )}
      <g fill={solid ?? `url(#${id})`}>
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <path key={r} d={petalPath} transform={r ? `rotate(${r})` : undefined} />
        ))}
        <circle r="4.6" />
      </g>
    </svg>
  );
}

export function Logo({ size = 30, className }: { size?: number; className?: string }) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 font-display font-bold leading-none tracking-[-0.045em] text-bone no-underline ${className ?? ""}`}
    >
      <Mark size={size} />
      hollar
    </Link>
  );
}
