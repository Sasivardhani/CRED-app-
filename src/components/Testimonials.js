import { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Mehta',
    role: 'Product Manager, Bengaluru',
    initials: 'PM',
    rating: 5,
    text: 'CRED completely changed how I manage my credit card bills. The rewards are insane — I\'ve saved over ₹8,000 this year just by paying bills I was already paying.',
    coins: '24,800 coins',
    color: 'from-[#f5c842] to-[#e8a800]',
  },
  {
    name: 'Arjun Kapoor',
    role: 'Software Engineer, Mumbai',
    initials: 'AK',
    rating: 5,
    text: 'The credit score tracking feature alone is worth joining CRED. I went from 720 to 790 in 8 months by following their tips. Plus the cashback deals are unmatched.',
    coins: '31,200 coins',
    color: 'from-[#3b82f6] to-[#2563eb]',
  },
  {
    name: 'Sneha Nair',
    role: 'Finance Analyst, Chennai',
    initials: 'SN',
    rating: 5,
    text: 'The app is so clean and premium-feeling. No spam, no clutter — just pure utility with amazing rewards. It feels like a luxury product that actually works.',
    coins: '18,400 coins',
    color: 'from-[#10b981] to-[#059669]',
  },
  {
    name: 'Rohan Gupta',
    role: 'Entrepreneur, Delhi',
    initials: 'RG',
    rating: 5,
    text: 'I manage 4 credit cards and CRED makes it effortless. The auto-reminders, the instant payment confirmation, the rewards — it\'s become an indispensable part of my finances.',
    coins: '52,000 coins',
    color: 'from-[#f97316] to-[#ea580c]',
  },
  {
    name: 'Ananya Singh',
    role: 'Doctor, Hyderabad',
    initials: 'AS',
    rating: 5,
    text: 'CRED treats its members like VIPs. The exclusive deals, the hidden cash, the premium rewards — there\'s always something new to discover. Totally worth it.',
    coins: '41,600 coins',
    color: 'from-[#ec4899] to-[#db2777]',
  },
  {
    name: 'Vikram Reddy',
    role: 'Startup Founder, Pune',
    initials: 'VR',
    rating: 5,
    text: 'Best fintech app in India, period. The UX is flawless, security is top-notch, and the concept of rewarding people for good financial behavior is just brilliant.',
    coins: '68,200 coins',
    color: 'from-[#8b5cf6] to-[#7c3aed]',
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-scale')
              .forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    const section = sectionRef.current;
    if (section) {
      section.querySelectorAll('.reveal, .reveal-scale').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  // Auto-cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const navigate = (dir) => {
    if (animating) return;
    setAnimating(true);
    setActive((prev) =>
      dir === 'next' ? (prev + 1) % testimonials.length : (prev - 1 + testimonials.length) % testimonials.length
    );
    setTimeout(() => setAnimating(false), 400);
  };

  const current = testimonials[active];

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-28 bg-[#0a0a0a] overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px]"
          style={{ background: 'radial-gradient(ellipse, rgba(245,200,66,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <Star size={10} className="text-[#f5c842] fill-[#f5c842]" />
            <span className="text-[#aaa] text-xs font-medium tracking-widest uppercase">Member Stories</span>
            <Star size={10} className="text-[#f5c842] fill-[#f5c842]" />
          </div>
          <h2 className="reveal stagger-1 text-[clamp(2rem,5vw,4rem)] font-black tracking-tight text-white mb-4">
            The CRED effect,<br />
            <span className="text-gradient-gold">in their words.</span>
          </h2>
          <p className="reveal stagger-2 text-[#777] text-lg max-w-xl mx-auto">
            Over 12 million members have transformed how they manage credit. Here's what some of them say.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="reveal max-w-3xl mx-auto mb-12">
          <div
            key={active}
            className="glass rounded-3xl p-8 md:p-10 border border-white/8 relative overflow-hidden"
            style={{ animation: 'fade-up 0.4s ease forwards' }}
          >
            {/* Quote mark */}
            <div className="absolute top-6 right-8 text-[8rem] leading-none text-white/3 font-black select-none">
              "
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} size={16} className="text-[#f5c842] fill-[#f5c842]" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-white text-lg md:text-xl leading-relaxed mb-8 relative z-10 font-light">
              "{current.text}"
            </p>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center shrink-0`}>
                  <span className="text-white font-black text-sm">{current.initials}</span>
                </div>
                <div>
                  <div className="text-white font-bold">{current.name}</div>
                  <div className="text-[#555] text-sm">{current.role}</div>
                </div>
              </div>
              <div className="glass rounded-xl px-4 py-2 border border-white/6 text-right">
                <div className="text-[#f5c842] font-bold text-sm">{current.coins}</div>
                <div className="text-[#555] text-xs">earned</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === active
                      ? 'w-6 h-2 bg-[#f5c842]'
                      : 'w-2 h-2 bg-[#333] hover:bg-[#555]'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => navigate('prev')}
                className="w-10 h-10 glass rounded-xl border border-white/8 flex items-center justify-center hover:border-white/16 transition-all hover:bg-white/5"
              >
                <ChevronLeft size={16} className="text-[#aaa]" />
              </button>
              <button
                onClick={() => navigate('next')}
                className="w-10 h-10 glass rounded-xl border border-white/8 flex items-center justify-center hover:border-white/16 transition-all hover:bg-white/5"
              >
                <ChevronRight size={16} className="text-[#aaa]" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.filter((_, i) => i !== active).slice(0, 3).map((t, i) => (
            <div
              key={t.name}
              className={`reveal stagger-${i + 1} glass rounded-2xl p-5 border border-white/6 card-hover-lift cursor-pointer`}
              onClick={() => setActive(testimonials.indexOf(t))}
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={11} className="text-[#f5c842] fill-[#f5c842]" />
                ))}
              </div>
              <p className="text-[#888] text-sm leading-relaxed mb-4 line-clamp-3">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center shrink-0`}>
                  <span className="text-white font-black text-xs">{t.initials}</span>
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-[#555] text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
