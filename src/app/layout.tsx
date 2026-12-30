import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import "@fontsource/manrope/700.css";
import "@fontsource/archivo-black/400.css";
import "./globals.css";
import { PlanProvider } from "@/context/PlanContext";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

const SITE_URL = "https://worldbuilding.in";
const DEFAULT_TITLE = "Worldbuilding | Websites, Apps, Software & Digital Marketing";
const DEFAULT_DESCRIPTION =
  "Worldbuilding (worldbuilding.in) is a digital agency offering Website development, App development, custom Software, SEO, Digital marketing, Google Business Profile, and Attendance tools.";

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
  keywords: [
    "Worldbuilding",
    "Worldbuilding India",
    "worldbuilding.in",
    "Worldbuilding Ongole",
    "website development",
    "app development",
    "software development",
    "SEO",
    "digital marketing",
  ],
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
    canonical: "https://worldbuilding.in/",
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Worldbuilding",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: "https://worldbuilding.in/",
    locale: "en_IN",
    images: [
      {
        url: "https://worldbuilding.in/og-image.png",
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
    images: ["https://worldbuilding.in/og-image.png"],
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
          <ServiceWorkerRegister />
        </PlanProvider>
      </body>
    </html>
  );
}
