import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getHome } from "@/lib/content";
import Analytics from "@/components/Analytics";
import CookieBanner from "@/components/CookieBanner";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const { meta } = getHome();

export const metadata: Metadata = {
  // The live address, so link previews (LinkedIn, Slack, Telegram) get absolute image URLs.
  metadataBase: new URL("https://portfolio-yuliia.vercel.app"),
  title: meta.title,
  description: meta.description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Yuliia Shevchenko",
    title: meta.title,
    description: meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <CookieBanner />
        {/* No analytics on Vercel preview deployments (pull requests), only on the live site. */}
        {process.env.VERCEL_ENV === "preview" ? null : (
          <Analytics
            clarityId={process.env.NEXT_PUBLIC_CLARITY_ID || meta.clarityId}
            gaId={process.env.NEXT_PUBLIC_GA_ID || meta.gaId}
          />
        )}
      </body>
    </html>
  );
}
