import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import "@fontsource/manrope/700.css";
import "@fontsource/archivo-black/400.css";
import "./globals.css";
import { PlanProvider } from "@/context/PlanContext";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: "WORLDBUILDING — Websites, apps, software and marketing",
    template: "%s | WORLDBUILDING",
  },
  description:
    "Technology and marketing studio for business owners. Websites, apps, internal software, SEO, digital marketing, Google Business Profile and attendance tools.",
  icons: {
    icon: "/brand/favicon.svg",
  },
  ...(siteConfig.siteUrl ? { metadataBase: new URL(siteConfig.siteUrl) } : {}),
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
