import React, { useState, useEffect } from 'react';
import { 
  ArrowUp, 
  Terminal, 
  Cpu, 
  Layers,
  Compass,
  Image as ImageIcon,
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  ShieldCheck, 
  Radio, 
  Sparkles,
  Activity,
  Copy,
  Check
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import { PERSONAL_INFO, EDUCATION_ROADMAP } from '../data/portfolioData';
import { playCyberClick, playHoverHum, playWarpSound, playSuccessChime } from '../data/soundEffects';
import { ScrollReveal } from './ui/ScrollReveal';

export default function Footer() {
  const [istTime, setIstTime] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      };
      setIstTime(new Intl.DateTimeFormat('en-IN', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    playWarpSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = (e) => {
    e?.preventDefault?.();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    playSuccessChime();
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = (e) => {
    e?.preventDefault?.();
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    playSuccessChime();
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const navLinks = [
    { label: '01. INTRO & 3D HUD', href: '#hero', icon: Sparkles },
    { label: '02. SYSTEM ARCHITECTURE', href: '#architecture', icon: Layers },
    { label: '03. HIGHWAY ROADMAP', href: '#roadmap', icon: Compass },
    { label: '04. BENTO CS SKILLS', href: '#skills', icon: Cpu },
    { label: '05. PROJECT GALLERY', href: '#gallery', icon: ImageIcon },
    { label: '06. COMMAND TERMINAL', href: '#contact', icon: Terminal },
  ];

  return (
    <footer className="section-scroll-entry relative bg-cyber-pitch border-t border-cyber-border text-white pt-16 pb-12">
      
      {/* Background Cyber Ambient Glow & Grid Pattern */}
      <div className="absolute inset-0 cyber-grid-pattern opacity-15 pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyber-amber/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-cyber-lime/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* MAIN 4-COLUMN FOOTER GRID WITH SCROLL REVEAL */}
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-cyber-border/80">
          
          {/* COLUMN 1: BRAND & ARCHITECT PROFILE (5 COLS) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Logo Badge & Identity */}
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-cyber-surface border border-cyber-amber flex items-center justify-center font-hud font-black text-sm text-cyber-amber shadow-neon-amber">
                DG
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyber-lime animate-ping" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyber-lime" />
              </div>
              <div>
                <span className="font-display font-black text-base sm:text-lg tracking-wider text-white block">
                  DEBANGSHU GHOSH
                </span>
                <span className="text-xs font-mono text-cyber-amber block">
                  1ST-YEAR B.TECH CSE // SYSTEM ARCHITECT
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-sans text-cyber-muted leading-relaxed max-w-md">
              Building high-aura distributed backends, resilient microservices, low-level C/C++ computing engines, and immersive 3D digital experiences. Sarisha Ramakrishna Mission alumnus.
            </p>

            {/* Live Collab Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-surface border border-cyber-border text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-cyber-lime animate-pulse" />
              <span className="text-cyber-muted">STATUS:</span>
              <span className="text-cyber-lime font-bold">AVAILABLE FOR HACKATHONS & PROJECTS</span>
            </div>

            {/* College & Location Info */}
            <div className="flex flex-col gap-1.5 pt-2 text-xs font-mono text-cyber-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyber-amber shrink-0" />
                <span>Future Institute of Engineering & Management, Kolkata</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyber-lime shrink-0" />
                <span>MAKAUT Affiliated • B.Tech CSE (2024 - 2028)</span>
              </div>
            </div>

          </div>

          {/* COLUMN 2: QUICK NAVIGATION (3 COLS) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono font-bold text-xs uppercase tracking-widest text-cyber-amber flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-cyber-amber" />
              SYSTEM PROTOCOLS
            </h4>
            <ul className="space-y-2 font-mono text-xs">
              {navLinks.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={idx}>
                    <a
                      href={item.href}
                      onClick={() => playCyberClick(1100)}
                      onMouseEnter={playHoverHum}
                      className="text-cyber-muted hover:text-white hover:text-cyber-lime flex items-center gap-2 transition-colors py-0.5 group"
                    >
                      <Icon className="w-3 h-3 text-cyber-amber group-hover:scale-110 transition-transform" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* COLUMN 3: DIRECT CONTACT & SOCIAL CHANNELS (4 COLS) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-mono font-bold text-xs uppercase tracking-widest text-cyber-lime flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 text-cyber-lime animate-pulse" />
              DIRECT TRANSMISSION CHANNELS
            </h4>

            {/* Email link & copy */}
            <div className="flex items-center rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-amber transition-colors group text-xs font-mono">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => playCyberClick(1200)}
                className="flex items-center gap-2 pl-3 pr-2 py-2 text-cyber-muted hover:text-white flex-1 transition-colors"
                title="Send email"
              >
                <Mail className="w-3.5 h-3.5 text-cyber-amber shrink-0" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-2 text-cyber-muted hover:text-cyber-lime transition-colors"
                title="Copy email to clipboard"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-cyber-lime" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Phone link & copy */}
            <div className="flex items-center rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-lime transition-colors group text-xs font-mono">
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                onClick={() => playCyberClick(1200)}
                className="flex items-center gap-2 pl-3 pr-2 py-2 text-cyber-muted hover:text-white flex-1 transition-colors"
                title="Call phone number"
              >
                <Phone className="w-3.5 h-3.5 text-cyber-lime shrink-0" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
              <button
                onClick={handleCopyPhone}
                className="p-2 text-cyber-muted hover:text-cyber-lime transition-colors"
                title="Copy phone number to clipboard"
              >
                {copiedPhone ? <Check className="w-3.5 h-3.5 text-cyber-lime" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Social Channels Row */}
            <div className="pt-2">
              <span className="text-[11px] font-mono text-cyber-muted block mb-2">VERIFIED NETWORK PROFILES:</span>
              <div className="flex items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playCyberClick(1300)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-amber text-cyber-muted hover:text-white text-xs font-mono transition-all hover:scale-105"
                  title="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4 text-cyber-amber" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playCyberClick(1300)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-lime text-cyber-muted hover:text-white text-xs font-mono transition-all hover:scale-105"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4 text-cyber-lime" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playCyberClick(1300)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-pink text-cyber-muted hover:text-white text-xs font-mono transition-all hover:scale-105"
                  title="Instagram Profile"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-400" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* TELEMETRY, SYSTEM STATS & WARP ROW */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-cyber-border/60 text-xs font-mono">
          
          {/* Live Node telemetry pills */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-surface border border-cyber-border">
              <span className="w-2 h-2 rounded-full bg-cyber-lime animate-pulse" />
              <span className="text-cyber-muted">KOLKATA (IST):</span>
              <span className="text-cyber-lime font-bold">{istTime || '21:15:00'}</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-surface border border-cyber-border">
              <Activity className="w-3.5 h-3.5 text-cyber-amber animate-pulse" />
              <span className="text-cyber-muted">SYSTEM NODE:</span>
              <span className="text-cyber-amber font-bold">14ms [NOMINAL]</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-surface border border-cyber-border hidden sm:flex">
              <span className="text-cyber-muted">SECURITY:</span>
              <span className="text-cyber-lime font-bold">TLS 1.3 / AES-256</span>
            </div>
          </div>

          {/* Warp to top button */}
          <button
            onClick={scrollToTop}
            onMouseEnter={playHoverHum}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyber-amber to-cyber-lime text-black font-mono font-bold text-xs tracking-wider flex items-center gap-2 shadow-neon-amber hover:shadow-neon-lime hover:scale-105 active:scale-95 transition-all"
            title="Warp to top of page"
          >
            <ArrowUp className="w-4 h-4" />
            <span>WARP TO TOP</span>
          </button>

        </div>

        {/* BOTTOM COPYRIGHT & ROADMAP SUMMARY */}
        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-cyber-muted text-center md:text-left">
          <div>
            <span>© {new Date().getFullYear()} <span className="text-white font-bold">Debangshu Ghosh</span>. Engineered with React, Tailwind CSS, Three.js & Framer Motion.</span>
          </div>

          {/* Highway Roadmap Breadcrumb */}
          <div className="flex items-center justify-center flex-wrap gap-2 text-[11px]">
            <span className="text-cyber-amber font-semibold">SARISHA RKM</span>
            <span className="text-cyber-border">➔</span>
            <span className="text-cyber-text">MOUKHALI HS</span>
            <span className="text-cyber-border">➔</span>
            <span className="text-cyber-lime font-bold">FUTURE INSTITUTE CSE</span>
          </div>
        </div>
        </ScrollReveal>

      </div>

    </footer>
  );
}
