"use client";

import { useRef, useState, type FormEvent } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import {
  normalizeIndianPhone,
  validateGuestName,
  type RsvpResponseValue,
} from "@/lib/rsvp-validation";
import { BotanicalSprigMinimal } from "../EditorialMotifs";

function PostmarkStamp({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 156 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none text-[#B5945B] opacity-75 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <path
          id="postmark-top-arc"
          d="M 75, 48 m -31, 0 a 31,31 0 1,1 62,0"
        />
        <path
          id="postmark-bottom-arc"
          d="M 75, 48 m -33, 0 a 33,33 0 1,0 66,0"
        />
      </defs>

      {/* Wavy horizontal cancellation lines extending to the left */}
      <path
        d="M 6 30 Q 18 26 30 30 T 54 30 T 72 30"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M 2 39 Q 14 35 26 39 T 50 39 T 68 39"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M 6 48 Q 18 44 30 48 T 54 48 T 68 48"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M 2 57 Q 14 53 26 57 T 50 57 T 68 57"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M 6 66 Q 18 62 30 66 T 54 66 T 72 66"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />

      {/* Double-ring circular stamp */}
      <circle
        cx="108"
        cy="48"
        r="40"
        fill="#F4F1EA"
        fillOpacity="0.92"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle
        cx="108"
        cy="48"
        r="24"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.7"
      />

      {/* Top & bottom curved postmark text */}
      <g transform="translate(33 0)">
        <text
          fill="currentColor"
          fontSize="6.6"
          fontWeight="600"
          letterSpacing="1.5"
        >
          <textPath
            href="#postmark-top-arc"
            startOffset="50%"
            textAnchor="middle"
          >
            NJEEZHOOR · KERALA
          </textPath>
        </text>
        <text
          fill="currentColor"
          fontSize="6.4"
          fontWeight="600"
          letterSpacing="1.6"
        >
          <textPath
            href="#postmark-bottom-arc"
            startOffset="50%"
            textAnchor="middle"
          >
            17 FEB 2027
          </textPath>
        </text>
      </g>

      {/* Tiny minimalist botanical sprig in the center */}
      <path
        d="M101 54C106 50 110 46 115 41"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M106 49C104 45 106 42 109 42C109 45 108 47 106 49Z"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <circle cx="115.5" cy="40.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function RsvpSection() {
  const [selectedResponse, setSelectedResponse] =
    useState<RsvpResponseValue | null>(null);
  const [guestName, setGuestName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [wishes, setWishes] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    guestName?: string;
    phoneNumber?: string;
  }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResponse, setSubmittedResponse] =
    useState<RsvpResponseValue | null>(null);

  const isSubmittingRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSelectOption = (choice: RsvpResponseValue) => {
    if (isSubmitting || submittedResponse) return;
    setSelectedResponse(choice);
    setSubmitError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedResponse || isSubmittingRef.current) return;

    const nameCheck = validateGuestName(guestName);
    const phoneCheck = normalizeIndianPhone(phoneNumber);

    if (!nameCheck.valid || !phoneCheck.valid) {
      setFieldErrors({
        guestName: nameCheck.error,
        phoneNumber: phoneCheck.error,
      });
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    isSubmittingRef.current = true;

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: nameCheck.value,
          phoneNumber: phoneCheck.normalized,
          response: selectedResponse,
          message: wishes.trim() || undefined,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        response?: RsvpResponseValue;
      } | null;

      if (!res.ok || !data?.ok) {
        setSubmitError(
          data?.error ||
            "We couldn't submit your RSVP right now. Please try again."
        );
        return;
      }

      if (selectedResponse === "YES") {
        confetti({
          particleCount: 45,
          spread: 60,
          colors: ["#B5945B", "#192A21", "#F4F1EA"],
          disableForReducedMotion: true,
        });
      }

      setSubmittedResponse(selectedResponse);
    } catch {
      setSubmitError(
        "Unable to reach the server. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
      isSubmittingRef.current = false;
    }
  };

  return (
    <section
      id="rsvp"
      className="relative z-10 pt-16 pb-24 sm:pt-24 sm:pb-28 px-4 sm:px-8"
    >
      {/* Layered Envelope & Postcard Composition */}
      <div className="relative max-w-2xl mx-auto">
        {/* Background Layer: The Linen Postal Envelope */}
        <div className="relative w-full bg-[#EAE4D5] shadow-md md:shadow-[0_24px_60px_rgba(0,0,0,0.35)] pt-20 pb-2 sm:pt-24 sm:pb-3">
          {/* Envelope Flap & Side-Fold Crease Lines */}
          <svg
            viewBox="0 0 600 260"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 w-full h-44 sm:h-52"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="0"
              x2="300"
              y2="168"
              stroke="rgba(25, 42, 33, 0.12)"
              strokeWidth="1"
            />
            <line
              x1="600"
              y1="0"
              x2="300"
              y2="168"
              stroke="rgba(25, 42, 33, 0.12)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="260"
              x2="135"
              y2="145"
              stroke="rgba(25, 42, 33, 0.08)"
              strokeWidth="1"
            />
            <line
              x1="600"
              y1="260"
              x2="465"
              y2="145"
              stroke="rgba(25, 42, 33, 0.08)"
              strokeWidth="1"
            />
          </svg>

          {/* Brass Nameplate Plaque */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10">
            <div className="inline-flex items-center gap-3 bg-gradient-to-b from-[#D5B982] via-[#B89862] to-[#997942] border border-[#7E6130]/50 shadow-sm rounded-[2px] px-5 py-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#192A21]/45 border border-[#F4F1EA]/40"
                aria-hidden="true"
              />
              <span className="font-sans text-[10px] tracking-[0.22em] font-semibold uppercase text-[#192A21] whitespace-nowrap">
                R.S.V.P. Post
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#192A21]/45 border border-[#F4F1EA]/40"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Foreground Layer: The Letterpress RSVP Postcard */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-[94%] sm:w-[90%] mx-auto -mb-10 sm:-mb-12 bg-[#F4F1EA] text-[#192A21] shadow-sm md:shadow-[0_14px_35px_rgba(0,0,0,0.22)]"
          >
            {/* Inset 1px Kasavu gold border */}
            <div
              className="pointer-events-none absolute inset-3 border border-[#B5945B]/45"
              aria-hidden="true"
            />

            {/* Subtle notched / inverted corner accents on the inset border */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-b border-r border-[#B5945B]/60 bg-[#F4F1EA]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-b border-l border-[#B5945B]/60 bg-[#F4F1EA]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-t border-r border-[#B5945B]/60 bg-[#F4F1EA]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-t border-l border-[#B5945B]/60 bg-[#F4F1EA]"
            />

            {/* Top-Right Circular Postmark Stamp */}
            <PostmarkStamp className="absolute top-5 right-5 sm:top-7 sm:right-8 w-20 h-12 sm:w-32 sm:h-20 z-10" />

            <div className="relative z-20 px-6 py-10 sm:px-12 sm:py-12">
              {/* Postcard Header */}
              <div className="text-center mb-9 flex flex-col items-center">
                <BotanicalSprigMinimal className="w-10 h-6 text-[#B5945B] mb-3.5" />
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C7042]">
                  RSVP
                </p>
                <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#192A21] font-medium tracking-[-0.02em]">
                  Kindly Reply
                </h2>
                <p className="mt-3 text-sm text-[#3E4F45] font-normal leading-relaxed max-w-sm">
                  Please let us know if you can be part of our special day.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submittedResponse ? (
                  <motion.div
                    key="rsvp-thank-you"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="py-6 text-center space-y-4"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="w-10 h-10 border border-[#192A21]/30 text-[#192A21] flex items-center justify-center mx-auto">
                      <Check className="w-4 h-4" />
                    </div>
                    <p className="font-serif text-2xl sm:text-3xl text-[#192A21] tracking-[-0.01em]">
                      {submittedResponse === "YES"
                        ? `Thank you, ${guestName.trim()}! We're delighted that you'll be joining us.`
                        : `Thank you for letting us know, ${guestName.trim()}. We'll miss celebrating with you.`}
                    </p>
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#3E4F45]">
                      {submittedResponse === "YES"
                        ? "Response Confirmed · 17 February 2027"
                        : "Response Recorded"}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="rsvp-selector" className="space-y-8">
                    {/* Corner-bracketed Ticket Response Pills */}
                    <div className="relative p-2 sm:p-3">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#192A21]/25"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#192A21]/25"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#192A21]/25"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#192A21]/25"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => handleSelectOption("YES")}
                          aria-pressed={selectedResponse === "YES"}
                          className={`
                            p-1 border transition-colors duration-200 cursor-pointer
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#192A21]
                            ${
                              selectedResponse === "YES"
                                ? "border-[#192A21] bg-[#192A21] text-[#F4F1EA]"
                                : "border-[#B5945B]/55 bg-[#F4F1EA] text-[#192A21] hover:border-[#192A21]"
                            }
                          `}
                        >
                          <span
                            className={`block w-full py-3 px-4 border font-sans text-xs font-semibold uppercase tracking-[0.16em] ${
                              selectedResponse === "YES"
                                ? "border-[#F4F1EA]/30"
                                : "border-[#B5945B]/45"
                            }`}
                          >
                            Joyfully Accepts
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectOption("NO")}
                          aria-pressed={selectedResponse === "NO"}
                          className={`
                            p-1 border transition-colors duration-200 cursor-pointer
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#192A21]
                            ${
                              selectedResponse === "NO"
                                ? "border-[#192A21] bg-[#192A21] text-[#F4F1EA]"
                                : "border-[#B5945B]/55 bg-[#F4F1EA] text-[#192A21] hover:border-[#192A21]"
                            }
                          `}
                        >
                          <span
                            className={`block w-full py-3 px-4 border font-sans text-xs font-semibold uppercase tracking-[0.16em] ${
                              selectedResponse === "NO"
                                ? "border-[#F4F1EA]/30"
                                : "border-[#B5945B]/45"
                            }`}
                          >
                            Regretfully Declines
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Expandable Stationery Form */}
                    <AnimatePresence initial={false}>
                      {selectedResponse && (
                        <motion.form
                          key="rsvp-form"
                          onSubmit={handleSubmit}
                          noValidate
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 space-y-6 border-t border-[#192A21]/20">
                            <div>
                              <label
                                htmlFor="rsvp-guest-name"
                                className="block font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#2C3D34] mb-2"
                              >
                                Guest Name
                              </label>
                              <input
                                id="rsvp-guest-name"
                                name="guestName"
                                type="text"
                                autoComplete="name"
                                required
                                value={guestName}
                                onChange={(e) => {
                                  setGuestName(e.target.value);
                                  if (fieldErrors.guestName) {
                                    setFieldErrors((prev) => ({
                                      ...prev,
                                      guestName: undefined,
                                    }));
                                  }
                                }}
                                placeholder="Enter your full name"
                                disabled={isSubmitting}
                                aria-invalid={Boolean(fieldErrors.guestName)}
                                aria-describedby={
                                  fieldErrors.guestName
                                    ? "rsvp-name-error"
                                    : undefined
                                }
                                className="
                                  w-full rounded-none border-b border-[#192A21]/40 bg-transparent px-0 py-2.5 text-base text-[#192A21]
                                  placeholder:text-[#3E4F45]/70
                                  focus:outline-none focus:border-[#192A21]
                                  disabled:opacity-60
                                "
                              />
                              {fieldErrors.guestName && (
                                <p
                                  id="rsvp-name-error"
                                  className="mt-2 font-sans text-xs font-medium text-[#7A2E2E]"
                                >
                                  {fieldErrors.guestName}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="rsvp-phone-number"
                                className="block font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#2C3D34] mb-2"
                              >
                                Phone Number
                              </label>
                              <div className="flex items-baseline border-b border-[#192A21]/40 focus-within:border-[#192A21]">
                                <span
                                  className="pr-3 py-2.5 font-sans text-sm font-semibold tracking-[0.08em] text-[#2C3D34] select-none"
                                  aria-hidden="true"
                                >
                                  +91
                                </span>
                                <input
                                  id="rsvp-phone-number"
                                  name="phoneNumber"
                                  type="tel"
                                  inputMode="tel"
                                  autoComplete="tel-national"
                                  required
                                  value={phoneNumber}
                                  onChange={(e) => {
                                    setPhoneNumber(e.target.value);
                                    if (fieldErrors.phoneNumber) {
                                      setFieldErrors((prev) => ({
                                        ...prev,
                                        phoneNumber: undefined,
                                      }));
                                    }
                                    if (submitError) setSubmitError(null);
                                  }}
                                  placeholder="10-digit mobile number"
                                  disabled={isSubmitting}
                                  aria-invalid={Boolean(fieldErrors.phoneNumber)}
                                  aria-describedby={
                                    fieldErrors.phoneNumber
                                      ? "rsvp-phone-error"
                                      : undefined
                                  }
                                  className="
                                    w-full rounded-none bg-transparent py-2.5 text-base text-[#192A21]
                                    placeholder:text-[#3E4F45]/70
                                    focus:outline-none disabled:opacity-60
                                  "
                                />
                              </div>
                              {fieldErrors.phoneNumber && (
                                <p
                                  id="rsvp-phone-error"
                                  className="mt-2 font-sans text-xs font-medium text-[#7A2E2E]"
                                >
                                  {fieldErrors.phoneNumber}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="rsvp-wishes"
                                className="block font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#2C3D34] mb-2"
                              >
                                Wishes / Message (Optional)
                              </label>
                              <textarea
                                id="rsvp-wishes"
                                name="message"
                                rows={2}
                                maxLength={280}
                                value={wishes}
                                onChange={(e) => setWishes(e.target.value)}
                                placeholder="Share a warm note for the couple"
                                disabled={isSubmitting}
                                className="
                                  w-full rounded-none border-b border-[#192A21]/40 bg-transparent px-0 py-2 text-base text-[#192A21] resize-none
                                  placeholder:text-[#3E4F45]/70
                                  focus:outline-none focus:border-[#192A21]
                                  disabled:opacity-60
                                "
                              />
                            </div>

                            {submitError && (
                              <div
                                role="alert"
                                className="border border-[#7A2E2E]/40 bg-[#EAE5DA] px-4 py-3 text-sm text-[#192A21] leading-relaxed"
                              >
                                {submitError}
                              </div>
                            )}

                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="
                                w-full inline-flex items-center justify-center gap-2.5 px-6 py-4
                                bg-[#192A21] text-[#F4F1EA] font-sans text-xs font-medium uppercase tracking-[0.18em]
                                hover:bg-[#2A4034] transition-colors duration-300 cursor-pointer
                                disabled:opacity-65 disabled:cursor-not-allowed
                                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5945B]
                              "
                            >
                              {isSubmitting ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Submitting...
                                </>
                              ) : (
                                "Confirm RSVP"
                              )}
                            </button>
                          </div>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Postcard Footer */}
              <div className="mt-9 text-center">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#3E4F45]">
                  Kindly Respond by February 1, 2027
                </p>
                <div
                  className="w-24 border-b border-dotted border-[#B5945B]/60 mx-auto mt-3"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
