import React from "react";
import { Marquee } from "@/components/ui/marquee";

export default function Demo() {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full bg-cyber-pitch py-12">
      <Marquee duration={20} pauseOnHover={true} fade={true} fadeAmount={10}>
        <span className="mx-8 text-2xl font-medium font-mono text-cyan-400">React</span>
        <span className="mx-8 text-2xl font-medium font-mono text-white">Next.js</span>
        <span className="mx-8 text-2xl font-medium font-mono text-sky-400">Tailwind</span>
        <span className="mx-8 text-2xl font-medium font-mono text-blue-400">TypeScript</span>
        <span className="mx-8 text-2xl font-medium font-mono text-emerald-400">Supabase</span>
      </Marquee>
    </div>
  );
}
