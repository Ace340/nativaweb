import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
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
  title: { default: `${SITE_NAME} | Handmade in Colombia`, template: `%s | ${SITE_NAME}` },
  description:
    "Handbags made by hand in Colombia from natural fique and iraca palm, colored with plant dyes and finished with tagua beads. Ships from Canada.",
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
      <body className="min-h-full text-[var(--text-primary)]">
        {children}
        {/* Visitor counts. Served by Vercel itself, so only on a Vercel build. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
