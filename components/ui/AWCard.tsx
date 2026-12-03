import type { ReactNode } from "react";
import { AWCore } from "@/lib/arch-world";
type AWCardProps = {
  children: ReactNode;
  className?: string;
  dir?: "ltr" | "rtl";
};

export default function AWCard({
  children,
  className = "",
  dir,
}: AWCardProps) {
  return (
    <div
      className={`aw-card ${className}`.trim()}
      dir={dir}
    >
      {children}
    </div>
  );
}

