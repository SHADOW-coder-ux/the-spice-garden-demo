import type { Metadata } from "next";
import "./globals.css";
import { restaurantConfig } from "@/data/restaurantConfig";
import { assetPath } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://spicegarden-demo.example"
  ),
  title: {
    default: restaurantConfig.seo.title,
    template: `%s | ${restaurantConfig.brand.name}`,
  },
  description: restaurantConfig.seo.description,
  keywords: [
    "Indian restaurant Ahmedabad",
    "Gujarati Thali",
    "Punjabi Thali",
    "The Spice Garden",
    "Pure Veg Restaurant Ahmedabad",
    "Restaurant Website Demo",
    "WhatsApp Food Ordering",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: restaurantConfig.brand.name,
    title: restaurantConfig.seo.title,
    description: restaurantConfig.seo.description,
    images: [
      {
        url: assetPath(restaurantConfig.hero.image),
        width: 1200,
        height: 675,
        alt: `${restaurantConfig.brand.name} — ${restaurantConfig.brand.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: restaurantConfig.seo.title,
    description: restaurantConfig.seo.description,
    images: [assetPath(restaurantConfig.hero.image)],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-cream text-darkBrown">{children}</body>
    </html>
  );
}
