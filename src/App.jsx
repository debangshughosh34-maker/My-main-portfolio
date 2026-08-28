import React, { useState, useEffect } from 'react';
import GateEntrance from './components/GateEntrance';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroVideo from './components/HeroVideo';
import ProjectStack from './components/ProjectStack';
import RoadmapBoard from './components/RoadmapBoard';
import SkillsBento from './components/SkillsBento';
import ImageGallery from './components/ImageGallery';
import TestimonialsSectionDemo from './components/TestimonialsSectionDemo';
import ContactTerminal from './components/ContactTerminal';
import TechStackMarqueeDemo from './components/TechStackMarqueeDemo';
import Footer from './components/Footer';

export default function App() {
  const [matrixActive, setMatrixActive] = useState(false);

  const triggerMatrixOverlay = () => {
    setMatrixActive(true);
    setTimeout(() => setMatrixActive(false), 8000);
  };

  // Enforce page stays strictly at the top on initial load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Robust Section-to-Section Scroll Entry IntersectionObserver
  useEffect(() => {
    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.05
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const scrollSections = document.querySelectorAll('.section-scroll-entry');
    scrollSections.forEach((el) => observer.observe(el));

    // Fallback: check elements already in viewport on mount
    const handleInitialCheck = () => {
      scrollSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('visible');
        }
      });
    };
    handleInitialCheck();
    window.addEventListener('scroll', handleInitialCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleInitialCheck);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-cyber-pitch text-cyber-text">
      
      {/* 00. Interactive Mechanical Gate Entrance Overlay */}
      <GateEntrance />

      {/* Custom Trailing Aura Cursor */}
      <CustomCursor />

      {/* Futuristic Floating Navigation */}
      <Navbar />

      {/* MAIN SECTIONS */}
      <main>
        {/* 01. Cinematic Walking Video & 3D Grid Hero */}
        <HeroVideo />

        {/* 02. System-Architect 3D Card Stack */}
        <ProjectStack />

        {/* 03. Highway Roadmap Signboard (Sarisha RKM -> Moukhali HS -> Future Institute) */}
        <RoadmapBoard />

        {/* 04. Bento Grid Skills & 1st-Year CSE Diagnostics */}
        <SkillsBento />

        {/* 05. Dynamic Visual Project & Image Gallery */}
        <ImageGallery />

        {/* 06. Marquee Testimonials & Peer Endorsements (Before Terminal) */}
        <TestimonialsSectionDemo />

        {/* 07. Interactive CLI Terminal & Encrypted Contact */}
        <ContactTerminal onTriggerMatrix={triggerMatrixOverlay} />

        {/* 08. Production Tech Stack Continuous Marquee */}
        <TechStackMarqueeDemo />
      </main>

      {/* Cyber System Footer */}
      <Footer />

      {/* MATRIX RAIN EASTER EGG OVERLAY */}
      {matrixActive && (
        <div className="fixed inset-0 z-50 pointer-events-none bg-black/80 flex items-center justify-center animate-fadeIn">
          <div className="text-center font-mono text-cyber-lime text-xl sm:text-2xl animate-pulse">
            <p className="mb-2 font-bold">&gt;&gt; CYBER MATRIX ENGAGED &lt;&lt;</p>
            <p className="text-xs text-cyber-amber">DEBANGSHU GHOSH // FUTURE INSTITUTE CSE // SYSTEM_OVERRIDE_OK</p>
          </div>
        </div>
      )}

    </div>
  );
}
