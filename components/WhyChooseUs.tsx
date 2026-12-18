"use client";

import { motion } from "framer-motion";
import { Leaf, Flame, Users, HeartHandshake } from "lucide-react";
import { fadeIn } from "@/lib/variants";
import { whyChooseUsItems } from "@/data/testimonials";

const iconMap = {
  leaf: Leaf,
  flame: Flame,
  users: Users,
  heart: HeartHandshake,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-darkBrown-deep py-20 lg:py-24 text-cream">
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn("up", 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto max-w-2xl text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-3">
            The Spice Garden Promise
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-cream mb-4">
            Why Guests Love Dining With Us
          </h2>
          <p className="text-cream/75 text-base sm:text-lg">
            Every plate and every table is prepared with care, warmth, and respect for authentic Indian culinary tradition.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUsItems.map((item, index) => {
            const Icon = iconMap[item.iconName];
            return (
              <motion.div
                key={item.id}
                variants={fadeIn("up", index * 0.08)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="group rounded-2xl border border-gold/20 bg-darkBrown/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-darkBrown"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-spiceRed/90 text-gold-light border border-gold/30 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-cream mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-cream/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
