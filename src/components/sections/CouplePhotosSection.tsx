"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { COUPLE_GALLERY_PHOTOS } from "@/config/invitation";
import { CouplePhotoFrame } from "../CouplePhotoFrame";
import { AnimatedHairline, LotusSectionDivider } from "../EditorialMotifs";
import { RevealSection } from "../RevealSection";

const COLLAGE_LAYOUT = [
  { aspect: "aspect-[3/4]", offset: "", caption: "01 / THE BEGINNING" },
  { aspect: "aspect-[4/5]", offset: "lg:mt-16", caption: "02 / TOGETHER" },
  { aspect: "aspect-square", offset: "lg:mt-6", caption: "03 / FOREVER" },
] as const;

export function CouplePhotosSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  // Differential parallax ranges (enabled across desktop and responsive viewports)
  const yPhoto1 = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const yPhoto2 = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop ? [25, -25] : [14, -14]
  );
  const yPhoto3 = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const parallaxValues = [yPhoto1, yPhoto2, yPhoto3];
  const enableParallax = !shouldReduceMotion;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + COUPLE_GALLERY_PHOTOS.length) %
          COUPLE_GALLERY_PHOTOS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % COUPLE_GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, handleNext, handlePrev]);

  const activePhoto =
    activeIndex !== null ? COUPLE_GALLERY_PHOTOS[activeIndex] : null;
  const activeMeta =
    activeIndex !== null
      ? COLLAGE_LAYOUT[activeIndex] ?? COLLAGE_LAYOUT[0]
      : null;

  return (
    <RevealSection className="bg-linen pt-20 pb-8 sm:pt-28 sm:pb-12 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-10">
          <div className="md:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-kasavu mb-3">
              Editorial Portraits
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-palm font-medium tracking-[-0.02em] leading-[1.05]">
              Two Lives, One Promise
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm sm:text-base text-palm-muted font-normal leading-relaxed">
              A quiet collection of moments leading us to Njeezhoor, Kerala.
            </p>
          </div>
        </div>

        <AnimatedHairline className="mb-12 sm:mb-16" />

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-start"
        >
          {COUPLE_GALLERY_PHOTOS.map((photo, index) => {
            const spec = COLLAGE_LAYOUT[index] ?? COLLAGE_LAYOUT[0];
            const isCenter = index === 1;

            return (
              <motion.div
                key={photo.id}
                style={
                  enableParallax
                    ? { y: parallaxValues[index] }
                    : undefined
                }
                className={spec.offset}
              >
                <CouplePhotoFrame
                  photo={photo}
                  captionLabel={spec.caption}
                  cropMarks={isCenter}
                  layoutId={
                    shouldReduceMotion ? undefined : `gallery-photo-${photo.id}`
                  }
                  onClick={() => setActiveIndex(index)}
                  aspectClassName={spec.aspect}
                />
              </motion.div>
            );
          })}
        </div>

        <LotusSectionDivider className="mt-20 sm:mt-28" />
      </div>

      {/* Click-to-Expand Editorial Lightbox */}
      <AnimatePresence>
        {activePhoto && activeMeta && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-palm/95 backdrop-blur-sm p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo"
              className="fixed top-5 right-5 sm:top-8 sm:right-8 z-20 p-2.5 border border-hairline-dark text-linen/85 hover:text-linen hover:border-linen/50 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              className="fixed left-3 sm:left-8 top-1/2 -translate-y-1/2 z-20 p-2.5 border border-hairline-dark bg-palm/60 text-linen/85 hover:text-linen hover:border-linen/50 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              className="fixed right-3 sm:right-8 top-1/2 -translate-y-1/2 z-20 p-2.5 border border-hairline-dark bg-palm/60 text-linen/85 hover:text-linen hover:border-linen/50 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Expanded Image Container */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl flex flex-col items-center"
            >
              <motion.div
                layoutId={
                  shouldReduceMotion
                    ? undefined
                    : `gallery-photo-${activePhoto.id}`
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-h-[75vh] aspect-[4/5] border border-kasavu/50 bg-palm overflow-hidden"
              >
                {activePhoto.src && (
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 680px"
                    className="object-contain"
                  />
                )}
              </motion.div>

              <p className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-linen/80">
                {activeMeta.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </RevealSection>
  );
}
