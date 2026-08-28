import React from "react";
import { Marquee } from "@/components/ui/marquee";
import { 
  Code2, 
  Cpu, 
  Database, 
  Layers, 
  Sparkles, 
  Terminal, 
  Zap, 
  Boxes,
  Server,
  Globe
} from "lucide-react";
import { playHoverHum, playCyberClick } from "@/data/soundEffects";

const techItems = [
  { name: "React", icon: Code2, color: "#00F0FF", border: "border-cyan-500/30", bg: "bg-cyan-950/20" },
  { name: "Next.js", icon: Layers, color: "#FFFFFF", border: "border-white/30", bg: "bg-white/5" },
  { name: "Tailwind CSS", icon: Sparkles, color: "#38BDF8", border: "border-sky-500/30", bg: "bg-sky-950/20" },
  { name: "TypeScript", icon: Terminal, color: "#3178C6", border: "border-blue-500/30", bg: "bg-blue-950/20" },
  { name: "Supabase", icon: Database, color: "#3ECF8E", border: "border-emerald-500/30", bg: "bg-emerald-950/20" },
  { name: "C / C++ Core", icon: Cpu, color: "#FFB800", border: "border-amber-500/30", bg: "bg-amber-950/20" },
  { name: "Three.js & WebGL", icon: Boxes, color: "#CCFF00", border: "border-lime-500/30", bg: "bg-lime-950/20" },
  { name: "Linux & Docker", icon: Server, color: "#F43F5E", border: "border-rose-500/30", bg: "bg-rose-950/20" },
];

export function TechStackMarqueeDemo() {
  return (
    <section id="tech-marquee" className="section-scroll-entry relative py-20 bg-cyber-pitch text-white overflow-hidden border-t border-cyber-border/80">
      
      {/* Background Ambience Grid */}
      <div className="absolute inset-0 cyber-dots-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-cyber-amber/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-cyber-lime px-3 py-1 rounded-full bg-cyber-surface border border-cyber-border mb-3">
          <Zap className="w-3.5 h-3.5 text-cyber-amber animate-pulse" />
          <span>TECH SPECTRUM // CONTINUOUS EVENT LOOP</span>
        </div>
        <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
          Production <span className="text-cyber-amber">Tech Stack Marquee</span>
        </h2>
        <p className="text-cyber-muted text-xs sm:text-sm font-sans mt-2 max-w-xl mx-auto">
          High-performance distributed stacks, frontend runtimes, and low-level algorithmic kernels powering Debangshu's ecosystem.
        </p>
      </div>

      {/* INFINITE MARQUEE ROW 1 (Forward, Left) */}
      <div className="relative w-full py-4 overflow-hidden">
        <Marquee duration={25} pauseOnHover={true} direction="left" fade={true} fadeAmount={15}>
          {techItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`tech-fwd-${idx}`}
                onMouseEnter={playHoverHum}
                className={`mx-3 sm:mx-5 px-5 py-3 rounded-2xl bg-cyber-surface/90 border ${item.border} ${item.bg} backdrop-blur-md flex items-center gap-3 shadow-cyber-card transition-all duration-300 hover:scale-105 hover:border-cyber-amber group cursor-pointer`}
              >
                <div 
                  className="w-8 h-8 rounded-xl flex items-center justify-center bg-black/50 border border-white/10 group-hover:scale-110 transition-transform"
                  style={{ color: item.color }}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-mono text-sm sm:text-base font-bold text-white group-hover:text-cyber-amber transition-colors">
                  {item.name}
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-cyber-muted border border-white/5">
                  SYS_OK
                </span>
              </div>
            );
          })}
        </Marquee>
      </div>

      {/* INFINITE MARQUEE ROW 2 (Reverse, Right) */}
      <div className="relative w-full py-3 overflow-hidden mt-2">
        <Marquee duration={30} pauseOnHover={true} direction="right" fade={true} fadeAmount={15}>
          {[...techItems].reverse().map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`tech-rev-${idx}`}
                onMouseEnter={playHoverHum}
                className={`mx-3 sm:mx-5 px-4 py-2.5 rounded-xl bg-cyber-pitch/80 border border-cyber-border hover:border-cyber-lime backdrop-blur-md flex items-center gap-2.5 transition-all duration-300 hover:scale-105 group cursor-pointer`}
              >
                <Icon className="w-3.5 h-3.5 text-cyber-lime group-hover:scale-110 transition-transform" />
                <span className="font-mono text-xs sm:text-sm text-gray-300 group-hover:text-cyber-lime transition-colors">
                  {item.name}
                </span>
              </div>
            );
          })}
        </Marquee>
      </div>

    </section>
  );
}

export default TechStackMarqueeDemo;
