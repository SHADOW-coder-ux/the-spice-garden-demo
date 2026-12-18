import type { Variants } from "framer-motion";
import type { FadeDirection } from "@/types";

export function fadeIn(direction: FadeDirection, delay: number): Variants {
  return {
    hidden: {
      y: direction === "up" ? 36 : direction === "down" ? -36 : 0,
      opacity: 0,
      x: direction === "left" ? 36 : direction === "right" ? -36 : 0,
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };
}
