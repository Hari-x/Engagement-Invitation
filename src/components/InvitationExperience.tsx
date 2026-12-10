"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { ReadingProgressHairline } from "./ReadingProgressHairline";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { HeroSection } from "./sections/HeroSection";
import { CountdownSection } from "./sections/CountdownSection";
import { CouplePhotosSection } from "./sections/CouplePhotosSection";
import { EventDetailsSection } from "./sections/EventDetailsSection";
import { DressCodeSection } from "./sections/DressCodeSection";
import { RsvpSection } from "./sections/RsvpSection";
import { ClosingSection } from "./sections/ClosingSection";

export function InvitationExperience() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!introComplete && (
          <EnvelopeIntro
            key="intro"
            onComplete={() => setIntroComplete(true)}
          />
        )}
      </AnimatePresence>

      {/* Pre-mounted behind the envelope so images and fonts decode before entering */}
      <SmoothScrollProvider enabled={introComplete}>
        {introComplete && <ReadingProgressHairline />}
        <main
          aria-hidden={!introComplete}
          inert={!introComplete ? true : undefined}
          className={`min-h-screen bg-linen text-palm ${
            !introComplete ? "h-screen overflow-hidden" : ""
          }`}
        >
          <HeroSection />
          <CountdownSection />
          <CouplePhotosSection />
          <EventDetailsSection />
          <DressCodeSection />
          <div className="relative bg-[#112418] text-[#F4F1EA] overflow-hidden">
            {/* Top Kasavu-inspired double hairline transition */}
            <div className="w-full pointer-events-none" aria-hidden="true">
              <div className="h-px w-full bg-[#B5945B]/40" />
              <div className="mt-[3px] h-px w-full bg-[#B5945B]/20" />
            </div>

            {/* Subtle arch trellis background pattern */}
            <div
              className="absolute inset-0 pointer-events-none z-0 bg-arch-trellis-dark opacity-[0.05] mask-radial-soft"
              aria-hidden="true"
            />

            <RsvpSection />
            <ClosingSection />
          </div>
        </main>
      </SmoothScrollProvider>
    </>
  );
}
