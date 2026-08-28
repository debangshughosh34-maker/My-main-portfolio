import React from 'react';
import { TestimonialsSection } from "@/components/blocks/testimonials-with-marquee";

const testimonials = [
  {
    author: {
      name: "Emma Thompson",
      handle: "@emma_tech",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "Debangshu's multi-tenant architecture and low-latency Raft scheduler showed immense engineering maturity for a 1st-year CSE undergrad.",
    href: "https://github.com/debangshughosh34-maker"
  },
  {
    author: {
      name: "David Park",
      handle: "@david_systems",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The distributed ledger and double-entry idempotency engine in his payment gateway prototype is rock solid and benchmarked cleanly.",
    href: "https://github.com/debangshughosh34-maker"
  },
  {
    author: {
      name: "Sofia Rodriguez",
      handle: "@sofia_dev",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "Outstanding command over C/C++ memory mechanics paired with modern Three.js canvas shaders. Truly high-aura engineering.",
    href: "https://github.com/debangshughosh34-maker"
  },
  {
    author: {
      name: "Alex Rivera",
      handle: "@alex_cloud",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face"
    },
    text: "Collaborating with Debangshu during collegiate hackathons is seamless. Clean code, sharp debugging, and zero downtime.",
    href: "https://github.com/debangshughosh34-maker"
  }
];

export function TestimonialsSectionDemo() {
  return (
    <TestimonialsSection
      title="Peer Endorsements & Developer Commendations"
      description="Feedback from fellow engineers, hackathon collaborators, and technical peers on system architecture and code craftsmanship."
      testimonials={testimonials}
    />
  );
}

export default TestimonialsSectionDemo;
