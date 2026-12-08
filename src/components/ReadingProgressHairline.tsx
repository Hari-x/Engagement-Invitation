"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Fixed 2px #B5945B reading progress hairline at the top of the viewport.
 */
export function ReadingProgressHairline() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 hidden md:block h-[2px] bg-kasavu origin-left pointer-events-none"
    />
  );
}
