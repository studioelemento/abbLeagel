import { useEffect, useState } from 'react';
import { HomePage, PracticePage, AboutPage, ContactPage, PageLink } from './SitePages';
import { services, mapsUrl } from './siteContent';

const navigation = [['home', 'Home'], ['practice', 'Practice Areas'], ['about', 'About the Advocate'], ['contact', 'Contact']];

function readRoute() {
  const [path, selected] = window.location.hash.slice(1).toLowerCase().split('/');
  if (services.some(service => service.id === path)) return { page: 'practice', selected: path };
  if (path === 'practice-areas') return { page: 'practice' };
  if (path === 'contactus' || path === 'directions') return { page: 'contact' };
  if (path === 'aboutus') return { page: 'about' };
  return { page: navigation.some(([id]) => id === path) ? path : 'home', selected };
}

function Brand() {
  return <PageLink to="home" className="brand"><span className="brand-mark">ABV</span><span><strong>ABV Legal Associates</strong><small>Advocate Abhilash Vijay R</small></span></PageLink>;
}

function SiteHeader({ active }) {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <div className="header-top"><div className="container top-inner"><span>District Court, Vanchiyoor · Thiruvananthapuram</span><a href="tel:+919876543210">+91 98765 43210</a></div></div>
    <div className="container header-inner">
      <Brand />
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'} <span>{open ? '×' : '☰'}</span></button>
      <nav className={open ? 'nav open' : 'nav'} id="primary-navigation" aria-label="Main navigation">
        {navigation.map(([page, title]) => <a key={page} href={'#' + page} aria-current={active === page ? 'page' : undefined} onClick={() => setOpen(false)}>{title}</a>)}
        <a href="#contact" className="header-enquire" onClick={() => setOpen(false)}>Enquire now <span>↗</span></a>
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div><Brand/><p>Independent legal practice providing clear advice and representation for individuals, families and businesses.</p></div>
      <div><h2>Explore</h2>{navigation.map(([page,title]) => <PageLink key={page} to={page}>{title}</PageLink>)}</div>
      <div><h2>Practice areas</h2>{services.map(service => <PageLink key={service.id} to={'practice/' + service.id}>{service.title}</PageLink>)}</div>
      <div><h2>Contact</h2><a href={mapsUrl} target="_blank" rel="noreferrer">District Court, Vanchiyoor<br/>Thiruvananthapuram, Kerala</a><a href="tel:+918891698152">+91 8891698152</a><a href="mailto:info@abvlegalassociates.in">info@abvlegalassociates.in</a><a href="mailto:abvlegalassociates@gmail.com">abvlegalassociates@gmail.com</a><p>Monday – Saturday<br/>By prior appointment</p><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} ABV Legal Associates. All rights reserved.</span><a href="#home">Back to home ↑</a></div>
  </div></footer>;
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const sync = () => setRoute(readRoute());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    const title = navigation.find(([id]) => id === route.page)?.[1];
    document.title = title + ' | ABV Legal Associates';
    const section = route.page === 'practice' && route.selected ? document.getElementById(route.selected) : null;
    if (section) section.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }, [route]);
  return <><a href="#main-content" className="skip-link" onClick={event => {event.preventDefault();document.getElementById('main-content').focus();}}>Skip to content</a><SiteHeader active={route.page}/><main id="main-content" tabIndex={-1} key={route.page + (route.selected || '')}>{route.page === 'practice' ? <PracticePage selected={route.selected}/> : route.page === 'about' ? <AboutPage/> : route.page === 'contact' ? <ContactPage selected={route.selected}/> : <HomePage/>}</main><Footer/><a className="mobile-call" href="tel:+918891698152" aria-label="Call ABV Legal Associates at +91 8891698152"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg></a></>;
}
