"use client";

import { ArrowUpRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/invitation";
import {
  AnimatedHairline,
  NilavilakkuIcon,
  VenueArchIcon,
} from "../EditorialMotifs";
import { RevealSection } from "../RevealSection";

function downloadEngagementIcs() {
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ananthanunni & Gayathri//Engagement Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:engagement-ananthanunni-gayathri-20270217@invitation",
    "DTSTAMP:20261208T000000Z",
    "DTSTART:20270217T053000Z",
    "DTEND:20270217T063000Z",
    "SUMMARY:Ananthanunni & Gayathri — Engagement",
    "DESCRIPTION:Together with joy, we invite you to celebrate our engagement.",
    "LOCATION:Le Grand Convention Centre, Njeezhoor, Kerala",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ananthanunni-gayathri-engagement.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function EventDetailsSection() {
  return (
    <RevealSection
      id="event-details"
      className="relative overflow-hidden bg-linen py-12 sm:py-20 px-5 sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-arch-trellis-light mask-radial-edges opacity-[0.04]"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="mb-8 flex items-baseline justify-between">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-kasavu">
            The Celebration
          </p>
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-palm-muted">
            When &amp; Where
          </p>
        </div>

        <AnimatedHairline />

        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-hairline-light">
          {/* Left Column: 01 / THE CEREMONY */}
          <div className="py-10 sm:py-14 md:pr-12 border-b md:border-b-0 md:border-r border-hairline-light flex flex-col justify-between">
            <div>
              <NilavilakkuIcon className="w-7 h-7 text-kasavu mb-5" />
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-palm-muted mb-4">
                01 / The Ceremony
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-palm font-medium tracking-[-0.02em] leading-[1.08]">
                {EVENT_CONFIG.dateDisplay}
              </h3>
              <p className="mt-3 font-serif italic text-2xl sm:text-3xl text-palm-muted">
                {EVENT_CONFIG.timeRangeDisplay}
              </p>

              <button
                type="button"
                onClick={downloadEngagementIcs}
                className="
                  mt-5 inline-block pb-0.5 border-b border-palm/40 hover:border-palm
                  font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-palm
                  transition-colors duration-200 cursor-pointer
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kasavu
                "
              >
                + Add to Calendar
              </button>
            </div>

            <p className="mt-8 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-palm-muted">
              {EVENT_CONFIG.eventTitle} · Indian Standard Time (IST)
            </p>
          </div>

          {/* Right Column: 02 / THE VENUE */}
          <div className="py-10 sm:py-14 md:pl-12 flex flex-col justify-between">
            <div>
              <VenueArchIcon className="w-7 h-7 text-kasavu mb-5" />
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-palm-muted mb-4">
                02 / The Venue
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-palm font-medium tracking-[-0.02em] leading-[1.08]">
                {EVENT_CONFIG.venue.name}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-palm-muted font-normal leading-relaxed">
                {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.locality}
              </p>
            </div>

            <div className="mt-8">
              <a
                href={EVENT_CONFIG.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group inline-flex items-center gap-2.5 px-6 py-3.5
                  bg-palm text-linen hover:bg-[#2A4034]
                  font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em]
                  transition-colors duration-300
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kasavu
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
