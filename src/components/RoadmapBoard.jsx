import React, { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  GraduationCap, 
  Compass, 
  Cpu, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Route,
  Sparkles,
  Milestone
} from 'lucide-react';
import { EDUCATION_ROADMAP } from '../data/portfolioData';
import { playCyberClick, playHoverHum } from '../data/soundEffects';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ui/ScrollReveal';

export default function RoadmapBoard() {
  const [selectedMilestone, setSelectedMilestone] = useState(2); // Default to Future Institute (Current)

  const activeMilestone = EDUCATION_ROADMAP[selectedMilestone];

  return (
    <section id="roadmap" className="section-scroll-entry relative py-24 bg-cyber-pitch text-white">
      
      {/* Highway Atmospheric Grid */}
      <div className="absolute inset-0 cyber-dots-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyber-amber/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER WITH SCROLL REVEAL */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyber-amber px-3 py-1 rounded-full bg-cyber-surface border border-cyber-border mb-3">
              <Milestone className="w-3.5 h-3.5 text-cyber-lime" />
              <span>ACADEMIC TRAJECTORY // HIGHWAY SIGNBOARD</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
              The Education <span className="text-cyber-lime">Highway Roadmap</span>
            </h2>
            <p className="text-cyber-muted text-sm sm:text-base font-sans mt-3">
              From the disciplined foundations of Sarisha Ramakrishna Mission to Higher Secondary STEM at Moukhali HS, leading to Computer Science & Engineering at Future Institute.
            </p>
          </div>
        </ScrollReveal>

        {/* HIGHWAY OVERHEAD GANTRY SIGNBOARD (Main Visual Hero) WITH SCROLL REVEAL */}
        <ScrollReveal delay={0.1}>
          <div className="relative max-w-4xl mx-auto mb-16">
          
          {/* Dual Steel Support Posts */}
          <div className="absolute -top-6 left-12 w-4 h-full bg-gradient-to-b from-gray-600 via-gray-800 to-gray-900 border-x border-gray-500 hidden sm:block" />
          <div className="absolute -top-6 right-12 w-4 h-full bg-gradient-to-b from-gray-600 via-gray-800 to-gray-900 border-x border-gray-500 hidden sm:block" />

          {/* Highway Sign Board Outer Frame */}
          <div className="relative z-10 p-4 sm:p-6 rounded-3xl bg-gradient-to-b from-gray-900 via-cyber-surface to-black border-4 border-gray-400/80 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_20px_rgba(204,255,0,0.15)]">
            
            {/* Sign Screws / Corner Rivets */}
            <div className="absolute top-3 left-3 w-3 h-3 rounded-full bg-gray-300 border border-gray-600 shadow-inner" />
            <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-gray-300 border border-gray-600 shadow-inner" />
            <div className="absolute bottom-3 left-3 w-3 h-3 rounded-full bg-gray-300 border border-gray-600 shadow-inner" />
            <div className="absolute bottom-3 right-3 w-3 h-3 rounded-full bg-gray-300 border border-gray-600 shadow-inner" />

            {/* HIGHWAY SIGN HEADER BAR */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-white/20 text-xs font-mono uppercase tracking-widest text-cyber-amber px-2">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-cyber-lime rotate-45" />
                <span className="font-bold">ROUTE NH-117 // CSE CORRIDOR</span>
              </div>
              <span className="text-cyber-lime font-bold">DIRECTION: FUTURE INSTITUTE (FIEM)</span>
            </div>

            {/* 3 HIGHWAY DIRECTIONAL DESTINATION PANELS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EDUCATION_ROADMAP.map((item, idx) => {
                const isSelected = selectedMilestone === idx;
                const isThirdCard = idx === 2;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      playCyberClick(1200 + idx * 100);
                      setSelectedMilestone(idx);
                    }}
                    onMouseEnter={playHoverHum}
                    className={`relative p-5 rounded-2xl text-left transition-all duration-300 flex flex-col justify-between group ${
                      isThirdCard
                        ? isSelected
                          ? 'bg-gradient-to-br from-[#1c1500]/90 via-[#062013]/90 to-[#041a0e] border-2 border-cyber-amber text-white shadow-[0_0_25px_rgba(255,184,0,0.5)] scale-[1.02]'
                          : 'bg-[#062013]/70 border border-cyber-amber/60 text-gray-300 hover:border-cyber-amber hover:bg-[#0c1e10] shadow-[0_0_15px_rgba(255,184,0,0.2)]'
                        : isSelected
                          ? 'bg-gradient-to-br from-[#0b3820] to-[#041a0e] border-2 border-white text-white shadow-[0_0_25px_rgba(16,185,129,0.5)] scale-[1.02]'
                          : 'bg-[#062013]/70 border border-emerald-700/60 text-gray-300 hover:border-emerald-400 hover:bg-[#082a19]'
                    }`}
                  >
                    {/* Mile Number & Status Flag */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        isThirdCard
                          ? 'bg-cyber-amber text-black shadow-[0_0_10px_rgba(255,184,0,0.4)]'
                          : isSelected
                            ? 'bg-cyber-lime text-black'
                            : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      }`}>
                        {item.mileNumber}
                      </span>
                      <span className={`text-[10px] font-mono ${isThirdCard ? 'text-amber-300 font-semibold' : 'text-emerald-300'}`}>
                        {item.period}
                      </span>
                    </div>

                    {/* Stage Name */}
                    <span className={`text-xs font-mono uppercase tracking-wider font-semibold mb-1 ${
                      isThirdCard ? 'text-cyber-amber' : 'text-emerald-300'
                    }`}>
                      {item.stage}
                    </span>

                    {/* Institution Name */}
                    <h4 className="font-display font-black text-lg text-white mb-3 group-hover:text-cyber-amber transition-colors">
                      {item.institution}
                    </h4>

                    {/* Bottom Direction Arrow */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-mono">
                      <span className={`text-[11px] ${
                        isThirdCard ? 'text-cyber-amber font-semibold' : 'text-emerald-400'
                      }`}>
                        {idx === 2 ? 'CURRENT DESTINATION' : 'MILESTONE CLEARED'}
                      </span>
                      <ArrowRight className={`w-4 h-4 transition-transform ${
                        isSelected 
                          ? isThirdCard ? 'translate-x-1 text-cyber-amber' : 'translate-x-1 text-cyber-lime'
                          : isThirdCard ? 'text-cyber-amber/80' : 'text-emerald-500'
                      }`} />
                    </div>

                    {/* Selected Glowing Corner Mark */}
                    {isSelected && (
                      <div className={`absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full animate-ping ${
                        isThirdCard ? 'bg-cyber-amber' : 'bg-cyber-lime'
                      }`} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Highway Bottom Reflective Bar */}
            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] font-mono text-cyber-muted px-2">
              <span>SPEED LIMIT: UNLIMITED POTENTIAL</span>
              <span className="text-cyber-amber">CLICK ANY MILESTONE TO VIEW ACADEMIC CREDENTIALS</span>
            </div>

          </div>
        </div>
      </ScrollReveal>

      {/* DETAILED MILESTONE DOSSIER CARD WITH SCROLL REVEAL */}
      <ScrollReveal delay={0.2}>
        <div className="max-w-4xl mx-auto rounded-2xl bg-cyber-surface border border-cyber-border p-6 sm:p-8 shadow-cyber-card hud-corner">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-cyber-border">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyber-amber mb-1">
                <Route className="w-4 h-4 text-cyber-lime" />
                <span>ACTIVE MILESTONE DOSSIER // {activeMilestone.mileNumber}</span>
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                {activeMilestone.institution}
              </h3>
              <p className="text-xs font-mono text-cyber-muted mt-1">
                Affiliation / Board: <span className="text-white">{activeMilestone.board}</span>
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end font-mono text-xs">
              <span className="px-3 py-1 rounded-full bg-cyber-pitch border border-cyber-lime/40 text-cyber-lime font-bold">
                {activeMilestone.status}
              </span>
              <span className="text-cyber-muted text-[10px] mt-1">
                GPS: {activeMilestone.coordinates}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Left Description (7 Cols) */}
            <div className="md:col-span-7 space-y-4">
              <p className="text-sm sm:text-base text-cyber-text font-sans leading-relaxed">
                {activeMilestone.description}
              </p>

              <div>
                <span className="text-xs font-mono text-cyber-lime uppercase font-bold block mb-2">
                  KEY HIGHLIGHTS & COMPETENCIES:
                </span>
                <ul className="space-y-2">
                  {activeMilestone.achievements.map((ach, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs font-mono text-cyber-text">
                      <CheckCircle2 className="w-4 h-4 text-cyber-amber shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Meta Badges (5 Cols) */}
            <div className="md:col-span-5 p-4 rounded-xl bg-cyber-pitch border border-cyber-border space-y-3 font-mono text-xs">
              <div>
                <span className="text-[10px] text-cyber-muted block">HIGHWAY CORRIDOR:</span>
                <span className="text-cyber-amber font-semibold">{activeMilestone.highwayRoute}</span>
              </div>

              <div>
                <span className="text-[10px] text-cyber-muted block">ACADEMIC LEVEL:</span>
                <span className="text-white">{activeMilestone.stage} ({activeMilestone.period})</span>
              </div>

              <div>
                <span className="text-[10px] text-cyber-muted block">SPECIALIZATION / TYPE:</span>
                <span className="text-cyber-lime">{activeMilestone.type}</span>
              </div>

              <div className="pt-2 border-t border-cyber-border/80">
                <span className="text-[10px] text-cyber-muted block">STATUS VERIFICATION:</span>
                <span className="text-white font-bold flex items-center gap-1.5 mt-0.5">
                  <Award className="w-3.5 h-3.5 text-cyber-amber" />
                  Official Student Record Verified
                </span>
              </div>
            </div>

          </div>

        </div>
      </ScrollReveal>

      </div>

    </section>
  );
}
