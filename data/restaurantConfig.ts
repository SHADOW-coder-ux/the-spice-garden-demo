/**
 * Central Restaurant Configuration
 * ---------------------------------------------------------------------------
 * Replace the values below to customize this template for any restaurant
 * client in Ahmedabad, Gujarat (name, tagline, WhatsApp, address, hours, etc.).
 */

export const restaurantConfig = {
  brand: {
    name: "The Spice Garden",
    shortMark: "SG",
    tagline: "Authentic Flavours. Unforgettable Moments.",
    heroIntro:
      "Celebrate timeless Gujarati hospitality and slow-simmered North Indian classics crafted daily with hand-roasted whole spices, farm-fresh produce, and warm family dining in the heart of Ahmedabad.",
    cuisineBadge: "Pure Veg • Gujarati & North Indian Fine Dining",
    demoNotice:
      "Reusable Demo Showcase — Sample branding, menu prices, and Ahmedabad demo contact details shown for client presentation.",
  },

  contact: {
    /** Digits only with country code for wa.me links */
    whatsappNumber: "919313236738",
    /** Formatted phone number display */
    phoneDisplay: "+91 93132 36738",
    email: "hello@spicegarden-demo.example",
    addressLine1: "Shop 12, Spice Courtyard, Sindhu Bhavan Road",
    addressLine2: "Bodakdev, Ahmedabad, Gujarat 380054",
    landmarkNote: "Near Sindhu Bhavan Cross Roads (Demo Location)",
    city: "Ahmedabad, Gujarat",
    /** Coordinates centered on Sindhu Bhavan Road, Bodakdev, Ahmedabad */
    coordinates: {
      lat: 23.0387,
      lng: 72.5074,
    },
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=23.0387,72.5074&z=15&output=embed",
    googleMapsLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Sindhu+Bhavan+Road+Bodakdev+Ahmedabad+Gujarat",
  },

  hours: [
    { label: "Lunch Service", time: "11:30 AM – 3:30 PM" },
    { label: "Dinner Service", time: "7:00 PM – 11:00 PM" },
    { label: "Open Days", time: "Monday – Sunday (All Days)" },
  ],

  about: {
    eyebrow: "Our Culinary Story",
    heading: "Where Warm Hospitality Meets Timeless Indian Spices",
    paragraphs: [
      "At The Spice Garden, every dish begins at dawn with freshly sourced vegetables from local Gujarat farms, cold-pressed oils, pure cow ghee, and whole spices roasted and ground in-house.",
      "Whether your family gathers for an abundant traditional Gujarati Thali or a celebratory dinner of smoky Paneer Tikka and slow-simmered Dal Makhani, our kitchen honours heirloom recipes with modern elegance and attentive table service.",
    ],
    highlights: [
      { label: "Cuisine Focus", value: "100% Pure Veg" },
      { label: "Signature Spreads", value: "Thali & Tandoor" },
      { label: "Dining Format", value: "Family & Events" },
    ],
    image: "/images/about-interior.jpg",
  },

  hero: {
    image: "/images/hero-spread.jpg",
    primaryCtaLabel: "Explore Menu",
    secondaryCtaLabel: "Order on WhatsApp",
  },

  socials: [
    { name: "Instagram", href: "https://instagram.com", handle: "@spicegarden.demo" },
    { name: "Facebook", href: "https://facebook.com", handle: "TheSpiceGardenDemo" },
    { name: "YouTube", href: "https://youtube.com", handle: "The Spice Garden Kitchen" },
  ],

  seo: {
    title: "The Spice Garden | Authentic Indian & Gujarati Dining in Ahmedabad (Demo)",
    description:
      "Discover The Spice Garden — a modern Indian restaurant website demo for Ahmedabad featuring Gujarati Thali, Punjabi specials, tandoori starters, interactive menu, and instant WhatsApp ordering.",
  },
} as const;

/**
 * Generates a clean WhatsApp click-to-chat URL using the configured placeholder number.
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMessage = `Hello ${restaurantConfig.brand.name}, I saw your website demo and would like to enquire about ordering or booking a table.`;
  const text = encodeURIComponent(customMessage ?? defaultMessage);
  return `https://wa.me/${restaurantConfig.contact.whatsappNumber}?text=${text}`;
}
