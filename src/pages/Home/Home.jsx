import React from 'react';
import Hero from './components/Hero';

const Home = () => {
  const practices = [
    {
      num: '01',
      title: 'Civil Law',
      desc: 'Expert counsel on property disputes, contract enforcement, land acquisition, injunctions, and succession matters.',
    },
    {
      num: '02',
      title: 'Criminal Law',
      desc: 'Formidable defense representation across trial and appellate courts, bail applications, and statutory offenses.',
    },
    {
      num: '03',
      title: 'Family Law',
      desc: 'Sensitive, confidential assistance for matrimonial settlements, custody disputes, maintenance, and inheritance.',
    },
    {
      num: '04',
      title: 'Labour & Industrial Disputes',
      desc: 'Advising management and workforce on compliance, industrial tribunals, employment contracts, and workplace safety.',
    },
    {
      num: '05',
      title: 'Dispute Resolution & Arbitration',
      desc: 'Expeditious commercial conflict resolution, mediation strategies, and representation before arbitration tribunals.',
    },
    {
      num: '06',
      title: 'Legal Drafting & Documentation',
      desc: 'Meticulous drafting of deeds, commercial pacts, non-disclosure agreements, wills, and statutory notices.',
    },
  ];

  return (
    <div className="w-full bg-[#F7F3EB] text-[#14243A] pt-[80px]" id="home">
      {/* Hero Section */}
      <Hero />

      {/* Practice Areas Section */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-8 py-16 sm:py-24" id="practice-areas">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#9e824c] block mb-3 font-sans">
            Core Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#14243A] mb-4">
            Areas of Legal Practice
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
            Combining deep statutory expertise with courtroom rigor to safeguard your rights and
            advance your objectives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {practices.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#B69A62]/30 rounded-md p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A62] hover:shadow-lg"
            >
              <div>
                <span className="text-[#B69A62] font-serif font-semibold text-base block mb-3">
                  {item.num}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#14243A] mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-gray-600 leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>
              <a
                href={`#${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#9e824c] hover:text-[#B69A62] hover:gap-2.5 transition-all font-sans"
              >
                Learn More <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
