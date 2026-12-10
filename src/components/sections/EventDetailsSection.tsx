"use client";

import { ArrowUpRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/invitation";
import { getGoogleCalendarUrl } from "@/lib/calendar";
import { NilavilakkuIcon, VenueArchIcon } from "../EditorialMotifs";
import { RevealSection } from "../RevealSection";

export function EventDetailsSection() {
  return (
    <RevealSection
      id="event-details"
      className="relative overflow-hidden bg-[#F4F1EA] py-16 sm:py-24 px-6"
    >
      {/* Subtle arch trellis pattern (opacity 0.03 on Linen) */}
      <div
        className="pointer-events-none absolute inset-0 bg-arch-trellis-light mask-radial-edges opacity-[0.03]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Centered Lotus Ornament + When & Where Heading */}
        <div className="text-center flex flex-col items-center mb-12">
          <svg
            viewBox="0 0 36 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-9 h-6 text-[#B5945B] mb-3"
            aria-hidden="true"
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
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#8C7042] mb-2">
            The Celebration
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#192A21] font-medium tracking-[-0.02em]">
            When &amp; Where
          </h2>
        </div>

        {/* Two Matching Stationed Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Card: 01 / THE CEREMONY */}
          <div className="bg-[#F4F1EA]/50 border border-[#B5945B]/25 p-8 flex flex-col justify-between">
            <div>
              <NilavilakkuIcon className="w-7 h-7 text-[#B5945B] mb-5" />
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#8C7042] mb-3">
                01 / The Ceremony
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#192A21] font-medium tracking-[-0.02em] leading-[1.08]">
                {EVENT_CONFIG.dateDisplay}
              </h3>
              <p className="mt-2.5 font-serif italic text-xl sm:text-2xl text-[#3E4F45]">
                {EVENT_CONFIG.timeRangeDisplay} IST
              </p>
            </div>

            <div className="mt-8">
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center px-4 py-2.5
                  border border-[#B5945B]/45 hover:border-[#B5945B] hover:bg-[#B5945B]/10
                  font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#192A21]
                  transition-colors duration-200
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5945B]
                "
              >
                + Add to Calendar
              </a>
            </div>
          </div>

          {/* Right Card: 02 / THE VENUE */}
          <div className="bg-[#F4F1EA]/50 border border-[#B5945B]/25 p-8 flex flex-col justify-between">
            <div>
              <VenueArchIcon className="w-7 h-7 text-[#B5945B] mb-5" />
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#8C7042] mb-3">
                02 / The Venue
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#192A21] font-medium tracking-[-0.02em] leading-[1.08]">
                {EVENT_CONFIG.venue.name}
              </h3>
              <p className="mt-3 text-sm text-[#3E4F45] font-normal leading-relaxed">
                Njeezhoor, Kottayam, Kerala, India
              </p>
            </div>

            <div className="mt-8">
              <a
                href={EVENT_CONFIG.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group inline-flex items-center gap-2.5 px-5 py-3
                  bg-[#192A21] text-[#F4F1EA] hover:bg-[#2A4034]
                  font-sans text-[11px] font-medium uppercase tracking-[0.18em]
                  transition-colors duration-300
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5945B]
                "
              >
                <span>View Location on Maps</span>
                <span
                  className="relative w-3.5 h-3.5 overflow-hidden shrink-0"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:-translate-y-full" />
                  <ArrowUpRight className="w-3.5 h-3.5 absolute inset-0 -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
