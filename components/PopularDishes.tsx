"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, MessageCircle } from "lucide-react";
import { fadeIn } from "@/lib/variants";
import { assetPath } from "@/lib/utils";
import { popularDishes } from "@/data/menu";
import { getWhatsAppUrl } from "@/data/restaurantConfig";
import VegBadge from "./VegBadge";

export default function PopularDishes() {
  return (
    <section id="popular" className="bg-cream py-20 lg:py-28">
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn("up", 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto max-w-2xl text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-spiceRed mb-3">
            Guest Favourites
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-darkBrown mb-4">
            Popular Signature Dishes
          </h2>
          <p className="text-darkBrown-muted text-base sm:text-lg leading-relaxed">
            Handcrafted daily with freshly ground spices, pure butter, and time-honoured Gujarati &amp; North Indian recipes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {popularDishes.map((dish, idx) => (
            <motion.article
              key={dish.id}
              variants={fadeIn("up", Math.min(idx * 0.06, 0.35))}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-outline bg-cream-light shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-warm hover:border-gold/50"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-warm">
                <Image
                  src={assetPath(dish.image)}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darkBrown-deep/45 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                {dish.badge && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-darkBrown-deep/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-gold-light backdrop-blur-sm border border-gold/30">
                    <Flame className="h-3 w-3 text-gold" />
                    {dish.badge}
                  </span>
                )}

                <span className="absolute bottom-3 right-3 rounded-full bg-cream/95 px-3 py-1 text-sm font-bold text-spiceRed shadow-sm">
                  ₹{dish.price}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display text-xl font-bold text-darkBrown group-hover:text-spiceRed transition-colors">
                      {dish.name}
                    </h3>
                    {dish.isVeg && <VegBadge className="mt-1.5" />}
                  </div>

                  <p className="text-sm text-darkBrown-muted leading-relaxed mb-4">
                    {dish.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-outline/80 pt-3.5">
                  <span className="text-xs font-medium text-darkBrown-muted">
                    {dish.spiceLevel ? `${dish.spiceLevel} Flavour` : "Freshly Made"}
                  </span>
                  <a
                    href={getWhatsAppUrl(
                      `Hello! I would like to order "${dish.name}" (₹${dish.price}) from your demo menu.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-spiceRed hover:text-gold-hover transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
