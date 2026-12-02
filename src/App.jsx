import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import Aboutus from './pages/AboutUs/Aboutus';
import Contactus from './pages/ContactUs/Contactus';
import Footer from './components/Footer/Footer';

function App() {
  const [activePage, setActivePage] = useState('home');

  useEffect(() => {
    // Sync active page with URL hash on load and when hash changes
    const syncPageFromHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'about') {
        setActivePage('about');
      } else if (hash === 'contact' || hash === 'contactus') {
        setActivePage('contact');
      } else if (hash === 'home' || !hash) {
        setActivePage('home');
      }
    };

    syncPageFromHash();
    window.addEventListener('hashchange', syncPageFromHash);
    return () => window.removeEventListener('hashchange', syncPageFromHash);
  }, []);

  const handleNavigate = (page) => {
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container flex flex-col min-h-screen">
      <Header activePage={activePage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {activePage === 'about' ? (
          <Aboutus onNavigate={handleNavigate} />
        ) : activePage === 'contact' ? (
          <Contactus onNavigate={handleNavigate} />
        ) : (
          <Home onNavigate={handleNavigate} />
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
