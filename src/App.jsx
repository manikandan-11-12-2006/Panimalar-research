import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import { CategoriesBar, StatsBar } from './components/StatsBar';
import { SectionHeading } from './components/SectionHeading';
import { ResearchDomains } from './components/ResearchDomains';
import { Innovations } from './components/Innovations';
import { InteractiveMap } from './components/MapSection';
import { NewsEvents } from './components/NewsEvents';
import { Partners } from './components/Partners';
import { Footer } from './components/Footer';

import Portals from './pages/Portals';
import SupervisorLogin from './pages/SupervisorLogin';
import SupervisorRegistration from './pages/SupervisorRegistration';
import { Routes, Route } from 'react-router-dom';

function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      
      <main style={{ display: 'flex', flexDirection: 'column', gap: '5rem', paddingBottom: '3rem' }}>
        
        <section>
          <ResearchDomains />
        </section>

        <section className="container">
          <Innovations />
        </section>

        <section className="container">
          <InteractiveMap />
        </section>

        <section className="container">
          <NewsEvents />
        </section>

        <section className="container">
          <Partners />
        </section>

      </main>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portals" element={<Portals />} />
        <Route path="/supervisor-login" element={<SupervisorLogin />} />
        <Route path="/supervisor-registration" element={<SupervisorRegistration />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
