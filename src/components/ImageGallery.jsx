import React, { useState, useEffect } from 'react';
import { 
  Image as ImageIcon, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Tag, 
  Sparkles,
  ExternalLink,
  PlusCircle
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { playCyberClick, playHoverHum } from '../data/soundEffects';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ui/ScrollReveal';

export default function ImageGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['All', 'Architecture', 'Projects', 'Setup', 'Creative Tech', 'Education', 'Hackathons'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  const openLightbox = (index) => {
    playCyberClick(1200);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    playCyberClick(900);
    setLightboxIndex(null);
  };

  const nextImage = () => {
    playCyberClick(1300);
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevImage = () => {
    playCyberClick(1100);
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="section-scroll-entry relative py-24 bg-cyber-pitch text-white">
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 cyber-dots-pattern opacity-15 pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-cyber-amber/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER WITH SCROLL REVEAL */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-cyber-border gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyber-amber uppercase tracking-wider mb-2">
                <ImageIcon className="w-4 h-4 text-cyber-lime" />
                <span>VISUAL LAB & MEDIA SHOWCASE</span>
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                Dynamic Visual <span className="text-cyber-amber">Project Gallery</span>
              </h2>
              <p className="text-cyber-muted text-sm sm:text-base font-sans mt-2 max-w-2xl">
                Architectural blueprints, hackathon prototypes, workstation setups, and academic milestones. Click any image to launch the high-resolution lightbox inspector.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    playCyberClick(1150);
                    setActiveCategory(cat);
                  }}
                  onMouseEnter={playHoverHum}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                    activeCategory === cat
                      ? 'bg-cyber-amber text-black font-bold shadow-neon-amber'
                      : 'bg-cyber-surface border border-cyber-border text-cyber-muted hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* IMAGE GALLERY GRID WITH SCROLL REVEAL & STAGGER */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <StaggerItem
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-2xl bg-cyber-surface border border-cyber-border overflow-hidden cursor-pointer hover:border-cyber-amber transition-all duration-300 hover:-translate-y-1 shadow-cyber-card"
            >
              <div onMouseEnter={playHoverHum}>
              {/* Image Preview Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-cyber-pitch">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 filter brightness-90 group-hover:brightness-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-cyber-surface via-transparent to-transparent opacity-80" />

                {/* Top Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-black/80 text-cyber-lime border border-cyber-lime/40 backdrop-blur-md">
                    {item.tag}
                  </span>
                </div>

                {/* Hover Expand Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                  <div className="w-10 h-10 rounded-full bg-cyber-amber text-black flex items-center justify-center shadow-neon-amber">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-cyber-muted mb-1.5">
                  <span className="text-cyber-amber">{item.category}</span>
                  <span>{item.specs}</span>
                </div>

                <h3 className="font-display font-bold text-lg text-white group-hover:text-cyber-amber transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-cyber-muted font-sans line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>

                {/* 1px glowing bottom line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyber-amber to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </StaggerItem>
          ))}

          {/* Quick Drop-in Extra Image Guide Card */}
          <StaggerItem className="rounded-2xl bg-cyber-surface/40 border border-dashed border-cyber-border p-6 flex flex-col items-center justify-center text-center text-cyber-muted font-mono text-xs">
            <PlusCircle className="w-8 h-8 text-cyber-lime mb-2 opacity-70" />
            <span className="text-white font-bold mb-1">EASILY DROP IN YOUR OWN PHOTOS</span>
            <p className="text-[11px] text-cyber-muted max-w-xs">
              Debangshu can effortlessly append or swap pictures and project diagrams in <code className="text-cyber-amber">portfolioData.js</code>.
            </p>
          </StaggerItem>
        </StaggerContainer>

      </div>

      {/* FULLSCREEN LIGHTBOX POP-UP MODAL */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-fadeIn"
          onClick={closeLightbox}
        >
          <div 
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col rounded-3xl bg-cyber-surface border border-cyber-amber overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Lightbox Top Navigation Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-cyber-border bg-cyber-pitch/80 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-cyber-amber text-black font-bold">
                  {filteredItems[lightboxIndex].tag}
                </span>
                <span className="text-white font-semibold">
                  {filteredItems[lightboxIndex].title}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-cyber-muted">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  onClick={closeLightbox}
                  className="p-1.5 rounded-lg bg-cyber-card border border-cyber-border text-white hover:text-cyber-amber transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Image Stage */}
            <div className="relative flex-1 bg-black flex items-center justify-center p-4 overflow-hidden min-h-[360px] max-h-[60vh]">
              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
              />

              {/* Prev / Next Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-cyber-pitch/80 border border-cyber-border text-white hover:border-cyber-amber hover:text-cyber-amber transition-all shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-cyber-pitch/80 border border-cyber-border text-white hover:border-cyber-amber hover:text-cyber-amber transition-all shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Bottom Caption Bar */}
            <div className="p-6 bg-cyber-surface border-t border-cyber-border font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-cyber-lime font-bold block mb-1">IMAGE DOSSIER SPECIFICATION:</span>
                  <p className="text-cyber-text font-sans text-sm">{filteredItems[lightboxIndex].caption}</p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <span className="text-cyber-amber block">{filteredItems[lightboxIndex].specs}</span>
                  <span className="text-[10px] text-cyber-muted">USE ARROW KEYS OR CLICK TO NAVIGATE</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
