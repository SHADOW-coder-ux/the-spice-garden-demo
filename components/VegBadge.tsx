"use client";

import { cn } from "@/lib/utils";

interface VegBadgeProps {
  showLabel?: boolean;
  className?: string;
}

/**
 * Standard Indian vegetarian symbol (green square border with inner green circle).
 */
export default function VegBadge({ showLabel = false, className }: VegBadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-1.5", className)}
      title="100% Vegetarian"
    >
      <span
        aria-label="Vegetarian"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border border-veg bg-white"
      >
        <span className="h-2 w-2 rounded-full bg-veg" />
      </span>
      {showLabel && (
        <span className="text-xs font-medium tracking-wide text-veg">
          Pure Veg
        </span>
      )}
    </span>
  );
}
