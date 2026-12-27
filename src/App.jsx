import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Team from './components/Team';
import Team2025 from './components/Team/Team2025';

import Team2026 from './components/Team/Team2026';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Gallery from './components/Gallery';

import G2025 from './components/Gallery/g2025.jsx';
import G2026 from './components/Gallery/g2026.jsx';

export default function App() {
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [isPitchOpen, setIsPitchOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Open Team2026 page when its URL is visited
  if (window.location.pathname === '/team-2026-2027') {
    return <Team2026 />;
  }


  if (window.location.pathname === '/team-2025-2026') {
    return <Team2025 />;
  }

// GALLERY PAGES
if (window.location.pathname === '/gallery-2025-2026') {
  return <G2025 />;
}

if (window.location.pathname === '/gallery-2026-2027') {
  return <G2026 />;
}

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Navigation */}
      <Navbar
        onOpenJoinModal={() => setIsJoinOpen(true)}
        onOpenPitchModal={() => setIsPitchOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onOpenPitchModal={() => setIsPitchOpen(true)}
          onOpenJoinModal={() => setIsJoinOpen(true)}
        />
        <About />
        <Team />
        <Events onSelectEvent={(event) => setSelectedEvent(event)} />
        <Gallery/>
        
        
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
