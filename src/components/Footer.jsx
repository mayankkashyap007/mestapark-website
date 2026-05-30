import React from 'react';
import { Phone, Mail, MapPin, Linkedin, Twitter, Github, ArrowUp } from 'lucide-react';

const footerLinks = {
  Services: ['Cybersecurity', 'Cloud Solutions', 'Software Development', 'Mobile Apps', 'Data & AI', 'IT Consulting'],
  Company: ['About Us', 'Our Team', 'Careers', 'Blog', 'Case Studies', 'Partners'],
  Support: ['Documentation', 'Help Center', 'Privacy Policy', 'Terms of Service', 'SLA', 'Contact Support'],
};

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-white border-t border-gray-200">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500" />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="Mestapark" className="h-16 w-auto object-contain" />
            </div>

            <p className="font-body text-sm text-gray-500 leading-relaxed mb-6 max-w-xs">
              Innovating the digital landscape with secure, scalable, and smart technology solutions for enterprises across India.
            </p>

            <div className="flex items-center gap-2 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-violet-500/40 to-transparent" />
              <span className="font-mono text-xs text-gray-400 tracking-widest">• Innovate. Connect. Secure. •</span>
              <div className="h-px flex-1 bg-gradient-to-l from-cyan-500/40 to-transparent" />
            </div>

            <div className="space-y-2">
              <a href="tel:+917776014691" className="flex items-center gap-2 text-xs font-body text-gray-500 hover:text-violet-600 transition-colors">
                <Phone size={13} className="text-violet-500" />
                +91 7776014691
              </a>
              <a href="mailto:hr@mestaparkdigitaltechnologies.co.in" className="flex items-center gap-2 text-xs font-body text-gray-500 hover:text-cyan-600 transition-colors break-all">
                <Mail size={13} className="text-cyan-500" />
                hr@mestaparkdigitaltechnologies.co.in
              </a>
              <div className="flex items-start gap-2 text-xs font-body text-gray-500">
                <MapPin size={13} className="text-blue-500 mt-0.5 flex-shrink-0" />
                13th Cross, Baldwins Road, Koramangala, Bengaluru – 560030
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-violet-600 hover:border-violet-300 hover:bg-violet-50 transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-display text-xs font-bold text-gray-900 tracking-widest mb-5">{section.toUpperCase()}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="font-body text-sm text-gray-500 hover:text-violet-600 transition-colors flex items-center gap-1 group">
                      <span className="opacity-0 group-hover:opacity-100 text-violet-500 transition-opacity text-xs">›</span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-gray-400">
            © {new Date().getFullYear()} Mestapark Digital Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-gray-400">Built with ❤ in Bengaluru</span>
            <button onClick={scrollToTop} className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-violet-600 hover:border-violet-300 transition-all">
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
