import React from 'react';
import courthouseImg from '../../../assets/vanchiyoor-court.jpg';

/**
 * Scales of Justice Icon
 */
const ScalesIcon = () => (
  <svg
    className="w-[26px] h-[26px] text-[#B8935B] shrink-0"
    viewBox="0 0 28 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="14" y1="4" x2="14" y2="24" />
    <line x1="8" y1="24" x2="20" y2="24" />
    <circle cx="14" cy="4" r="1.4" fill="currentColor" />
    <line x1="4" y1="8" x2="24" y2="8" />
    {/* Left Pan */}
    <line x1="4" y1="8" x2="1.5" y2="15" />
    <line x1="4" y1="8" x2="6.5" y2="15" />
    <path d="M1 15c0 2.2 2.7 4 6 4s6-1.8 6-4" />
    {/* Right Pan */}
    <line x1="24" y1="8" x2="21.5" y2="15" />
    <line x1="24" y1="8" x2="26.5" y2="15" />
    <path d="M15 15c0 2.2 2.7 4 6 4s6-1.8 6-4" />
  </svg>
);

/**
 * Legal Consultation & Representation Document Icon
 */
const DocumentIcon = () => (
  <svg
    className="w-[25px] h-[25px] text-[#B8935B] shrink-0"
    viewBox="0 0 28 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M17 3H7a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-6-6z" />
    <polyline points="17 3 17 9 23 9" />
    <line x1="9" y1="14" x2="19" y2="14" />
    <line x1="9" y1="18.5" x2="16.5" y2="18.5" />
  </svg>
);

/**
 * Individuals, Families & Businesses Group Icon
 */
const ClientsIcon = () => (
  <svg
    className="w-[26px] h-[26px] text-[#B8935B] shrink-0"
    viewBox="0 0 28 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="14" cy="8.5" r="3.2" />
    <path d="M8.5 22v-1.8a5.5 5.5 0 0 1 11 0V22" />
    <circle cx="6" cy="11.5" r="2.3" />
    <path d="M2.5 22v-1.2a3.8 3.8 0 0 1 4.2-3.6" />
    <circle cx="22" cy="11.5" r="2.3" />
    <path d="M21.3 17.2a3.8 3.8 0 0 1 4.2 3.6V22" />
  </svg>
);

const TRUST_HIGHLIGHTS = [
  {
    icon: <ScalesIcon />,
    line1: 'All major courts in',
    line2: 'Thiruvananthapuram district',
  },
  {
    icon: <DocumentIcon />,
    line1: 'Legal consultation',
    line2: 'and representation',
  },
  {
    icon: <ClientsIcon />,
    line1: 'Individuals, families',
    line2: 'and businesses',
  },
];

const SERVICE_PILLARS = [
  'ADVICE',
  'REPRESENTATION',
  'DISPUTE RESOLUTION',
  'LEGAL DRAFTING',
];

const Hero = ({ onNavigate }) => {
  const handleEnquireClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('contact');
    }
  };

  const handlePracticeClick = (e) => {
    const target = document.getElementById('practice-areas');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-full bg-[#F7F3EB] text-[#14243A] overflow-hidden"
      id="hero"
      aria-label="Hero Section"
    >
      {/* ============================================================== */}
      {/* MOBILE TOP COURTHOUSE BANNER (< lg)                            */}
      {/* ============================================================== */}
      <div className="block lg:hidden w-full relative h-[215px] sm:h-[270px] overflow-hidden bg-[#14243A]">
        <img
          src={courthouseImg}
          alt="District Court Vanchiyoor Courthouse"
          className="w-full h-full object-cover object-[44%_22%] scale-[1.16] origin-[46%_26%] brightness-[0.9] contrast-[1.08]"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,26,42,0.38) 0%, rgba(14,26,42,0.08) 45%, rgba(14,26,42,0.42) 100%)',
          }}
        />
      </div>

      {/* ============================================================== */}
      {/* DESKTOP RIGHT-SIDE COURTHOUSE PHOTO & SEAMLESS IVORY/NAVY FADE */}
      {/* ============================================================== */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[68%] xl:w-[66%] pointer-events-none overflow-hidden">
        <img
          src={courthouseImg}
          alt="District Court Vanchiyoor Columns and Architecture"
          className="w-full h-full object-cover object-[45%_20%] brightness-[0.94] contrast-[1.07] saturate-[0.9]"
        />

        {/* Seamless left warm-ivory dissolve into hero background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #F7F3EB 0%, #F7F3EB 7%, rgba(247,243,235,0.88) 15%, rgba(247,243,235,0.42) 23%, rgba(247,243,235,0.08) 30%, rgba(247,243,235,0) 36%)',
          }}
        />

        {/* Right & top midnight-navy architectural vignette for service rail */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(270deg, rgba(10,22,38,0.92) 0%, rgba(10,22,38,0.78) 18%, rgba(14,28,48,0.34) 40%, rgba(14,28,48,0) 64%)',
          }}
        />

        {/* Subtle bottom & top depth framing */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,32,54,0.22) 0%, rgba(16,32,54,0) 28%, rgba(10,22,38,0.28) 100%)',
          }}
        />
      </div>

      {/* ============================================================== */}
      {/* MAIN HERO CONTENT CONTAINER                                    */}
      {/* ============================================================== */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 pt-8 sm:pt-11 lg:pt-16 xl:pt-20 pb-12 sm:pb-16 lg:pb-16 xl:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          {/* Left Content Column */}
          <div className="w-full lg:max-w-[740px] xl:max-w-[780px]">
            {/* Eyebrow: Horizontal Gold Line + Court & Location */}
            <div className="flex items-center gap-3.5 sm:gap-4 mb-6 sm:mb-7 lg:mb-8">
              <span
                className="w-8 sm:w-9 h-[1.5px] bg-[#B8935B] shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col text-[10.5px] sm:text-[11px] lg:text-[11.5px] font-sans font-medium uppercase tracking-[0.2em] text-[#7A6443] leading-[1.45]">
                <span>
                  District Court <span className="mx-1 opacity-75">·</span> Vanchiyoor
                </span>
                <span>Thiruvananthapuram, Kerala</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-[37px] min-[390px]:text-[40px] sm:text-[48px] md:text-[54px] lg:text-[58px] xl:text-[64px] font-semibold leading-[1.06] tracking-[-0.015em] mb-5 sm:mb-6">
              <span className="block text-[#14243A]">Your Legal</span>
              <span className="block text-[#14243A]">Matters.</span>
              <span className="block text-[#B8935B] whitespace-nowrap">
                In Trusted Hands.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="font-sans text-[14.5px] sm:text-[15px] lg:text-[15.5px] text-[#354050] leading-[1.6] max-w-[430px] mb-7 sm:mb-8">
              Legal guidance and representation for individuals, families and
              businesses in Thiruvananthapuram and across Kerala.
            </p>

            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 mb-11 sm:mb-14 lg:mb-16">
              <a
                href="#contact"
                onClick={handleEnquireClick}
                className="inline-flex items-center justify-center gap-2 bg-[#C0975A] hover:bg-[#AD8448] text-[#14243A] font-sans font-medium text-[13.5px] sm:text-[14px] h-[46px] sm:h-[48px] sm:min-w-[186px] px-7 rounded-[3px] transition-all duration-200 shadow-xs hover:shadow group"
              >
                <span>Enquire Now</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#practice-areas"
                onClick={handlePracticeClick}
                className="inline-flex items-center justify-center bg-[#FCFBF8]/90 hover:bg-[#F1EAE0] border border-[#B8935B] hover:border-[#9E7D43] text-[#14243A] font-sans font-medium text-[13.5px] sm:text-[14px] h-[46px] sm:h-[48px] sm:min-w-[186px] px-6 rounded-[3px] transition-all duration-200"
              >
                View Practice Areas
              </a>
            </div>

            {/* Bottom Trust Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-5 lg:gap-7 xl:gap-9 max-w-[740px]">
              {TRUST_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 sm:gap-3 sm:border-l-[1.5px] sm:border-[#B8935B]/80 sm:pl-3.5 lg:pl-4 py-0.5"
                >
                  {item.icon}
                  <p className="font-sans text-[13px] sm:text-[12px] lg:text-[12.5px] text-[#1F2D3D] leading-[1.38] font-normal">
                    <span className="block">{item.line1}</span>
                    <span className="block text-[#3B4859]">{item.line2}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Vertical Service Rail (Desktop Only) */}
          <aside
            className="hidden lg:flex flex-col items-center justify-center shrink-0 self-center lg:mt-20 xl:mt-24 lg:mr-2 xl:mr-4 select-none"
            aria-label="Core Legal Pillars"
          >
            <span className="w-[1px] h-14 xl:h-16 bg-[#B8935B]/75 mb-4" />
            <ul className="flex flex-col items-center gap-3.5 xl:gap-4 text-center">
              {SERVICE_PILLARS.map((pillar, idx) => (
                <React.Fragment key={pillar}>
                  <li className="font-sans text-[10px] xl:text-[10.5px] tracking-[0.22em] uppercase text-[#E8E2D6] font-normal whitespace-nowrap">
                    {pillar}
                  </li>
                  {idx < SERVICE_PILLARS.length - 1 && (
                    <li
                      className="w-5 h-[1px] bg-[#B8935B]/75"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </ul>
            <span className="w-[1px] h-14 xl:h-16 bg-[#B8935B]/75 mt-4" />
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
