"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BotanicalSprigMinimal } from "../EditorialMotifs";

const PALETTE_SWATCHES = [
  { name: "Rani Pink", hex: "#B0305C" },
  { name: "Peach", hex: "#F0AF8B" },
  { name: "Orange", hex: "#E27D30" },
  { name: "Maroon", hex: "#4B0410" },
  { name: "Sandal", hex: "#D8C5A8" },
] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const swatchVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function DressCodeSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="dress-code"
      className="relative overflow-hidden bg-[#F4F1EA]"
    >
      {/* Subtle arch trellis pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-arch-trellis-light mask-radial-edges opacity-[0.03]"
        aria-hidden="true"
      />

      {/* Centered horizontal hairline separating from When & Where */}
      <div className="relative z-10 px-6">
        <div
          className="max-w-4xl mx-auto h-px bg-[#B5945B]/30"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
        <BotanicalSprigMinimal className="w-9 h-5 text-[#B5945B] mx-auto mb-3" />

        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#8C7042]">
          Dress Code
        </p>

        <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#192A21] tracking-[-0.02em] mt-2">
          A Touch of Colour
        </h2>

        <p className="font-sans text-sm text-[#3E4F45] max-w-lg mx-auto leading-relaxed mt-4">
          Add a little colour to our celebration! We&apos;d love for you to
          dress in any of the shades from our chosen palette.
        </p>

        <p className="font-sans text-[11px] uppercase tracking-[0.2em] font-medium text-[#192A21] mt-10 mb-6">
          Our Colour Palette
        </p>

        {/* Five Matted Stationery Swatches */}
        <motion.div
          variants={shouldReduceMotion ? undefined : containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-wrap justify-center gap-4 sm:grid sm:grid-cols-5 sm:gap-5 max-w-3xl mx-auto"
        >
          {PALETTE_SWATCHES.map((swatch) => (
            <motion.div
              key={swatch.name}
              variants={shouldReduceMotion ? undefined : swatchVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-[28%] min-w-[92px] sm:w-full sm:min-w-0 flex flex-col items-center"
            >
              <div className="w-full p-1.5 bg-[#F4F1EA] border border-[#B5945B]/45 hover:border-[#B5945B] shadow-[0_6px_18px_rgba(25,42,33,0.06)] transition-colors duration-200">
                <div
                  className="aspect-[3/4] w-full ring-1 ring-inset ring-black/5"
                  style={{
                    backgroundColor: swatch.hex,
                    forcedColorAdjust: "none",
                  }}
                  aria-label={`${swatch.name} colour swatch`}
                />
              </div>
              <p className="font-serif italic text-base md:text-lg text-[#192A21] mt-3">
                {swatch.name}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <p className="font-sans text-xs md:text-sm text-[#3E4F45]/85 max-w-xl mx-auto leading-relaxed mt-10">
          Feel free to choose whichever shade you love. The palette is simply a
          suggestion. What matters most to us is having you there, feeling happy
          and comfortable.
        </p>
      </div>
    </section>
  );
}
