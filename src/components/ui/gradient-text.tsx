import type { ReactNode } from "react";

export function GradientText({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-b from-[#FFB27A] to-[#FF4F1F] bg-clip-text text-transparent">
      {children}
    </span>
  );
}
