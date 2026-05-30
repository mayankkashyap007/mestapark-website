import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, MessageSquare } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7776014691',
    href: 'tel:+917776014691',
    color: 'cyan',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hr@mestaparkdigitaltechnologies.co.in',
    href: 'mailto:hr@mestaparkdigitaltechnologies.co.in',
    color: 'violet',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '13th Cross, Baldwins Road, Koramangala, Bengaluru, Karnataka 560030',
    href: 'https://maps.google.com/?q=Koramangala+Bengaluru+Karnataka+560030',
    color: 'blue',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon – Sat: 9:00 AM – 6:00 PM IST',
    href: null,
    color: 'cyan',
  },
];

const colorMap = {
  cyan: { icon: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
  violet: { icon: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
  blue: { icon: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
};

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => setSubmitted(true), 500);
  };

  return (
    <section id="contact" className="relative py-24 bg-grid">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      {/* Ambient blobs */}
      <div className="absolute top-1/3 left-0 w-72 h-72 rounded-full bg-violet-700/8 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-72 h-72 rounded-full bg-cyan-500/8 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 mb-6">
            <MessageSquare size={12} className="text-cyan-400" />
            <span className="font-mono text-xs text-cyan-400 tracking-widest">GET IN TOUCH</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-white mb-4">
            Let's Build Something <span className="gradient-text">Together</span>
          </h2>
          <p className="font-body text-slate-400 max-w-xl mx-auto">
            Ready to transform your business? Reach out to our team and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-5">
            {contactInfo.map(({ icon: Icon, label, value, href, color }, i) => {
              const c = colorMap[color];
              const content = (
                <div className={`flex items-start gap-4 p-5 rounded-2xl border ${c.border} bg-[#0F172A]/50 backdrop-blur-sm card-hover group`}>
                  <div className={`flex-shrink-0 w-11 h-11 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center`}>
                    <Icon size={18} className={c.icon} />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-slate-500 tracking-widest mb-1">{label.toUpperCase()}</div>
                    <div className={`font-body text-sm ${href ? `${c.icon} group-hover:underline` : 'text-slate-300'} leading-relaxed`}>
                      {value}
                    </div>
                  </div>
                </div>
              );

              return href ? (
                <a key={i} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {content}
                </a>
              ) : (
                <div key={i}>{content}</div>
              );
            })}

            {/* Map placeholder */}
            <div className="p-5 rounded-2xl border border-slate-700/40 bg-[#0F172A]/50 overflow-hidden">
              <div className="relative h-48 rounded-xl bg-[#060912] border border-slate-700/30 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 to-cyan-900/20" />
                <div className="relative text-center z-10">
                  <MapPin size={28} className="text-cyan-400 mx-auto mb-2 animate-bounce" />
                  <div className="font-display text-xs text-cyan-400 tracking-widest mb-1">KORAMANGALA</div>
                  <div className="font-body text-xs text-slate-400">Bengaluru, Karnataka 560030</div>
                  <a
                    href="https://maps.google.com/?q=Koramangala+Bengaluru+Karnataka+560030"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
                  >
                    Open in Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="p-8 rounded-2xl border border-violet-500/20 bg-[#0F172A]/60 backdrop-blur-sm">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center mb-4 animate-pulse">
                  <Send size={24} className="text-white" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="font-body text-sm text-slate-400">
                  Thank you for reaching out. Our team will contact you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-6 px-5 py-2 rounded-full text-sm text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/10 transition-colors font-body"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-lg font-bold text-white mb-6 tracking-wide">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono text-xs text-slate-400 tracking-widest mb-2 block">YOUR NAME</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Rajesh Kumar"
                        className="w-full px-4 py-3 rounded-xl bg-[#060912] border border-slate-700/50 text-slate-300 text-sm font-body placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:bg-[#060912] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-xs text-slate-400 tracking-widest mb-2 block">EMAIL</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#060912] border border-slate-700/50 text-slate-300 text-sm font-body placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-xs text-slate-400 tracking-widest mb-2 block">SUBJECT</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-xl bg-[#060912] border border-slate-700/50 text-slate-300 text-sm font-body placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-xs text-slate-400 tracking-widest mb-2 block">MESSAGE</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your project requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-[#060912] border border-slate-700/50 text-slate-300 text-sm font-body placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer w-full py-4 rounded-xl font-body font-semibold text-sm text-white bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
