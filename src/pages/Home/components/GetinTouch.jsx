import deskScalesImg from '../../../assets/about-practice-desk.jpg';

/**
 * Gold Outline Phone Icon
 */
const PhoneOutlineIcon = () => (
  <svg
    className="w-[19px] h-[19px] text-[#C59D5F]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const GetinTouch = ({ onNavigate }) => {
  const handleContactClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('contact');
    }
  };

  return (
    <section
      className="relative w-full bg-[#0E2036] text-white overflow-hidden"
      id="get-in-touch"
      aria-label="Get in Touch"
    >
      {/* ============================================================== */}
      {/* DESKTOP RIGHT-SIDE SCALES & DESK PHOTO WITH NAVY FADE (lg+)    */}
      {/* ============================================================== */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[64%] xl:w-[62%] pointer-events-none overflow-hidden">
        <img
          src={deskScalesImg}
          alt="Law books, fountain pen, and brass scales of justice on a desk"
          className="w-full h-full object-cover object-[72%_52%] brightness-[0.8] contrast-[1.08]"
        />

        {/* Left-to-right midnight-navy dissolve */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0E2036 0%, #0E2036 16%, rgba(14,32,54,0.94) 30%, rgba(14,32,54,0.68) 48%, rgba(14,32,54,0.24) 68%, rgba(14,32,54,0.08) 100%)',
          }}
        />

        {/* Top-to-bottom atmospheric navy shadow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,32,54,0.6) 0%, rgba(14,32,54,0.22) 48%, rgba(14,32,54,0.38) 100%)',
          }}
        />
      </div>

      {/* ============================================================== */}
      {/* MOBILE BOTTOM SCALES & DESK PHOTO WITH TOP NAVY FADE (< lg)    */}
      {/* ============================================================== */}
      <div className="block lg:hidden absolute inset-x-0 bottom-0 h-[245px] sm:h-[280px] pointer-events-none overflow-hidden">
        <img
          src={deskScalesImg}
          alt="Law books, fountain pen, and brass scales of justice on a desk"
          className="w-full h-full object-cover object-[72%_62%] brightness-[0.82] contrast-[1.08]"
        />

        {/* Top-to-bottom navy dissolve from upper content */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0E2036 0%, rgba(14,32,54,0.92) 22%, rgba(14,32,54,0.45) 58%, rgba(14,32,54,0.15) 100%)',
          }}
        />
      </div>

      {/* ============================================================== */}
      {/* MAIN CONTENT CONTAINER                                         */}
      {/* ============================================================== */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 pt-12 sm:pt-16 lg:py-20 xl:py-24 pb-[235px] sm:pb-[265px] lg:pb-24">
        <div className="w-full lg:max-w-[580px]">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-4 sm:mb-5">
            <span
              className="w-8 sm:w-9 h-[1px] bg-[#C59D5F] shrink-0"
              aria-hidden="true"
            />
            <span className="font-sans text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#D6CFC2]">
              Get in Touch
            </span>
          </div>

          {/* Section Heading */}
          <h2 className="font-serif text-[36px] min-[390px]:text-[38px] sm:text-[44px] lg:text-[50px] xl:text-[56px] font-semibold leading-[1.08] tracking-[-0.01em] mb-4 sm:mb-5">
            <span className="block text-[#FAF8F4]">Discuss Your</span>
            <span className="block text-[#C59D5F]">Legal Matter</span>
          </h2>

          {/* Supporting Paragraph */}
          <p className="font-sans text-[14px] sm:text-[15px] text-[#D2DAE3] leading-[1.62] max-w-[435px] mb-7 sm:mb-8">
            Whether you need legal advice, assistance with a specific matter, or
            would like to understand your options, we are here to help.
          </p>

          {/* Action Row: CTA + Divider + Direct Phone Call */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
            {/* Primary CTA Button */}
            <a
              href="#contact"
              onClick={handleContactClick}
              className="w-full sm:w-auto sm:min-w-[208px] inline-flex items-center justify-center gap-2 bg-[#C0975A] hover:bg-[#AD8448] text-[#14243A] font-sans font-medium text-[13.5px] sm:text-[14px] h-[46px] sm:h-[48px] px-8 rounded-[3px] transition-all duration-200 shadow-xs hover:shadow group"
            >
              <span>Contact Us</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>

            {/* Mobile Centered Horizontal Divider */}
            <div
              className="sm:hidden w-12 h-[1px] bg-[#C59D5F]/45 mx-auto"
              aria-hidden="true"
            />

            {/* Desktop Vertical Divider */}
            <div
              className="hidden sm:block w-[1px] h-10 bg-[#C59D5F]/45 shrink-0"
              aria-hidden="true"
            />

            {/* Direct Phone Block */}
            <a
              href="tel:+919876543210"
              className="group inline-flex items-center justify-center sm:justify-start gap-3.5"
            >
              <div className="w-11 h-11 rounded-full bg-white/[0.08] border border-white/10 group-hover:border-[#C59D5F]/50 flex items-center justify-center shrink-0 transition-colors">
                <PhoneOutlineIcon />
              </div>

              <div className="text-left">
                <span className="block font-sans text-[12px] text-[#A2B0C0] leading-snug mb-0.5">
                  Prefer to speak directly?
                </span>
                <span className="block font-sans text-[16px] sm:text-[17px] font-medium text-white group-hover:text-[#C59D5F] tracking-[0.01em] transition-colors">
                  +91 98765 43210
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetinTouch;

