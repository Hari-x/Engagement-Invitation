"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/invitation";
import {
  AnimatedHairline,
  KasavuDoubleLine,
} from "../EditorialMotifs";
import { RevealSection } from "../RevealSection";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasStarted: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const targetMs = Date.parse(EVENT_CONFIG.targetIsoDate);
  const diffMs = targetMs - Date.now();

  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      hasStarted: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, hasStarted: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number } | null>(
    null
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sync = () => setTimeLeft(calculateTimeLeft());
    sync();
    const interval = window.setInterval(sync, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const units = timeLeft
    ? [
        { label: "DAYS", value: padTwo(timeLeft.days) },
        { label: "HOURS", value: padTwo(timeLeft.hours) },
        { label: "MINS", value: padTwo(timeLeft.minutes) },
        { label: "SECS", value: padTwo(timeLeft.seconds) },
      ]
    : [
        { label: "DAYS", value: "--" },
        { label: "HOURS", value: "--" },
        { label: "MINS", value: "--" },
        { label: "SECS", value: "--" },
      ];

  return (
    <RevealSection className="relative overflow-hidden bg-palm text-linen">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight(null)}
        className="relative"
      >
        <KasavuDoubleLine />

        {/* Subtle arch trellis pattern */}
        <div
          className="pointer-events-none absolute inset-0 bg-arch-trellis-dark mask-radial-soft opacity-[0.07]"
          aria-hidden="true"
        />

        {/* Cursor-following subtle Kasavu spotlight glow (desktop) */}
        {spotlight && !shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block transition-opacity duration-300"
            style={{
              background: `radial-gradient(500px circle at ${spotlight.x}px ${spotlight.y}px, rgba(181, 148, 91, 0.08), transparent 70%)`,
            }}
          />
        )}

        <div className="relative z-10 max-w-5xl mx-auto py-16 sm:py-24 px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-8">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-kasavu">
              Counting Down
            </p>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-linen/70">
              {EVENT_CONFIG.dateDisplay} · {EVENT_CONFIG.startTimeDisplay} IST
            </p>
          </div>

          <AnimatedHairline tone="dark" className="mb-10 sm:mb-12" />

          {timeLeft?.hasStarted ? (
            <div className="py-10 text-center">
              <p className="font-serif text-3xl sm:text-5xl text-linen tracking-[-0.02em]">
                The celebration begins today!
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-2 sm:grid-cols-4 border-y border-hairline-dark"
              aria-label="Countdown to engagement ceremony"
            >
              {units.map((unit, idx) => (
                <div
                  key={unit.label}
                  className={`
                    py-8 sm:py-10 px-4 flex flex-col items-center justify-center text-center
                    ${idx % 2 === 0 ? "border-r border-hairline-dark" : ""}
                    ${idx < 2 ? "border-b sm:border-b-0 border-hairline-dark" : ""}
                    ${idx < 3 ? "sm:border-r sm:border-hairline-dark" : ""}
                  `}
                >
                  <div className="h-14 sm:h-20 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={unit.value}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { y: 14, opacity: 0 }
                        }
                        animate={{ y: 0, opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { y: -14, opacity: 0 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-linen tabular-nums tracking-[-0.02em]"
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mt-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-linen/70">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <KasavuDoubleLine reverse />
      </div>
    </RevealSection>
  );
}
