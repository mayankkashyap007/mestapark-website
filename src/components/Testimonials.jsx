import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'CTO, TechVenture Pvt. Ltd.',
    text: 'Mestapark transformed our entire IT infrastructure within 3 months. Their cybersecurity team identified and resolved critical vulnerabilities we didn\'t even know existed. Exceptional work, outstanding team.',
    rating: 5,
    initials: 'RK',
    color: 'cyan',
  },
  {
    name: 'Priya Sharma',
    role: 'Director of Operations, FinEdge Solutions',
    text: 'The cloud migration project was seamless. Zero downtime, zero data loss, and our systems now run 40% faster. Mestapark\'s engineers are top-notch professionals who truly understand enterprise needs.',
    rating: 5,
    initials: 'PS',
    color: 'violet',
  },
  {
    name: 'Anil Mehta',
    role: 'CEO, RetailPro India',
    text: 'We hired Mestapark to build our e-commerce platform and mobile app. They delivered ahead of schedule with pixel-perfect quality. Our sales increased by 60% post-launch. Highly recommended!',
    rating: 5,
    initials: 'AM',
    color: 'blue',
  },
  {
    name: 'Sunita Rao',
    role: 'IT Head, MedCare Hospitals',
    text: 'Healthcare IT is complex and highly regulated. Mestapark understood our compliance needs perfectly and delivered a secure, HIPAA-aligned patient data system. Their expertise is unmatched.',
    rating: 5,
    initials: 'SR',
    color: 'cyan',
  },
];

const colorMap = {
  cyan: { avatar: 'from-cyan-600 to-cyan-400', stars: 'text-cyan-400', border: 'border-cyan-500/20' },
  violet: { avatar: 'from-violet-600 to-violet-400', stars: 'text-violet-400', border: 'border-violet-500/20' },
  blue: { avatar: 'from-blue-600 to-blue-400', stars: 'text-blue-400', border: 'border-blue-500/20' },
};

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((current + 1) % testimonials.length);

  const t = testimonials[current];
  const c = colorMap[t.color];

  return (
    <section className="relative py-24 bg-[#060912]/60 circuit-bg">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/5 mb-6">
            <Star size={12} className="text-violet-400" />
            <span className="font-mono text-xs text-violet-400 tracking-widest">CLIENT VOICES</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-white mb-4">
            What Our Clients <span className="gradient-text">Say</span>
          </h2>
        </div>

        {/* Testimonial card */}
        <div className="relative">
          <div className={`p-8 lg:p-12 rounded-3xl border ${c.border} bg-[#0F172A]/60 backdrop-blur-sm text-center transition-all duration-500`}>
            {/* Quote icon */}
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
                <Quote size={20} className="text-white" />
              </div>
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={18} className={`${c.stars} fill-current`} />
              ))}
            </div>

            {/* Text */}
            <p className="font-body text-lg lg:text-xl text-slate-300 leading-relaxed italic mb-8 max-w-3xl mx-auto">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${c.avatar} flex items-center justify-center text-white font-display font-bold text-base`}>
                {t.initials}
              </div>
              <div className="text-left">
                <div className="font-display text-sm font-bold text-white">{t.name}</div>
                <div className="font-body text-xs text-slate-400">{t.role}</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-cyan-400 w-6' : 'bg-slate-600'}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
