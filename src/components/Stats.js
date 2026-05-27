import { useEffect, useRef, useState } from 'react';
import { Users, CreditCard, Star, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: 12,
    suffix: 'M+',
    label: 'Members',
    sublabel: 'Creditworthy Indians',
    color: 'text-[#f5c842]',
    iconBg: 'bg-[#f5c84210]',
  },
  {
    icon: CreditCard,
    value: 47000,
    suffix: ' Cr+',
    label: 'Bills Processed',
    sublabel: 'Total value in INR',
    color: 'text-[#3b82f6]',
    iconBg: 'bg-[#3b82f610]',
  },
  {
    icon: Star,
    value: 4.9,
    suffix: '/5',
    label: 'App Rating',
    sublabel: '1M+ reviews on Play Store',
    color: 'text-[#10b981]',
    iconBg: 'bg-[#10b98110]',
  },
  {
    icon: TrendingUp,
    value: 5000,
    suffix: ' Cr+',
    label: 'Rewards Given',
    sublabel: 'CRED coins & cashback',
    color: 'text-[#f97316]',
    iconBg: 'bg-[#f9731610]',
  },
];

function AnimatedCounter({ end, suffix, started }) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!started) return;
    const duration = 2200;
    const startTime = performance.now();
    const isDecimal = end < 100;

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = eased * end;
      setDisplay(isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString());
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, end]);

  return (
    <span className="tabular-nums">
      {display}
      <span className="text-[0.6em] font-black">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true);
            entry.target.querySelectorAll('.reveal, .reveal-scale')
              .forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.3 }
    );
    const section = sectionRef.current;
    if (section) {
      observer.observe(section);
      section.querySelectorAll('.reveal, .reveal-scale').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" ref={sectionRef} className="relative py-28 bg-[#0a0a0a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px]"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)' }} />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px]"
          style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.05) 0%, transparent 70%)' }} />
      </div>

      {/* Horizontal divider lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f5c842] animate-pulse" />
            <span className="text-[#aaa] text-xs font-medium tracking-widest uppercase">By the Numbers</span>
          </div>
          <h2 className="reveal stagger-1 text-[clamp(2rem,5vw,4rem)] font-black tracking-tight text-white mb-4">
            Trusted by millions,<br />
            <span className="text-gradient-gold">proven by results.</span>
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`reveal stagger-${i + 1} glass rounded-2xl p-7 border border-white/6 card-hover-lift text-center relative overflow-hidden group`}
            >
              <div className={`w-12 h-12 ${stat.iconBg} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon size={20} className={stat.color} />
              </div>
              <div className={`text-[clamp(2rem,5vw,3rem)] font-black mb-1 ${stat.color}`}>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} started={started} />
              </div>
              <div className="text-white font-semibold text-base mb-1">{stat.label}</div>
              <div className="text-[#555] text-sm">{stat.sublabel}</div>

              {/* Bottom glow on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${stat.color.replace('text-[', '').replace(']', '')}, transparent)` }} />
            </div>
          ))}
        </div>

        {/* App store ratings */}
        <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {[
            {
              store: 'App Store',
              rating: '4.9',
              reviews: '2.1M Reviews',
              logo: '🍎',
              stars: 5,
            },
            {
              store: 'Play Store',
              rating: '4.8',
              reviews: '3.4M Reviews',
              logo: '▶',
              stars: 5,
            },
          ].map((store) => (
            <div key={store.store} className="glass rounded-2xl p-6 border border-white/6 flex items-center gap-5 card-hover-lift">
              <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-xl border border-white/8 shrink-0">
                {store.logo}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: store.stars }).map((_, j) => (
                    <Star key={j} size={12} className="text-[#f5c842] fill-[#f5c842]" />
                  ))}
                </div>
                <div className="text-white font-bold text-lg">{store.rating} <span className="text-[#555] font-normal text-sm">/ 5</span></div>
                <div className="text-[#555] text-xs">{store.store} · {store.reviews}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
