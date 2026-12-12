import type { ReactNode } from "react";

// Full-width band with the design's standard 1240px inner column.
export function Section({
  id,
  className = "",
  innerClassName = "",
  children,
}: {
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`px-[max(4vw,16px)] py-32 ${className}`}>
      <div className={`mx-auto max-w-[1240px] ${innerClassName}`}>{children}</div>
    </section>
  );
}
