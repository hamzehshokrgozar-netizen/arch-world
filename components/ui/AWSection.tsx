import type { ReactNode } from "react";

type AWSectionProps = {
  children: ReactNode;
  className?: string;
  dir?: "ltr" | "rtl";
};

export default function AWSection({
  children,
  className = "",
  dir,
}: AWSectionProps) {
  return (
    <section
      className={`aw-section ${className}`.trim()}
      dir={dir}
    >
      {children}
    </section>
  );
}