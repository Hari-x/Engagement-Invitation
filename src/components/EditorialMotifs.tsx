"use client";

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useVelocity,
} from "framer-motion";

interface AnimatedHairlineProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * 1px editorial print-grid hairline that draws horizontally on scroll.
 */
export function AnimatedHairline({
  tone = "light",
  className = "",
}: AnimatedHairlineProps) {
  const shouldReduceMotion = useReducedMotion();
  const bgClass =
    tone === "dark" ? "bg-hairline-dark" : "bg-hairline-light";

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full ${bgClass} ${className}`}
    />
  );
}

/**
 * Single-color vintage-style botanical ink etching (Kerala palm frond)
 * placed asymmetrically at opacity 0.07 in the Hero section.
 */
export function PalmInkEtching({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 420 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none text-palm opacity-[0.07] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M18 508C72 392 162 252 384 44"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M96 368C58 318 34 268 18 206" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M122 332C78 278 52 222 34 156" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M150 294C102 238 74 180 56 112" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M180 256C130 200 100 142 82 76" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M214 218C164 164 134 108 118 46" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M250 180C202 128 174 78 160 24" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M288 142C246 96 222 52 212 12" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M328 102C294 64 276 32 270 6" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" />

      <path d="M110 350C178 326 248 316 328 324" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M138 310C208 282 280 270 362 276" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M168 270C238 238 308 224 388 226" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M200 232C268 198 334 180 404 178" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M236 194C298 158 356 138 412 132" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M272 156C326 122 374 102 414 94" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M312 118C354 88 388 70 416 62" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Circular SVG text stamp rotating slowly (24s/rev), accelerating on hover
 * and reacting smoothly to scroll velocity.
 */
export function RotatingStamp({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const rotation = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const speedMultiplier = useRef(1);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    const targetMult = isHovered ? 2.8 : 1;
    speedMultiplier.current += (targetMult - speedMultiplier.current) * 0.08;
    const baseDegPerSec = 15 * speedMultiplier.current; // 360 / 24s = 15 deg/s
    const velocityBoost = Math.min(Math.abs(scrollVelocity.get()) * 0.035, 90);
    rotation.set(rotation.get() + ((baseDegPerSec + velocityBoost) * delta) / 1000);
  });

  return (
    <motion.div
      style={shouldReduceMotion ? undefined : { rotate: rotation }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`pointer-events-auto select-none cursor-default ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full text-palm">
        <defs>
          <path
            id="engagement-stamp-path"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="#F4F1EA"
          fillOpacity="0.92"
          stroke="#B5945B"
          strokeWidth="0.9"
          strokeOpacity="0.6"
        />
        <circle
          cx="60"
          cy="60"
          r="28"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeOpacity="0.25"
        />
        <text
          fill="currentColor"
          fontSize="7.4"
          fontWeight="500"
          letterSpacing="2.3"
        >
          <textPath href="#engagement-stamp-path" startOffset="0%">
            • ANANTHANUNNI &amp; GAYATHRI • ENGAGEMENT
          </textPath>
        </text>
        <circle cx="60" cy="60" r="2.2" fill="#B5945B" />
      </svg>
    </motion.div>
  );
}

/**
 * Kasavu-inspired double hairline (1px + 3px parallel #B5945B lines at opacity 0.45).
 */
export function KasavuDoubleLine({
  reverse = false,
  className = "",
}: {
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full flex flex-col gap-[3px] opacity-45 ${
        reverse ? "flex-col-reverse" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <div className="h-px w-full bg-kasavu" />
      <div className="h-[3px] w-full bg-kasavu" />
    </div>
  );
}

/**
 * Ultra-faint (opacity: 0.05) geometric architectural arch & lotus watermark
 * whose strokes draw in on first viewport entry.
 */
export function ArchLotusWatermark({
  className = "",
}: {
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const strokeTransition = {
    duration: shouldReduceMotion ? 0 : 1.4,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none text-linen opacity-[0.05] ${className}`}
      aria-hidden="true"
    >
      <motion.path
        d="M56 288V154C56 96.5624 102.562 50 160 50C217.438 50 264 96.5624 264 154V288"
        stroke="currentColor"
        strokeWidth="1.5"
        initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={strokeTransition}
      />
      <motion.path
        d="M84 288V156C84 114.026 118.026 80 160 80C201.974 80 236 114.026 236 156V288"
        stroke="currentColor"
        strokeWidth="1"
        initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ ...strokeTransition, delay: shouldReduceMotion ? 0 : 0.12 }}
      />
      <motion.circle
        cx="160"
        cy="156"
        r="44"
        stroke="currentColor"
        strokeWidth="1"
        initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ ...strokeTransition, delay: shouldReduceMotion ? 0 : 0.2 }}
      />
      <motion.path
        d="M160 112C167 128 167 142 160 156C153 142 153 128 160 112Z"
        stroke="currentColor"
        strokeWidth="1.2"
        initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ ...strokeTransition, delay: shouldReduceMotion ? 0 : 0.25 }}
      />
      <motion.path
        d="M160 156C146 149 136 138 132 124C144 130 153 140 160 156Z"
        stroke="currentColor"
        strokeWidth="1.1"
        initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ ...strokeTransition, delay: shouldReduceMotion ? 0 : 0.3 }}
      />
      <motion.path
        d="M160 156C174 149 184 138 188 124C176 130 167 140 160 156Z"
        stroke="currentColor"
        strokeWidth="1.1"
        initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ ...strokeTransition, delay: shouldReduceMotion ? 0 : 0.3 }}
      />
    </svg>
  );
}

/**
 * Full-width 1px hairline-light rule drawing outward from the center 36px lotus SVG.
 */
export function LotusSectionDivider({
  className = "",
}: {
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`flex items-center gap-5 w-full ${className}`}
      aria-hidden="true"
    >
      <motion.span
        initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "right center" }}
        className="h-px flex-1 bg-hairline-light"
      />
      <svg
        viewBox="0 0 36 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-6 text-kasavu shrink-0"
      >
        <path
          d="M18 3C21 8.5 21 14 18 20C15 14 15 8.5 18 3Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M18 20C11.5 17 8 11.5 9 6.5C13 8.5 15.5 13 18 20Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M18 20C24.5 17 28 11.5 27 6.5C23 8.5 20.5 13 18 20Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
      <motion.span
        initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
        className="h-px flex-1 bg-hairline-light"
      />
    </div>
  );
}

/**
 * Minimal fine-line #B5945B Kerala Nilavilakku (lamp) icon.
 */
export function NilavilakkuIcon({
  className = "w-7 h-7 text-kasavu",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 4C19.8 7.2 20.2 9.8 18 12.2C15.8 9.8 16.2 7.2 18 4Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M10 15.5H26C24.6 19 21.6 20.5 18 20.5C14.4 20.5 11.4 19 10 15.5Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M18 20.5V29M12.5 32H23.5M14.5 29.2H21.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Minimal fine-line #B5945B architectural arch & pin icon.
 */
export function VenueArchIcon({
  className = "w-7 h-7 text-kasavu",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 31V16C8 10.4772 12.4772 6 18 6C23.5228 6 28 10.4772 28 16V31"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M18 12C15.7909 12 14 13.7909 14 16C14 19 18 23.5 18 23.5C18 23.5 22 19 22 16C22 13.7909 20.2091 12 18 12Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="16" r="1.2" fill="currentColor" />
      <path
        d="M5.5 31H30.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Minimal centered botanical sprig SVG for the RSVP stationery header.
 */
export function BotanicalSprigMinimal({
  className = "w-10 h-6 text-kasavu",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 22C16 18 28 12 42 6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M18 17C16 12 19 8 23 8C23 12 21 15 18 17Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M27 13C31 14 34 17 33 21C29 20 27 17 27 13Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="42" cy="6" r="1.5" fill="currentColor" />
    </svg>
  );
}
