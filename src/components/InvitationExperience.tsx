"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { ReadingProgressHairline } from "./ReadingProgressHairline";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { HeroSection } from "./sections/HeroSection";
import { CountdownSection } from "./sections/CountdownSection";
import { CouplePhotosSection } from "./sections/CouplePhotosSection";
import { EventDetailsSection } from "./sections/EventDetailsSection";
import { RsvpSection } from "./sections/RsvpSection";
import { ClosingSection } from "./sections/ClosingSection";

export function InvitationExperience() {
  const [introComplete, setIntroComplete] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      {!introComplete ? (
        <EnvelopeIntro
          key="intro"
          onComplete={() => setIntroComplete(true)}
        />
      ) : (
        <SmoothScrollProvider key="invitation-scroll">
          <ReadingProgressHairline />
          <motion.main
            key="invitation-main"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.985 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-h-screen bg-linen text-palm"
          >
            <HeroSection />
            <CountdownSection />
            <CouplePhotosSection />
            <EventDetailsSection />
            <div className="relative bg-[#192A21] text-[#F4F1EA] overflow-hidden">
              {/* Top Kasavu-inspired double hairline transition */}
              <div className="w-full pointer-events-none" aria-hidden="true">
                <div className="h-px w-full bg-[#B5945B]/40" />
                <div className="mt-[3px] h-px w-full bg-[#B5945B]/20" />
              </div>

              {/* Subtle arch trellis background pattern */}
              <div
                className="absolute inset-0 pointer-events-none z-0 bg-arch-trellis-dark opacity-[0.09] mask-radial-edges"
                aria-hidden="true"
              />

              <RsvpSection />
              <ClosingSection />
            </div>
          </motion.main>
        </SmoothScrollProvider>
      )}
    </AnimatePresence>
  );
}
