import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import "@fontsource/manrope/700.css";
import "@fontsource/archivo-black/400.css";
import "./globals.css";
import { PlanProvider } from "@/context/PlanContext";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { siteConfig } from "@/data/site";

// TODO: Update siteConfig.siteUrl in src/data/site.ts with your live domain
const SITE_URL = (siteConfig.siteUrl || "https://yourdomain.com").replace(/\/+$/, "");

const DEFAULT_TITLE = "Worldbuilding | Websites, Apps, Software & Digital Marketing";
const DEFAULT_DESCRIPTION =
  "Worldbuilding builds fast websites, apps, custom software, SEO, digital marketing, Google Business Profile, and attendance tools for businesses in India and worldwide.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D0D0D",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Worldbuilding",
  },
  description: DEFAULT_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      // TODO: Add square 48x48+ / 512x512 PNG at public/favicon.png for optimal Google Search favicon rendering
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/brand/favicon.svg",
    // TODO: Add 180x180 PNG at public/apple-touch-icon.png
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Worldbuilding",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    locale: "en_IN",
    images: [
      {
        // TODO: Add a 1200x630 PNG preview image at public/og-image.png
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Worldbuilding — Websites, Apps, Software & Digital Marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <PlanProvider>
          <div id="main-content">{children}</div>
          <WhatsAppWidget />
        </PlanProvider>
      </body>
    </html>
  );
}
