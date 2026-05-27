import { useEffect, useRef } from 'react';
import { CheckCircle, Lock, Users, Award } from 'lucide-react';

const pillars = [
  {
    icon: CheckCircle,
    title: 'Creditworthy Only',
    desc: 'CRED membership is by invitation. Only those with a credit score above 750 are eligible.',
    color: 'text-[#f5c842]',
    bg: 'bg-[#f5c84210]',
  },
  {
    icon: Lock,
    title: 'Trust by Design',
    desc: 'Every transaction is protected by bank-grade encryption and multi-factor authentication.',
    color: 'text-[#3b82f6]',
    bg: 'bg-[#3b82f610]',
  },
  {
    icon: Users,
    title: 'Exclusive Community',
    desc: 'Join millions of India\'s most financially responsible individuals.',
    color: 'text-[#10b981]',
    bg: 'bg-[#10b98110]',
  },
  {
    icon: Award,
    title: 'Premium Rewards',
    desc: 'Earn CRED coins on every bill payment. Redeem for exclusive offers, travel, and more.',
    color: 'text-[#f97316]',
    bg: 'bg-[#f9731610]',
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
              .forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    const section = sectionRef.current;
    if (section) {
      observer.observe(section);
      section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-28 bg-[#0a0a0a] overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px]"
          style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="reveal inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f5c842]" />
            <span className="text-[#aaa] text-xs font-medium tracking-widest uppercase">Who We Are</span>
          </div>
          <h2 className="reveal stagger-1 text-[clamp(2rem,5vw,4rem)] font-black tracking-tight text-white mb-5">
            Not for everyone.<br />
            <span className="text-gradient-gold">Made for the best.</span>
          </h2>
          <p className="reveal stagger-2 text-[#777] text-lg max-w-2xl mx-auto leading-relaxed">
            CRED is a members-only platform that rewards financially responsible people.
            We believe the best deserve the best — exclusive access, premium rewards, and zero compromise on trust.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left: Visual */}
          <div className="reveal-left relative">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Card mockup */}
              <div className="relative z-10 glass rounded-3xl p-8 border border-white/8">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="text-[#666] text-xs uppercase tracking-widest mb-1">Member Since</div>
                    <div className="text-white font-bold">January 2022</div>
                  </div>
                  <div className="w-12 h-8 bg-[#f5c842] rounded-md flex items-center justify-center">
                    <span className="text-black font-black text-sm">C</span>
                  </div>
                </div>

                {/* Credit card visual */}
                <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-[#1a1a1a] via-[#222] to-[#111] p-6 mb-6 relative overflow-hidden neopop-card">
                  <div className="absolute inset-0 opacity-20"
                    style={{ background: 'radial-gradient(circle at 70% 30%, #f5c842 0%, transparent 60%)' }} />
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div className="w-10 h-7 rounded-md bg-[#f5c842] opacity-90" />
                      <div className="text-[#666] text-xs">VISA</div>
                    </div>
                    <div className="text-[#888] text-sm tracking-[0.3em] mb-4">•••• •••• •••• 4821</div>
                    <div className="flex justify-between">
                      <div>
                        <div className="text-[#555] text-xs">Card Holder</div>
                        <div className="text-white text-sm font-semibold">RAHUL SHARMA</div>
                      </div>
                      <div>
                        <div className="text-[#555] text-xs">Expires</div>
                        <div className="text-white text-sm font-semibold">12/27</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Credit Score', value: '792', color: 'text-[#10b981]' },
                    { label: 'Bills Paid', value: '47', color: 'text-[#f5c842]' },
                    { label: 'Coins Earned', value: '14.2K', color: 'text-[#3b82f6]' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className={`font-black text-lg ${stat.color}`}>{stat.value}</div>
                      <div className="text-[#555] text-xs mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 border border-[#f5c842]/20 animate-float">
                <div className="flex items-center gap-2">
                  <span className="text-[#f5c842] text-sm">★</span>
                  <span className="text-white text-sm font-bold">CRED Elite</span>
                </div>
              </div>

              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl blur-3xl opacity-10"
                style={{ background: 'linear-gradient(135deg, #f5c842, #3b82f6)' }} />
            </div>
          </div>

          {/* Right: Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.title}
                className={`reveal stagger-${i + 1} glass rounded-2xl p-6 card-hover-lift border border-white/6`}
              >
                <div className={`w-10 h-10 ${pillar.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <pillar.icon size={18} className={pillar.color} />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{pillar.title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="reveal text-center">
          <div className="inline-block glass rounded-2xl px-8 py-6 border border-white/6 max-w-3xl">
            <p className="text-[#aaa] text-lg italic leading-relaxed">
              "We believe that if you have managed your finances well, you deserve to be rewarded for it.
              CRED is built to celebrate that responsibility."
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f5c842] to-[#e8a800] flex items-center justify-center">
                <span className="text-black text-xs font-black">KV</span>
              </div>
              <div className="text-left">
                <div className="text-white text-sm font-semibold">Kunal Shah</div>
                <div className="text-[#555] text-xs">Founder & CEO, CRED</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
