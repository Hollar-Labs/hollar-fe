import type { ReactNode } from "react";

// Full-width band with an inner column: 1240px by default, 1180px when `narrow`.
export function Section({
  id,
  className = "",
  innerClassName = "",
  narrow,
  children,
}: {
  id?: string;
  className?: string;
  innerClassName?: string;
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`px-[max(4vw,16px)] py-32 ${className}`}>
      <div className={`mx-auto ${narrow ? "max-w-[1180px]" : "max-w-[1240px]"} ${innerClassName}`}>{children}</div>
    </section>
  );
}
