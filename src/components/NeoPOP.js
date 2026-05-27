import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const steps = [
  { num: '01', title: 'Check Eligibility', desc: 'Enter your credit score. Only scores above 750 qualify for CRED membership.' },
  { num: '02', title: 'Download & Sign Up', desc: 'Get the app on iOS or Android. Sign up in under 2 minutes with your PAN card.' },
  { num: '03', title: 'Add Your Cards', desc: 'Link your credit cards securely. We support all major Indian banks and card networks.' },
  { num: '04', title: 'Pay & Earn', desc: 'Pay your bills and watch your CRED coins multiply. Redeem for exclusive rewards anytime.' },
];

export default function NeoPOP() {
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
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );
    const section = sectionRef.current;
    if (section) {
      section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 bg-[#080808] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/4 to-transparent" />
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/3 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="reveal inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <Sparkles size={10} className="text-[#f5c842]" />
            <span className="text-[#aaa] text-xs font-medium tracking-widest uppercase">Getting Started</span>
          </div>
          <h2 className="reveal stagger-1 text-[clamp(2rem,5vw,4rem)] font-black tracking-tight text-white mb-4">
            Four steps to<br />
            <span className="text-gradient-gold">financial rewards.</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {steps.map((step, i) => (
            <div key={step.num} className={`reveal stagger-${i + 1} group relative`}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px z-10">
                  <div className="w-full h-px bg-gradient-to-r from-[#333] to-transparent" />
                </div>
              )}

              <div className="glass rounded-2xl p-7 border border-white/6 card-hover-lift h-full relative overflow-hidden">
                {/* Step number */}
                <div className="text-[5rem] font-black leading-none text-white/3 absolute -right-2 -top-2 select-none pointer-events-none">
                  {step.num}
                </div>
                <div className="w-10 h-10 bg-[#f5c84215] rounded-xl flex items-center justify-center mb-5 border border-[#f5c84230]">
                  <span className="text-[#f5c842] font-black text-sm">{step.num}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{step.desc}</p>

                {/* Bottom hover accent */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#f5c842] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* NeoPOP-style CTA banner */}
        <div className="reveal relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-[#f5c842]" />
          <div className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #f5c842 0%, #e8a800 40%, #f5d060 70%, #f5c842 100%)',
              backgroundSize: '200% 200%',
              animation: 'gradient-shift 6s ease infinite',
            }}
          />
          {/* Grid texture */}
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.3) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          {/* Shadow offset (NeoPOP style) */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 bg-black rounded-3xl -z-10" />

          <div className="relative z-10 px-8 md:px-16 py-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-black/60 text-sm font-semibold uppercase tracking-widest mb-2">Ready to join?</p>
              <h3 className="text-black font-black text-[clamp(1.8rem,4vw,3rem)] leading-tight tracking-tight">
                Your credit score<br />deserves better.
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <button className="bg-black text-[#f5c842] font-bold px-8 py-4 rounded-sm tracking-wide uppercase text-sm flex items-center gap-3 group neopop-btn hover:bg-[#111]">
                Join CRED Now
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button className="bg-transparent border-2 border-black/30 text-black font-bold px-8 py-4 rounded-sm tracking-wide uppercase text-sm hover:bg-black/10 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
