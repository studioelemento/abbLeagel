import aboutPracticeImg from '../../../assets/about-practice-desk.jpg';

/**
 * Individuals & Families Group Icon
 */
const ClientsGroupIcon = () => (
  <svg
    className="w-[22px] h-[22px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="7.5" r="2.75" />
    <path d="M7.25 19.5v-1.6a4.75 4.75 0 0 1 9.5 0v1.6" />
    <circle cx="5.25" cy="10" r="2" />
    <path d="M2.25 19.5v-1.1a3.25 3.25 0 0 1 3.6-3.1" />
    <circle cx="18.75" cy="10" r="2" />
    <path d="M18.15 15.3a3.25 3.25 0 0 1 3.6 3.1v1.1" />
  </svg>
);

/**
 * Businesses & Employers Briefcase Icon
 */
const BriefcaseIcon = () => (
  <svg
    className="w-[22px] h-[22px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2" />
    <path d="M3 12.25h18" />
    <path d="M10.5 12.25v1.5h3v-1.5" />
  </svg>
);

/**
 * Practical and Clear Advice Document Icon
 */
const DocumentAdviceIcon = () => (
  <svg
    className="w-[22px] h-[22px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14.5 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V7.5L14.5 3z" />
    <polyline points="14.5 3 14.5 7.5 19 7.5" />
    <line x1="8.5" y1="12" x2="15.5" y2="12" />
    <line x1="8.5" y1="15.75" x2="13.5" y2="15.75" />
  </svg>
);

const PRACTICE_PILLARS = [
  {
    icon: <ClientsGroupIcon />,
    title: 'Individuals & Families',
    description:
      'Guidance and representation for personal and family legal matters.',
  },
  {
    icon: <BriefcaseIcon />,
    title: 'Businesses & Employers',
    description:
      'Legal support for businesses and employers on workplace matters.',
  },
  {
    icon: <DocumentAdviceIcon />,
    title: 'Practical and Clear Advice',
    description:
      'A focus on effective solutions within the framework of law.',
  },
];

const AboutthePractice = ({ onNavigate }) => {
  const handleLearnMoreClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('about');
    }
  };

  return (
    <section
      className="w-full bg-[#FAF8F4] text-[#14243A]"
      id="about-practice"
      aria-label="About the Practice"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 py-14 sm:py-16 lg:py-20 xl:py-24">
        {/* ============================================================== */}
        {/* TOP 2-COLUMN SECTION: CONTENT LEFT + PHOTO RIGHT               */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-4 sm:mb-5">
              <span
                className="w-8 sm:w-9 h-[1px] bg-[#B8935B] shrink-0"
                aria-hidden="true"
              />
              <span className="font-sans text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#5B6778]">
                About the Practice
              </span>
            </div>

            {/* Section Heading */}
            <h2 className="font-serif text-[34px] min-[390px]:text-[36px] sm:text-[42px] lg:text-[42px] xl:text-[46px] font-semibold text-[#14243A] leading-[1.12] tracking-[-0.01em] mb-4 sm:mb-5 max-w-[440px]">
              Focused Legal Support for Individuals and Businesses
            </h2>

            {/* Supporting Paragraph */}
            <p className="font-sans text-[14px] sm:text-[14.5px] lg:text-[15px] text-[#434D5B] leading-[1.68] max-w-[455px] mb-6 sm:mb-7">
              ABV Legal Associates is an independent legal practice led by
              Advocate Abhilash Vijay R, based at the District Court, Vanchiyoor,
              Thiruvananthapuram. The practice handles civil, criminal, family,
              labour and industrial disputes, and related legal matters with a
              commitment to clear advice, careful preparation and effective
              representation.
            </p>

            {/* Primary CTA Button */}
            <div>
              <a
                href="#about"
                onClick={handleLearnMoreClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C0975A] hover:bg-[#AD8448] text-[#14243A] font-sans font-medium text-[13.5px] sm:text-[14px] h-[46px] sm:h-[48px] px-7 rounded-[3px] transition-all duration-200 shadow-xs hover:shadow group"
              >
                <span>Learn More About the Advocate</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Right Desk & Scales Photograph */}
          <div className="lg:col-span-7">
            <div className="w-full aspect-[16/10.5] lg:aspect-[4/3] rounded-[6px] sm:rounded-[8px] overflow-hidden shadow-[0_12px_32px_rgba(20,36,58,0.08)] bg-[#14243A]">
              <img
                src={aboutPracticeImg}
                alt="Law books, legal notebook with fountain pens, and brass scales of justice on a wooden desk"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM 3-COLUMN HIGHLIGHT ROW                                  */}
        {/* ============================================================== */}
        <div className="mt-9 sm:mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E3DCD0] border-b border-[#E3DCD0] lg:border-b-0">
          {PRACTICE_PILLARS.map((item, idx) => (
            <div
              key={item.title}
              className={`flex items-center gap-4 sm:gap-5 py-5 lg:py-2 ${
                idx === 0
                  ? 'lg:pr-8'
                  : idx === 1
                    ? 'lg:px-8'
                    : 'lg:pl-8'
              }`}
            >
              {/* Circular Warm Ivory Icon Badge */}
              <div className="w-12 h-12 rounded-full bg-[#EFE9DD] flex items-center justify-center shrink-0">
                {item.icon}
              </div>

              {/* Pillar Text */}
              <div className="min-w-0">
                <h3 className="font-serif text-[17.5px] sm:text-[18px] font-semibold text-[#14243A] leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="font-sans text-[12.5px] sm:text-[13px] text-[#566170] leading-[1.45] max-w-[260px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutthePractice;

