import React from 'react';
import { CheckCircle, Target, Eye, Heart } from 'lucide-react';

const pillars = [
  { icon: Target, title: 'Our Mission', text: 'To empower organizations through innovative digital technologies that drive efficiency, security, and sustainable growth in an interconnected world.' },
  { icon: Eye, title: 'Our Vision', text: 'To be the most trusted digital transformation partner for businesses across India and beyond, delivering solutions that shape tomorrow.' },
  { icon: Heart, title: 'Our Values', text: 'Integrity, innovation, and impact are at the core of everything we do. We believe technology should serve people and create real-world value.' },
];

const highlights = [
  'ISO-aligned security practices',
  'Agile & DevOps delivery model',
  'Dedicated project management',
  'Post-deployment 24/7 support',
  'Transparent communication',
  'Custom-fit solutions only',
];

const About = () => {
  return (
    <section id="about" className="relative py-24 bg-[#060912]/60 circuit-bg">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 mb-6">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-mono text-xs text-cyan-400 tracking-widest">WHO WE ARE</span>
            </div>

            <h2 className="font-display text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              About <span className="gradient-text">Mestapark</span>
              <br />
              <span className="text-slate-300 text-2xl lg:text-3xl font-semibold mt-2 block">Digital Technologies</span>
            </h2>

            <p className="font-body text-slate-400 leading-relaxed mb-6">
              Founded with a passion for technology and a commitment to excellence, Mestapark Digital Technologies is a Bengaluru-based IT solutions company that bridges the gap between cutting-edge technology and real business outcomes.
            </p>
            <p className="font-body text-slate-400 leading-relaxed mb-8">
              We serve startups, SMBs, and enterprises across industries — delivering everything from secure network infrastructure to AI-powered applications. Our multidisciplinary team of engineers, designers, and strategists work as an extension of your team.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle size={15} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span className="font-body text-sm text-slate-300">{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative flex items-center justify-center">
            {/* Rotating rings */}
            <div className="absolute w-72 h-72 rounded-full border border-cyan-500/10 rotate-slow" />
            <div className="absolute w-56 h-56 rounded-full border border-violet-500/10 rotate-slow-rev" />
            <div className="absolute w-44 h-44 rounded-full border border-blue-500/15 rotate-slow" style={{ animationDuration: '15s' }} />

            {/* Center card */}
            <div className="relative z-10 bg-white rounded-3xl p-8 text-center animate-float">
              <img src="/logo.png" alt="Mestapark" className="h-20 w-auto mx-auto mb-4 object-contain" />
              <div className="font-display text-xs tracking-[0.3em] text-cyan-400 mb-2">EST. 2019</div>
              <div className="font-display text-base font-bold text-white">MESTAPARK</div>
              <div className="font-display text-xs text-slate-400 tracking-widest mt-1">DIGITAL TECHNOLOGIES</div>
              <div className="mt-4 flex items-center justify-center gap-1">
                {['Innovate', 'Connect', 'Secure'].map((w, i) => (
                  <React.Fragment key={w}>
                    <span className="font-body text-xs text-slate-400">{w}</span>
                    {i < 2 && <span className="text-cyan-500 text-xs mx-1">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Floating data cards */}
            <div className="absolute -top-4 -right-4 bg-[#0F172A]/90 border border-violet-500/20 rounded-xl px-3 py-2 text-center">
              <div className="font-display text-lg font-black text-violet-400">50+</div>
              <div className="font-body text-xs text-slate-400">Clients</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-[#0F172A]/90 border border-cyan-500/20 rounded-xl px-3 py-2 text-center">
              <div className="font-display text-lg font-black text-cyan-400">99%</div>
              <div className="font-body text-xs text-slate-400">Uptime SLA</div>
            </div>
          </div>
        </div>

        {/* Mission/Vision/Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <div
              key={i}
              className="card-hover p-6 rounded-2xl border border-slate-700/40 bg-[#0F172A]/40 backdrop-blur-sm group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
                  <Icon size={18} className="text-white" />
                </div>
                <h3 className="font-display text-sm font-bold text-white tracking-wide">{title}</h3>
              </div>
              <p className="font-body text-sm text-slate-400 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
