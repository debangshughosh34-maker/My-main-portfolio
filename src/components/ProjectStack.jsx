import React, { useState, useRef } from 'react';
import { 
  Layers, 
  ExternalLink, 
  ShieldCheck, 
  Server, 
  Database, 
  Zap, 
  Cpu, 
  Lock, 
  ChevronRight, 
  ChevronLeft,
  Maximize2,
  X,
  Radio,
  CheckCircle2,
  Code2
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { PROJECTS_DATA } from '../data/portfolioData';
import { playCyberClick, playHoverHum, playSuccessChime } from '../data/soundEffects';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ui/ScrollReveal';

export default function ProjectStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const currentProject = PROJECTS_DATA[activeIndex];

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleNext = () => {
    playCyberClick(1300);
    setActiveIndex((prev) => (prev + 1) % PROJECTS_DATA.length);
  };

  const handlePrev = () => {
    playCyberClick(1100);
    setActiveIndex((prev) => (prev - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length);
  };

  return (
    <section id="architecture" className="section-scroll-entry relative py-24 bg-cyber-pitch text-white">
      
      {/* Background Cyber Grid & Glow */}
      <div className="absolute inset-0 cyber-grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-cyber-amber/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyber-lime/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER WITH SCROLL REVEAL */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-cyber-border gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyber-amber uppercase tracking-wider mb-2">
                <Layers className="w-4 h-4 text-cyber-lime" />
                <span>SYSTEM ARCHITECTURE & MICROSERVICES</span>
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                System-Architect <span className="text-cyber-amber">3D Card Stack</span>
              </h2>
              <p className="text-cyber-muted text-sm sm:text-base font-sans mt-2 max-w-2xl">
                High-throughput architectures, zero-trust security pipelines, and distributed event meshes designed by Debangshu Ghosh.
              </p>
            </div>

            {/* Project Quick Selector Tabs */}
            <div className="flex items-center gap-2 flex-wrap">
              {PROJECTS_DATA.map((proj, idx) => (
                <button
                  key={proj.id}
                  onClick={() => {
                    playCyberClick(1200 + idx * 50);
                    setActiveIndex(idx);
                  }}
                  onMouseEnter={playHoverHum}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeIndex === idx
                      ? 'bg-cyber-surface border-glow-amber text-cyber-amber font-bold'
                      : 'bg-cyber-surface/40 border border-cyber-border text-cyber-muted hover:text-white'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeIndex === idx ? '#FFB800' : '#484F58' }} />
                  <span>0{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* 3D INTERACTIVE PROJECT CONTAINER WITH SCROLL REVEAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT 3D PERSPECTIVE CARD STACK (7 COLS) */}
          <ScrollReveal className="lg:col-span-7 perspective-1000" delay={0.1}>
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="relative preserve-3d rounded-2xl bg-cyber-surface border border-cyber-border p-6 sm:p-8 shadow-cyber-card transition-all group hud-corner"
            >
              
              {/* Dynamic Light Sheen overlay */}
              <div 
                className="absolute inset-0 rounded-2xl pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity bg-gradient-to-tr from-transparent via-white/10 to-transparent" 
              />

              {/* CARD TOP BAR */}
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-cyber-border/80">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-cyber-amber animate-pulse shadow-[0_0_8px_#FFB800]" />
                  <span className="text-xs font-mono uppercase tracking-widest text-cyber-amber font-bold">
                    {currentProject.tagText}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-cyber-pitch text-cyber-lime border border-cyber-lime/40">
                    {currentProject.badge}
                  </span>
                </div>
              </div>

              {/* PROJECT TITLE */}
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white mb-3 tracking-tight group-hover:text-cyber-amber transition-colors">
                {currentProject.title}
              </h3>

              <p className="text-sm sm:text-base text-cyber-text/90 font-sans leading-relaxed mb-6">
                {currentProject.overview}
              </p>

              {/* ARCHITECTURE SPECIFICATION MATRIX */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 p-4 rounded-xl bg-cyber-pitch/80 border border-cyber-border font-mono text-xs">
                <div className="flex items-start gap-2">
                  <Server className="w-4 h-4 text-cyber-amber shrink-0 mt-0.5" />
                  <div>
                    <span className="text-cyber-muted block text-[10px]">SYSTEM TOPOLOGY:</span>
                    <span className="text-white font-medium">{currentProject.architectureDetails.type}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Database className="w-4 h-4 text-cyber-lime shrink-0 mt-0.5" />
                  <div>
                    <span className="text-cyber-muted block text-[10px]">STORAGE ENGINE:</span>
                    <span className="text-white font-medium">{currentProject.architectureDetails.database || currentProject.architectureDetails.consensus}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyber-cyan shrink-0 mt-0.5" />
                  <div>
                    <span className="text-cyber-muted block text-[10px]">SECURITY PROTOCOL:</span>
                    <span className="text-white font-medium">{currentProject.architectureDetails.auth || currentProject.architectureDetails.security}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-cyber-amber shrink-0 mt-0.5" />
                  <div>
                    <span className="text-cyber-muted block text-[10px]">LATENCY & INTEGRITY:</span>
                    <span className="text-cyber-lime font-bold">{currentProject.architectureDetails.latency || currentProject.architectureDetails.reliability || currentProject.architectureDetails.failover}</span>
                  </div>
                </div>
              </div>

              {/* TECH STACK BADGES */}
              <div className="mb-6">
                <span className="text-[11px] font-mono text-cyber-muted block mb-2">SYSTEM TECH STACK:</span>
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.stack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-cyber-card border border-cyber-border text-cyber-text hover:border-cyber-amber hover:text-cyber-amber transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* ACTION BUTTONS & MODAL TRIGGER */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-cyber-border">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      playSuccessChime();
                      setModalProject(currentProject);
                    }}
                    onMouseEnter={playHoverHum}
                    className="px-4 py-2 rounded-lg bg-cyber-amber text-black font-mono font-bold text-xs flex items-center gap-2 shadow-neon-amber hover:bg-cyber-amber-light transition-all"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    INSPECT ARCHITECTURE BLUEPRINT
                  </button>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono">
                  <a
                    href={currentProject.links.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playCyberClick(1100)}
                    className="p-2 rounded-lg bg-cyber-card border border-cyber-border text-cyber-muted hover:text-white hover:border-cyber-amber transition-colors"
                    title="View Source Code"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={currentProject.links.live}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playCyberClick(1300)}
                    className="p-2 rounded-lg bg-cyber-card border border-cyber-border text-cyber-lime hover:border-cyber-lime transition-colors flex items-center gap-1"
                    title="Live Architecture Demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

            {/* STACK NAVIGATION CONTROLS */}
            <div className="flex items-center justify-between mt-4 px-2 text-xs font-mono text-cyber-muted">
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  onMouseEnter={playHoverHum}
                  className="p-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-amber hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  onMouseEnter={playHoverHum}
                  className="p-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-amber hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span>
                  PROJECT <strong className="text-white">0{activeIndex + 1}</strong> OF 0{PROJECTS_DATA.length}
                </span>
              </div>

              <span className="text-cyber-lime font-bold">
                {currentProject.specsHighlight}
              </span>
            </div>

          </ScrollReveal>

          {/* RIGHT SIDE: LIVE MICROSERVICES MESH & BLUEPRINT PREVIEW (5 COLS) */}
          <ScrollReveal className="lg:col-span-5 space-y-4" delay={0.2}>
            
            {/* MICROSERVICES CLUSTER PANEL */}
            <div className="p-6 rounded-2xl bg-cyber-surface border border-cyber-border hud-corner">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-cyber-border/80 text-xs font-mono">
                <span className="text-cyber-lime font-bold flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 animate-pulse text-cyber-lime" />
                  ACTIVE MICROSERVICES TOPOLOGY
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyber-pitch text-cyber-amber border border-cyber-amber/30">
                  CLUSTER 200 OK
                </span>
              </div>

              <div className="space-y-2.5">
                {currentProject.microservicesList.map((service, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-cyber-pitch border border-cyber-border/80 hover:border-cyber-lime/60 transition-all flex items-center justify-between font-mono text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-cyber-lime" />
                      <div>
                        <span className="text-white font-medium block">{service.name}</span>
                        <span className="text-[10px] text-cyber-muted">{service.tech}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="px-2 py-0.5 rounded bg-cyber-surface text-[10px] text-cyber-amber border border-cyber-border">
                        {service.port}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 rounded-xl bg-cyber-pitch/60 border border-dashed border-cyber-border text-xs font-mono text-cyber-muted">
                <span className="text-cyber-amber block font-bold mb-1">ZERO-TRUST SECURITY VERIFIED:</span>
                All inter-service gRPC calls authenticated with mTLS certificates and JWT asymmetric keys.
              </div>
            </div>

            {/* QUICK STATS WIDGET */}
            <div className="p-6 rounded-2xl bg-cyber-surface border border-cyber-border">
              <div className="text-xs font-mono text-cyber-muted mb-3 flex items-center justify-between">
                <span>PORTFOLIO AURA METRICS</span>
                <span className="text-cyber-lime font-bold">100% PRODUCTION READY</span>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="p-3 rounded-xl bg-cyber-pitch border border-cyber-border text-center">
                  <span className="text-xl font-bold text-cyber-amber">100%</span>
                  <span className="block text-[10px] text-cyber-muted mt-0.5">MODULAR CODE</span>
                </div>
                <div className="p-3 rounded-xl bg-cyber-pitch border border-cyber-border text-center">
                  <span className="text-xl font-bold text-cyber-lime">&lt; 15ms</span>
                  <span className="block text-[10px] text-cyber-muted mt-0.5">SERVICE LATENCY</span>
                </div>
              </div>
            </div>

          </ScrollReveal>

        </div>

      </div>

      {/* FULL-SCREEN ARCHITECTURE BLUEPRINT MODAL */}
      {modalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-cyber-surface border border-cyber-amber p-6 sm:p-8 shadow-2xl">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 mb-6 border-b border-cyber-border">
              <div>
                <span className="text-xs font-mono text-cyber-amber font-bold tracking-widest uppercase">
                  SYSTEM ARCHITECTURE BLUEPRINT // {modalProject.id.toUpperCase()}
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white mt-1">
                  {modalProject.title}
                </h3>
              </div>

              <button
                onClick={() => {
                  playCyberClick(900);
                  setModalProject(null);
                }}
                className="p-2 rounded-lg bg-cyber-card border border-cyber-border text-cyber-muted hover:text-white hover:border-cyber-amber transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Architecture Details breakdown */}
            <div className="space-y-6 font-mono text-sm">
              <div className="p-4 rounded-xl bg-cyber-pitch border border-cyber-border">
                <span className="text-cyber-lime font-bold text-xs block mb-2">SYSTEM DESCRIPTION & DESIGN RATIONALE:</span>
                <p className="text-cyber-text font-sans text-sm leading-relaxed">{modalProject.overview}</p>
              </div>

              {/* Topology Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {Object.entries(modalProject.architectureDetails).map(([key, val]) => (
                  <div key={key} className="p-3.5 rounded-xl bg-cyber-pitch border border-cyber-border">
                    <span className="text-cyber-amber uppercase text-[10px] block mb-1">
                      {key.replace(/([A-Z])/g, ' $1')}:
                    </span>
                    <span className="text-white font-medium">{val}</span>
                  </div>
                ))}
              </div>

              {/* Microservices Detail */}
              <div>
                <span className="text-cyber-lime font-bold text-xs block mb-2">DEPLOYED MICROSERVICES IN CLUSTER:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {modalProject.microservicesList.map((svc, i) => (
                    <div key={i} className="p-3 rounded-lg bg-cyber-pitch border border-cyber-border flex items-center justify-between">
                      <div>
                        <span className="text-white font-bold">{svc.name}</span>
                        <span className="text-[10px] text-cyber-muted block">{svc.tech}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-cyber-surface text-cyber-lime border border-cyber-border text-[10px]">
                        {svc.port}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-cyber-border">
                <a
                  href={modalProject.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-cyber-card border border-cyber-border text-white text-xs hover:border-cyber-amber transition-colors flex items-center gap-2"
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub Repository
                </a>
                <a
                  href={modalProject.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-cyber-amber text-black font-bold text-xs hover:bg-cyber-amber-light transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Launch Live Sandbox
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
