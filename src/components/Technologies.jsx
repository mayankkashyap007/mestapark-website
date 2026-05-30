import React from 'react';
import { Cpu } from 'lucide-react';

const techCategories = [
  {
    category: 'Frontend',
    color: 'cyan',
    techs: ['React', 'Vue.js', 'Angular', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    color: 'violet',
    techs: ['Node.js', 'Python', 'Django', 'FastAPI', 'Java Spring', 'Go'],
  },
  {
    category: 'Cloud & DevOps',
    color: 'blue',
    techs: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
  },
  {
    category: 'Security',
    color: 'violet',
    techs: ['SIEM/SOC', 'Zero Trust', 'IAM', 'VAPT', 'Firewalls', 'DLP'],
  },
  {
    category: 'Data & AI',
    color: 'cyan',
    techs: ['TensorFlow', 'PyTorch', 'Spark', 'Power BI', 'Tableau', 'Kafka'],
  },
  {
    category: 'Mobile',
    color: 'blue',
    techs: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Ionic', 'Expo'],
  },
];

const colorMap = {
  cyan: {
    heading: 'text-cyan-400',
    badge: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-300',
    border: 'border-cyan-500/20',
    glow: 'hover:border-cyan-400/40',
    dot: 'bg-cyan-400',
  },
  violet: {
    heading: 'text-violet-400',
    badge: 'bg-violet-500/10 border-violet-500/20 text-violet-300',
    border: 'border-violet-500/20',
    glow: 'hover:border-violet-400/40',
    dot: 'bg-violet-400',
  },
  blue: {
    heading: 'text-blue-400',
    badge: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
    border: 'border-blue-500/20',
    glow: 'hover:border-blue-400/40',
    dot: 'bg-blue-400',
  },
};

const Technologies = () => {
  return (
    <section id="technologies" className="relative py-24 bg-grid">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 mb-6">
            <Cpu size={12} className="text-blue-400" />
            <span className="font-mono text-xs text-blue-400 tracking-widest">TECH STACK</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-white mb-4">
            Technologies We <span className="gradient-text-rev">Master</span>
          </h2>
          <p className="font-body text-slate-400 max-w-xl mx-auto">
            We leverage the latest and most reliable technologies across the full software and infrastructure stack.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map(({ category, color, techs }, i) => {
            const c = colorMap[color];
            return (
              <div
                key={i}
                className={`card-hover p-6 rounded-2xl border ${c.border} ${c.glow} bg-[#0F172A]/50 backdrop-blur-sm transition-all duration-300 group`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-2 h-2 rounded-full ${c.dot} animate-pulse`} />
                  <h3 className={`font-display text-sm font-bold tracking-widest ${c.heading}`}>
                    {category.toUpperCase()}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {techs.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-mono ${c.badge} group-hover:scale-105 transition-transform duration-200`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 p-8 rounded-2xl border border-cyan-500/10 bg-gradient-to-r from-violet-900/10 via-blue-900/10 to-cyan-900/10 text-center">
          <p className="font-display text-sm font-semibold text-slate-300 tracking-wide mb-2">
            Don't see your preferred tech?
          </p>
          <p className="font-body text-sm text-slate-500 mb-6">
            We adapt to your existing stack and recommend the best technology fit for your specific needs.
          </p>
          <a
            href="#contact"
            className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold font-body text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
          >
            Talk to Our Architects →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Technologies;
