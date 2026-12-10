"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/invitation";
import { BotanicalSprigMinimal } from "./EditorialMotifs";

interface EnvelopeIntroProps {
  onComplete: () => void;
}

export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpen || isExiting) return;
    setIsOpen(true);

    if (shouldReduceMotion) {
      setFlapBehind(true);
      return;
    }

    // Swap top flap z-index from z-40 -> z-10 at 0.45s (0.15s delay + 0.3s midpoint)
    window.setTimeout(() => {
      setFlapBehind(true);
    }, 450);
  };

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
      initial={{ opacity: 1, y: 0 }}
      animate={
        isExiting
          ? { opacity: 0, y: shouldReduceMotion ? 0 : -30 }
          : { opacity: 1, y: 0 }
      }
      exit={{ opacity: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#192A21] text-[#F4F1EA] px-4 py-8 overflow-y-auto overflow-x-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Engagement Invitation Envelope"
    >
      {/* Arch trellis background pattern */}
      <div
        className="pointer-events-none fixed inset-0 bg-arch-trellis-dark opacity-[0.08] mask-radial-soft"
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

      {/* Top-right Skip button */}
      <button
        type="button"
        onClick={onComplete}
        className="fixed top-7 right-7 sm:top-10 sm:right-10 z-50 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4F1EA]/75 hover:text-[#F4F1EA] transition-colors px-3 py-1.5 border border-hairline-dark cursor-pointer"
      >
        Skip
      </button>

      {/* Main Centered Envelope Stage (extra top margin accommodates unfolded flap) */}
      <div className="relative z-20 flex flex-col items-center mt-16 sm:mt-20">
        <div
          onClick={!isOpen ? handleOpen : undefined}
          role={!isOpen ? "button" : undefined}
          tabIndex={!isOpen ? 0 : undefined}
          onKeyDown={
            !isOpen
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpen();
                  }
                }
              : undefined
          }
          aria-label={!isOpen ? "Open engagement invitation envelope" : undefined}
          className={`relative w-[92vw] max-w-[500px] aspect-[4/2.8] ${
            !isOpen ? "cursor-pointer" : ""
          }`}
          style={{ perspective: shouldReduceMotion ? undefined : "1200px" }}
        >
          {/* LAYER 1: Envelope Back Shell (z-10) */}
          <div className="absolute inset-0 z-10 bg-[#EAE3D4] shadow-[0_24px_60px_rgba(0,0,0,0.38)]">
            <div className="absolute inset-0 bg-[#14251B]/15" />
          </div>

          {/* LAYER 2: Invitation Card (z-20 — Tucked Inside) */}
          <motion.div
            initial={{ y: "0%", scale: 0.96 }}
            animate={
              isOpen
                ? { y: "-28%", scale: 1 }
                : { y: "0%", scale: 0.96 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.25 : 0.85,
              delay: shouldReduceMotion ? 0 : isOpen ? 0.45 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-[5%] top-[8%] bottom-[8%] z-20 bg-[#F4F1EA] text-[#192A21] shadow-[0_6px_20px_rgba(25,42,33,0.16)] px-5 pt-5 pb-[22%] sm:px-8 sm:pt-7 sm:pb-[20%] flex flex-col items-center justify-between text-center"
          >
            {/* Inset 1px Kasavu hairline frame */}
            <div
              className="pointer-events-none absolute inset-2 sm:inset-2.5 border border-[#B5945B]/50"
              aria-hidden="true"
            />
            {/* Notched corner accents */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 left-1.5 sm:top-2 sm:left-2 w-2 h-2 border-b border-r border-[#B5945B]/65 bg-[#F4F1EA]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-2 h-2 border-b border-l border-[#B5945B]/65 bg-[#F4F1EA]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 w-2 h-2 border-t border-r border-[#B5945B]/65 bg-[#F4F1EA]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 w-2 h-2 border-t border-l border-[#B5945B]/65 bg-[#F4F1EA]"
            />

            <p className="relative z-10 font-sans text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-[#8C7042]">
              Engagement Invitation
            </p>

            <div className="relative z-10 flex flex-col items-center my-auto">
              <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#192A21] tracking-[-0.02em] leading-[1.1]">
                {EVENT_CONFIG.groom}{" "}
                <em className="italic font-normal text-[#B5945B] mx-0.5">
                  &amp;
                </em>{" "}
                {EVENT_CONFIG.bride}
              </h1>

              <BotanicalSprigMinimal className="w-7 h-4 text-[#B5945B] my-2" />

              <p className="font-sans text-xs text-[#3E4F45] leading-relaxed max-w-[270px]">
                Together with joy, we invite you to celebrate our engagement.
              </p>
            </div>

            <p className="relative z-10 font-sans text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-[#8C7042]">
              17 February 2027 · Njeezhoor, Kerala
            </p>
          </motion.div>

          {/* LAYER 3: Front Envelope Pocket (z-30 — Always Overlaps Card Bottom) */}
          <div
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 500 350"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              {/* Left & Right triangular folds */}
              <polygon points="0,0 250,185 0,350" fill="#F2ECE0" />
              <polygon points="500,0 250,185 500,350" fill="#EAE3D4" />
              {/* Bottom triangular fold */}
              <polygon points="0,350 250,170 500,350" fill="#F4F1EA" />

              {/* Crisp 1px crease shadows */}
              <line
                x1="0"
                y1="0"
                x2="250"
                y2="185"
                stroke="rgba(25, 42, 33, 0.08)"
                strokeWidth="1"
              />
              <line
                x1="500"
                y1="0"
                x2="250"
                y2="185"
                stroke="rgba(25, 42, 33, 0.08)"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="350"
                x2="250"
                y2="170"
                stroke="rgba(25, 42, 33, 0.08)"
                strokeWidth="1"
              />
              <line
                x1="500"
                y1="350"
                x2="250"
                y2="170"
                stroke="rgba(25, 42, 33, 0.08)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* LAYER 4: Top Triangular Flap (z-40 closed -> z-10 open) */}
          <motion.div
            initial={false}
            animate={
              isOpen
                ? shouldReduceMotion
                  ? { opacity: 0 }
                  : { rotateX: -180 }
                : { rotateX: 0 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.25 : 0.7,
              delay: shouldReduceMotion ? 0 : isOpen ? 0.15 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
            }}
            className={`pointer-events-none absolute inset-x-0 top-0 h-[56%] ${
              flapBehind ? "z-10" : "z-40"
            }`}
          >
            {/* Outer Face (Visible when closed) */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center pb-6"
              style={{ backfaceVisibility: "hidden" }}
            >
              <svg
                viewBox="0 0 500 196"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full drop-shadow-[0_6px_14px_rgba(25,42,33,0.12)]"
                aria-hidden="true"
              >
                <polygon
                  points="0,0 500,0 250,196"
                  fill="#F4F1EA"
                  stroke="rgba(25, 42, 33, 0.12)"
                  strokeWidth="1"
                />
              </svg>

              <div className="relative z-10 text-center -mt-3">
                <p className="font-serif text-xl sm:text-2xl tracking-[0.06em] text-[#192A21]">
                  Open Invitation
                </p>
                <motion.p
                  animate={
                    shouldReduceMotion
                      ? { opacity: 0.85 }
                      : { opacity: [0.55, 1, 0.55] }
                  }
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#3E4F45]"
                >
                  Tap to Open
                </motion.p>
              </div>
            </div>

            {/* Inner Face (Visible when open — Deep Palm Green + Kasavu Trellis) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
              }}
            >
              <div
                className="relative w-full h-full bg-[#14251B]"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              >
                <div className="absolute inset-0 bg-arch-trellis-dark opacity-35" />
              </div>
              <svg
                viewBox="0 0 500 196"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <polyline
                  points="1,1 250,195 499,1"
                  fill="none"
                  stroke="#F4F1EA"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          </motion.div>

          {/* LAYER 5: A&G Gold Wax Seal (z-50) */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                key="wax-seal"
                initial={{ scale: 1, opacity: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { scale: 0.85, opacity: 0 }
                }
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-50 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 80 80"
                  className="w-full h-full drop-shadow-[0_4px_10px_rgba(25,42,33,0.38)]"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="wax-gold-seal" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#D7BA83" />
                      <stop offset="55%" stopColor="#B5945B" />
                      <stop offset="100%" stopColor="#8A6B38" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M40 4 C48 3 56 7 62 11 C69 15 74 23 75 31 C77 39 76 48 72 56 C68 64 62 71 53 74 C45 77 35 77 27 73 C18 70 11 63 8 54 C4 46 4 36 7 27 C10 19 16 12 24 8 C30 5 35 5 40 4 Z"
                    fill="url(#wax-gold-seal)"
                  />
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
                <span className="pointer-events-none absolute inset-2 rounded-full overflow-hidden">
                  <span className="block h-full w-6 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-seal-sheen" />
                </span>
                <span className="absolute font-serif text-sm sm:text-base tracking-wider text-[#F4F1EA] font-medium drop-shadow-[0_1px_1px_rgba(25,42,33,0.45)]">
                  A&amp;G
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Enter Button — fades in below the envelope at 0.95s */}
        <div className="mt-8 sm:mt-10 min-h-[46px] flex items-center justify-center">
          <AnimatePresence>
            {isOpen && (
              <motion.button
                key="enter-invitation-btn"
                type="button"
                onClick={handleEnter}
                disabled={isExiting}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.55,
                  delay: shouldReduceMotion ? 0 : 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  group inline-flex items-center gap-2.5
                  border border-[#B5945B]/60 text-[#F4F1EA]
                  hover:bg-[#B5945B] hover:text-[#192A21]
                  rounded-full px-6 py-2.5
                  font-sans text-[11px] tracking-[0.2em] font-medium uppercase
                  transition-colors duration-300 cursor-pointer
                  disabled:opacity-60
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5945B]
                "
              >
                <span>Enter Invitation</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
