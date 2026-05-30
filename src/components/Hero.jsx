import React, { useEffect, useState } from 'react';
import { ChevronDown, Shield, Zap, Globe } from 'lucide-react';

const words = ['Innovate.', 'Connect.', 'Secure.'];

const Hero = () => {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout;
    const word = words[wordIdx];
    if (typing) {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 100);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 60);
      } else {
        setWordIdx((wordIdx + 1) % words.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, wordIdx]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-grid circuit-bg overflow-hidden"
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-violet-700/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-700/5 blur-[150px] pointer-events-none" />

      {/* Rotating rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] rounded-full border border-cyan-500/5 rotate-slow" />
        <div className="absolute w-[500px] h-[500px] rounded-full border border-violet-500/5 rotate-slow-rev" />
        <div className="absolute w-[900px] h-[900px] rounded-full border border-cyan-500/3 rotate-slow" style={{ animationDuration: '40s' }} />
      </div>

      {/* Scanline */}
      <div className="scanline" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center pt-28">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 mb-8">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-xs text-cyan-400 tracking-widest">NEXT-GEN DIGITAL SOLUTIONS</span>
        </div>

        {/* Main heading */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-black mb-6 leading-tight tracking-tight">
          <span className="gradient-text">MESTAPARK</span>
          <br />
          <span className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold tracking-widest block mt-2">
            DIGITAL TECHNOLOGIES
          </span>
        </h1>

        {/* Tagline with typewriter */}
        <div className="flex items-center justify-center gap-3 mb-8 h-16">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500 opacity-60" />
          <p className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold">
            <span className="text-cyan-400 text-glow-cyan">{displayed}</span>
            <span className="cursor-blink text-violet-400">|</span>
          </p>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-violet-500 opacity-60" />
        </div>

        {/* Sub description */}
        <p className="font-body text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Empowering businesses with cutting-edge digital transformation solutions.
          From cybersecurity to cloud architecture — we build the future, securely.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#services"
            className="btn-shimmer group px-8 py-4 rounded-full font-body font-semibold text-base text-white bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 shadow-lg shadow-violet-500/20 hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300"
          >
            Explore Our Services
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full font-body font-semibold text-base text-cyan-400 border border-cyan-500/40 bg-cyan-500/5 hover:bg-cyan-500/10 hover:border-cyan-400 hover:scale-105 transition-all duration-300"
          >
            Contact Us
          </a>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {[
            { icon: Shield, label: 'Cybersecurity', color: 'violet' },
            { icon: Zap, label: 'Cloud Solutions', color: 'cyan' },
            { icon: Globe, label: 'Digital Transformation', color: 'blue' },
          ].map(({ icon: Icon, label, color }) => (
            <div
              key={label}
              className={`flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-${color}-500/20 text-${color}-400`}
            >
              <Icon size={15} />
              <span className="font-body text-sm">{label}</span>
            </div>
          ))}
        </div>

        {/* Logo showcase */}
        <div className="flex justify-center mb-16">
          <div className="relative animate-float">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-500/30 blur-2xl scale-150" />
            <div className="relative bg-white rounded-2xl p-6">
              <img
                src="/logo.png"
                alt="Mestapark Digital Technologies"
                className="h-24 w-auto object-contain mx-auto"
              />
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <a href="#services" className="inline-flex flex-col items-center gap-2 text-slate-500 hover:text-violet-400 transition-colors group">
          <span className="font-mono text-xs tracking-widest">SCROLL DOWN</span>
          <ChevronDown size={20} className="animate-bounce group-hover:text-cyan-400" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
