import practiceDeskImg from '../../../assets/about-practice-desk.jpg';

/**
 * Civil Law - Classical Courthouse Columns Icon
 */
const CivilLawIcon = () => (
  <svg
    className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polygon points="12 3 3 8 21 8" />
    <line x1="4" y1="18" x2="20" y2="18" />
    <line x1="3" y1="21" x2="21" y2="21" />
    <line x1="6.5" y1="8" x2="6.5" y2="18" />
    <line x1="12" y1="8" x2="12" y2="18" />
    <line x1="17.5" y1="8" x2="17.5" y2="18" />
  </svg>
);

/**
 * Criminal Law - Judge Gavel Icon
 */
const CriminalLawIcon = () => (
  <svg
    className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M13.5 4.5 19.5 10.5 16.5 13.5 10.5 7.5Z" />
    <path d="M12.5 3.5 14.5 5.5" />
    <path d="M9.5 6.5 11.5 8.5" />
    <path d="M13.5 10.5 5.5 18.5a1.4 1.4 0 0 1-2-2l8-8" />
    <line x1="12" y1="20.5" x2="21" y2="20.5" />
  </svg>
);

/**
 * Family Law - Family / Group Icon
 */
const FamilyLawIcon = () => (
  <svg
    className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] text-[#B8935B]"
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
 * Labour & Industrial Disputes - Safety Hard Hat Icon
 */
const LabourLawIcon = () => (
  <svg
    className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 15.5a8 8 0 0 1 16 0" />
    <path d="M10 7.7V5.5a2 2 0 0 1 4 0v2.2" />
    <path d="M9.5 15.5V9.5" />
    <path d="M14.5 15.5V9.5" />
    <path d="M2.5 15.5h19a1 1 0 0 1 0 2H2.5a1 1 0 0 1 0-2Z" />
  </svg>
);

/**
 * Dispute Resolution & Arbitration - Handshake Icon
 */
const ArbitrationIcon = () => (
  <svg
    className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] text-[#B8935B]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M11 17 8.5 14.5a2 2 0 0 1 0-2.8l2.7-2.7a2 2 0 0 1 2.8 0l4.5 4.5a2 2 0 0 1 0 2.8l-1.5 1.5" />
    <path d="M14 14.5 16.5 17" />
    <path d="M11.5 17 14 19.5" />
    <path d="M2.5 12 6.5 8l3 2.5" />
    <path d="M21.5 12 17.5 8l-2 1.7" />
    <path d="M5.5 15.5 8 18a1.6 1.6 0 0 0 2.3 0l.7-.7" />
  </svg>
);

/**
 * Legal Drafting & Documentation - Document Page Icon
 */
const DraftingIcon = () => (
  <svg
    className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] text-[#B8935B]"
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

const PRACTICE_AREAS = [
  {
    title: 'Civil Law',
    href: '#civil-law',
    icon: <CivilLawIcon />,
  },
  {
    title: 'Criminal Law',
    href: '#criminal-law',
    icon: <CriminalLawIcon />,
  },
  {
    title: 'Family Law',
    href: '#family-law',
    icon: <FamilyLawIcon />,
  },
  {
    title: 'Labour & Industrial Disputes',
    href: '#labour-law',
    icon: <LabourLawIcon />,
  },
  {
    title: 'Dispute Resolution & Arbitration',
    href: '#arbitration',
    icon: <ArbitrationIcon />,
  },
  {
    title: 'Legal Drafting & Documentation',
    href: '#legal-drafting',
    icon: <DraftingIcon />,
  },
];

const PracticeArea = ({ onNavigate }) => {
  const handleKnowMoreClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('contact');
    }
  };

  return (
    <section
      className="relative w-full bg-[#FAF7F2] text-[#14243A] overflow-hidden"
      id="practice-areas"
      aria-label="Our Practice Areas"
    >
      {/* ============================================================== */}
      {/* DESKTOP RIGHT-SIDE SCALES & DESK PHOTO WITH SEAMLESS IVORY FADE */}
      {/* ============================================================== */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[56%] xl:w-[54%] pointer-events-none overflow-hidden">
        <img
          src={practiceDeskImg}
          alt="Brass scales of justice and law volumes in chambers"
          className="w-full h-full object-cover object-right brightness-[0.95] contrast-[1.05]"
        />

        {/* Seamless left warm-ivory dissolve into background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #FAF7F2 0%, #FAF7F2 18%, rgba(250,247,242,0.92) 32%, rgba(250,247,242,0.58) 45%, rgba(250,247,242,0.14) 58%, rgba(250,247,242,0) 70%)',
          }}
        />
      </div>

      {/* ============================================================== */}
      {/* MAIN CONTENT CONTAINER                                         */}
      {/* ============================================================== */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 py-14 sm:py-16 lg:py-20 xl:py-24">
        <div className="w-full lg:max-w-[680px]">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-4 sm:mb-5">
            <span
              className="w-8 sm:w-9 h-[1px] bg-[#B8935B] shrink-0"
              aria-hidden="true"
            />
            <span className="font-sans text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#4B5666]">
              Practice Areas
            </span>
          </div>

          {/* Section Heading */}
          <h2 className="font-serif text-[31px] min-[390px]:text-[34px] sm:text-[42px] lg:text-[48px] xl:text-[54px] font-semibold leading-[1.1] tracking-[-0.01em] mb-4 sm:mb-5">
            <span className="text-[#14243A]">Our </span>
            <span className="text-[#B8935B]">Practice Areas</span>
          </h2>

          {/* Supporting Paragraph */}
          <p className="font-sans text-[14px] sm:text-[15px] text-[#3B4656] leading-[1.6] max-w-[435px] mb-7 sm:mb-11 lg:mb-12">
            We provide legal guidance and representation across a range of
            matters for individuals, families and businesses.
          </p>

          {/* Practice Area Grid (3x2 Desktop, Divided List Mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y divide-[#E4DDD1] sm:divide-y-0 sm:gap-x-8 lg:gap-x-10 sm:gap-y-10 max-w-[650px]">
            {PRACTICE_AREAS.map((area) => (
              <a
                key={area.title}
                href={area.href}
                className="group flex items-center justify-between sm:block py-4 sm:py-0 transition-colors"
              >
                <div className="flex items-center gap-4 sm:block min-w-0">
                  {/* Circular Beige Icon Badge */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#EFE7DA] group-hover:bg-[#E7DBC7] flex items-center justify-center shrink-0 sm:mb-3.5 transition-colors duration-200">
                    {area.icon}
                  </div>

                  {/* Practice Title (+ inline arrow on sm+) */}
                  <h3 className="font-serif text-[17px] sm:text-[16.5px] lg:text-[17.5px] font-semibold text-[#14243A] group-hover:text-[#9E7D43] leading-[1.28] transition-colors">
                    {area.title}
                    <span
                      className="hidden sm:inline-block ml-1.5 text-[#B8935B] font-sans font-normal transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </h3>
                </div>

                {/* Right Arrow on Mobile List */}
                <span
                  className="sm:hidden text-[#B8935B] text-[15px] font-sans shrink-0 ml-3 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            ))}
          </div>

          {/* Bottom CTA Button */}
          <div className="mt-7 sm:mt-11 lg:mt-12">
            <a
              href="#contact"
              onClick={handleKnowMoreClick}
              className="w-full sm:w-auto sm:min-w-[230px] inline-flex items-center justify-center gap-2 bg-[#C0975A] hover:bg-[#AD8448] text-[#14243A] font-sans font-medium text-[13.5px] sm:text-[14px] h-[46px] sm:h-[48px] px-8 rounded-[3px] transition-all duration-200 shadow-xs hover:shadow group"
            >
              <span>Know More</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeArea;

