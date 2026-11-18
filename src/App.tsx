import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { SelectedWork } from './components/SelectedWork';
import { ContactFooter } from './components/ContactFooter';

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const handleReplayIntro = () => {
    setPreloaderDone(false);
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white selection:bg-white selection:text-black">
      {/* 1. Opening Preloader Curtain Sequence */}
      <Preloader
        key={replayKey}
        replayTrigger={replayKey}
        onComplete={() => setPreloaderDone(true)}
      />

      {/* 2. Main Application Flow */}
      <div className={`transition-opacity duration-700 ${preloaderDone ? 'opacity-100' : 'opacity-0'}`}>
        {/* Sticky Editorial Header */}
        <Navbar onReplayIntro={handleReplayIntro} />

        {/* Hero & Kinetic Sections */}
        <main>
          <Hero />
          <CapabilitiesBento />
          <SelectedWork />
          <ContactFooter />
        </main>
      </div>
    </div>
  );
}

export default App;
