"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import Nav from "./Nav";
import NavMobile from "./NavMobile";
import Logo from "./Logo";
import { getWhatsAppUrl } from "@/data/restaurantConfig";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-darkBrown-deep/95 py-3 shadow-lg backdrop-blur-md border-b border-gold/15"
          : "bg-gradient-to-b from-darkBrown-deep/85 via-darkBrown-deep/45 to-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between gap-4">
        <Logo light />

        <Nav
          containerStyles="hidden lg:flex items-center gap-x-7 text-sm font-medium text-cream/90"
          linkStyles="cursor-pointer transition-colors hover:text-gold tracking-wide"
        />

        <div className="flex items-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-darkBrown-deep shadow-goldGlow transition-all duration-200 hover:bg-gold-light hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Order on WhatsApp</span>
          </a>

          <NavMobile containerStyles="lg:hidden" />
        </div>
      </div>
    </header>
  );
}
