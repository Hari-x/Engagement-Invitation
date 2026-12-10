"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/invitation";
import { AnimatedHairline, KasavuDoubleLine } from "../EditorialMotifs";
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
    <RevealSection
      id="countdown"
      className="relative overflow-hidden bg-[#112418] text-[#F4F1EA]"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight(null)}
        className="relative"
      >
        <KasavuDoubleLine />

        {/* Subtle arch trellis pattern (opacity 0.05 on Deep Palm Green) */}
        <div
          className="pointer-events-none absolute inset-0 bg-arch-trellis-dark mask-radial-soft opacity-[0.05]"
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

        <div className="relative z-10 max-w-5xl mx-auto py-16 sm:py-24 px-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#B5945B]">
              Counting Down the Moments
            </p>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#F4F1EA]/60">
              {EVENT_CONFIG.dateDisplay} · {EVENT_CONFIG.startTimeDisplay} IST
            </p>
          </div>

          <AnimatedHairline tone="dark" className="mb-12" />

          {timeLeft?.hasStarted ? (
            <div className="py-10 text-center">
              <p className="font-serif text-3xl sm:text-5xl text-[#F4F1EA] tracking-[-0.02em]">
                The celebration begins today!
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-2 sm:grid-cols-4 border-y border-[#B5945B]/20"
              aria-label="Countdown to engagement ceremony"
            >
              {units.map((unit, idx) => (
                <div
                  key={unit.label}
                  className={`
                    py-8 sm:py-10 px-4 flex flex-col items-center justify-center text-center
                    ${idx % 2 === 0 ? "border-r border-[#B5945B]/25" : ""}
                    ${idx < 2 ? "border-b sm:border-b-0 border-[#B5945B]/25" : ""}
                    ${idx < 3 ? "sm:border-r sm:border-[#B5945B]/25" : ""}
                  `}
                >
                  <div className="h-14 sm:h-16 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={unit.value}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { y: 10, opacity: 0 }
                        }
                        animate={{ y: 0, opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { y: -10, opacity: 0 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.25,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="font-lora text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F1EA] tabular-nums tracking-[-0.02em]"
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#B5945B]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="mt-10 text-center font-serif italic text-xl sm:text-2xl text-[#B5945B]">
            Until We Celebrate Together
          </p>
        </div>

        <KasavuDoubleLine reverse />
      </div>
    </RevealSection>
  );
}
