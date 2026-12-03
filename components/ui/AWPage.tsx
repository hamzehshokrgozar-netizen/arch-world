import type { ReactNode } from "react";

type AWPageProps = {
  children: ReactNode;
  className?: string;
  dir?: "ltr" | "rtl";
};

export default function AWPage({
  children,
  className = "",
  dir,
}: AWPageProps) {
  return (
    <div
      className={`aw-page ${className}`.trim()}
      dir={dir}
    >
      {children}
    </div>
  );
}