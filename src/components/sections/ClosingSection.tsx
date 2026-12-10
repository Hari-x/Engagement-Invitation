import { EVENT_CONFIG } from "@/config/invitation";
import { BotanicalSprigMinimal } from "../EditorialMotifs";

export function ClosingSection() {
  return (
    <footer className="relative z-10 px-6 pb-16 sm:pb-24">
      <div
        className="max-w-4xl mx-auto h-px bg-[#F4F1EA]/16 mb-14 sm:mb-18"
        aria-hidden="true"
      />

      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
        <BotanicalSprigMinimal className="w-9 h-5 text-[#B5945B] mb-3" />

        {/* Centered golden A & G monogram flanked by short horizontal hairlines */}
        <div className="flex items-center gap-4 mb-6">
          <span className="h-px w-10 bg-[#B5945B]/40" aria-hidden="true" />
          <span className="font-serif text-2xl tracking-wider text-[#B5945B]">
            A &amp; G
          </span>
          <span className="h-px w-10 bg-[#B5945B]/40" aria-hidden="true" />
        </div>

        <p className="font-serif italic text-2xl sm:text-3xl text-[#F4F1EA] tracking-[-0.01em]">
          With love, {EVENT_CONFIG.coupleNames}
        </p>

        <p className="mt-5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#B5945B]/70">
          09°44&apos;N 76°28&apos;E · Njeezhoor, Kerala
        </p>
      </div>
    </footer>
  );
}
