import { useState } from 'react';
import desk from './assets/about-practice-desk.jpg';
import court from './assets/vanchiyoor-court.jpg';
import portrait from './assets/advocate-abhilash.jpg';
import map from './assets/vanchiyoor-map.jpg';

import { services, mapsUrl } from './siteContent';

const steps = [
  ['Initial Enquiry', 'Share your concern with us through a call, email or meeting.'],
  ['Understand & Review', 'We discuss your matter and review relevant documents.'],
  ['Legal Advice', 'We explain the legal position and possible options.'],
  ['Representation & Follow-up', 'We represent you and keep you informed throughout the process.'],
];



export function PageLink({ to, children, className = '' }) {
  return <a className={className} href={'#' + to}>{children}</a>;
}

function CTA() {
  return (
    <section className="consultation">
      <div className="container consultation-inner">
        <div><p className="eyebrow">Contact the practice</p><h2>Let’s discuss your matter.</h2><p>Understand your options with practical legal guidance.</p></div>
        <div className="cta-actions"><PageLink to="contact" className="button button-gold">Get in touch <span>↗</span></PageLink><a href="tel:+919876543210">+91 98765 43210</a></div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="section approach">
      <div className="container approach-layout">
        <div><p className="eyebrow">Our approach</p><h2>From the first conversation to the next step.</h2><p className="body-copy">We follow a clear and structured process to understand your concerns and provide practical legal solutions.</p></div>
        <ol className="process-list">
          {steps.map(([title, detail], i) => <li key={title}><span className="step-index">0{i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}
        </ol>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-photo"><img src={desk} alt="Law books and scales of justice in legal chambers" fetchPriority="high" /></div>
        <div className="container hero-content">
          <p className="eyebrow">Independent legal practice · Kerala</p>
          <h1>Legal counsel<br />with clarity<br />and commitment.</h1>
          <p className="hero-description">Advice, representation and dispute resolution for individuals, families and businesses in Thiruvananthapuram and across Kerala.</p>
          <div className="hero-actions"><PageLink to="contact" className="button button-gold">Enquire now <span>↗</span></PageLink><PageLink to="practice" className="text-link">Explore practice areas <span>→</span></PageLink></div>
        </div>
        <div className="hero-location"><span className="location-dot" /> District Court, Vanchiyoor <span className="hero-location-divider" /> Thiruvananthapuram</div>
      </section>
      <div className="fact-band"><div className="container fact-grid"><div><strong>Since 2019</strong><span>In legal practice</span></div><div><strong>Six practice areas</strong><span>Advice, representation & legal drafting</span></div><div><strong>Thiruvananthapuram</strong><span>Thiruvananthapuram district courts & the High Court of Kerala</span></div></div></div>
      <section className="section home-services container">
        <div className="section-top"><div><p className="eyebrow">Practice areas</p><h2>Focused on your legal needs.</h2></div><p>Support for individuals, families, businesses and employers, with a focus on effective solutions within the framework of law.</p></div>
        <div className="service-grid">
          {services.map(service => <PageLink key={service.id} to={'practice/' + service.id} className="service-tile"><div><h3>{service.title}</h3><p>{service.detail}</p></div><span className="tile-arrow" aria-hidden="true">↗</span></PageLink>)}
        </div>
        <PageLink to="practice" className="text-link dark-link">View all practice areas <span>→</span></PageLink>
      </section>
      <section className="profile-feature">
        <div className="container profile-layout">
          <div className="profile-photo"><img src={portrait} alt="Advocate Abhilash Vijay R" loading="lazy" /></div>
          <div className="profile-copy"><p className="eyebrow">Meet the advocate</p><h2>Abhilash Vijay R</h2><p className="profile-role">Founder, ABV Legal Associates</p><p className="body-copy">An independent legal practice based at the District Court, Vanchiyoor, providing representation in Thiruvananthapuram district courts and the High Court of Kerala with a commitment to clear advice and careful preparation.</p><PageLink to="about" className="button button-outline">About the advocate <span>↗</span></PageLink></div>
        </div>
      </section>
      <Approach />
      <CTA />
    </>
  );
}

const practiceDescriptions = {
  'civil-law': ['Civil disputes can affect important personal or business interests. We review the circumstances and relevant documents, explain the legal position and represent clients in civil proceedings.', ['Legal consultation', 'Document review', 'Civil proceedings']],
  'criminal-law': ['Criminal matters call for careful preparation and clear advice. We review the circumstances and relevant records, explain the available options and provide representation in criminal matters.', ['Case review', 'Legal advice', 'Criminal representation']],
  'family-law': ['Family matters require sensitivity as well as a clear understanding of the legal process. We help clients understand their options and provide guidance and representation for personal and family matters.', ['Personal and family matters', 'Advice on options', 'Representation and follow-up']],
  'labour-law': ['Workplace and industrial disputes can affect individuals, employers and businesses. We help clients understand the issues, review relevant documents and provide legal support in disputes.', ['Workplace matters', 'Industrial disputes', 'Support for employers and individuals']],
  'arbitration': ['A considered approach to a dispute begins with understanding the issues and the available paths forward. We assist clients with dispute resolution and arbitration, including review of relevant documents.', ['Dispute assessment', 'Arbitration assistance', 'Document review']],
  'legal-drafting': ['Clear legal documentation calls for careful attention to the matter and its circumstances. We prepare and review legal documents, supported by legal research and practical advice.', ['Document preparation', 'Document review', 'Legal research']],
};

export function PracticePage({ selected }) {
  return (
    <>
      <section className="practice-hero"><div className="container practice-hero-inner"><div><p className="eyebrow">Our practice</p><h1>Practical counsel for the matters that matter to you.</h1><p>Advice, representation and legal drafting for individuals, families and businesses in Thiruvananthapuram and across Kerala.</p><a href="#practice/civil-law" className="button button-gold">Explore our services <span aria-hidden="true">&#8595;</span></a></div><div className="practice-hero-image"><img src={desk} alt="Law books and scales of justice in legal chambers" /></div></div></section>
      <section className="container section practice-directory">
        <div className="practice-directory-heading"><div><p className="eyebrow">How we can help</p><h2>Guidance for every stage of your matter.</h2></div><p>Explore the areas in which the practice provides advice, documentation and representation.</p></div>
        <nav className="practice-jump" aria-label="Jump to a practice area">{services.map(service => <a key={service.id} href={'#practice/' + service.id} aria-current={selected === service.id ? 'location' : undefined}>{service.title}</a>)}</nav>
        <div className="practice-cards">{services.map(service => {
          const [description, points] = practiceDescriptions[service.id];
          return <article key={service.id} id={service.id} className="practice-card"><div className="practice-card-top"><span className="practice-card-mark" aria-hidden="true">&#167;</span><h2>{service.title}</h2></div><p>{description}</p><div className="practice-card-scope"><h3>How we can assist</h3><ul>{points.map(point => <li key={point}>{point}</li>)}</ul></div><PageLink to={'contact/' + service.id} className="practice-card-link">Discuss this area <span aria-hidden="true">&#8599;</span></PageLink></article>;
        })}</div>
      </section>
      <Approach />
      <CTA />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <section className="about-hero container">
        <div><p className="eyebrow">Founder & advocate</p><h1>Abhilash<br />Vijay R</h1><p className="about-lead">A thoughtful approach to legal practice.</p><p className="body-copy">Advocate Abhilash Vijay R has been practising since 2019, based at the District Court, Vanchiyoor, Thiruvananthapuram. The practice also provides representation before the High Court of Kerala and focuses on civil, criminal, family, labour and industrial disputes and related legal matters, with a commitment to clear advice and effective representation.</p><PageLink to="contact" className="button button-navy">Contact the advocate <span>↗</span></PageLink></div>
        <figure><img src={portrait} alt="Advocate Abhilash Vijay R" /><figcaption>Advocate Abhilash Vijay R · ABV Legal Associates</figcaption></figure>
      </section>
      <section className="section about-values"><div className="container"><p className="eyebrow">The practice</p><h2>Built on careful preparation.</h2><div className="values-grid">{[['Practising since 2019','Based at the District Court, Vanchiyoor, Thiruvananthapuram.'],['Wide range of matters','Civil, criminal, family, labour and industrial disputes.'],['Legal drafting & research','Preparation of legal documents and in-depth legal research.'],['Client-focused approach','Clear communication and practical guidance.']].map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="section container location-feature"><img src={court} alt="District Court, Vanchiyoor" loading="lazy" /><div><p className="eyebrow">Based in Thiruvananthapuram</p><h2>Rooted in the local legal community.</h2><p className="body-copy">ABV Legal Associates provides legal consultation and representation in the courts of Thiruvananthapuram district and before the High Court of Kerala.</p><a className="text-link dark-link" href={mapsUrl} target="_blank" rel="noreferrer">Office directions <span>↗</span></a></div></section>
      <CTA />
    </>
  );
}

export function ContactPage({ selected }) {
  const [message, setMessage] = useState('');
  const [draft, setDraft] = useState('');
  const enquiry = services.find(service => service.id === selected)?.title || '';
  function prepareEnquiry(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = ['Name: ' + fields.get('name'), 'Phone: ' + fields.get('phone'), 'Email: ' + fields.get('email'), 'Nature of enquiry: ' + fields.get('type'), '', fields.get('message')].join('\n');
    setDraft('mailto:abvlegalassociates@gmail.com?subject=' + encodeURIComponent('Legal enquiry') + '&body=' + encodeURIComponent(body));
  }
  return (
    <>
      <section className="page-banner"><div className="container"><p className="eyebrow">Contact ABV Legal Associates</p><h1>Let’s begin with<br />a conversation.</h1><p>Share your concerns or arrange a meeting by prior appointment.</p></div></section>
      <section className="section container contact-layout">
        <div className="enquiry-panel"><h2>Send an enquiry</h2><p className="body-copy">Please share a few details about your matter.</p>
          {draft ? <div className="draft-status" role="status"><h3>Your enquiry is ready.</h3><p>Open your email app to review and send your message.</p><a href={draft} className="button button-navy">Open email draft <span>↗</span></a><button type="button" className="text-link dark-link" onClick={() => {setDraft('');setMessage('');}}>Prepare another enquiry</button></div> :
            <form onSubmit={prepareEnquiry}>
              <div className="form-row"><label>Full name <span>*</span><input name="name" autoComplete="name" required /></label><label>Phone number <span>*</span><input name="phone" type="tel" autoComplete="tel" required /></label></div>
              <label>Email address <span>*</span><input name="email" type="email" autoComplete="email" required /></label>
              <label>Nature of enquiry <span>*</span><select name="type" defaultValue={enquiry} required><option value="" disabled>Select a practice area</option>{services.map(service => <option key={service.id}>{service.title}</option>)}<option>General Consultation</option></select></label>
              <label>Your message <span>*</span><textarea name="message" rows="5" value={message} onChange={event => setMessage(event.target.value)} maxLength={500} required /><small className="character-count">{message.length} / 500</small></label>
              <button className="button button-navy" type="submit">Prepare email enquiry <span>↗</span></button><p className="privacy-note">Your enquiry is intended for confidential review by the practice. Please share only the information needed to discuss your matter.</p>
            </form>}
        </div>
        <aside className="office-panel"><p className="eyebrow">Our office</p><h2>Visit or contact us.</h2><dl><dt>Address</dt><dd>ABV Legal Associates<br/>District Court, Vanchiyoor<br/>Thiruvananthapuram, Kerala, India</dd><dt>Phone</dt><dd><a href="tel:+919876543210">+91 98765 43210</a></dd><dt>Email</dt><dd><a href="mailto:abvlegalassociates@gmail.com">abvlegalassociates@gmail.com</a><br/><a href="mailto:info@abvlegalassociates.in">info@abvlegalassociates.in</a></dd><dt>Office hours</dt><dd>Monday – Saturday<br/>10:00 AM – 5:00 PM<br/>By prior appointment</dd><dt>Phone enquiries</dt><dd>Monday – Saturday, 10:00 AM – 6:00 PM</dd></dl><a href={mapsUrl} target="_blank" rel="noreferrer" className="map-link"><img src={map} alt="Map of District Court Vanchiyoor" /><span>Open in Google Maps ↗</span></a></aside>
      </section>
    </>
  );
}
