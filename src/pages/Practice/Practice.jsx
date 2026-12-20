import court from '../../assets/vanchiyoor-court.jpg';

const services = [
  ['01','Civil Law','Advice and representation for civil disputes and related proceedings.'],
  ['02','Criminal Law','Legal guidance and representation in criminal matters.'],
  ['03','Family Law','Careful support for sensitive family and personal matters.'],
  ['04','Labour & Industrial Disputes','Support for workplace, employment and industrial disputes.'],
  ['05','Dispute Resolution & Arbitration','Practical assistance in resolving disputes through appropriate forums.'],
  ['06','Legal Drafting & Documentation','Preparation and review of legal documents, supported by research.'],
];

export default function Practice({ onNavigate }) {
  return <div className="fresh-page practice-page">
    <section className="practice-intro"><div><span className="eyebrow">Areas of practice · Thiruvananthapuram</span><h1>Clear counsel<br/><em>for complex matters.</em></h1><p>Legal guidance and representation for individuals, families and businesses, grounded in careful preparation and practical advice.</p><button className="gold-button" onClick={()=>onNavigate('contact')}>Discuss your matter <span>↗</span></button></div><figure><img src={court} alt="District Court at Vanchiyoor, Thiruvananthapuram"/><figcaption>District Court · Vanchiyoor</figcaption></figure></section>
    <section className="service-list"><div className="section-heading"><span className="eyebrow">How we can help</span><h2>Legal work, approached<br/>with care and clarity.</h2></div><div className="service-grid">{services.map(([number,title,description])=><article className="service-card" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><button aria-label={`Enquire about ${title}`} onClick={()=>onNavigate('contact')}>↗</button></article>)}</div></section>
    <section className="service-cta"><span className="eyebrow">A considered first step</span><h2>Every matter starts<br/>with a conversation.</h2><button className="gold-button" onClick={()=>onNavigate('contact')}>Get in touch <span>↗</span></button></section>
  </div>;
}
