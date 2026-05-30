import React from 'react';
import {
  Shield, Cloud, Code, Smartphone, Database, Globe,
  Lock, Cpu, Network, BarChart2, Layers, Zap
} from 'lucide-react';

const services = [
  {
    icon: Shield,
    title: 'Cybersecurity Solutions',
    desc: 'Enterprise-grade security infrastructure, threat detection, vulnerability assessments, and compliance management to keep your business protected.',
    color: 'violet',
    tags: ['Threat Detection', 'Compliance', 'Pen Testing'],
  },
  {
    icon: Cloud,
    title: 'Cloud Architecture',
    desc: 'Scalable cloud solutions on AWS, Azure, and GCP. Migration, infrastructure optimization, and managed cloud services tailored to your needs.',
    color: 'cyan',
    tags: ['AWS', 'Azure', 'GCP'],
  },
  {
    icon: Code,
    title: 'Software Development',
    desc: 'Full-stack web and enterprise application development using modern frameworks. Agile delivery, clean code, and scalable architecture.',
    color: 'blue',
    tags: ['React', 'Node.js', 'Python'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile applications for iOS and Android with seamless UX design and robust backend integration.',
    color: 'violet',
    tags: ['iOS', 'Android', 'Flutter'],
  },
  {
    icon: Database,
    title: 'Data Analytics & AI',
    desc: 'Transform raw data into actionable intelligence. Machine learning models, business intelligence dashboards, and predictive analytics.',
    color: 'cyan',
    tags: ['ML/AI', 'Power BI', 'BigData'],
  },
  {
    icon: Network,
    title: 'Network Solutions',
    desc: 'End-to-end network design, deployment, and monitoring. SD-WAN, zero-trust networking, and 24/7 NOC support for uninterrupted connectivity.',
    color: 'blue',
    tags: ['SD-WAN', 'Zero Trust', 'NOC'],
  },
  {
    icon: Globe,
    title: 'Digital Marketing',
    desc: 'Data-driven digital marketing strategies including SEO, SEM, social media, and content marketing to grow your online presence.',
    color: 'violet',
    tags: ['SEO', 'SEM', 'Social Media'],
  },
  {
    icon: Layers,
    title: 'IT Consulting',
    desc: 'Strategic technology consulting to align your IT roadmap with business goals. Digital transformation advisory and solution architecture.',
    color: 'cyan',
    tags: ['Strategy', 'Roadmap', 'Advisory'],
  },
  {
    icon: Lock,
    title: 'Managed IT Services',
    desc: 'Proactive IT management, helpdesk support, system monitoring, and maintenance to keep your operations running at peak efficiency.',
    color: 'blue',
    tags: ['24/7 Support', 'Monitoring', 'Maintenance'],
  },
];

const colorMap = {
  violet: {
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    icon: 'text-violet-400',
    glow: 'hover:shadow-violet-500/10',
    tag: 'bg-violet-500/10 text-violet-400',
    line: 'from-violet-500/0 via-violet-500/50 to-violet-500/0',
  },
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    icon: 'text-cyan-400',
    glow: 'hover:shadow-cyan-500/10',
    tag: 'bg-cyan-500/10 text-cyan-400',
    line: 'from-cyan-500/0 via-cyan-500/50 to-cyan-500/0',
  },
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    icon: 'text-blue-400',
    glow: 'hover:shadow-blue-500/10',
    tag: 'bg-blue-500/10 text-blue-400',
    line: 'from-blue-500/0 via-blue-500/50 to-blue-500/0',
  },
};

const Services = () => {
  return (
    <section id="services" className="relative py-24 bg-grid">
      {/* Ambient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/5 mb-6">
            <Zap size={12} className="text-violet-400" />
            <span className="font-mono text-xs text-violet-400 tracking-widest">WHAT WE DO</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-white mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="font-body text-slate-400 max-w-2xl mx-auto text-base lg:text-lg">
            Comprehensive digital solutions engineered for the modern enterprise. From code to cloud, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const c = colorMap[service.color];
            const Icon = service.icon;
            return (
              <div
                key={i}
                className={`card-hover group relative p-6 rounded-2xl border ${c.border} bg-[#0F172A]/60 backdrop-blur-sm overflow-hidden hover:shadow-xl ${c.glow}`}
              >
                {/* Top gradient line */}
                <div className={`absolute top-0 left-4 right-4 h-px bg-gradient-to-r ${c.line}`} />

                {/* Background glow on hover */}
                <div className={`absolute inset-0 ${c.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${c.bg} border ${c.border} mb-4`}>
                    <Icon size={22} className={c.icon} />
                  </div>

                  <h3 className="font-display text-base font-bold text-white mb-3 leading-tight">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-slate-400 leading-relaxed mb-4">
                    {service.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span key={tag} className={`px-2 py-1 rounded-md text-xs font-mono ${c.tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Arrow */}
                  <div className={`mt-4 flex items-center gap-1 text-xs font-body ${c.icon} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                    <span>Learn more</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
