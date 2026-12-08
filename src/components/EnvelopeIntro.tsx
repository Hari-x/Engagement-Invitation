"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/invitation";
import { BotanicalSprigMinimal } from "./EditorialMotifs";

interface EnvelopeIntroProps {
  onComplete: () => void;
}

export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const [isExiting, setIsExiting] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleEnter = () => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(
      () => {
        onComplete();
      },
      shouldReduceMotion ? 180 : 650
    );
  };

  return (
    <motion.div
      key="envelope-intro"
      initial={{ opacity: 1 }}
      animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#192A21] text-[#F4F1EA] px-4 md:px-0 py-8 overflow-y-auto overflow-x-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Engagement Invitation Envelope"
    >
      {/* Arch trellis background pattern */}
      <div
        className="pointer-events-none fixed inset-0 bg-arch-trellis-dark opacity-[0.06] mask-radial-soft"
        aria-hidden="true"
      />

      {/* Warm radial spotlight centered behind the envelope */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(181, 148, 91, 0.08) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      {/* Inset 1px hairline-dark viewport border */}
      <div
        className="pointer-events-none fixed inset-4 sm:inset-6 border border-hairline-dark z-10"
        aria-hidden="true"
      />

      {/* Minimal skip link */}
      <button
        type="button"
        onClick={onComplete}
        className="fixed top-7 right-7 sm:top-10 sm:right-10 z-30 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4F1EA]/70 hover:text-[#F4F1EA] transition-colors px-3 py-1.5 border border-hairline-dark cursor-pointer"
      >
        Skip
      </button>

      {/* Centered Layered Stationery Container */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        animate={
          isExiting
            ? shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24 }
            : { opacity: 1, y: 0 }
        }
        transition={{
          duration: shouldReduceMotion ? 0.2 : 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-20 w-full max-w-xl mx-auto px-4 md:px-0 flex flex-col items-center"
      >
        {/* 3-Layer Envelope + Card Assembly */}
        <div className="relative w-full pt-20 sm:pt-28">
          {/* LAYER 1: Open Triangular Flap (Background) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-36 z-0 overflow-hidden"
            aria-hidden="true"
          >
            {/* Deep Palm Green triangular inner flap with Kasavu trellis lining */}
            <div
              className="relative w-full h-full bg-[#14251B]"
              style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
            >
              <div className="absolute inset-0 bg-arch-trellis-dark opacity-40" />
            </div>
            {/* Thin gold piping along the outer triangular rim */}
            <svg
              viewBox="0 0 600 160"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <polyline
                points="2,159 300,2 598,159"
                fill="none"
                stroke="#B5945B"
                strokeOpacity="0.65"
                strokeWidth="1.25"
              />
            </svg>
          </div>

          {/* Envelope Outer Shell & Shadow */}
          <div className="relative w-full bg-[#EAE3D4] shadow-[0_24px_60px_rgba(0,0,0,0.32)] pt-4 pb-5 sm:pt-6 sm:pb-7 px-3 sm:px-6">
            {/* Subtle side-fold paper creases */}
            <svg
              viewBox="0 0 600 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="0"
                x2="110"
                y2="160"
                stroke="rgba(25, 42, 33, 0.1)"
                strokeWidth="1"
              />
              <line
                x1="600"
                y1="0"
                x2="490"
                y2="160"
                stroke="rgba(25, 42, 33, 0.1)"
                strokeWidth="1"
              />
            </svg>

            {/* LAYER 2: Sliding Letterpress Invitation Card (Middle) */}
            <motion.div
              initial={shouldReduceMotion ? false : { y: 18, opacity: 0.9 }}
              animate={
                isExiting
                  ? shouldReduceMotion
                    ? { opacity: 0 }
                    : { y: "-100vh", opacity: 0 }
                  : { y: 0, opacity: 1 }
              }
              transition={{
                duration: shouldReduceMotion ? 0.2 : isExiting ? 0.7 : 1.1,
                delay: shouldReduceMotion ? 0 : isExiting ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-[94%] sm:w-[88%] mx-auto -mt-14 sm:-mt-20 bg-[#F4F1EA] text-[#192A21] aspect-[4/3] shadow-[0_8px_24px_rgba(0,0,0,0.14)] p-5 sm:p-8 flex flex-col items-center justify-between text-center"
            >
              {/* Inset double gold hairline border */}
              <div
                className="pointer-events-none absolute inset-2.5 sm:inset-3 border border-[#B5945B]/55"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-[13px] sm:inset-[15px] border border-[#B5945B]/30"
                aria-hidden="true"
              />

              {/* Classic corner-bracketed accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#B5945B]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#B5945B]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#B5945B]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#B5945B]"
              />

              {/* Card Top */}
              <div className="relative z-10 flex flex-col items-center pt-1">
                <BotanicalSprigMinimal className="w-8 h-5 text-[#B5945B] mb-2" />
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#8C7042]">
                  Engagement Invitation
                </p>
              </div>

              {/* Card Center: Couple Names + Divider + Message */}
              <div className="relative z-10 flex flex-col items-center my-auto py-2">
                <h1 className="font-serif text-3xl md:text-4xl font-medium text-[#192A21] tracking-[-0.02em] leading-[1.08]">
                  <span className="block">{EVENT_CONFIG.groom}</span>
                  <span className="block">
                    <em className="italic font-normal text-[#B5945B] mr-1.5">
                      &amp;
                    </em>
                    {EVENT_CONFIG.bride}
                  </span>
                </h1>

                <BotanicalSprigMinimal className="w-8 h-4 text-[#B5945B] my-2.5 opacity-85" />

                <p className="font-sans text-xs md:text-sm text-[#3E4F45] leading-relaxed max-w-[260px]">
                  Together with joy, we invite you to
                  <br />
                  celebrate our engagement.
                </p>
              </div>

              {/* Card Bottom */}
              <p className="relative z-10 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#8C7042] pb-2 sm:pb-4">
                17 February 2027 &nbsp;•&nbsp; Njeezhoor, Kerala
              </p>
            </motion.div>

            {/* LAYER 3: Envelope Front V-Shaped Pocket & Wax Seal (Foreground) */}
            <div
              className="pointer-events-none relative z-20 -mt-12 sm:-mt-16 w-full h-24 sm:h-28"
              style={{
                filter: "drop-shadow(0 -6px 18px rgba(25, 42, 33, 0.1))",
              }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 600 120"
                preserveAspectRatio="none"
                className="w-full h-full"
              >
                <polygon points="0,0 300,66 0,120" fill="#EAE3D4" />
                <polygon points="600,0 300,66 600,120" fill="#E3DAC8" />
                <polygon points="0,120 300,62 600,120" fill="#F4F1EA" />
                <polyline
                  points="0,0 300,66 600,0"
                  fill="none"
                  stroke="#B5945B"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              </svg>

              {/* Embossed A&G Gold Wax Seal at the apex of the lower envelope fold */}
              <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
                <svg
                  viewBox="0 0 80 80"
                  className="w-full h-full drop-shadow-[0_4px_10px_rgba(25,42,33,0.35)]"
                >
                  <defs>
                    <radialGradient id="wax-gold" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#D7BA83" />
                      <stop offset="55%" stopColor="#B5945B" />
                      <stop offset="100%" stopColor="#8A6B38" />
                    </radialGradient>
                  </defs>
                  {/* Organic irregular melted wax edges */}
                  <path
                    d="M40 4 C48 3 56 7 62 11 C69 15 74 23 75 31 C77 39 76 48 72 56 C68 64 62 71 53 74 C45 77 35 77 27 73 C18 70 11 63 8 54 C4 46 4 36 7 27 C10 19 16 12 24 8 C30 5 35 5 40 4 Z"
                    fill="url(#wax-gold)"
                  />
                  {/* Inner stamped ring */}
                  <circle
                    cx="40"
                    cy="40"
                    r="24"
                    fill="none"
                    stroke="#F4F1EA"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                </svg>
                {/* Metallic specular sheen */}
                <span className="pointer-events-none absolute inset-2 rounded-full overflow-hidden">
                  <span className="block h-full w-6 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-seal-sheen" />
                </span>
                <span className="absolute font-serif text-sm sm:text-base tracking-wider text-[#F4F1EA] font-medium drop-shadow-[0_1px_1px_rgba(25,42,33,0.45)]">
                  A&amp;G
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Enter Button */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={handleEnter}
            disabled={isExiting}
            className="
              group inline-flex items-center gap-2.5
              border border-[#B5945B]/60 text-[#F4F1EA]
              hover:bg-[#B5945B] hover:text-[#192A21]
              rounded-full px-6 py-2.5
              font-sans text-[11px] tracking-[0.2em] font-medium uppercase
              transition-all duration-300 cursor-pointer
              disabled:opacity-60
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5945B]
            "
          >
            <span>Enter Invitation</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
