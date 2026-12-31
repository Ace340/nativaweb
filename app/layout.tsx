import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import "./nativa.css";

// Onest is the brand manual's typeface.
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | Crocheted by Hand in Colombia`, template: `%s | ${SITE_NAME}` },
  description:
    "Handbags crocheted by hand in Colombia from natural fique fiber, colored with plant dyes and finished with tagua beads. Ships from Canada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${onest.variable} h-full antialiased bg-[var(--page-bg)]`}
    >
      <body className="min-h-full text-[var(--text-primary)]">{children}</body>
    </html>
  );
}
