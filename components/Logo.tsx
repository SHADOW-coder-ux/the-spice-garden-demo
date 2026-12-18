import Link from "next/link";
import { restaurantConfig } from "@/data/restaurantConfig";
import { cn } from "@/lib/utils";

interface LogoProps {
  light?: boolean;
  className?: string;
}

/**
 * Reusable restaurant brand mark + wordmark driven by restaurantConfig.
 */
export default function Logo({ light = true, className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 group", className)}
      aria-label={`${restaurantConfig.brand.name} Home`}
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-spiceRed text-gold shadow-sm transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M16 4C11.5 9.5 10 14.5 16 22C22 14.5 20.5 9.5 16 4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 24.5C11.5 26 14 26.5 16 26.5C18 26.5 20.5 26 23 24.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="16" cy="14" r="2" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl sm:text-2xl font-bold tracking-wide transition-colors",
            light ? "text-cream" : "text-darkBrown"
          )}
        >
          {restaurantConfig.brand.name}
        </span>
        <span
          className={cn(
            "text-[10px] uppercase tracking-[0.22em] mt-1 font-medium",
            light ? "text-gold-light" : "text-spiceRed"
          )}
        >
          Ahmedabad • Demo
        </span>
      </span>
    </Link>
  );
}
