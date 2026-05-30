import React, { useEffect, useRef, useState } from 'react';

const statsData = [
  { value: 200, suffix: '+', label: 'Projects Delivered', color: 'cyan' },
  { value: 50, suffix: '+', label: 'Enterprise Clients', color: 'violet' },
  { value: 99, suffix: '%', label: 'Client Satisfaction', color: 'blue' },
  { value: 5, suffix: '+', label: 'Years Experience', color: 'cyan' },
];

const Counter = ({ value, suffix, color, active }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 2000;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, value]);

  const colorMap = {
    cyan: 'text-cyan-400',
    violet: 'text-violet-400',
    blue: 'text-blue-400',
  };

  return (
    <span className={`font-display text-5xl lg:text-6xl font-black ${colorMap[color]}`}>
      {count}{suffix}
    </span>
  );
};

const Stats = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-16 border-y border-cyan-500/10 bg-[#060912]/50">
      <div className="absolute inset-0 bg-gradient-to-r from-violet-900/5 via-transparent to-cyan-900/5" />
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="mb-2">
                <Counter value={stat.value} suffix={stat.suffix} color={stat.color} active={visible} />
              </div>
              <div className="font-body text-sm text-slate-400 tracking-wide">{stat.label}</div>
              <div className={`mt-3 h-0.5 w-12 mx-auto rounded-full bg-${stat.color}-500/50 group-hover:w-20 transition-all duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
