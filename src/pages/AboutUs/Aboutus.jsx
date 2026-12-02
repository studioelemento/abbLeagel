import React from 'react';
import advocateImg from '../../assets/advocate-abhilash.jpg';

/**
 * Custom SVG Icons matching the exact reference UI
 */

// Calendar Icon for "Practising Since 2019"
const CalendarIcon = () => (
    <svg
        className="w-6 h-6 text-[#B8935B]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="12" y1="13" x2="12" y2="17" />
        <line x1="10" y1="15" x2="14" y2="15" />
    </svg>
);

// Scales of Justice Icon for "Wide Range of Matters"
const ScalesIcon = () => (
    <svg
        className="w-6 h-6 text-[#B8935B]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="7" y1="21" x2="17" y2="21" />
        <circle cx="12" cy="4" r="1.2" fill="currentColor" />
        <line x1="4" y1="7" x2="20" y2="7" />
        {/* Left Pan */}
        <line x1="4" y1="7" x2="1.5" y2="13" />
        <line x1="4" y1="7" x2="6.5" y2="13" />
        <path d="M1 13c0 2 2.7 3.5 5.5 3.5s5.5-1.5 5.5-3.5" />
        {/* Right Pan */}
        <line x1="20" y1="7" x2="17.5" y2="13" />
        <line x1="20" y1="7" x2="22.5" y2="13" />
        <path d="M12 13c0 2 2.7 3.5 5.5 3.5s5.5-1.5 5.5-3.5" />
    </svg>
);

// Document & Legal Research Icon for "Legal Drafting & Research"
const DocumentIcon = () => (
    <svg
        className="w-6 h-6 text-[#B8935B]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="9" y1="13" x2="15" y2="13" />
        <line x1="9" y1="17" x2="13" y2="17" />
    </svg>
);

// Client-Focused Approach Icon for "Client-Focused Approach"
const UsersIcon = () => (
    <svg
        className="w-6 h-6 text-[#B8935B]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {/* Center person */}
        <circle cx="12" cy="7" r="3.2" />
        <path d="M6 19v-1a5 5 0 0 1 10 0v1" />
        {/* Left person */}
        <circle cx="5" cy="10" r="2.2" />
        <path d="M1.5 19v-.6a3.5 3.5 0 0 1 4-3.4" />
        {/* Right person */}
        <circle cx="19" cy="10" r="2.2" />
        <path d="M18.5 15a3.5 3.5 0 0 1 4 3.4v.6" />
    </svg>
);

const Aboutus = ({ onNavigate }) => {
    const highlights = [
        {
            icon: <CalendarIcon />,
            title: 'Practising Since 2019',
            desc: 'Based at the District Court, Vanchiyoor, Thiruvananthapuram.',
        },
        {
            icon: <ScalesIcon />,
            title: 'Wide Range of Matters',
            desc: 'Civil, criminal, family, labour and industrial disputes.',
        },
        {
            icon: <DocumentIcon />,
            title: 'Legal Drafting & Research',
            desc: 'Preparation of legal documents and in-depth legal research.',
        },
        {
            icon: <UsersIcon />,
            title: 'Client-Focused Approach',
            desc: 'Clear communication and practical guidance.',
        },
    ];

    return (
        <section
            id="about"
            className="w-full bg-[#FBF8F3] pt-[104px] sm:pt-[116px] pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8 text-[#14243A] min-h-[calc(100vh-80px)]"
            aria-label="About Advocate Abhilash Vijay"
        >
            <div className="max-w-[1240px] mx-auto">
                {/* Main Card Container */}
                <div className="bg-[#FAF7F2] border border-[#EAE2D5] rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 xl:p-16 shadow-[0_4px_24px_-4px_rgba(20,36,58,0.03)]">

                    {/* ============================================================== */}
                    {/* TOP SECTION: Left Info Content + Right Image                    */}
                    {/* ============================================================== */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">

                        {/* Left Content Column */}
                        <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-start">

                            {/* Eyebrow Label with horizontal gold line */}
                            <div className="flex items-center gap-3 sm:gap-3.5 mb-5 sm:mb-6">
                                <span
                                    className="w-8 sm:w-10 h-[1.5px] bg-[#B8935B] shrink-0"
                                    aria-hidden="true"
                                />
                                <span className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#9E824C]">
                                    Meet The Advocate
                                </span>
                            </div>

                            {/* Main Headline */}
                            <h2 className="font-serif text-[38px] sm:text-5xl lg:text-[52px] xl:text-[56px] font-medium sm:font-semibold text-[#14243A] leading-[1.08] tracking-[-0.015em] mb-3 sm:mb-4">
                                Advocate
                                <br />
                                Abhilash Vijay
                            </h2>

                            {/* Founder / Subtitle */}
                            <span className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#B8935B] mb-5 sm:mb-6 block">
                                Founder, ABV Legal Associates
                            </span>

                            {/* Paragraph */}
                            <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#4A5568] leading-[1.75] max-w-[480px] mb-6 sm:mb-8">
                                Advocate Abhilash Vijay has been practising since 2019 at the District Court,
                                Vanchiyoor, Thiruvananthapuram. The practice focuses on civil, criminal,
                                family, labour and industrial disputes, and related legal matters, with a
                                commitment to clear advice and effective representation.
                            </p>

                            {/* Mobile Only: Advocate Image placed right below paragraph */}
                            <div className="block lg:hidden w-full mb-6 rounded-xl overflow-hidden shadow-sm">
                                <img
                                    src={advocateImg}
                                    alt="Advocate Abhilash Vijay"
                                    className="w-full h-auto object-cover max-h-[360px]"
                                />
                            </div>

                            {/* CTA Button: Full width on mobile, auto width on desktop */}
                            <a
                                href="#contact"
                                onClick={(e) => {
                                    if (onNavigate) {
                                        e.preventDefault();
                                        onNavigate('home');
                                        setTimeout(() => {
                                            const el = document.querySelector('#contact') || document.querySelector('#practice-areas');
                                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                                        }, 100);
                                    }
                                }}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#B8935B] hover:bg-[#a58249] active:bg-[#967540] text-[#14243A] font-sans font-medium text-xs sm:text-sm px-7 py-3.5 rounded-[5px] transition-all duration-200 shadow-sm hover:shadow text-center group"
                            >
                                <span>More About the Advocate</span>
                                <span className="transition-transform duration-200 group-hover:translate-x-1 font-sans">
                                    →
                                </span>
                            </a>
                        </div>

                        {/* Desktop Only: Right Image Column */}
                        <div className="hidden lg:block lg:col-span-6 xl:col-span-5">
                            <div className="rounded-xl lg:rounded-2xl overflow-hidden shadow-[0_10px_30px_-5px_rgba(20,36,58,0.08)] border border-[#EAE2D5]/70">
                                <img
                                    src={advocateImg}
                                    alt="Advocate Abhilash Vijay"
                                    className="w-full h-auto object-cover max-h-[410px] w-full"
                                />
                            </div>
                        </div>

                    </div>

                    {/* ============================================================== */}
                    {/* BOTTOM SECTION: 4 Highlights / Key Strengths                    */}
                    {/* Desktop: 4 columns with vertical dividers                       */}
                    {/* Mobile: 4 rows stacked with horizontal icon + text              */}
                    {/* ============================================================== */}
                    <div className="mt-12 sm:mt-16 lg:mt-20 pt-8 sm:pt-10">
                        {/* Desktop Grid (>= lg) */}
                        <div className="hidden lg:grid lg:grid-cols-4 lg:divide-x lg:divide-[#E5DEC9]">
                            {highlights.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="px-5 xl:px-8 py-2 flex flex-col items-center text-center"
                                >
                                    {/* Icon Badge */}
                                    <div className="w-12 h-12 rounded-xl bg-[#EDE4D5]/70 flex items-center justify-center mb-4 text-[#B8935B] transition-colors duration-200 hover:bg-[#EDE4D5]">
                                        {item.icon}
                                    </div>

                                    {/* Title */}
                                    <h3 className="font-serif text-[17px] xl:text-[18px] font-semibold text-[#14243A] mb-2 leading-snug">
                                        {item.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="font-sans text-[12.5px] xl:text-[13px] text-[#5A6578] leading-relaxed max-w-[210px]">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Mobile Stack (< lg) */}
                        <div className="flex flex-col lg:hidden space-y-6">
                            {highlights.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 text-left">
                                    {/* Circular Icon Badge */}
                                    <div className="w-12 h-12 rounded-full bg-[#EDE4D5]/70 flex items-center justify-center shrink-0 text-[#B8935B]">
                                        {item.icon}
                                    </div>

                                    {/* Text Content */}
                                    <div>
                                        <h3 className="font-serif text-base sm:text-lg font-semibold text-[#14243A] mb-0.5 leading-snug">
                                            {item.title}
                                        </h3>
                                        <p className="font-sans text-xs sm:text-[13px] text-[#5A6578] leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Aboutus;
export { Aboutus };

