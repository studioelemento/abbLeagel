import React, { useState } from 'react';
import contactScalesImg from '../../assets/contact-scales.jpg';
import vanchiyoorMapImg from '../../assets/vanchiyoor-map.jpg';

/**
 * Custom SVG Icons matching the exact reference UI
 */

const LocationPinIcon = () => (
  <svg
    className="w-5 h-5 text-[#B8935B] shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

const PhoneIcon = () => (
  <svg
    className="w-5 h-5 text-[#B8935B] shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z" />
  </svg>
);

const MailIcon = () => (
  <svg
    className="w-5 h-5 text-[#B8935B] shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const ClockIcon = () => (
  <svg
    className="w-5 h-5 text-[#B8935B] shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15 15" />
  </svg>
);

const LockIcon = () => (
  <svg
    className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-0.5"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg
    className="w-4 h-4 text-gray-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const Contactus = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    enquiryType: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > 500) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }
    setSubmitted(true);
  };

  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=District+Court+Vanchiyoor+Thiruvananthapuram';

  return (
    <section
      id="contact"
      className="w-full bg-[#FBF8F3] pt-[104px] sm:pt-[116px] pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8 text-[#14243A] min-h-[calc(100vh-80px)]"
      aria-label="Contact ABV Legal Associates"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Main Card Container */}
        <div className="bg-[#FAF7F2] border border-[#EAE2D5] rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 xl:p-16 shadow-[0_4px_24px_-4px_rgba(20,36,58,0.03)] relative overflow-hidden">
          
          {/* ============================================================== */}
          {/* DESKTOP TOP-RIGHT BANNER ARTWORK (Fades into background)        */}
          {/* ============================================================== */}
          <div
            className="hidden lg:block absolute right-0 top-0 w-[48%] xl:w-[46%] h-[230px] pointer-events-none overflow-hidden rounded-tr-2xl sm:rounded-tr-3xl"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 20%, black 50%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 20%, black 50%)',
            }}
          >
            <img
              src={contactScalesImg}
              alt="Scales of Justice & Law Library Artwork"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* ============================================================== */}
          {/* TOP HEADER SECTION: Eyebrow, Heading & Subtitle                 */}
          {/* ============================================================== */}
          <div className="relative z-10 max-w-[620px] mb-10 sm:mb-12 lg:mb-14">
            {/* Eyebrow Label with horizontal gold line */}
            <div className="flex items-center gap-3 sm:gap-3.5 mb-5 sm:mb-6">
              <span
                className="w-8 sm:w-10 h-[1.5px] bg-[#B8935B] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#9E824C]">
                Contact Us
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-[40px] sm:text-5xl lg:text-[54px] font-medium sm:font-semibold text-[#14243A] leading-[1.08] tracking-[-0.015em] mb-4">
              Get in Touch
            </h1>

            {/* Description */}
            <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#4A5568] leading-[1.7] max-w-[480px]">
              We are here to understand your concerns and provide practical legal guidance. Feel
              free to reach out to us.
            </p>

            {/* Mobile Only: Banner Artwork below description */}
            <div className="block lg:hidden w-full my-6 rounded-xl overflow-hidden shadow-sm">
              <img
                src={contactScalesImg}
                alt="Scales of Justice Artwork"
                className="w-full h-auto object-cover max-h-[200px]"
              />
            </div>
          </div>

          {/* ============================================================== */}
          {/* TWO-COLUMN CONTENT GRID (Desktop: 2 columns, Mobile: Stacked)   */}
          {/* ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 relative z-10 items-start">
            
            {/* ------------------------------------------------------------ */}
            {/* LEFT COLUMN: Send Us a Message (Contact Form)                */}
            {/* ------------------------------------------------------------ */}
            <div className="lg:col-span-7 xl:col-span-7">
              <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#14243A] mb-1.5">
                Send Us a Message
              </h2>
              <p className="font-sans text-xs sm:text-[13px] text-gray-600 mb-6">
                Please share a few details about your enquiry. We will get back to you at the earliest.
              </p>

              {submitted ? (
                <div className="bg-[#EDE4D5]/40 border border-[#B8935B]/40 rounded-xl p-8 text-center my-6">
                  <div className="w-12 h-12 rounded-full bg-[#B8935B] text-[#14243A] flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#14243A] mb-2">
                    Thank You for Reaching Out
                  </h3>
                  <p className="font-sans text-sm text-[#4A5568] leading-relaxed max-w-md mx-auto mb-6">
                    Your enquiry has been received. Advocate Abhilash Vijay and team will review
                    your matter and contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        enquiryType: '',
                        message: '',
                      });
                    }}
                    className="inline-flex items-center gap-2 bg-[#B8935B] hover:bg-[#a58249] text-[#14243A] font-sans font-medium text-xs sm:text-sm px-6 py-2.5 rounded-[5px] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name and Phone Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your Name *"
                        className="w-full bg-[#FAF7F2] border border-[#E5DEC9] focus:border-[#B8935B] focus:bg-white rounded-[5px] px-4 py-3 text-sm text-[#14243A] placeholder-gray-400 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="Phone Number *"
                        className="w-full bg-[#FAF7F2] border border-[#E5DEC9] focus:border-[#B8935B] focus:bg-white rounded-[5px] px-4 py-3 text-sm text-[#14243A] placeholder-gray-400 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Email Address *"
                      className="w-full bg-[#FAF7F2] border border-[#E5DEC9] focus:border-[#B8935B] focus:bg-white rounded-[5px] px-4 py-3 text-sm text-[#14243A] placeholder-gray-400 outline-none transition-all"
                    />
                  </div>

                  {/* Nature of Enquiry Dropdown */}
                  <div className="relative">
                    <select
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      className="w-full bg-[#FAF7F2] border border-[#E5DEC9] focus:border-[#B8935B] focus:bg-white rounded-[5px] px-4 py-3 text-sm text-[#14243A] outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="" disabled className="text-gray-400">
                        Nature of Enquiry *
                      </option>
                      <option value="Civil Law">Civil Law</option>
                      <option value="Criminal Law">Criminal Law</option>
                      <option value="Family Law">Family Law</option>
                      <option value="Labour & Industrial Disputes">
                        Labour & Industrial Disputes
                      </option>
                      <option value="Dispute Resolution & Arbitration">
                        Dispute Resolution & Arbitration
                      </option>
                      <option value="Legal Drafting & Documentation">
                        Legal Drafting & Documentation
                      </option>
                      <option value="General Consultation">General Consultation</option>
                    </select>
                    <ChevronDownIcon />
                  </div>

                  {/* Message Textarea */}
                  <div className="relative">
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Your Message *"
                      maxLength={500}
                      className="w-full bg-[#FAF7F2] border border-[#E5DEC9] focus:border-[#B8935B] focus:bg-white rounded-[5px] px-4 py-3 pb-8 text-sm text-[#14243A] placeholder-gray-400 outline-none transition-all resize-none"
                    />
                    <span className="absolute right-3 bottom-3 text-[11px] font-sans text-gray-400 select-none">
                      {formData.message.length} / 500
                    </span>
                  </div>

                  {/* Send Message CTA Button */}
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#B8935B] hover:bg-[#a58249] active:bg-[#967540] text-[#14243A] font-sans font-medium text-sm py-3.5 px-6 rounded-[5px] transition-all duration-200 shadow-sm hover:shadow text-center group cursor-pointer"
                  >
                    <span>Send Message</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1 font-sans">
                      →
                    </span>
                  </button>

                  {/* Confidentiality Notice */}
                  <div className="flex items-start gap-2 pt-1 text-gray-500 font-sans text-[12px] leading-relaxed">
                    <LockIcon />
                    <span>
                      Your information will be kept confidential and used only for the purpose
                      of addressing your enquiry.
                    </span>
                  </div>
                </form>
              )}
            </div>

            {/* ------------------------------------------------------------ */}
            {/* RIGHT COLUMN: Our Office & Find Us                           */}
            {/* ------------------------------------------------------------ */}
            <div className="lg:col-span-5 xl:col-span-5 flex flex-col space-y-8">
              
              {/* Our Office Info */}
              <div>
                <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#14243A] mb-1.5">
                  Our Office
                </h2>
                <p className="font-sans text-xs sm:text-[13px] text-gray-600 mb-6">
                  Visit our office for a meeting by prior appointment.
                </p>

                <div className="space-y-5">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#EDE4D5]/70 flex items-center justify-center shrink-0 text-[#B8935B]">
                      <LocationPinIcon />
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-[#14243A] mb-0.5">
                        Address
                      </h4>
                      <p className="font-sans text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                        ABV Legal Associates<br />
                        District Court, Vanchiyoor,<br />
                        Thiruvananthapuram, Kerala, India
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#EDE4D5]/70 flex items-center justify-center shrink-0 text-[#B8935B]">
                      <PhoneIcon />
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-[#14243A] mb-0.5">
                        Phone
                      </h4>
                      <a
                        href="tel:+919876543210"
                        className="font-sans text-xs sm:text-[13px] text-gray-600 hover:text-[#B8935B] transition-colors"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#EDE4D5]/70 flex items-center justify-center shrink-0 text-[#B8935B]">
                      <MailIcon />
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-[#14243A] mb-0.5">
                        Email
                      </h4>
                      <a
                        href="mailto:abvlegalassociates@gmail.com"
                        className="font-sans text-xs sm:text-[13px] text-gray-600 hover:text-[#B8935B] transition-colors"
                      >
                        abvlegalassociates@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#EDE4D5]/70 flex items-center justify-center shrink-0 text-[#B8935B]">
                      <ClockIcon />
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-[#14243A] mb-0.5">
                        Office Hours
                      </h4>
                      <p className="font-sans text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                        Monday to Saturday<br />
                        10:00 AM – 5:00 PM<br />
                        <span className="text-gray-500 text-[11.5px]">(By Prior Appointment)</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mobile Only: View on Google Maps Button */}
                <div className="block lg:hidden mt-6">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 border border-[#B8935B] hover:bg-[#B8935B]/10 text-[#14243A] font-sans font-medium text-xs sm:text-sm py-2.5 px-4 rounded-[5px] transition-colors"
                  >
                    <LocationPinIcon />
                    <span>View on Google Maps</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

              {/* Desktop Only: Find Us & Map View */}
              <div className="hidden lg:block pt-2">
                <h3 className="font-serif text-xl font-semibold text-[#14243A] mb-1">
                  Find Us
                </h3>
                <p className="font-sans text-xs text-gray-600 mb-3.5">
                  Our office is located at the District Court, Vanchiyoor, Thiruvananthapuram.
                </p>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl overflow-hidden border border-[#E5DEC9] transition-all duration-300 hover:border-[#B8935B] hover:shadow-md group"
                  aria-label="Open District Court Vanchiyoor in Google Maps"
                >
                  <img
                    src={vanchiyoorMapImg}
                    alt="Map of District Court Vanchiyoor"
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </a>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contactus;
export { Contactus };

