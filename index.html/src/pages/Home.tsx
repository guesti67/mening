import React, { useState } from 'react';
import { Navbar } from '../components/Navbar/Navbar';
import { Hero } from '../components/Hero/Hero';
import { About } from '../components/About/About';
import { Journey } from '../components/Journey/Journey';
import { Skills } from '../components/Skills/Skills';
import { Hobbies } from '../components/Hobbies/Hobbies';
import { Goals } from '../components/Goals/Goals';
import { Contact } from '../components/Contact/Contact';
import { Footer } from '../components/Footer/Footer';
import { ScrollProgress } from '../components/ScrollProgress/ScrollProgress';
import { BackToTop } from '../components/BackToTop/BackToTop';
import { CustomCursor } from '../components/CustomCursor';
import { DigitalResumeModal } from '../components/DigitalResumeModal';
import { LoadingScreen } from '../components/LoadingScreen/LoadingScreen';

export const Home: React.FC = () => {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F3F4F6] selection:bg-[#FF7A00] selection:text-white">
      {/* Intro Boot Loader Screen */}
      <LoadingScreen />

      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Trailing Futuristic Custom Cursor for Desktop */}
      <CustomCursor />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenCV={() => setIsCVModalOpen(true)} />

      {/* Main Page Sections */}
      <main>
        <Hero onOpenCV={() => setIsCVModalOpen(true)} />
        <About />
        <Journey />
        <Skills />
        <Hobbies />
        <Goals />
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Floating Back To Top Button */}
      <BackToTop />

      {/* Interactive Digital Resume Modal */}
      <DigitalResumeModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
      />
    </div>
  );
};
