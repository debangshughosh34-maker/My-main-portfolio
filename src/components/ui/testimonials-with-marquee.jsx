import React, { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { TestimonialCard } from "@/components/ui/testimonial-card"
import { Sparkles, MessageSquareQuote, Play, Pause, FastForward, Activity } from "lucide-react"
import { playCyberClick, playHoverHum } from "@/data/soundEffects"

export function TestimonialsSection({ 
  title,
  description,
  testimonials,
  className 
}) {
  const [isPaused, setIsPaused] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  const duration = `${Math.round(35 / speedMultiplier)}s`;

  const togglePause = () => {
    playCyberClick(1100);
    setIsPaused(!isPaused);
  };

  const cycleSpeed = () => {
    playCyberClick(1300);
    if (speedMultiplier === 1) setSpeedMultiplier(1.6);
    else if (speedMultiplier === 1.6) setSpeedMultiplier(2.2);
    else setSpeedMultiplier(1);
  };

  return (
    <section id="testimonials" className={cn(
      "section-scroll-entry relative bg-cyber-pitch text-foreground py-24 sm:py-32 px-0 border-t border-cyber-border/80",
      className
    )}>
      {/* Dynamic Atmospheric Cyber Grid & Glowing Orbs */}
      <div className="absolute inset-0 cyber-grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-cyber-amber/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[250px] bg-cyber-lime/10 rounded-full blur-[130px] pointer-events-none animate-pulse-slow" />

      <div className="relative mx-auto flex max-w-container flex-col items-center gap-8 text-center sm:gap-14 px-4 sm:px-6">
        
        {/* Animated Header Section with Framer Motion */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center gap-4 max-w-3xl"
        >
          {/* Section Pill Badge */}
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyber-amber px-3.5 py-1.5 rounded-full bg-cyber-surface border border-cyber-border shadow-cyber-card">
            <MessageSquareQuote className="w-4 h-4 text-cyber-lime animate-pulse" />
            <span>PEER REVIEWS // HACKATHON & CODE TESTIMONIALS</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
            {title}
          </h2>
          <p className="text-sm sm:text-base font-sans text-cyber-muted max-w-2xl leading-relaxed">
            {description}
          </p>

          {/* Interactive Marquee HUD Control Bar */}
          <div className="flex items-center gap-3 mt-2 px-3 py-1.5 rounded-xl bg-cyber-surface/90 border border-cyber-border text-xs font-mono backdrop-blur-md shadow-cyber-card">
            <div className="flex items-center gap-1.5 text-cyber-muted pr-2 border-r border-cyber-border">
              <Activity className="w-3.5 h-3.5 text-cyber-lime animate-pulse" />
              <span className="text-[11px] text-cyber-lime font-bold">STREAM: {isPaused ? 'PAUSED' : 'LIVE 60FPS'}</span>
            </div>

            <button
              onClick={togglePause}
              onMouseEnter={playHoverHum}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyber-pitch border border-cyber-border hover:border-cyber-amber text-cyber-muted hover:text-white transition-colors"
              title={isPaused ? "Resume Marquee Motion" : "Pause Marquee Motion"}
            >
              {isPaused ? <Play className="w-3 h-3 text-cyber-lime" /> : <Pause className="w-3 h-3 text-cyber-amber" />}
              <span className="text-[11px]">{isPaused ? "PLAY" : "PAUSE"}</span>
            </button>

            <button
              onClick={cycleSpeed}
              onMouseEnter={playHoverHum}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyber-pitch border border-cyber-border hover:border-cyber-lime text-cyber-muted hover:text-cyber-lime transition-colors"
              title="Toggle Marquee Velocity"
            >
              <FastForward className="w-3 h-3 text-cyber-lime" />
              <span className="text-[11px]">{speedMultiplier}x WARP</span>
            </button>
          </div>
        </motion.div>

        {/* ROW 1: Forward Infinite Marquee Strip */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative flex w-full flex-col items-center justify-center overflow-hidden"
        >
          <div 
            className="group flex overflow-hidden p-2 [--gap:1.5rem] [gap:var(--gap)] flex-row w-full"
            style={{ '--duration': duration }}
          >
            <div 
              className={cn(
                "flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused] will-change-transform",
                isPaused && "[animation-play-state:paused]"
              )}
            >
              {[...Array(4)].map((_, setIndex) => (
                testimonials.map((testimonial, i) => (
                  <TestimonialCard 
                    key={`row1-${setIndex}-${i}`}
                    {...testimonial}
                  />
                ))
              ))}
            </div>
          </div>

          {/* Cyber Gradient Edge Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-cyber-pitch via-cyber-pitch/85 to-transparent sm:block z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/4 bg-gradient-to-l from-cyber-pitch via-cyber-pitch/85 to-transparent sm:block z-20" />
        </motion.div>

        {/* ROW 2: Reverse Infinite Marquee Strip (Offset) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex w-full flex-col items-center justify-center overflow-hidden"
        >
          <div 
            className="group flex overflow-hidden p-2 [--gap:1.5rem] [gap:var(--gap)] flex-row w-full"
            style={{ '--duration': duration }}
          >
            <div 
              className={cn(
                "flex shrink-0 justify-around [gap:var(--gap)] animate-marquee-reverse flex-row group-hover:[animation-play-state:paused] will-change-transform",
                isPaused && "[animation-play-state:paused]"
              )}
            >
              {[...Array(4)].map((_, setIndex) => (
                [...testimonials].reverse().map((testimonial, i) => (
                  <TestimonialCard 
                    key={`row2-${setIndex}-${i}`}
                    {...testimonial}
                  />
                ))
              ))}
            </div>
          </div>

          {/* Cyber Gradient Edge Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-cyber-pitch via-cyber-pitch/85 to-transparent sm:block z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/4 bg-gradient-to-l from-cyber-pitch via-cyber-pitch/85 to-transparent sm:block z-20" />
        </motion.div>

      </div>
    </section>
  )
}
