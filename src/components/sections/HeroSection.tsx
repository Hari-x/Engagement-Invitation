"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Calendar } from "lucide-react";
import { EVENT_CONFIG, HERO_PHOTO } from "@/config/invitation";
import { CouplePhotoFrame } from "../CouplePhotoFrame";
import {
  BotanicalSprigMinimal,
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
      className="relative overflow-hidden bg-[#F4F1EA] py-12 md:py-20 px-6"
    >
      {/* Subtle edge-only arch trellis pattern (opacity 0.03 on Linen) */}
      <div
        className="pointer-events-none absolute inset-0 bg-arch-trellis-light mask-radial-edges opacity-[0.03]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          {/* Left Column (Content - 5 cols) */}
          <div className="relative z-10 md:col-span-5 flex flex-col items-start">
            <BotanicalSprigMinimal className="w-9 h-5 text-[#B5945B] mb-3" />

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C7042] mb-4"
            >
              The Engagement Of
            </motion.p>

            <h1 className="font-serif text-5xl md:text-6xl font-medium text-[#192A21] tracking-[-0.02em] leading-[1.05]">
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
                  <em className="italic font-normal text-[#B5945B] mr-2.5">
                    &amp;
                  </em>
                  {EVENT_CONFIG.bride}
                </motion.span>
              </span>
            </h1>

            <p className="font-sans text-sm text-[#3E4F45] max-w-md leading-relaxed mt-4">
              Together with joy, we invite you to celebrate our special day.
            </p>

            {/* Event Metadata Lockup */}
            <div className="mt-6 flex items-start gap-2.5 text-[#8C7042]">
              <Calendar
                className="w-3.5 h-3.5 text-[#B5945B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] leading-relaxed">
                <p>
                  {EVENT_CONFIG.dateDisplay} · {EVENT_CONFIG.startTimeDisplay} IST
                </p>
                <p>
                  {EVENT_CONFIG.venue.name}, Njeezhoor, Kerala
                </p>
              </div>
            </div>

            {/* Scroll Indicator Pill */}
            <motion.a
              href="#countdown"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, 4, 0] }
              }
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full
                border border-[#B5945B]/45 text-[#192A21]
                hover:border-[#B5945B] hover:bg-[#B5945B]/10
                font-sans text-[10px] font-medium uppercase tracking-[0.2em]
                transition-colors duration-200
              "
            >
              <span>↓ Scroll to Explore</span>
            </motion.a>
          </div>

          {/* Right Column (Visual - 7 cols): Golden Arch Portrait + Rotating Stamp */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: shouldReduceMotion ? 0 : 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative md:col-span-7 w-full max-w-md md:max-w-[500px] mx-auto md:ml-auto md:mr-0"
          >
            <CouplePhotoFrame
              photo={HERO_PHOTO}
              priority
              variant="arch"
              kasavuFrame
              kenBurns={enableDesktopMotion}
              parallaxY={shouldReduceMotion ? undefined : photoY}
              aspectClassName="aspect-[4/5]"
            />

            {/* Overlapping slowly rotating circular stamp */}
            <RotatingStamp className="absolute -bottom-6 -left-3 sm:-bottom-8 sm:-left-8 w-24 h-24 sm:w-28 sm:h-28 z-20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
