import type { ReactNode } from "react";

type AWContainerProps = {
  children: ReactNode;
  className?: string;
  dir?: "ltr" | "rtl";
};

export default function AWContainer({
  children,
  className = "",
  dir,
}: AWContainerProps) {
  return (
    <div
      className={`aw-container ${className}`.trim()}
      dir={dir}
    >
      {children}
    </div>
  );
}