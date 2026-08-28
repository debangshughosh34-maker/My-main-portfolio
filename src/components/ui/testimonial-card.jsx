import React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Sparkles, Quote, ShieldCheck, Star } from "lucide-react"
import { playHoverHum, playCyberClick } from "@/data/soundEffects"

export function TestimonialCard({ 
  author,
  text,
  href,
  className
}) {
  const Card = href ? motion.a : motion.div

  return (
    <Card
      {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={() => playCyberClick(1200)}
      onMouseEnter={() => playHoverHum()}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className={cn(
        "relative flex flex-col rounded-2xl border border-cyber-border/80 border-t-cyber-amber/60",
        "bg-gradient-to-b from-cyber-surface/95 via-cyber-surface/85 to-cyber-card/90 backdrop-blur-xl",
        "p-5 text-start sm:p-6",
        "hover:border-cyber-amber hover:shadow-[0_12px_35px_-8px_rgba(255,184,0,0.35)]",
        "w-[310px] sm:w-[360px] shrink-0 overflow-hidden",
        "transition-colors duration-300 group cursor-pointer select-none",
        className
      )}
    >
      {/* Subtle Corner Scanline Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyber-amber/10 via-transparent to-transparent rounded-tr-2xl pointer-events-none" />
      <div className="absolute -top-10 -left-10 w-20 h-20 bg-cyber-lime/10 rounded-full blur-xl group-hover:opacity-100 opacity-40 transition-opacity pointer-events-none" />

      {/* Header: Avatar, Name, Handle & Floating Quote Icon */}
      <div className="flex items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-12 w-12 border-2 border-cyber-border group-hover:border-cyber-amber transition-colors shadow-md">
              <AvatarImage src={author.avatar} alt={author.name} />
            </Avatar>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-cyber-lime border-2 border-black flex items-center justify-center">
              <ShieldCheck className="w-2.5 h-2.5 text-black" />
            </span>
          </div>
          <div className="flex flex-col items-start">
            <h3 className="text-sm sm:text-base font-display font-bold leading-tight text-white group-hover:text-cyber-amber transition-colors flex items-center gap-1.5">
              {author.name}
            </h3>
            <p className="text-xs font-mono text-cyber-lime mt-0.5 font-medium">
              {author.handle}
            </p>
          </div>
        </div>

        <div className="w-8 h-8 rounded-lg bg-cyber-pitch/80 border border-cyber-border/70 flex items-center justify-center text-cyber-amber/60 group-hover:text-cyber-amber group-hover:border-cyber-amber/50 transition-all">
          <Quote className="w-4 h-4" />
        </div>
      </div>

      {/* Star / Verified Rating Badge */}
      <div className="flex items-center gap-1 mb-2.5 text-cyber-amber">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-cyber-amber text-cyber-amber" />
        ))}
        <span className="text-[10px] font-mono text-cyber-muted ml-1.5">VERIFIED PEER</span>
      </div>

      {/* Testimonial Quote */}
      <p className="text-xs sm:text-sm font-sans text-cyber-text/90 leading-relaxed italic">
        "{text}"
      </p>

      {/* Bottom Interactive Hover Indicator */}
      <div className="mt-4 pt-3 border-t border-cyber-border/60 flex items-center justify-between text-[11px] font-mono text-cyber-muted group-hover:text-cyber-amber transition-colors">
        <span>DEV REVIEW // NOMINAL</span>
        <Sparkles className="w-3 h-3 text-cyber-lime group-hover:rotate-12 transition-transform" />
      </div>
    </Card>
  )
}
