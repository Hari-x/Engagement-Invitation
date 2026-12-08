"use client";

import Image from "next/image";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";
import { ImageIcon } from "lucide-react";
import type { PhotoSlot } from "@/config/invitation";

interface CouplePhotoFrameProps {
  photo: PhotoSlot;
  priority?: boolean;
  aspectClassName?: string;
  captionLabel?: string;
  kasavuFrame?: boolean;
  cropMarks?: boolean;
  kenBurns?: boolean;
  layoutId?: string;
  onClick?: () => void;
  parallaxY?: MotionValue<number>;
  className?: string;
}

/**
 * Editorial letterpress photo frame with sharp corners, 1px hairline border,
 * subtle hover zoom, optional scroll-linked vertical parallax, Ken Burns drift,
 * and optional click-to-expand lightbox trigger.
 */
export function CouplePhotoFrame({
  photo,
  priority = false,
  aspectClassName = "aspect-[4/5]",
  captionLabel,
  kasavuFrame = false,
  cropMarks = false,
  kenBurns = false,
  layoutId,
  onClick,
  parallaxY,
  className = "",
}: CouplePhotoFrameProps) {
  const shouldReduceMotion = useReducedMotion();
  const borderClass = kasavuFrame
    ? "border border-kasavu/70"
    : "border border-hairline-light";

  const frameContent = (
    <motion.div
      layoutId={layoutId}
      className={`relative w-full overflow-hidden bg-linen-deep/60 ${borderClass} ${aspectClassName}`}
    >
      {photo.src ? (
        <motion.div
          style={parallaxY ? { y: parallaxY } : undefined}
          animate={
            kenBurns && !shouldReduceMotion
              ? { scale: [1, 1.04, 1] }
              : undefined
          }
          transition={
            kenBurns && !shouldReduceMotion
              ? { duration: 18, ease: "easeInOut", repeat: Infinity }
              : undefined
          }
          className={`absolute inset-0 ${parallaxY ? "scale-[1.08]" : ""}`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 480px"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </motion.div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-linen-deep/45 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <div className="w-10 h-10 border border-hairline-light bg-linen flex items-center justify-center mb-4">
            <ImageIcon className="w-4 h-4 text-palm-muted stroke-[1.5]" />
          </div>
          <p className="font-serif text-lg sm:text-xl text-palm tracking-tight">
            {photo.placeholderLabel}
          </p>
        </div>
      )}
    </motion.div>
  );

  return (
    <figure className={`group relative ${className}`}>
      {cropMarks && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -left-2 w-2 h-2 border-t border-l border-kasavu"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-2 w-2 h-2 border-t border-r border-kasavu"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -left-2 w-2 h-2 border-b border-l border-kasavu"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -right-2 w-2 h-2 border-b border-r border-kasavu"
          />
        </>
      )}

      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          aria-label={`View ${photo.alt}`}
          className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kasavu"
        >
          {frameContent}
        </button>
      ) : (
        frameContent
      )}

      {captionLabel && (
        <figcaption className="mt-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-palm-muted">
          {captionLabel}
        </figcaption>
      )}
    </figure>
  );
}
