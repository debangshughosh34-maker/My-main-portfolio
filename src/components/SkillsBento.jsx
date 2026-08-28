import React, { useState } from 'react';
import { 
  Cpu, 
  Code, 
  Terminal, 
  Layers, 
  Database, 
  Zap, 
  ShieldCheck, 
  Sparkles, 
  Play, 
  Check, 
  Binary,
  Monitor,
  Activity
} from 'lucide-react';
import { SKILLS_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { playCyberClick, playHoverHum, playTerminalKey } from '../data/soundEffects';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ui/ScrollReveal';

export default function SkillsBento() {
  const [selectedCategory, setSelectedCategory] = useState('coreCS');
  const [codeOutput, setCodeOutput] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const sampleCCode = `#include <stdio.h>
#include <stdlib.h>

// Debangshu Ghosh // 1st-Year CSE Core
typedef struct Node {
    int aura_score;
    char *system_name;
    struct Node *next;
} SystemNode;

int main() {
    printf("[SYS_BOOT] Debangshu Ghosh // Future Institute CSE\\n");
    printf("[MEMORY] Allocating High-Aura System Architecture...\\n");
    printf("[STATUS] 100%% Operational across C, React & Three.js\\n");
    return 0;
}`;

  const runCodeSnippet = () => {
    setIsExecuting(true);
    playTerminalKey();
    setTimeout(() => {
      setIsExecuting(false);
      setCodeOutput(`[SYS_BOOT] Debangshu Ghosh // Future Institute CSE
[MEMORY] Allocating High-Aura System Architecture...
[STATUS] 100% Operational across C, React & Three.js
>> EXECUTION SUCCESSFUL (Time: 0.002s, Mem: 64KB)`);
      playCyberClick(1400);
    }, 600);
  };

  return (
    <section id="skills" className="section-scroll-entry relative py-24 bg-cyber-pitch text-white">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-cyber-lime/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER WITH SCROLL REVEAL */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-cyber-border gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyber-lime uppercase tracking-wider mb-2">
                <Cpu className="w-4 h-4 text-cyber-amber" />
                <span>COMPETENCY MATRIX // 1ST-YEAR CSE STACK</span>
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                Bento Grid <span className="text-cyber-lime">Skills & Diagnostics</span>
              </h2>
              <p className="text-cyber-muted text-sm sm:text-base font-sans mt-2 max-w-2xl">
                From low-level C memory allocation and asymptotic algorithm analysis to modern reactive interfaces and microservice architectures.
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => {
                  playCyberClick(1100);
                  setSelectedCategory('coreCS');
                }}
                onMouseEnter={playHoverHum}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedCategory === 'coreCS'
                    ? 'bg-cyber-amber text-black font-bold shadow-neon-amber'
                    : 'bg-cyber-surface border border-cyber-border text-cyber-muted hover:text-white'
                }`}
              >
                01. CORE CS & C/C++
              </button>

              <button
                onClick={() => {
                  playCyberClick(1200);
                  setSelectedCategory('modernWeb');
                }}
                onMouseEnter={playHoverHum}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedCategory === 'modernWeb'
                    ? 'bg-cyber-lime text-black font-bold shadow-neon-lime'
                    : 'bg-cyber-surface border border-cyber-border text-cyber-muted hover:text-white'
                }`}
              >
                02. WEB & 3D CANVAS
              </button>

              <button
                onClick={() => {
                  playCyberClick(1300);
                  setSelectedCategory('toolsSystems');
                }}
                onMouseEnter={playHoverHum}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedCategory === 'toolsSystems'
                    ? 'bg-cyber-cyan text-black font-bold shadow-neon-cyan'
                    : 'bg-cyber-surface border border-cyber-border text-cyber-muted hover:text-white'
                }`}
              >
                03. LINUX & SYSTEMS
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* BENTO GRID LAYOUT WITH SCROLL REVEAL */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* BENTO CARD 1: ACTIVE SKILL PROGRESS METERS (7 COLS) */}
          <StaggerItem className="md:col-span-7 rounded-2xl bg-cyber-surface border border-cyber-border p-6 sm:p-8 shadow-cyber-card flex flex-col justify-between hud-corner">
            <div>
              <div className="flex items-center justify-between pb-3 mb-6 border-b border-cyber-border/80 text-xs font-mono">
                <span className="text-cyber-amber font-bold flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyber-lime" />
                  PROFICIENCY RADAR: {selectedCategory.toUpperCase()}
                </span>
                <span className="text-cyber-muted">B.TECH CURRICULUM & SELF-TAUGHT</span>
              </div>

              <div className="space-y-5">
                {SKILLS_DATA[selectedCategory].map((skill, idx) => (
                  <div key={idx} className="group">
                    <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                      <span className="text-white font-bold group-hover:text-cyber-amber transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-cyber-lime font-bold">{skill.level}%</span>
                    </div>

                    {/* Progress Bar with glow */}
                    <div className="w-full h-2 rounded-full bg-cyber-pitch border border-cyber-border overflow-hidden p-0.5">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          skill.color === 'amber'
                            ? 'bg-gradient-to-r from-cyber-amber to-cyber-amber-light shadow-[0_0_8px_#FFB800]'
                            : skill.color === 'lime'
                            ? 'bg-gradient-to-r from-cyber-lime to-cyber-lime-glow shadow-[0_0_8px_#CCFF00]'
                            : 'bg-gradient-to-r from-cyber-cyan to-blue-400 shadow-[0_0_8px_#00F0FF]'
                        }`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    <span className="text-[11px] font-mono text-cyber-muted mt-1 block">
                      {skill.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-cyber-border/80 flex items-center justify-between text-xs font-mono text-cyber-muted">
              <span>ACTIVE PRACTICE: DAILY LEETCODE & CODEFORCES</span>
              <span className="text-cyber-lime font-bold">100+ PROBLEMS SOLVED</span>
            </div>
          </StaggerItem>

          {/* BENTO CARD 2: INTERACTIVE C / SYSTEMS RUNNER (5 COLS) */}
          <StaggerItem className="md:col-span-5 rounded-2xl bg-cyber-surface border border-cyber-border p-6 shadow-cyber-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-cyber-border/80 text-xs font-mono">
                <span className="text-cyber-lime font-bold flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" />
                  C COMPILER SNIPPET RUNNER
                </span>
                <button
                  onClick={runCodeSnippet}
                  disabled={isExecuting}
                  className="px-2.5 py-1 rounded bg-cyber-lime text-black font-bold text-[10px] flex items-center gap-1 hover:bg-cyber-lime-glow transition-all active:scale-95 disabled:opacity-50"
                >
                  <Play className="w-3 h-3 fill-current" />
                  {isExecuting ? 'COMPILING...' : 'RUN [GCC]'}
                </button>
              </div>

              {/* Code editor mock */}
              <div className="p-3.5 rounded-xl bg-cyber-pitch border border-cyber-border font-mono text-[11px] text-gray-300 overflow-x-auto leading-relaxed max-h-56">
                <pre className="text-cyber-amber">{sampleCCode}</pre>
              </div>

              {/* Output terminal window */}
              {codeOutput && (
                <div className="mt-3 p-3 rounded-xl bg-black border border-cyber-lime/40 font-mono text-[11px] text-cyber-lime animate-fadeIn">
                  <span className="text-[10px] text-cyber-muted block border-b border-cyber-border/40 pb-1 mb-1">
                    GCC OUTPUT (STDOUT):
                  </span>
                  <pre className="whitespace-pre-wrap">{codeOutput}</pre>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-cyber-border text-[11px] font-mono text-cyber-muted flex items-center justify-between">
              <span>ENV: LINUX x86_64 / GCC 14.2</span>
              <span className="text-cyber-amber">MEMORY: SAFE</span>
            </div>
          </StaggerItem>

          {/* BENTO CARD 3: 1ST-YEAR CSE PHILOSOPHY & ROADMAP (4 COLS) */}
          <StaggerItem className="md:col-span-4 rounded-2xl bg-cyber-surface border border-cyber-border p-6 shadow-cyber-card">
            <div className="flex items-center gap-2 text-xs font-mono text-cyber-amber mb-3">
              <Binary className="w-4 h-4 text-cyber-lime" />
              <span>THE 1ST-YEAR STRATEGY</span>
            </div>
            <h4 className="font-display font-black text-xl text-white mb-2">
              Low-Level Mastery First
            </h4>
            <p className="text-xs font-sans text-cyber-muted leading-relaxed mb-4">
              "Mastering pointers, memory registers, and algorithmic complexity at 18 gives an unfair engineering advantage when building distributed web systems."
            </p>
            <div className="p-3 rounded-xl bg-cyber-pitch border border-cyber-border text-xs font-mono text-cyber-lime">
              <span>FOCUS: C/C++ • HARDWARE ARCHITECTURE • SYSTEM DESIGN</span>
            </div>
          </StaggerItem>

          {/* BENTO CARD 4: ACADEMIC & CODING STATS (4 COLS) */}
          <StaggerItem className="md:col-span-4 rounded-2xl bg-cyber-surface border border-cyber-border p-6 shadow-cyber-card flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-cyber-muted mb-4">
              <span>TELEMETRY METRICS</span>
              <span className="text-cyber-lime">LIVE REPO</span>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="p-3 rounded-xl bg-cyber-pitch border border-cyber-border text-center">
                <span className="text-2xl font-bold text-cyber-amber">1000+</span>
                <span className="block text-[10px] text-cyber-muted mt-1">HOURS OF CODE</span>
              </div>

              <div className="p-3 rounded-xl bg-cyber-pitch border border-cyber-border text-center">
                <span className="text-2xl font-bold text-cyber-lime">10+</span>
                <span className="block text-[10px] text-cyber-muted mt-1">SYSTEM PROJECTS</span>
              </div>

              <div className="p-3 rounded-xl bg-cyber-pitch border border-cyber-border text-center">
                <span className="text-2xl font-bold text-cyber-cyan">99.9%</span>
                <span className="block text-[10px] text-cyber-muted mt-1">PASSION & SPEED</span>
              </div>

              <div className="p-3 rounded-xl bg-cyber-pitch border border-cyber-border text-center">
                <span className="text-2xl font-bold text-white">1ST YR</span>
                <span className="block text-[10px] text-cyber-muted mt-1">FIEM CSE '28</span>
              </div>
            </div>

            <div className="text-[10px] font-mono text-center text-cyber-muted mt-4">
              FUTURE INSTITUTE OF ENGINEERING & MANAGEMENT
            </div>
          </StaggerItem>

          {/* BENTO CARD 5: CREATIVE TECH & TOOLING (4 COLS) */}
          <StaggerItem className="md:col-span-4 rounded-2xl bg-cyber-surface border border-cyber-border p-6 shadow-cyber-card">
            <div className="flex items-center gap-2 text-xs font-mono text-cyber-lime mb-3">
              <Sparkles className="w-4 h-4 text-cyber-amber" />
              <span>CREATIVE TECH TOOLKIT</span>
            </div>
            <h4 className="font-display font-black text-xl text-white mb-2">
              Next-Gen Visual Web
            </h4>
            <p className="text-xs font-sans text-cyber-muted leading-relaxed mb-4">
              Combining WebGL shaders, Three.js 3D physics, Framer Motion, and Tailwind to build interfaces that command immediate aura.
            </p>
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              <span className="px-2 py-0.5 rounded bg-cyber-pitch border border-cyber-border text-white">Three.js</span>
              <span className="px-2 py-0.5 rounded bg-cyber-pitch border border-cyber-border text-cyber-amber">Canvas 2D</span>
              <span className="px-2 py-0.5 rounded bg-cyber-pitch border border-cyber-border text-cyber-lime">Web Audio API</span>
              <span className="px-2 py-0.5 rounded bg-cyber-pitch border border-cyber-border text-cyber-cyan">Tailwind CSS</span>
            </div>
          </StaggerItem>

        </StaggerContainer>

      </div>

    </section>
  );
}
