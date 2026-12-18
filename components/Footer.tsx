"use client";

import { Link as ScrollLink } from "react-scroll";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { navLinks } from "@/data/navLinks";
import { getWhatsAppUrl, restaurantConfig } from "@/data/restaurantConfig";

export default function Footer() {
  return (
    <footer className="bg-darkBrown-deep text-cream border-t border-gold/20">
      <div className="container mx-auto py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gold/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo light />
            <p className="text-sm text-cream/75 leading-relaxed max-w-sm">
              {restaurantConfig.brand.tagline} A reusable, mobile-first Indian restaurant showcase built for Ahmedabad hospitality businesses.
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-darkBrown-deep transition-colors hover:bg-gold-light"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp (Demo)</span>
            </a>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-lg font-bold text-gold-light mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <ScrollLink
                    to={link.path}
                    smooth
                    offset={link.offset}
                    duration={500}
                    className="cursor-pointer text-cream/75 transition-colors hover:text-gold"
                  >
                    {link.name}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-display text-lg font-bold text-gold-light mb-4">
              Demo Contact Details
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-cream/75">
              <MapPin className="h-4 w-4 shrink-0 text-gold mt-0.5" />
              <span>
                {restaurantConfig.contact.addressLine1},{" "}
                {restaurantConfig.contact.addressLine2}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-cream/75">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <span>{restaurantConfig.contact.phoneDisplay}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-cream/75">
              <Clock className="h-4 w-4 shrink-0 text-gold mt-0.5" />
              <span>Lunch 11:30 AM – 3:30 PM • Dinner 7:00 PM – 11:00 PM</span>
            </div>
          </div>

          {/* Socials Column */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-lg font-bold text-gold-light mb-4">
              Socials (Demo)
            </h4>
            <ul className="space-y-2.5 text-sm">
              {restaurantConfig.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream/75 transition-colors hover:text-gold"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 pb-16 sm:pb-6 sm:pr-44 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <p>
            &copy; {new Date().getFullYear()} {restaurantConfig.brand.name} (Ahmedabad Demo Template). All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            {restaurantConfig.brand.demoNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
