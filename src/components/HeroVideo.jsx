import React, { useEffect, useRef, useState } from 'react';
import { 
  ArrowDown, 
  Terminal, 
  Layers, 
  Compass, 
  Sparkles, 
  Zap, 
  Shield, 
  Code,
  Activity,
  Play,
  Pause,
  Film,
  Flame
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playCyberClick, playHoverHum, playWarpSound } from '../data/soundEffects';
import heroVideo from '../assets/video2.mp4';
import AnimatedHeroBio from './AnimatedHeroBio';

export default function HeroVideo() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [auraPoints, setAuraPoints] = useState(9999);

  // Scroll dynamics when scrolling away from Hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.45, 0.1]);
  const videoBlur = useTransform(scrollYProgress, [0, 0.8], ["blur(0px)", "blur(8px)"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  // Aura counter heartbeat
  useEffect(() => {
    const interval = setInterval(() => {
      setAuraPoints((prev) => prev + Math.floor(Math.random() * 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Ensure video autoplays smoothly across all browsers
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Auto-play was prevented; fallback
            setIsPlaying(false);
          });
      }
    }
  }, []);

  const toggleVideoPlayback = () => {
    playCyberClick(1200);
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  // Atmospheric Light Dust / Subtle Smoke Particle Overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Floating cinematic spotlight dust particles
    const particles = [];
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.5,
        radius: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.6 + 0.2,
        color: Math.random() > 0.6 ? '#FFB800' : '#CCFF00'
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * 0.6;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const triggerAuraExplosion = () => {
    playWarpSound();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFB800', '#CCFF00', '#00F0FF', '#FFFFFF']
    });
  };

  return (
    <section 
      id="hero" 
      ref={sectionRef}
      className="section-scroll-entry visible relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-cyber-pitch"
    >
      
      {/* ========================================================================= */}
      {/* BACKGROUND VIDEO LAYER: Dynamic Scroll Parallax, Blur & Smooth Fade       */}
      {/* ========================================================================= */}
      <motion.div 
        style={{
          scale: videoScale,
          opacity: videoLoaded ? videoOpacity : 0,
          filter: videoBlur
        }}
        className="absolute inset-0 z-0 overflow-hidden bg-black transition-opacity duration-700"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
          className="w-full h-full object-cover object-center filter brightness-105 contrast-105"
        >
          <source src={heroVideo} type="video/mp4" />
          <source src="/video2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Subtle Ambient Top Spotlight Cone Accent */}
        <div className="absolute -top-20 right-1/4 w-full max-w-2xl h-80 bg-gradient-to-b from-cyber-amber/15 via-cyber-lime/5 to-transparent blur-3xl pointer-events-none z-10" />

        {/* Soft Minimal Left Edge Shade for Text Clarity */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-2/3 bg-gradient-to-r from-cyber-pitch/70 via-cyber-pitch/30 to-transparent pointer-events-none z-10" />

        {/* Seamless Edge Fades at Top Navbar and Bottom Section */}
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-cyber-pitch/80 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-cyber-pitch/90 to-transparent pointer-events-none z-10" />

        {/* Subtle Floating Spotlight Dust Particles */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70" />
      </motion.div>

      {/* ========================================================================= */}
      {/* TOP SYSTEM HUD STATUS BAR */}
      {/* ========================================================================= */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono py-2 px-4 rounded-xl bg-cyber-surface/75 border border-cyber-border/80 backdrop-blur-md shadow-cyber-card"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-lime opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyber-lime"></span>
            </span>
            <span className="text-cyber-muted">SYSTEM_NODE:</span>
            <span className="text-white font-bold tracking-wider">DEBANGSHU_GHOSH.SYS</span>
          </div>

          <div className="flex items-center gap-3 text-cyber-muted">
            {/* Live Video Control Badge */}
            <button
              onClick={toggleVideoPlayback}
              title={isPlaying ? "Pause cinematic background" : "Play cinematic background"}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-cyber-pitch/80 border border-cyber-border hover:border-cyber-amber text-cyber-muted hover:text-white transition-colors"
            >
              <Film className="w-3 h-3 text-cyber-amber" />
              <span className="text-[10px]">{isPlaying ? 'BG_VIDEO: LIVE' : 'BG_VIDEO: PAUSED'}</span>
              {isPlaying ? <Pause className="w-2.5 h-2.5 text-cyber-amber ml-0.5" /> : <Play className="w-2.5 h-2.5 text-cyber-lime ml-0.5" />}
            </button>

            <span className="hidden md:inline">
              INSTITUTION: <span className="text-cyber-amber font-semibold">FUTURE INSTITUTE OF ENGG (FIEM)</span>
            </span>
            <span className="px-2.5 py-0.5 rounded bg-cyber-border/80 text-cyber-lime border border-cyber-lime/30 flex items-center gap-1.5 font-bold shadow-[0_0_10px_rgba(204,255,0,0.15)]">
              <Activity className="w-3 h-3 text-cyber-lime animate-pulse" />
              AURA: {auraPoints.toLocaleString()} PTS
            </span>
          </div>
        </motion.div>
      </div>

      {/* ========================================================================= */}
      {/* MAIN HERO CONTENT - LEFT ALIGNED WITH PARALLAX EXIT                      */}
      {/* ========================================================================= */}
      <motion.div 
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8 sm:py-12"
      >
        <div className="max-w-3xl text-left">
          
          {/* Animated Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyber-surface/90 border border-cyber-amber/50 text-cyber-amber text-xs font-mono mb-6 shadow-neon-amber backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyber-lime animate-spin" style={{ animationDuration: '4s' }} />
            <span>FIRST-YEAR B.TECH COMPUTER SCIENCE & ENGINEERING</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-amber" />
            <span className="text-cyber-lime font-bold">SARISHA RKM ALUMNUS</span>
          </motion.div>

          {/* Primary Requested Glitch Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-white tracking-tight mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          >
            POV: Your{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyber-amber via-cyber-lime to-cyber-amber">
              work speaks
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-cyber-amber to-cyber-lime rounded-full shadow-[0_0_10px_#CCFF00]" />
            </span>{' '}
            before your resume does. <span className="inline-block text-cyber-amber">🔥</span>
          </motion.h1>

          {/* High-Tech Animated Sub-headline Bio with Entrance, 3D Tilt, Neon Glow & Typewriter Cursor */}
          <AnimatedHeroBio />

          {/* Action Buttons - Left Aligned */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-start gap-4"
          >
            <a
              href="#architecture"
              onClick={() => {
                playCyberClick(1300);
                triggerAuraExplosion();
              }}
              onMouseEnter={playHoverHum}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyber-amber to-cyber-lime text-black font-mono font-bold text-sm tracking-wider flex items-center gap-2.5 shadow-neon-amber hover:shadow-neon-lime hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <Layers className="w-4 h-4" />
              EXPLORE SYSTEM ARCHITECT
            </a>

            <a
              href="#roadmap"
              onClick={() => playCyberClick(1100)}
              onMouseEnter={playHoverHum}
              className="px-6 py-3.5 rounded-xl bg-cyber-surface/90 border border-cyber-border hover:border-cyber-lime text-white font-mono text-sm tracking-wider flex items-center gap-2.5 hover:text-cyber-lime hover:bg-cyber-surface active:scale-95 transition-all duration-200 shadow-cyber-card backdrop-blur-md"
            >
              <Compass className="w-4 h-4 text-cyber-lime" />
              HIGHWAY ROADMAP (EDUCATION)
            </a>

            <a
              href="#contact"
              onClick={() => playCyberClick(900)}
              onMouseEnter={playHoverHum}
              className="px-4 py-3.5 rounded-xl bg-cyber-surface/60 border border-cyber-border text-cyber-muted hover:text-cyber-amber hover:border-cyber-amber text-sm font-mono flex items-center gap-2 transition-colors backdrop-blur-md"
            >
              <Terminal className="w-4 h-4" />
              <span>TERMINAL</span>
            </a>
          </motion.div>

          {/* Education Highway Breadcrumb HUD - Left Aligned */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 p-3.5 rounded-2xl bg-cyber-surface/75 border border-cyber-border/80 backdrop-blur-md max-w-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono shadow-cyber-card"
          >
            <div className="flex items-center gap-2 text-cyber-muted">
              <span className="text-cyber-amber font-bold">ROUTE:</span>
              <span>Sarisha RKM (2018-24)</span>
            </div>
            <span className="text-cyber-border hidden sm:inline">➔</span>
            <div className="flex items-center gap-2 text-cyber-muted">
              <span>Moukhali HS (2024-26)</span>
            </div>
            <span className="text-cyber-border hidden sm:inline">➔</span>
            <div className="flex items-center gap-2 text-cyber-lime font-semibold">
              <span className="w-2 h-2 rounded-full bg-cyber-lime animate-pulse" />
              <span>Future Institute CSE (Current)</span>
            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* ========================================================================= */}
      {/* BOTTOM SCROLL INDICATOR */}
      {/* ========================================================================= */}
      <motion.div 
        style={{ opacity: scrollIndicatorOpacity }}
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center"
      >
        <a
          href="#architecture"
          onClick={() => playCyberClick(800)}
          onMouseEnter={playHoverHum}
          className="inline-flex flex-col items-center gap-2 text-cyber-muted hover:text-cyber-amber transition-colors group"
        >
          <span className="text-[11px] font-mono tracking-widest uppercase">
            SCROLL TO ENGAGE SYSTEM BLUEPRINTS
          </span>
          <div className="w-8 h-8 rounded-full border border-cyber-border group-hover:border-cyber-amber flex items-center justify-center group-hover:bg-cyber-amber/10 transition-all backdrop-blur-sm">
            <ArrowDown className="w-4 h-4 animate-bounce text-cyber-amber" />
          </div>
        </a>
      </motion.div>

    </section>
  );
}
