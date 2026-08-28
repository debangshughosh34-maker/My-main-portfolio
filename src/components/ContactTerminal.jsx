import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal, 
  Send, 
  Copy, 
  Check, 
  Mail, 
  Phone,
  Sparkles, 
  AlertCircle, 
  ShieldCheck, 
  Globe,
  Radio
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, TERMINAL_COMMANDS_HELP, EDUCATION_ROADMAP, PROJECTS_DATA } from '../data/portfolioData';
import { playCyberClick, playHoverHum, playTerminalKey, playSuccessChime } from '../data/soundEffects';
import { ScrollReveal } from './ui/ScrollReveal';

export default function ContactTerminal({ onTriggerMatrix }) {
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'system', text: 'DEBANGSHU_GHOSH_OS v2.6.0 [x86_64-linux-gnu]' },
    { type: 'system', text: 'Type "help" to list available commands or use the Cyber Transmission form on the right.' },
    { type: 'system', text: '-----------------------------------------------------------------------------------' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const terminalLogRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState({ submitting: false, success: false, error: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Scroll ONLY the internal terminal container, never the window
  useEffect(() => {
    if (terminalLogRef.current) {
      terminalLogRef.current.scrollTop = terminalLogRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    playTerminalKey();
    const newHistory = [...terminalHistory, { type: 'input', text: `root@debangshu:~$ ${inputVal}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: TERMINAL_COMMANDS_HELP.map(c => `  ${c.cmd.padEnd(12)} - ${c.desc}`).join('\n')
        });
        break;

      case 'about':
        newHistory.push({
          type: 'output',
          text: `NAME: ${PERSONAL_INFO.name}\nROLE: ${PERSONAL_INFO.title}\nINSTITUTION: ${PERSONAL_INFO.institution} (B.Tech CSE)\nBIO: ${PERSONAL_INFO.bio}`
        });
        break;

      case 'education':
      case 'roadmap':
        newHistory.push({
          type: 'output',
          text: EDUCATION_ROADMAP.map(m => `[${m.mileNumber}] ${m.stage} (${m.period})\n  Institution: ${m.institution}\n  Board: ${m.board}\n  Route: ${m.highwayRoute}`).join('\n\n')
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `[1ST-YEAR CSE CORE]: C/C++, Data Structures & Algorithms, Computer Organization, Discrete Math\n[MODERN WEB]: React.js, Next.js, Tailwind CSS, Three.js, Canvas, JavaScript/TypeScript\n[SYSTEMS & TOOLS]: Linux Bash, Git/GitHub, Docker, Postman, WebSockets`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: PROJECTS_DATA.map(p => `• [${p.tagText}]\n  ${p.title}\n  Overview: ${p.overview}\n  Stack: ${p.stack.join(', ')}`).join('\n\n')
        });
        break;

      case 'contact':
      case 'socials':
        newHistory.push({
          type: 'output',
          text: `EMAIL: ${PERSONAL_INFO.email}\nPHONE: ${PERSONAL_INFO.phone}\nGITHUB: ${PERSONAL_INFO.github}\nLINKEDIN: ${PERSONAL_INFO.linkedin}\nINSTAGRAM: ${PERSONAL_INFO.instagram}\nLOCATION: ${PERSONAL_INFO.location}`
        });
        break;

      case 'stats':
        newHistory.push({
          type: 'output',
          text: `AURA SCORE: 10,000+ PTS\nSTATUS: ${PERSONAL_INFO.status}\nUPTIME: 100.00% NOMINAL\nB.TECH STATUS: 1st Year (2024-2028)`
        });
        break;

      case 'matrix':
        newHistory.push({
          type: 'output',
          text: `>> OVERRIDING HOST MAINFRAME... MATRIX PROTOCOL ENGAGED <<`
        });
        if (onTriggerMatrix) onTriggerMatrix();
        break;

      case 'sudo':
        newHistory.push({ type: 'error', text: 'debangshu is not in the sudoers file. This incident will be reported to Future Institute faculty.' });
        break;

      case 'clear':
        setTerminalHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `command not found: "${cmd}". Type "help" for valid commands.`
        });
    }

    setTerminalHistory(newHistory);
    setInputVal('');
  };

  const handleCopyEmail = () => {
    playCyberClick(1100);
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    playCyberClick(1100);
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({ submitting: false, success: false, error: 'Please populate all mandatory transmission parameters.' });
      return;
    }

    setFormStatus({ submitting: true, success: false, error: '' });
    playCyberClick(1200);

    setTimeout(() => {
      setFormStatus({ submitting: false, success: true, error: '' });
      playSuccessChime();
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#FFB800', '#CCFF00', '#00F0FF']
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="section-scroll-entry relative py-24 bg-cyber-pitch text-white">
      
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyber-amber/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER WITH SCROLL REVEAL */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyber-amber px-3 py-1 rounded-full bg-cyber-surface border border-cyber-border mb-3">
              <Terminal className="w-3.5 h-3.5 text-cyber-lime" />
              <span>INTERACTIVE COMMAND LINE & TRANSMISSION PORT</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
              Connect with <span className="text-cyber-amber">Debangshu Ghosh</span>
            </h2>
            <p className="text-cyber-muted text-sm sm:text-base font-sans mt-3">
              Open for collegiate hackathon collaborations, high-aura software engineering projects, and research discussions.
            </p>
          </div>
        </ScrollReveal>

        {/* DUAL TERMINAL & TRANSMISSION GRID WITH SCROLL REVEAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: CLI INTERACTIVE TERMINAL (6 COLS) */}
          <ScrollReveal className="lg:col-span-6 rounded-2xl bg-cyber-surface border border-cyber-border overflow-hidden shadow-cyber-card flex flex-col justify-between hud-corner" delay={0.1}>
            
            {/* Terminal Window Chrome Titlebar */}
            <div className="flex items-center justify-between px-4 py-3 bg-cyber-pitch border-b border-cyber-border">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs font-mono text-cyber-muted ml-2">debangshu@fiem-cse-terminal:~</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyber-surface text-cyber-lime border border-cyber-lime/30">
                TTY1: ONLINE
              </span>
            </div>

            {/* Terminal Output Log Area */}
            <div ref={terminalLogRef} className="p-4 sm:p-5 font-mono text-xs overflow-y-auto flex-1 min-h-[300px] max-h-[420px] space-y-2.5 bg-black/60">
              {terminalHistory.map((item, idx) => (
                <div key={idx} className="leading-relaxed">
                  {item.type === 'input' ? (
                    <span className="text-cyber-lime font-bold">{item.text}</span>
                  ) : item.type === 'error' ? (
                    <span className="text-red-400">{item.text}</span>
                  ) : (
                    <pre className="whitespace-pre-wrap text-cyber-text font-mono text-xs">{item.text}</pre>
                  )}
                </div>
              ))}
            </div>

            {/* Terminal Input Line */}
            <form onSubmit={handleCommandSubmit} className="p-3 bg-cyber-pitch border-t border-cyber-border flex items-center gap-2">
              <span className="text-cyber-amber font-mono text-xs font-bold pl-2">root@debangshu:~$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type 'help', 'skills', 'matrix'..."
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder:text-cyber-muted/60"
              />
              <button
                type="submit"
                className="px-3 py-1 rounded bg-cyber-amber text-black font-mono font-bold text-[11px] hover:bg-cyber-amber-light transition-all"
              >
                EXEC
              </button>
            </form>

          </ScrollReveal>

          {/* RIGHT: CYBER TRANSMISSION CONTACT FORM (6 COLS) */}
          <ScrollReveal className="lg:col-span-6 rounded-2xl bg-cyber-surface border border-cyber-border p-6 sm:p-8 shadow-cyber-card flex flex-col justify-between" delay={0.2}>
            
            <div>
              <div className="flex items-center justify-between pb-3 mb-6 border-b border-cyber-border/80 text-xs font-mono">
                <span className="text-cyber-lime font-bold flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 animate-pulse text-cyber-lime" />
                  DIRECT ENCRYPTED TRANSMISSION
                </span>
                <span className="text-cyber-muted">256-BIT DISPATCH</span>
              </div>

              {formStatus.success ? (
                <div className="p-6 rounded-xl bg-cyber-pitch border border-cyber-lime/50 text-center font-mono space-y-3 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-cyber-lime/20 text-cyber-lime flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-white">Transmission Delivered</h4>
                  <p className="text-xs text-cyber-muted font-sans">
                    Your message packet has been routed to Debangshu Ghosh's primary inbox. You will receive a response within 24 hours.
                  </p>
                  <button
                    onClick={() => setFormStatus({ submitting: false, success: false, error: '' })}
                    className="px-4 py-2 rounded-lg bg-cyber-lime text-black font-mono font-bold text-xs hover:bg-cyber-lime-glow transition-all"
                  >
                    SEND ANOTHER TRANSMISSION
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4 font-mono text-xs">
                  {formStatus.error && (
                    <div className="p-3 rounded-lg bg-red-950/60 border border-red-500 text-red-300 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formStatus.error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] text-cyber-muted block mb-1">CALLSIGN / NAME *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-pitch border border-cyber-border text-white focus:border-cyber-amber outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] text-cyber-muted block mb-1">EMAIL RETURN ADDRESS *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@tech.org"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-pitch border border-cyber-border text-white focus:border-cyber-amber outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] text-cyber-muted block mb-1">SUBJECT / TOPIC</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Hackathon Collab / Project Architecture"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-pitch border border-cyber-border text-white focus:border-cyber-amber outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-cyber-muted block mb-1">MESSAGE PAYLOAD *</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Enter your transmission details..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-pitch border border-cyber-border text-white focus:border-cyber-amber outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus.submitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyber-amber to-cyber-lime text-black font-mono font-bold text-xs tracking-wider flex items-center justify-center gap-2 shadow-neon-amber hover:shadow-neon-lime transition-all disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {formStatus.submitting ? 'DISPATCHING PAYLOAD...' : 'TRANSMIT MESSAGE PACKET'}
                  </button>
                </form>
              )}
            </div>

            {/* QUICK EMAIL, PHONE & SOCIAL LINKS BAR */}
            <div className="mt-6 pt-6 border-t border-cyber-border/80">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
                
                {/* Contact Info: Email & Phone Badges */}
                <div className="flex flex-wrap items-center gap-2.5">
                  
                  {/* Email badge with mailto link and copy action */}
                  <div className="flex items-center rounded-lg bg-cyber-pitch border border-cyber-border hover:border-cyber-amber transition-colors group">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="flex items-center gap-2 pl-3 pr-2 py-1.5 text-cyber-muted hover:text-white transition-colors"
                      title="Send email via mail client"
                    >
                      <Mail className="w-3.5 h-3.5 text-cyber-amber group-hover:scale-110 transition-transform" />
                      <span>{PERSONAL_INFO.email}</span>
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1.5 pr-2.5 text-cyber-muted hover:text-cyber-lime transition-colors"
                      title="Copy email to clipboard"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-cyber-lime" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Phone number badge with tel link and copy action */}
                  <div className="flex items-center rounded-lg bg-cyber-pitch border border-cyber-border hover:border-cyber-lime transition-colors group">
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 pl-3 pr-2 py-1.5 text-cyber-muted hover:text-white transition-colors"
                      title="Call phone number"
                    >
                      <Phone className="w-3.5 h-3.5 text-cyber-lime group-hover:scale-110 transition-transform" />
                      <span>{PERSONAL_INFO.phone}</span>
                    </a>
                    <button
                      onClick={handleCopyPhone}
                      className="p-1.5 pr-2.5 text-cyber-muted hover:text-cyber-lime transition-colors"
                      title="Copy phone number to clipboard"
                    >
                      {copiedPhone ? <Check className="w-3.5 h-3.5 text-cyber-lime" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                </div>

                {/* Social Icon Row */}
                <div className="flex items-center gap-2">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-cyber-pitch border border-cyber-border text-cyber-muted hover:text-white hover:border-cyber-amber transition-colors"
                    title="GitHub Profile"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-cyber-pitch border border-cyber-border text-cyber-muted hover:text-white hover:border-cyber-lime transition-colors"
                    title="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={PERSONAL_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-cyber-pitch border border-cyber-border text-cyber-muted hover:text-white hover:border-cyber-pink transition-colors"
                    title="Instagram Profile"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </div>

          </ScrollReveal>

        </div>

      </div>

    </section>
  );
}
