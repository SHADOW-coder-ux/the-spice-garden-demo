"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, Expand } from "lucide-react";
import { fadeIn } from "@/lib/variants";
import { assetPath } from "@/lib/utils";
import { galleryItems } from "@/data/gallery";
import type { GalleryItem } from "@/types";

export default function FoodGallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="bg-cream py-20 lg:py-28">
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn("up", 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto max-w-2xl text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-spiceRed mb-3">
            Visual Taste
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-darkBrown mb-4">
            Food &amp; Ambience Gallery
          </h2>
          <p className="text-darkBrown-muted text-base sm:text-lg">
            A glimpse into our brass-plated thalis, clay-oven delicacies, handcrafted beverages, and warm evening dining hall.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {galleryItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              variants={fadeIn("up", Math.min(idx * 0.05, 0.3))}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-outline bg-darkBrown-deep text-left shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Image
                src={assetPath(item.image)}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-darkBrown-deep/90 via-darkBrown-deep/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

              <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-darkBrown-deep/75 text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 border border-gold/30">
                <Expand className="h-3.5 w-3.5" />
              </span>

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light mb-0.5">
                  {item.category}
                </span>
                <h3 className="font-display text-lg font-bold text-cream leading-snug">
                  {item.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-gold/40 bg-darkBrown-deep text-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-darkBrown-deep/80 text-cream border border-gold/40 hover:bg-spiceRed"
              aria-label="Close image preview"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-black">
              <Image
                src={assetPath(selectedItem.image)}
                alt={selectedItem.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
            <div className="p-5 sm:p-6">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                {selectedItem.category}
              </span>
              <h3 className="font-display text-2xl font-bold text-cream mt-1">
                {selectedItem.title}
              </h3>
              <p className="text-sm text-cream/80 mt-1">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
