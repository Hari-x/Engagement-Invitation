"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/invitation";

type IntroStage = "sealed" | "opening" | "revealed";

interface EnvelopeIntroProps {
  onComplete: () => void;
}

export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const [stage, setStage] = useState<IntroStage>("sealed");
  const shouldReduceMotion = useReducedMotion();

  const handleOpenEnvelope = () => {
    if (stage !== "sealed") return;

    if (shouldReduceMotion) {
      setStage("revealed");
      return;
    }

    setStage("opening");
    window.setTimeout(() => {
      setStage("revealed");
    }, 650);
  };

  const isOpened = stage === "opening" || stage === "revealed";

  return (
    <motion.div
      key="envelope-intro"
      initial={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: shouldReduceMotion ? 1 : 0.985,
        transition: {
          duration: shouldReduceMotion ? 0.25 : 0.7,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-palm text-linen px-6 py-8 overflow-y-auto overflow-x-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Engagement Invitation Envelope"
    >
      {/* Subtle arch trellis background pattern */}
      <div
        className="pointer-events-none fixed inset-0 bg-arch-trellis-dark mask-radial-soft opacity-[0.07]"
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
        className="fixed top-7 right-7 sm:top-10 sm:right-10 z-30 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-linen/70 hover:text-linen transition-colors px-3 py-1.5 border border-hairline-dark cursor-pointer"
      >
        Skip
      </button>

      {/* Main Envelope + Card Stage */}
      <div className="relative z-20 w-full max-w-[400px] sm:max-w-[450px] flex flex-col items-center">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-linen/75 text-center"
        >
          Njeezhoor, Kerala · 2026
        </motion.p>

        {/* Envelope Container */}
        <div
          className="relative w-full aspect-[4/3] sm:aspect-[16/11]"
          style={{ perspective: shouldReduceMotion ? undefined : "1200px" }}
        >
          {/* Envelope Back Interior */}
          <div className="absolute inset-0 bg-linen-deep border border-kasavu/50" />

          {/* Letterpress Invitation Card sliding out on reveal */}
          <AnimatePresence>
            {stage === "revealed" && (
              <motion.div
                key="invitation-card"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 36 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: -28 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-3 sm:inset-x-5 -top-4 sm:-top-6 bottom-4 z-20 bg-linen text-palm border border-kasavu/65 p-6 sm:p-8 flex flex-col items-center justify-between text-center"
              >
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-palm-muted">
                  Engagement Invitation
                </p>

                <div className="space-y-3 my-auto py-2">
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-palm tracking-[-0.02em] leading-[1.06]">
                    <span className="block">{EVENT_CONFIG.groom}</span>
                    <span className="block">
                      <em className="italic font-normal text-kasavu mr-1.5">
                        &amp;
                      </em>
                      {EVENT_CONFIG.bride}
                    </span>
                  </h2>
                  <div className="h-px w-16 mx-auto bg-hairline-light" />
                  <p className="text-xs sm:text-sm text-palm-muted leading-relaxed max-w-[270px] mx-auto">
                    Together with joy, we invite you to celebrate our engagement.
                  </p>
                </div>

                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-palm-muted">
                  {EVENT_CONFIG.dateDisplay} · Njeezhoor
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Envelope Bottom Pocket (front layer) */}
          <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none border border-kasavu/45">
            <svg
              viewBox="0 0 400 280"
              preserveAspectRatio="none"
              className="w-full h-full"
              aria-hidden="true"
            >
              <polygon points="0,0 200,150 0,280" fill="#F4F1EA" />
              <polygon points="400,0 200,150 400,280" fill="#EAE5DA" />
              <polygon points="0,280 200,135 400,280" fill="#F4F1EA" />
              <line
                x1="0"
                y1="280"
                x2="200"
                y2="135"
                stroke="#192A21"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
              <line
                x1="400"
                y1="280"
                x2="200"
                y2="135"
                stroke="#192A21"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Envelope Top Flap */}
          <motion.div
            initial={false}
            animate={
              isOpened
                ? shouldReduceMotion
                  ? { opacity: 0 }
                  : { rotateX: 175, opacity: 0.2 }
                : { rotateX: 0, opacity: 1 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.25 : 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
            }}
            className={`absolute inset-x-0 top-0 h-[56%] ${
              isOpened ? "z-0" : "z-20"
            } pointer-events-none`}
          >
            <svg
              viewBox="0 0 400 160"
              preserveAspectRatio="none"
              className="w-full h-full"
              aria-hidden="true"
            >
              <path
                d="M0,0 L400,0 L208,148 C203,152 197,152 192,148 Z"
                fill="#F4F1EA"
                stroke="#192A21"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
            </svg>
          </motion.div>

          {/* Muted Kasavu Gold Wax Seal Button with subtle metallic sheen */}
          <AnimatePresence>
            {stage === "sealed" && (
              <motion.button
                type="button"
                onClick={handleOpenEnvelope}
                initial={shouldReduceMotion ? false : { scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { scale: 0.75, opacity: 0 }
                }
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Tap to open engagement invitation"
                className="
                  absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-30
                  w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full overflow-hidden
                  bg-kasavu border border-linen/40
                  flex items-center justify-center cursor-pointer
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-linen focus-visible:ring-offset-2 focus-visible:ring-offset-palm
                "
              >
                <span
                  className="pointer-events-none absolute inset-y-0 w-7 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-seal-sheen"
                  aria-hidden="true"
                />
                <span className="relative z-10 w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full border border-linen/45 flex items-center justify-center">
                  <span className="font-serif text-base sm:text-lg tracking-wider text-linen font-medium">
                    A&amp;G
                  </span>
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Breathing Manrope Prompt Below Envelope */}
        <div className="mt-8 min-h-[48px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {stage === "sealed" && (
              <motion.button
                key="open-btn"
                type="button"
                onClick={handleOpenEnvelope}
                initial={{ opacity: 0.75 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 0.9 }
                    : { opacity: [0.65, 1, 0.65] }
                }
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-linen
                  hover:text-kasavu transition-colors duration-300 cursor-pointer
                  border-b border-hairline-dark pb-1.5
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kasavu
                "
              >
                Tap to Open Invitation
              </motion.button>
            )}

            {stage === "revealed" && (
              <motion.button
                key="enter-btn"
                type="button"
                onClick={onComplete}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  inline-flex items-center gap-2.5 px-7 py-3
                  bg-linen text-palm border border-kasavu/50
                  font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em]
                  hover:bg-kasavu hover:text-linen transition-colors duration-300 cursor-pointer
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kasavu
                "
              >
                Enter Invitation
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
