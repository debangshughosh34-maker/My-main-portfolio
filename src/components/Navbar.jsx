import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  Cpu, 
  Layers, 
  MapPin, 
  Sparkles, 
  Image as ImageIcon, 
  Send,
  FileCode,
  ShieldCheck
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playCyberClick, playHoverHum, toggleAudioMute, isAudioMuted, startAmbientDrone, stopAmbientDrone } from '../data/soundEffects';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Simple active section detection
      const sections = ['hero', 'architecture', 'roadmap', 'skills', 'gallery', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const isNowMuted = toggleAudioMute();
    setMuted(isNowMuted);
    if (!isNowMuted) {
      startAmbientDrone();
      playCyberClick(1400);
    } else {
      stopAmbientDrone();
    }
  };

  const navItems = [
    { label: '01. INTRO', href: '#hero', id: 'hero', icon: Sparkles },
    { label: '02. ARCHITECTURE', href: '#architecture', id: 'architecture', icon: Layers },
    { label: '03. ROADMAP', href: '#roadmap', id: 'roadmap', icon: MapPin },
    { label: '04. BENTO SKILLS', href: '#skills', id: 'skills', icon: Cpu },
    { label: '05. GALLERY', href: '#gallery', id: 'gallery', icon: ImageIcon },
    { label: '06. TERMINAL', href: '#contact', id: 'contact', icon: Terminal },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled ? 'py-2.5 bg-cyber-pitch/85 backdrop-blur-md border-b border-cyber-border/80' : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Callout */}
          <a
            href="#hero"
            onClick={() => playCyberClick(1100)}
            onMouseEnter={playHoverHum}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-9 h-9 rounded bg-cyber-surface border border-cyber-border group-hover:border-cyber-amber transition-all flex items-center justify-center overflow-hidden">
              <span className="font-hud font-black text-xs text-cyber-amber group-hover:text-cyber-lime transition-colors">
                DG
              </span>
              <div className="absolute inset-0 bg-cyber-amber/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-sm tracking-wider text-white group-hover:text-cyber-amber transition-colors">
                  DEBANGSHU GHOSH
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyber-border text-cyber-lime border border-cyber-lime/30 hidden sm:inline-block">
                  v2.6 // SYS_ARCH
                </span>
              </div>
              <p className="text-[10px] font-mono text-cyber-muted hidden md:block">
                1ST YR CSE @ FUTURE INSTITUTE (FIEM)
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-cyber-surface/90 border border-cyber-border rounded-full px-3 py-1.5 backdrop-blur-md shadow-cyber-card">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => playCyberClick(1200)}
                  onMouseEnter={playHoverHum}
                  className={`px-3 py-1 text-xs font-mono rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-cyber-amber text-black font-bold shadow-[0_0_12px_rgba(255,184,0,0.5)]'
                      : 'text-cyber-muted hover:text-white hover:bg-cyber-border/60'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Controls & Quick Actions */}
          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              title={muted ? "Enable Cyber Soundscape" : "Mute Soundscape"}
              className={`p-2 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 ${
                !muted 
                  ? 'border-cyber-lime/60 bg-cyber-lime/10 text-cyber-lime shadow-[0_0_10px_rgba(204,255,0,0.2)]'
                  : 'border-cyber-border bg-cyber-surface text-cyber-muted hover:text-white'
              }`}
            >
              {!muted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline text-[11px]">
                {!muted ? 'AUDIO: ON' : 'AUDIO: OFF'}
              </span>
            </button>

            {/* Status Live Indicator */}
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-cyber-surface border border-cyber-border text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-cyber-lime animate-ping" />
              <span className="text-cyber-lime">OPEN TO COLLAB</span>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                playCyberClick(1000);
              }}
              className="lg:hidden p-2 rounded-lg bg-cyber-surface border border-cyber-border text-white hover:text-cyber-amber"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cyber-pitch/95 border-b border-cyber-border px-6 py-6 mt-2 backdrop-blur-xl animate-fadeIn">
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    playCyberClick(1200);
                  }}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-cyber-surface border border-cyber-border text-sm font-mono text-white hover:border-cyber-amber hover:text-cyber-amber transition-colors"
                >
                  <Icon className="w-4 h-4 text-cyber-amber" />
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-cyber-border/60 flex items-center justify-between text-xs font-mono text-cyber-muted">
            <span>FIEM • B.TECH CSE (1ST YEAR)</span>
            <span className="text-cyber-lime">SYS_STATUS: ONLINE</span>
          </div>
        </div>
      )}
    </header>
  );
}
