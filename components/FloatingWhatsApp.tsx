"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/restaurantConfig";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-darkBrown-deep px-4 py-3 text-sm font-semibold text-cream shadow-2xl border border-gold/50 transition-all duration-200 hover:scale-105 hover:bg-spiceRed"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-darkBrown-deep">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp Order</span>
    </a>
  );
}
