import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Competition.OS",
  description:
    "پلتفرم دیجیتال مسابقات معماری، شهرسازی، منظر و طراحی.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}