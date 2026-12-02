import approachDeskImg from '../../../assets/about-practice-desk.jpg';

/**
 * 01 Initial Enquiry - Overlapping Speech Bubbles Icon
 */
const EnquiryIcon = () => (
  <svg
    className="w-[24px] h-[24px] lg:w-[27px] lg:h-[27px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 10.5H5a1.5 1.5 0 0 0-1.5 1.5v6a1.5 1.5 0 0 0 1.5 1.5h2v2.5l3-2.5h6a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5Z" />
    <path d="M9.5 10.5V6A1.5 1.5 0 0 1 11 4.5h8A1.5 1.5 0 0 1 20.5 6v5.5A1.5 1.5 0 0 1 19 13h-1.5" />
    <circle cx="8" cy="15" r="0.6" fill="currentColor" />
    <circle cx="10.5" cy="15" r="0.6" fill="currentColor" />
    <circle cx="13" cy="15" r="0.6" fill="currentColor" />
  </svg>
);

/**
 * 02 Understand & Review - Document with Magnifying Glass Icon
 */
const ReviewIcon = () => (
  <svg
    className="w-[24px] h-[24px] lg:w-[27px] lg:h-[27px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14 3.5H6.5A1.5 1.5 0 0 0 5 5v14a1.5 1.5 0 0 0 1.5 1.5h5" />
    <path d="M14 3.5 18.5 8v2.5" />
    <polyline points="14 3.5 14 8 18.5 8" />
    <line x1="8" y1="11" x2="13" y2="11" />
    <line x1="8" y1="14.5" x2="11" y2="14.5" />
    <circle cx="16" cy="16.5" r="3.25" />
    <line x1="18.3" y1="18.8" x2="21" y2="21.5" />
  </svg>
);

/**
 * 03 Legal Advice - Scales of Justice Icon
 */
const AdviceScalesIcon = () => (
  <svg
    className="w-[24px] h-[24px] lg:w-[27px] lg:h-[27px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="12" y1="4" x2="12" y2="20" />
    <line x1="7.5" y1="20" x2="16.5" y2="20" />
    <circle cx="12" cy="4" r="1.1" fill="currentColor" />
    <line x1="4" y1="7.5" x2="20" y2="7.5" />
    {/* Left Pan */}
    <line x1="4" y1="7.5" x2="2" y2="13.5" />
    <line x1="4" y1="7.5" x2="6" y2="13.5" />
    <path d="M1.5 13.5c0 1.8 2 3 4.5 3s4.5-1.2 4.5-3" />
    {/* Right Pan */}
    <line x1="20" y1="7.5" x2="18" y2="13.5" />
    <line x1="20" y1="7.5" x2="22" y2="13.5" />
    <path d="M13.5 13.5c0 1.8 2 3 4.5 3s4.5-1.2 4.5-3" />
  </svg>
);

/**
 * 04 Representation & Follow-up - Clients Group Icon
 */
const RepresentationIcon = () => (
  <svg
    className="w-[24px] h-[24px] lg:w-[27px] lg:h-[27px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="7.5" r="2.6" />
    <path d="M7.5 19.5v-1.6a4.5 4.5 0 0 1 9 0v1.6" />
    <circle cx="5.2" cy="10" r="1.9" />
    <path d="M2.2 19.5v-1.1a3.2 3.2 0 0 1 3.6-3.1" />
    <circle cx="18.8" cy="10" r="1.9" />
    <path d="M18.2 15.3a3.2 3.2 0 0 1 3.6 3.1v1.1" />
  </svg>
);

/**
 * Slender Horizontal Step Connector Arrow (Desktop)
 */
const StepArrow = () => (
  <svg
    className="w-10 xl:w-14 h-4 text-[#B8935B]/85"
    viewBox="0 0 48 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="2" y1="8" x2="44" y2="8" />
    <polyline points="39 3.5 44.5 8 39 12.5" />
  </svg>
);

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Initial Enquiry',
    description: 'Share your concern with us through a call, email or meeting.',
    icon: <EnquiryIcon />,
  },
  {
    step: '02',
    title: 'Understand & Review',
    description: 'We discuss your matter and review relevant documents.',
    icon: <ReviewIcon />,
  },
  {
    step: '03',
    title: 'Legal Advice',
    description: 'We explain the legal position and possible options.',
    icon: <AdviceScalesIcon />,
  },
  {
    step: '04',
    title: 'Representation & Follow-up',
    description:
      'We represent you and keep you informed throughout the process.',
    icon: <RepresentationIcon />,
  },
];

const OurApproach = ({ onNavigate }) => {
  const handleDiscussClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('contact');
    }
  };

  return (
    <section
      className="relative w-full bg-[#FAF7F2] text-[#14243A] overflow-hidden"
      id="our-approach"
      aria-label="Our Approach"
    >
      {/* ============================================================== */}
      {/* DESKTOP TOP-RIGHT PHOTO WITH SOFT LEFT + BOTTOM IVORY DISSOLVE */}
      {/* ============================================================== */}
      <div className="hidden lg:block absolute right-0 top-0 w-[62%] xl:w-[60%] h-[62%] xl:h-[64%] pointer-events-none overflow-hidden">
        <img
          src={approachDeskImg}
          alt="Law volumes, fountain pen, and brass scales on a wooden desk"
          className="w-full h-full object-cover object-[76%_42%] brightness-[0.95] contrast-[1.04]"
        />

        {/* Seamless left warm-ivory fade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #FAF7F2 0%, #FAF7F2 18%, rgba(250,247,242,0.92) 32%, rgba(250,247,242,0.52) 48%, rgba(250,247,242,0.12) 62%, rgba(250,247,242,0) 74%)',
          }}
        />

        {/* Seamless bottom warm-ivory fade above the 4-step icons */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,247,242,0) 48%, rgba(250,247,242,0.55) 74%, rgba(250,247,242,0.92) 90%, #FAF7F2 100%)',
          }}
        />
      </div>

      {/* ============================================================== */}
      {/* MAIN CONTENT CONTAINER                                         */}
      {/* ============================================================== */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 py-14 sm:py-16 lg:py-20 xl:py-24">
        {/* Header Block */}
        <div className="max-w-[540px] mb-10 sm:mb-12 lg:mb-14">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-4 sm:mb-5">
            <span
              className="w-8 sm:w-9 h-[1px] bg-[#B8935B] shrink-0"
              aria-hidden="true"
            />
            <span className="font-sans text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#4B5666]">
              Our Approach
            </span>
          </div>

          {/* Section Heading */}
          <h2 className="font-serif text-[30px] min-[390px]:text-[33px] sm:text-[42px] lg:text-[48px] xl:text-[54px] font-semibold leading-[1.1] tracking-[-0.01em] mb-4 sm:mb-5">
            <span className="block text-[#14243A]">How We</span>
            <span className="block whitespace-nowrap">
              <span className="text-[#14243A]">Approach </span>
              <span className="text-[#B8935B]">Your Matter</span>
            </span>
          </h2>

          {/* Supporting Paragraph */}
          <p className="font-sans text-[14px] sm:text-[15px] text-[#3B4656] leading-[1.6] max-w-[435px]">
            We follow a clear and structured approach to understand your concerns
            and provide practical legal solutions.
          </p>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP 4-STEP HORIZONTAL PROCESS (lg+)                        */}
        {/* ============================================================== */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6 xl:gap-8 items-start">
          {APPROACH_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="relative flex flex-col items-center text-center px-2"
            >
              {/* Horizontal Arrow Connector to Next Step */}
              {idx < APPROACH_STEPS.length - 1 && (
                <div
                  className="hidden lg:flex items-center justify-center absolute top-[38px] -right-[22px] xl:-right-[28px] -translate-y-1/2 translate-x-1/2 z-10 pointer-events-none"
                  aria-hidden="true"
                >
                  <StepArrow />
                </div>
              )}

              {/* Circular Icon + Overlapping Step Badge */}
              <div className="relative mb-4">
                <div className="w-[74px] h-[74px] xl:w-[78px] xl:h-[78px] rounded-full bg-[#EFE7DA] flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="absolute -top-0.5 -left-2.5 w-7 h-7 rounded-full bg-[#EAE0CE] border-2 border-[#FAF7F2] flex items-center justify-center font-sans text-[11px] font-medium text-[#7A5E35]">
                  {item.step}
                </span>
              </div>

              {/* Step Title */}
              <h3 className="font-serif text-[18px] xl:text-[19px] font-semibold text-[#14243A] leading-[1.25] mb-2 max-w-[190px]">
                {item.title}
              </h3>

              {/* Step Description */}
              <p className="font-sans text-[12.5px] xl:text-[13px] text-[#4E5968] leading-[1.52] max-w-[205px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* ============================================================== */}
        {/* MOBILE / TABLET VERTICAL STEP LIST (< lg)                      */}
        {/* ============================================================== */}
        <div className="flex flex-col lg:hidden">
          {APPROACH_STEPS.map((item, idx) => (
            <div key={item.step}>
              <div className="flex items-start gap-4 sm:gap-5">
                {/* Circular Icon + Overlapping Step Badge */}
                <div className="relative shrink-0 ml-1">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EFE7DA] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="absolute -top-0.5 -left-2 w-6 h-6 rounded-full bg-[#EAE0CE] border-2 border-[#FAF7F2] flex items-center justify-center font-sans text-[10px] font-medium text-[#7A5E35]">
                    {item.step}
                  </span>
                </div>

                {/* Step Copy */}
                <div className="pt-0.5">
                  <h3 className="font-serif text-[18px] sm:text-[19px] font-semibold text-[#14243A] leading-snug mb-1">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[13px] sm:text-[14px] text-[#4E5968] leading-[1.5] max-w-[360px]">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Subtle Vertical Gold Connector Between Steps */}
              {idx < APPROACH_STEPS.length - 1 && (
                <div
                  className="w-[1px] h-5 sm:h-6 bg-[#B8935B]/55 ml-[32px] sm:ml-[36px] my-2"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>

        {/* ============================================================== */}
        {/* BOTTOM CTA BUTTON                                              */}
        {/* ============================================================== */}
        <div className="mt-8 sm:mt-10 lg:mt-12 flex justify-center">
          <a
            href="#contact"
            onClick={handleDiscussClick}
            className="w-full sm:w-auto sm:min-w-[230px] inline-flex items-center justify-center gap-2 bg-[#C0975A] hover:bg-[#AD8448] text-[#14243A] font-sans font-medium text-[13.5px] sm:text-[14px] h-[46px] sm:h-[48px] px-8 rounded-[3px] transition-all duration-200 shadow-xs hover:shadow group"
          >
            <span>Discuss Your Matter</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default OurApproach;

