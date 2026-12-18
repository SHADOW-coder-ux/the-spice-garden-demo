"use client";

import { motion } from "framer-motion";
import { Quote, Info } from "lucide-react";
import { fadeIn } from "@/lib/variants";
import { demoTestimonials } from "@/data/testimonials";

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-cream-warm/80 py-20 lg:py-28 border-y border-outline"
    >
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn("up", 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto max-w-2xl text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-spiceRed mb-3">
            Guest Stories
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-darkBrown mb-4">
            Customer Reviews Preview
          </h2>
          <p className="text-darkBrown-muted text-base sm:text-lg mb-5">
            Showcase real guest feedback here once your restaurant launches. Below are illustrative sample cards demonstrating the layout.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-cream-light px-4 py-1.5 text-xs font-medium text-darkBrown">
            <Info className="h-3.5 w-3.5 text-spiceRed" />
            <span>Demo Content Only — Sample Testimonial Layout</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {demoTestimonials.map((review, index) => (
            <motion.article
              key={review.id}
              variants={fadeIn("up", index * 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-outline bg-cream-light p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-spiceRed/10 text-spiceRed">
                    <Quote className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-cream-warm px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-darkBrown-muted border border-outline">
                    Sample Review
                  </span>
                </div>

                <p className="text-darkBrown text-base leading-relaxed italic mb-6">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="border-t border-outline/80 pt-4">
                <div className="font-display text-lg font-bold text-darkBrown">
                  {review.guestName}
                </div>
                <div className="text-xs text-darkBrown-muted mt-0.5">
                  {review.visitContext} • {review.area}
                </div>
                <div className="mt-2 inline-block text-xs font-semibold text-spiceRed">
                  Ordered: {review.favouriteDish}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
