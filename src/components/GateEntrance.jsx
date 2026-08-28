import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Sparkles, Key, ShieldCheck, Zap, ChevronRight, Terminal } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playCyberClick, playHoverHum, playWarpSound, playSuccessChime } from '../data/soundEffects';

export default function GateEntrance({ onOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Lock scroll when gate is closed
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  const handleOpenGate = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    playWarpSound();
    playSuccessChime();

    // Trigger explosive celebratory spark particle burst
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#FFB800', '#CCFF00', '#00F0FF', '#FFFFFF'],
    });

    setTimeout(() => {
      setIsOpen(true);
      if (onOpen) onOpen();
    }, 1100);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <div
          id="gate-overlay"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-auto"
        >
          {/* ========================================================================= */}
          {/* LEFT DOOR PANEL (Slides to translateX(-100%))                              */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ x: 0 }}
            animate={isOpening ? { x: '-100%' } : { x: 0 }}
            transition={{
              duration: 1.1,
              ease: [0.77, 0, 0.175, 1], // Heavy cinematic mechanical slide
            }}
            className="absolute top-0 left-0 bottom-0 w-1/2 bg-gradient-to-r from-[#030406] via-[#090C12] to-[#101520] border-r-2 border-cyber-amber/60 flex flex-col justify-between p-6 sm:p-12 shadow-[15px_0_40px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Cyber Grid & Circuit Overlay */}
            <div className="absolute inset-0 cyber-grid-pattern opacity-30 pointer-events-none" />
            <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyber-amber/10 rounded-full blur-[140px] pointer-events-none" />

            {/* Industrial Hazard Caution Edge Stripe */}
            <div 
              className="absolute top-0 right-0 bottom-0 w-3 opacity-70"
              style={{
                backgroundImage: 'repeating-linear-gradient(45deg, #FFB800 0, #FFB800 10px, #000000 10px, #000000 20px)'
              }}
            />

            {/* Top Left Telemetry Header */}
            <div className="relative z-10 font-mono text-xs text-cyber-muted space-y-1">
              <div className="flex items-center gap-2 text-cyber-amber font-bold">
                <ShieldCheck className="w-4 h-4 text-cyber-lime animate-pulse" />
                <span>SECURITY LEVEL: ZERO-TRUST</span>
              </div>
              <p className="text-[11px] text-gray-400">NODE: DEBANGSHU_GHOSH // FUTURE_INSTITUTE_CSE</p>
              <p className="text-[10px] text-cyber-muted">ENCRYPTION: AES-256-GCM [ACTIVE]</p>
            </div>

            {/* Middle Left Mechanical Graphic Bracket */}
            <div className="relative z-10 my-auto space-y-4 max-w-sm hidden sm:block">
              <div className="p-4 rounded-xl bg-black/60 border border-cyber-border/80 font-mono text-xs space-y-2 backdrop-blur-sm">
                <div className="flex items-center justify-between text-cyber-lime font-bold pb-2 border-b border-cyber-border/60">
                  <span>DOOR_PANEL_LEFT.SYS</span>
                  <span className="animate-ping w-2 h-2 rounded-full bg-cyber-lime" />
                </div>
                <div className="text-[11px] text-gray-400 space-y-1">
                  <p>&gt; ARCHITECT: DEBANGSHU GHOSH</p>
                  <p>&gt; STATUS: {isOpening ? 'HYDRAULIC DISENGAGE...' : 'PORTAL LOCKED'}</p>
                  <p>&gt; CODEBASE: C/C++, REACT, THREE.JS</p>
                </div>
              </div>
            </div>

            {/* Bottom Left Warning Bar */}
            <div className="relative z-10 font-mono text-[11px] text-cyber-muted flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyber-amber animate-pulse" />
              <span>CAUTION: HIGH-AURA AREA BEHIND GATE</span>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* RIGHT DOOR PANEL (Slides to translateX(100%))                              */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ x: 0 }}
            animate={isOpening ? { x: '100%' } : { x: 0 }}
            transition={{
              duration: 1.1,
              ease: [0.77, 0, 0.175, 1], // Heavy cinematic mechanical slide
            }}
            className="absolute top-0 right-0 bottom-0 w-1/2 bg-gradient-to-l from-[#030406] via-[#090C12] to-[#101520] border-l-2 border-cyber-amber/60 flex flex-col justify-between p-6 sm:p-12 shadow-[-15px_0_40px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Cyber Grid & Circuit Overlay */}
            <div className="absolute inset-0 cyber-grid-pattern opacity-30 pointer-events-none" />
            <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-cyber-lime/10 rounded-full blur-[140px] pointer-events-none" />

            {/* Industrial Hazard Caution Edge Stripe */}
            <div 
              className="absolute top-0 left-0 bottom-0 w-3 opacity-70"
              style={{
                backgroundImage: 'repeating-linear-gradient(-45deg, #FFB800 0, #FFB800 10px, #000000 10px, #000000 20px)'
              }}
            />

            {/* Top Right Telemetry Header */}
            <div className="relative z-10 font-mono text-xs text-cyber-muted space-y-1 text-right">
              <div className="flex items-center justify-end gap-2 text-cyber-lime font-bold">
                <span>SYSTEM AURA: 10,000+ PTS</span>
                <Zap className="w-4 h-4 text-cyber-amber animate-pulse" />
              </div>
              <p className="text-[11px] text-gray-400">CORRIDOR: SARISHA RKM ➔ MOUKHALI HS ➔ FIEM CSE</p>
              <p className="text-[10px] text-cyber-muted">MAINFRAME STATUS: ONLINE</p>
            </div>

            {/* Middle Right Mechanical Graphic Bracket */}
            <div className="relative z-10 my-auto space-y-4 max-w-sm ml-auto hidden sm:block">
              <div className="p-4 rounded-xl bg-black/60 border border-cyber-border/80 font-mono text-xs space-y-2 text-right backdrop-blur-sm">
                <div className="flex items-center justify-between text-cyber-amber font-bold pb-2 border-b border-cyber-border/60">
                  <span className="w-2 h-2 rounded-full bg-cyber-amber animate-pulse" />
                  <span>DOOR_PANEL_RIGHT.SYS</span>
                </div>
                <div className="text-[11px] text-gray-400 space-y-1">
                  <p>&gt; B.TECH CSE 1ST YEAR '28</p>
                  <p>&gt; PROTOCOL: INTERACTIVE GATEWAY</p>
                  <p>&gt; CLICK TRIGGER TO COMMENCE</p>
                </div>
              </div>
            </div>

            {/* Bottom Right Direction Guide */}
            <div className="relative z-10 font-mono text-[11px] text-cyber-muted text-right flex items-center justify-end gap-2">
              <span>INITIALIZE 3D RECOGNITION</span>
              <span className="w-2 h-2 rounded-full bg-cyber-lime animate-ping" />
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* CENTER INTERACTIVE GLOWING TRIGGER BUTTON ("ENTER" / "OPEN GATE")        */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={
              isOpening
                ? { scale: 1.5, opacity: 0, transition: { duration: 0.6 } }
                : { scale: 1, opacity: 1, transition: { duration: 0.5, delay: 0.2 } }
            }
            className="relative z-30 flex flex-col items-center justify-center pointer-events-auto"
          >
            {/* Glowing Aura Concentric Rings */}
            <div className="absolute -inset-8 rounded-full bg-cyber-amber/20 blur-2xl animate-pulse pointer-events-none" />
            <div className="absolute -inset-16 rounded-full bg-cyber-lime/10 blur-3xl animate-pulse pointer-events-none" />

            {/* Outer Rotating Lock Ring */}
            <div
              className={`relative p-2 rounded-full border-2 border-dashed transition-all duration-700 ${
                isHovered
                  ? 'border-cyber-lime rotate-90 shadow-[0_0_35px_rgba(204,255,0,0.6)]'
                  : 'border-cyber-amber/80 shadow-[0_0_25px_rgba(255,184,0,0.5)]'
              }`}
            >
              {/* Main Glowing Button Trigger */}
              <button
                onClick={() => {
                  playCyberClick(1400);
                  handleOpenGate();
                }}
                onMouseEnter={() => {
                  playHoverHum();
                  setIsHovered(true);
                }}
                onMouseLeave={() => setIsHovered(false)}
                disabled={isOpening}
                className="group relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-gradient-to-br from-[#181303] via-[#0E1117] to-black border-2 border-cyber-amber flex flex-col items-center justify-center p-6 text-center shadow-[0_0_40px_rgba(255,184,0,0.4)] hover:shadow-[0_0_60px_rgba(204,255,0,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                {/* Neon Center Core */}
                <div className="absolute inset-2 rounded-full bg-gradient-to-b from-cyber-amber/10 to-cyber-lime/10 group-hover:from-cyber-lime/20 group-hover:to-cyber-amber/20 transition-colors" />

                {/* Animated Icon Lock State */}
                <div className="relative z-10 w-12 h-12 rounded-2xl bg-black/80 border border-cyber-amber/60 flex items-center justify-center mb-3 group-hover:border-cyber-lime group-hover:scale-110 transition-all shadow-neon-amber group-hover:shadow-neon-lime">
                  {isOpening ? (
                    <Unlock className="w-6 h-6 text-cyber-lime animate-bounce" />
                  ) : (
                    <Lock className="w-6 h-6 text-cyber-amber group-hover:text-cyber-lime transition-colors" />
                  )}
                </div>

                {/* Main Action Labels */}
                <span className="relative z-10 font-display font-black text-lg sm:text-xl text-white group-hover:text-cyber-lime tracking-wider transition-colors">
                  {isOpening ? 'OPENING...' : 'OPEN GATE'}
                </span>

                <span className="relative z-10 text-[10px] font-mono text-cyber-amber group-hover:text-white mt-1 uppercase tracking-widest transition-colors flex items-center gap-1">
                  <span>ENTER PORTFOLIO</span>
                  <ChevronRight className="w-3 h-3 text-cyber-lime group-hover:translate-x-1 transition-transform" />
                </span>

                {/* Pulsing Outer Seam Glow */}
                <span className="absolute -inset-0.5 rounded-full border border-cyber-lime/50 opacity-0 group-hover:opacity-100 transition-opacity animate-ping" />
              </button>
            </div>

            {/* Instruction Callout under Trigger */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 px-4 py-1.5 rounded-full bg-cyber-surface/90 border border-cyber-border/80 backdrop-blur-md text-xs font-mono text-cyber-muted shadow-cyber-card flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyber-amber animate-spin" style={{ animationDuration: '6s' }} />
              <span>CLICK BUTTON TO DISENGAGE HYDRAULIC LOCKS</span>
            </motion.div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
