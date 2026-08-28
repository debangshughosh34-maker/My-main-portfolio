import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function AnimatedHeroBio() {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth 3D tilt on hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);
  const scale = useSpring(isHovered ? 1.02 : 1, springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Staggered line/phrase entrance variants (10px upward slide with ease-out)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.35,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1], // Crisp ease-out
      },
    },
  };

  return (
    <div style={{ perspective: 1000 }} className="mb-8">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
        }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="hero-bio-container group relative p-4 sm:p-5 -mx-4 sm:-mx-5 rounded-2xl bg-cyber-surface/30 hover:bg-cyber-surface/60 border border-transparent hover:border-cyber-amber/40 backdrop-blur-[2px] transition-colors duration-300 max-w-2xl text-base sm:text-xl text-cyber-muted font-sans leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] cursor-default select-none"
      >
        {/* Subtle Terminal Scanline / Reveal sweep */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0.8 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.25, ease: 'easeInOut' }}
          className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyber-amber to-transparent origin-left pointer-events-none"
        />

        {/* Text segments with upward 10px fade-in and golden glow highlights */}
        <span className="inline">
          <motion.span variants={itemVariants} className="inline">
            I am{' '}
          </motion.span>

          {/* Highlight 1: Debangshu Ghosh */}
          <motion.span
            variants={itemVariants}
            className="inline-block font-semibold text-white golden-glow-pulse"
          >
            Debangshu Ghosh
          </motion.span>

          <motion.span variants={itemVariants} className="inline">
            {' '}— 1st-year CSE undergraduate architecting{' '}
          </motion.span>

          {/* Highlight 2: resilient distributed backends */}
          <motion.span
            variants={itemVariants}
            className="inline-block font-mono font-medium text-cyber-amber golden-glow-pulse"
          >
            resilient distributed backends
          </motion.span>

          <motion.span variants={itemVariants} className="inline">
            ,{' '}
          </motion.span>

          {/* Highlight 3: C/C++ algorithmic cores */}
          <motion.span
            variants={itemVariants}
            className="inline-block font-mono font-medium text-cyber-lime golden-glow-pulse"
          >
            C/C++ algorithmic cores
          </motion.span>

          <motion.span variants={itemVariants} className="inline">
            , and{' '}
          </motion.span>

          {/* Highlight 4: award-winning 3D web interfaces */}
          <motion.span
            variants={itemVariants}
            className="inline-block font-mono font-medium text-white golden-glow-pulse"
          >
            award-winning 3D web interfaces
          </motion.span>

          <motion.span variants={itemVariants} className="inline">
            .
          </motion.span>

          {/* Typewriter / Terminal Blinking Cursor */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.8,
            }}
            className="inline-block w-2 h-4 sm:h-5 ml-1.5 bg-cyber-amber align-middle shadow-[0_0_8px_#FFB800] rounded-sm"
          />
        </span>

        {/* Subtle corner indicator on hover */}
        <div className="absolute top-2 right-2 text-[10px] font-mono text-cyber-amber/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-amber animate-ping" />
          <span>3D_INTERACT</span>
        </div>
      </motion.div>
    </div>
  );
}
