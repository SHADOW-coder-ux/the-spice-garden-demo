"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, MessageCircle, MapPin } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { navLinks } from "@/data/navLinks";
import { getWhatsAppUrl, restaurantConfig } from "@/data/restaurantConfig";
import Logo from "./Logo";

export interface NavMobileProps {
  containerStyles?: string;
}

export default function NavMobile({ containerStyles = "" }: NavMobileProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const drawerContent = (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`${
          isOpen ? "translate-x-0" : "translate-x-full"
        } fixed top-0 right-0 z-50 flex h-[100dvh] w-[84%] max-w-sm flex-col justify-between overflow-y-auto bg-darkBrown-deep p-6 text-cream shadow-2xl transition-transform duration-300 ease-out`}
        aria-label="Mobile Navigation"
        aria-hidden={!isOpen}
      >
        <div>
          <div className="flex items-center justify-between border-b border-gold/20 pb-5">
            <Logo light />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-cream transition-colors hover:border-gold hover:text-gold"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="mt-6 flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <li key={link.path}>
                <ScrollLink
                  to={link.path}
                  offset={link.offset}
                  smooth
                  duration={500}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-cream/95 transition-colors hover:bg-white/10 hover:text-gold cursor-pointer"
                >
                  {link.name}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-4 border-t border-gold/20 pt-5">
          <div className="flex items-start gap-2.5 text-xs text-cream/80">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>
              {restaurantConfig.contact.addressLine1},{" "}
              {restaurantConfig.contact.city}
            </span>
          </div>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-darkBrown-deep transition-colors hover:bg-gold-light"
          >
            <MessageCircle className="h-4 w-4" />
            Order on WhatsApp
          </a>
        </div>
      </aside>
    </>
  );

  return (
    <div className={containerStyles}>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-darkBrown-deep/60 text-cream transition-colors hover:border-gold hover:text-gold"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {mounted ? createPortal(drawerContent, document.body) : null}
    </div>
  );
}
