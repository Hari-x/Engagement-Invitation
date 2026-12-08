"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { EVENT_CONFIG, HERO_PHOTO } from "@/config/invitation";
import { CouplePhotoFrame } from "../CouplePhotoFrame";
import {
  AnimatedHairline,
  RotatingStamp,
} from "../EditorialMotifs";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const enableDesktopMotion = isDesktop && !shouldReduceMotion;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-linen pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24 px-5 sm:px-8"
    >
      {/* Subtle edge-only arch trellis pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-arch-trellis-light mask-radial-edges opacity-[0.045]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          {/* Left Editorial Typography Column with Staggered Masked Text Reveal */}
          <div className="relative z-10 lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-kasavu mb-4"
            >
              The Engagement Of
            </motion.p>

            <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.5rem)] font-medium text-palm tracking-[-0.02em] leading-[1.02]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={shouldReduceMotion ? false : { y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {EVENT_CONFIG.groom}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={shouldReduceMotion ? false : { y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: shouldReduceMotion ? 0 : 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  <em className="italic font-normal text-kasavu mr-2.5 sm:mr-3.5">
                    &amp;
                  </em>
                  {EVENT_CONFIG.bride}
                </motion.span>
              </span>
            </h1>

            <AnimatedHairline className="my-8 max-w-md" />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: shouldReduceMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="text-base sm:text-lg text-palm-muted leading-relaxed max-w-md font-normal">
                Together with joy, we invite you to celebrate our special day.
              </p>

              <div className="mt-8 space-y-2">
                <p className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-palm">
                  {EVENT_CONFIG.dateDisplay} · {EVENT_CONFIG.startTimeDisplay} IST
                </p>
                <p className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-palm-muted">
                  {EVENT_CONFIG.venue.name}, Njeezhoor, Kerala
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Offset Portrait Column + Ken Burns Drift + Rotating Circular Stamp */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: shouldReduceMotion ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative lg:col-span-5 w-full max-w-md lg:max-w-none"
          >
            <CouplePhotoFrame
              photo={HERO_PHOTO}
              priority
              kasavuFrame
              kenBurns={enableDesktopMotion}
              parallaxY={enableDesktopMotion ? photoY : undefined}
              aspectClassName="aspect-[4/5]"
            />

            {/* Interactive Rotating Circular Seal */}
            <RotatingStamp className="absolute -bottom-8 -left-4 sm:-bottom-10 sm:-left-10 w-24 h-24 sm:w-28 sm:h-28 z-20" />
          </motion.div>
        </div>

        {/* Minimal Vertical Scroll Cue */}
        <div
          className="mt-14 sm:mt-16 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <div className="relative h-12 w-px bg-hairline-light overflow-hidden">
            <motion.span
              animate={
                shouldReduceMotion
                  ? { y: 20 }
                  : { y: [0, 40, 0], opacity: [0.4, 1, 0.4] }
              }
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute -left-[2.5px] top-0 w-1.5 h-1.5 rounded-full bg-kasavu"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
