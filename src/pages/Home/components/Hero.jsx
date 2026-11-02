import React from 'react';
import courtImg from '../../../assets/vanchiyoor-court.jpg';

const Hero = () => {
  return (
    <section className="relative w-full bg-[#F7F3EB] text-[#14243A] overflow-hidden">
      {/* ========================================================
          DESKTOP VIEW (lg and above)
      ======================================================== */}
      <div className="hidden lg:block relative min-h-[740px] xl:min-h-[780px] w-full">
        {/* Background Courthouse Architectural Image (Right Side) */}
        <div className="absolute right-0 top-0 bottom-0 w-[58%] xl:w-[55%] h-full pointer-events-none select-none z-0">
          <img
            src={courtImg}
            alt="District Court Vanchiyoor Thiruvananthapuram"
            className="w-full h-full object-cover object-left-top"
          />
          {/* Smooth Warm Ivory Gradient Fade to merge with left panel */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F3EB] via-[#F7F3EB]/80 to-transparent w-[50%] h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F7F3EB]/40 via-transparent to-[#F7F3EB]/30 h-full w-full" />

          {/* Right Column Overlay: Legal Competencies Vertical Accent */}
          <div className="absolute right-10 xl:right-16 top-1/2 -translate-y-1/2 flex flex-col items-center gap-5 z-10 text-center select-none">
            <div className="w-[1px] h-14 bg-[#B69A62]/60" />
            <span className="text-[10px] tracking-[0.25em] text-[#F7F3EB] font-sans font-medium uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              Advice
            </span>
            <div className="w-5 h-[1px] bg-[#B69A62]/70" />
            <span className="text-[10px] tracking-[0.25em] text-[#F7F3EB] font-sans font-medium uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              Representation
            </span>
            <div className="w-5 h-[1px] bg-[#B69A62]/70" />
            <span className="text-[10px] tracking-[0.25em] text-[#F7F3EB] font-sans font-medium uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              Dispute Resolution
            </span>
            <div className="w-5 h-[1px] bg-[#B69A62]/70" />
            <span className="text-[10px] tracking-[0.25em] text-[#F7F3EB] font-sans font-medium uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              Legal Drafting
            </span>
            <div className="w-[1px] h-14 bg-[#B69A62]/60" />
          </div>
        </div>

        {/* Desktop Left Foreground Content */}
        <div className="relative z-10 max-w-[1360px] mx-auto px-8 xl:px-12 h-full min-h-[740px] xl:min-h-[780px] flex flex-col justify-center">
          <div className="max-w-xl xl:max-w-2xl py-16">
            {/* Kicker / Location Badge */}
            <div className="flex items-center gap-3.5 mb-7">
              <span className="w-10 h-[1.5px] bg-[#B69A62] inline-block shrink-0" />
              <div className="flex flex-col">
                <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#786b59] uppercase leading-none">
                  District Court · Vanchiyoor
                </span>
                <span className="font-sans text-[10px] font-medium tracking-[0.24em] text-[#786b59]/80 uppercase leading-none mt-1">
                  Thiruvananthapuram, Kerala
                </span>
              </div>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-serif text-[68px] xl:text-[76px] leading-[1.04] tracking-[-0.015em] font-medium mb-6">
              <span className="block text-[#14243A]">Your Legal</span>
              <span className="block text-[#14243A]">Matters.</span>
              <span className="block text-[#B69A62]">In Trusted Hands.</span>
            </h1>

            {/* Description Subtitle */}
            <p className="font-sans text-[16px] xl:text-[17px] text-[#475569] leading-relaxed max-w-lg mb-9">
              Legal guidance and representation for individuals, families and businesses in
              Thiruvananthapuram and across Kerala.
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 mb-14">
              <a
                href="#enquire"
                className="font-sans font-semibold text-sm px-8 py-3.5 bg-[#B69A62] hover:bg-[#c6ab73] text-[#14243A] rounded-[2px] inline-flex items-center gap-2 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <span>Enquire Now</span>
                <span className="text-base leading-none">→</span>
              </a>

              <a
                href="#practice-areas"
                className="font-sans font-medium text-sm px-7 py-3.5 border border-[#B69A62] hover:border-[#14243A] bg-transparent hover:bg-white/70 text-[#14243A] rounded-[2px] inline-flex items-center transition-all duration-200"
              >
                View Practice Areas
              </a>
            </div>

            {/* 3 Pillar Feature Highlights */}
            <div className="grid grid-cols-3 gap-6 pt-7 border-t border-[#B69A62]/20">
              {/* Highlight 1: Courts */}
              <div className="flex items-start gap-3 border-l border-[#B69A62]/60 pl-3">
                <svg
                  className="w-5 h-5 text-[#B69A62] shrink-0 mt-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z" />
                  <path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z" />
                  <path d="M7 21h10" />
                  <path d="M12 3v18" />
                  <path d="M3 7h18" />
                </svg>
                <span className="font-sans text-[12.5px] font-medium text-[#14243A] leading-tight">
                  All major courts in <br />
                  Thiruvananthapuram district
                </span>
              </div>

              {/* Highlight 2: Consultation */}
              <div className="flex items-start gap-3 border-l border-[#B69A62]/40 pl-3">
                <svg
                  className="w-5 h-5 text-[#B69A62] shrink-0 mt-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <line x1="10" y1="9" x2="8" y2="9" />
                </svg>
                <span className="font-sans text-[12.5px] font-medium text-[#14243A] leading-tight">
                  Legal consultation <br />
                  and representation
                </span>
              </div>

              {/* Highlight 3: Clients */}
              <div className="flex items-start gap-3 border-l border-[#B69A62]/40 pl-3">
                <svg
                  className="w-5 h-5 text-[#B69A62] shrink-0 mt-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span className="font-sans text-[12.5px] font-medium text-[#14243A] leading-tight">
                  Individuals, families <br />
                  and businesses
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          MOBILE VIEW (screen < lg)
      ======================================================== */}
      <div className="block lg:hidden w-full">
        {/* Top Courthouse Architecture Photo Card */}
        <div className="w-full relative aspect-[16/11] sm:aspect-[16/9] overflow-hidden bg-[#14243A]">
          <img
            src={courtImg}
            alt="District Court Vanchiyoor"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle bottom shadow gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="px-5 sm:px-8 py-8 sm:py-10 bg-[#F7F3EB] flex flex-col">
          {/* Location Kicker */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1.5px] bg-[#B69A62] inline-block shrink-0" />
            <div className="flex flex-col">
              <span className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#786b59] uppercase leading-none">
                District Court · Vanchiyoor
              </span>
              <span className="font-sans text-[9.5px] font-medium tracking-[0.22em] text-[#786b59]/80 uppercase leading-none mt-1">
                Thiruvananthapuram, Kerala
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-[42px] sm:text-[50px] leading-[1.08] tracking-[-0.01em] font-medium mb-4">
            <span className="block text-[#14243A]">Your Legal</span>
            <span className="block text-[#14243A]">Matters.</span>
            <span className="block text-[#B69A62]">In Trusted Hands.</span>
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
            Legal guidance and representation for individuals, families and businesses in
            Thiruvananthapuram and across Kerala.
          </p>

          {/* Buttons (Stacked) */}
          <div className="flex flex-col gap-3 mb-8 w-full">
            <a
              href="#enquire"
              className="w-full font-sans font-semibold text-sm py-3.5 bg-[#B69A62] active:bg-[#c6ab73] text-[#14243A] rounded-[2px] flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <span>Enquire Now</span>
              <span className="text-base leading-none">→</span>
            </a>

            <a
              href="#practice-areas"
              className="w-full font-sans font-medium text-sm py-3.5 border border-[#B69A62] bg-[#F7F3EB] active:bg-white text-[#14243A] rounded-[2px] flex items-center justify-center transition-all"
            >
              View Practice Areas
            </a>
          </div>

          {/* 3 Pillars List (Stacked for Mobile) */}
          <div className="flex flex-col gap-4 pt-6 border-t border-[#B69A62]/20">
            {/* Feature 1 */}
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-[#B69A62]/10 flex items-center justify-center shrink-0">
                <svg
                  className="w-4.5 h-4.5 text-[#B69A62]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z" />
                  <path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z" />
                  <path d="M7 21h10" />
                  <path d="M12 3v18" />
                  <path d="M3 7h18" />
                </svg>
              </div>
              <span className="font-sans text-xs sm:text-sm font-medium text-[#14243A] leading-snug">
                All major courts in Thiruvananthapuram district
              </span>
            </div>

            {/* Feature 2 */}
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-[#B69A62]/10 flex items-center justify-center shrink-0">
                <svg
                  className="w-4.5 h-4.5 text-[#B69A62]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <line x1="10" y1="9" x2="8" y2="9" />
                </svg>
              </div>
              <span className="font-sans text-xs sm:text-sm font-medium text-[#14243A] leading-snug">
                Legal consultation and representation
              </span>
            </div>

            {/* Feature 3 */}
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-[#B69A62]/10 flex items-center justify-center shrink-0">
                <svg
                  className="w-4.5 h-4.5 text-[#B69A62]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <span className="font-sans text-xs sm:text-sm font-medium text-[#14243A] leading-snug">
                Individuals, families and businesses
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
