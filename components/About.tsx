"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { ArrowRight } from "lucide-react";
import { fadeIn } from "@/lib/variants";
import { assetPath } from "@/lib/utils";
import { restaurantConfig } from "@/data/restaurantConfig";

export default function About() {
  return (
    <section id="about" className="bg-cream py-20 lg:py-28">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <motion.div
            variants={fadeIn("right", 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl">
              <div
                className="absolute -inset-3 rounded-3xl border border-gold/40 translate-x-2 translate-y-2 hidden sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-warm">
                <Image
                  src={assetPath(restaurantConfig.about.image)}
                  alt={`Inside ${restaurantConfig.brand.name} dining room`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 rounded-xl bg-darkBrown-deep px-5 py-3.5 text-cream shadow-xl border border-gold/30">
                <p className="text-xs uppercase tracking-[0.18em] text-gold-light font-semibold">
                  Crafted Fresh Daily
                </p>
                <p className="font-display text-lg font-semibold">
                  Warm Gujarati Hospitality
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            variants={fadeIn("left", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-6"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-spiceRed mb-3">
              {restaurantConfig.about.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-darkBrown leading-tight mb-6">
              {restaurantConfig.about.heading}
            </h2>

            <div className="space-y-4 text-darkBrown-muted text-base sm:text-lg leading-relaxed mb-8">
              {restaurantConfig.about.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {restaurantConfig.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-outline bg-cream-light p-4"
                >
                  <div className="text-xs uppercase tracking-wider text-darkBrown-muted mb-1">
                    {item.label}
                  </div>
                  <div className="font-display text-xl font-bold text-spiceRed">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <ScrollLink
              to="contact"
              smooth
              offset={-80}
              duration={600}
              className="inline-flex items-center gap-2 rounded-full bg-darkBrown px-7 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-spiceRed cursor-pointer"
            >
              <span>Visit Us in Ahmedabad</span>
              <ArrowRight className="h-4 w-4 text-gold-light" />
            </ScrollLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
