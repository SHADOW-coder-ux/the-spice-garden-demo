"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { UtensilsCrossed, MessageCircle, MapPin, Clock, Sparkles } from "lucide-react";
import { fadeIn } from "@/lib/variants";
import { assetPath } from "@/lib/utils";
import { getWhatsAppUrl, restaurantConfig } from "@/data/restaurantConfig";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] w-full overflow-hidden bg-darkBrown-deep pt-28 pb-16 sm:pt-36 sm:pb-24 flex items-center"
    >
      {/* Background Photography */}
      <Image
        src={assetPath(restaurantConfig.hero.image)}
        alt={`${restaurantConfig.brand.name} signature Indian culinary spread`}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-105 opacity-75"
      />

      {/* Rich Deep-Brown / Deep-Red Editorial Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-darkBrown-deep/95 via-darkBrown-deep/80 to-spiceRed-deep/55"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-darkBrown-deep via-transparent to-darkBrown-deep/50"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto">
        <div className="max-w-3xl">
          <motion.div
            variants={fadeIn("down", 0.05)}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-darkBrown-deep/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold-light backdrop-blur-sm mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>{restaurantConfig.brand.cuisineBadge}</span>
          </motion.div>

          <motion.h1
            variants={fadeIn("down", 0.15)}
            initial="hidden"
            animate="show"
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-cream leading-[1.08] mb-4"
          >
            {restaurantConfig.brand.name}
          </motion.h1>

          <motion.p
            variants={fadeIn("down", 0.25)}
            initial="hidden"
            animate="show"
            className="font-display text-xl sm:text-2xl lg:text-3xl italic text-gold-light mb-6"
          >
            {restaurantConfig.brand.tagline}
          </motion.p>

          <motion.p
            variants={fadeIn("down", 0.35)}
            initial="hidden"
            animate="show"
            className="max-w-xl text-base sm:text-lg leading-relaxed text-cream/85 mb-9"
          >
            {restaurantConfig.brand.heroIntro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            variants={fadeIn("up", 0.45)}
            initial="hidden"
            animate="show"
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12"
          >
            <ScrollLink
              to="menu"
              smooth
              offset={-80}
              duration={600}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-spiceRed px-8 py-4 text-base font-semibold text-cream shadow-lg border border-gold/30 transition-all duration-200 hover:bg-spiceRed-hover hover:-translate-y-0.5 cursor-pointer"
            >
              <UtensilsCrossed className="h-4 w-4 text-gold-light" />
              <span>{restaurantConfig.hero.primaryCtaLabel}</span>
            </ScrollLink>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-8 py-4 text-base font-semibold text-darkBrown-deep shadow-goldGlow transition-all duration-200 hover:bg-gold-light hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{restaurantConfig.hero.secondaryCtaLabel}</span>
            </a>
          </motion.div>

          {/* Key Quick Facts Strip */}
          <motion.div
            variants={fadeIn("up", 0.55)}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gold/20 pt-6 text-sm text-cream/80"
          >
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-gold" />
              <span>Sindhu Bhavan Road, Ahmedabad (Demo)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-gold" />
              <span>Lunch 11:30 AM • Dinner 7:00 PM</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0 text-gold" />
              <span>Interactive Demo Website</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
