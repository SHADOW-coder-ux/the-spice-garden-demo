"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles, MessageCircle } from "lucide-react";
import { completeMenuItems, menuCategories } from "@/data/menu";
import type { MenuCategoryId } from "@/types";
import { getWhatsAppUrl } from "@/data/restaurantConfig";
import VegBadge from "./VegBadge";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("starters");
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategoryMeta = useMemo(
    () => menuCategories.find((cat) => cat.id === activeCategory) ?? menuCategories[0],
    [activeCategory]
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      return completeMenuItems.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }
    return completeMenuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="menu"
      className="relative bg-cream-warm/70 py-20 lg:py-28 border-y border-outline"
    >
      <div className="container mx-auto">
        {/* Heading + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-spiceRed mb-3">
              Curated Offerings
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-darkBrown mb-3">
              Complete Dining Menu
            </h2>
            <p className="text-darkBrown-muted text-base sm:text-lg">
              Browse across all seven categories — from tandoor starters and Gujarati thalis to aromatic dum biryanis and traditional desserts.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-darkBrown-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes (e.g. Thali, Paneer)..."
              aria-label="Search menu dishes"
              className="w-full rounded-full border border-outline bg-cream-light py-2.5 pl-10 pr-4 text-sm text-darkBrown placeholder:text-darkBrown-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
          </div>
        </div>

        {/* Category Tabs (Horizontally scrollable on mobile) */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-4 mb-8"
        >
          {menuCategories.map((category) => {
            const isActive = !searchQuery.trim() && activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory(category.id);
                }}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? "bg-spiceRed text-cream border-spiceRed shadow-md"
                    : "bg-cream-light text-darkBrown border-outline hover:border-gold hover:text-spiceRed"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Category Sub-banner */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-cream-light px-6 py-4 border border-outline">
          <div>
            <h3 className="font-display text-2xl font-bold text-darkBrown">
              {searchQuery.trim()
                ? `Search results for "${searchQuery.trim()}"`
                : activeCategoryMeta.label}
            </h3>
            <p className="text-sm text-darkBrown-muted">
              {searchQuery.trim()
                ? `${filteredItems.length} matching dish${filteredItems.length === 1 ? "" : "es"} found`
                : activeCategoryMeta.tagline}
            </p>
          </div>
          <VegBadge showLabel />
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-outline bg-cream-light p-5 sm:p-6 transition-all duration-200 hover:border-gold/70 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      {item.isVeg && <VegBadge />}
                      <h4 className="font-display text-xl font-bold text-darkBrown group-hover:text-spiceRed transition-colors">
                        {item.name}
                      </h4>
                      {item.isChefSpecial && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2.5 py-0.5 text-[11px] font-semibold text-darkBrown border border-gold/40">
                          <Sparkles className="h-3 w-3 text-gold-hover" />
                          Chef&apos;s Special
                        </span>
                      )}
                    </div>
                    <span className="shrink-0 font-display text-xl font-bold text-spiceRed">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="text-sm text-darkBrown-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-outline/60 pt-3 text-xs">
                  <div className="flex items-center gap-3 text-darkBrown-muted">
                    {item.spiceLevel && (
                      <span className="rounded-md bg-cream-warm px-2 py-0.5 font-medium">
                        {item.spiceLevel}
                      </span>
                    )}
                    {item.servingNote && (
                      <span className="font-medium text-spiceRed">
                        {item.servingNote}
                      </span>
                    )}
                  </div>
                  <a
                    href={getWhatsAppUrl(
                      `Hello! I'd like to enquire / order "${item.name}" (₹${item.price}) from The Spice Garden demo menu.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-spiceRed hover:text-gold-hover transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Order
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-outline bg-cream-light p-10 text-center">
            <p className="text-darkBrown font-medium mb-2">
              No dishes matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-sm font-semibold text-spiceRed underline underline-offset-4 hover:text-gold-hover"
            >
              Clear search and view {activeCategoryMeta.label}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
