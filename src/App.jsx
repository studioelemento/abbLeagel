import React, { useState } from 'react';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import Footer from './components/Footer/Footer';

function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="app-container">
      <Header activePage={activePage} />
      <main>
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
