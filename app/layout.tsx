import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { restaurantConfig } from "@/data/restaurantConfig";
import { assetPath } from "@/lib/utils";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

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
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body className="bg-cream text-darkBrown">{children}</body>
    </html>
  );
}
