import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Star, Shield, Zap } from 'lucide-react';

const floatingCards = [
  {
    icon: '💳',
    label: 'Bill Paid',
    value: '₹12,400',
    sub: 'HDFC Credit Card',
    color: 'from-[#1a1a1a] to-[#222]',
    position: 'top-[18%] left-[3%] md:left-[6%]',
    delay: '0s',
  },
  {
    icon: '🏆',
    label: 'Coins Earned',
    value: '2,480',
    sub: 'CRED Coins',
    color: 'from-[#1a1400] to-[#221d00]',
    position: 'top-[15%] right-[3%] md:right-[7%]',
    delay: '1.5s',
  },
  {
    icon: '📈',
    label: 'Credit Score',
    value: '792',
    sub: 'Excellent',
    color: 'from-[#001a10] to-[#002218]',
    position: 'bottom-[22%] left-[2%] md:left-[5%]',
    delay: '3s',
  },
  {
    icon: '⚡',
    label: 'Cashback',
    value: '₹860',
    sub: 'This month',
    color: 'from-[#001020] to-[#001830]',
    position: 'bottom-[20%] right-[2%] md:right-[6%]',
    delay: '2s',
  },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const particlesRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 200, 66, ${p.alpha})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Canvas particles */}
      <canvas ref={particlesRef} className="absolute inset-0 pointer-events-none opacity-60" />

      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.06) 0%, transparent 65%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px]"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)' }} />
        <div className="absolute top-0 right-0 w-[400px] h-[400px]"
          style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.04) 0%, transparent 70%)' }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating Cards */}
      {floatingCards.map((card, i) => (
        <div
          key={i}
          className={`absolute ${card.position} z-10 hidden sm:block`}
          style={{ animationDelay: card.delay }}
        >
          <div
            className={`glass rounded-2xl p-4 w-44 animate-float neopop-card bg-gradient-to-br ${card.color}`}
            style={{ animationDelay: card.delay }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{card.icon}</span>
              <span className="text-[#888] text-xs font-medium">{card.label}</span>
            </div>
            <div className="text-white font-bold text-lg">{card.value}</div>
            <div className="text-[#666] text-xs mt-0.5">{card.sub}</div>
          </div>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 transition-all duration-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Star size={12} className="text-[#f5c842] fill-[#f5c842]" />
          <span className="text-[#aaa] text-xs font-medium tracking-widest uppercase">Members-Only Club</span>
          <Star size={12} className="text-[#f5c842] fill-[#f5c842]" />
        </div>

        {/* Headline */}
        <h1
          className={`text-[clamp(2.8rem,8vw,7rem)] font-black leading-[0.92] tracking-tighter mb-6 transition-all duration-1000 delay-100 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-white block">Pay bills.</span>
          <span className="text-gradient-gold block">Earn rewards.</span>
          <span className="text-white block">Get exclusive.</span>
        </h1>

        {/* Subheading */}
        <p
          className={`text-[#888] text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-light transition-all duration-1000 delay-200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          India's most rewarding credit card payment platform for the creditworthy few.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 transition-all duration-1000 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button className="group bg-[#f5c842] text-black font-bold text-base px-8 py-4 rounded-sm neopop-btn tracking-wide uppercase flex items-center gap-3 w-full sm:w-auto justify-center">
            Get Started
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </button>
          <button className="glass text-white font-semibold text-base px-8 py-4 rounded-sm tracking-wide border border-white/10 hover:border-white/20 transition-all duration-200 w-full sm:w-auto">
            Download App
          </button>
        </div>

        {/* Trust badges */}
        <div
          className={`flex flex-wrap items-center justify-center gap-6 sm:gap-10 transition-all duration-1000 delay-400 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { icon: Shield, label: 'Bank-grade Security' },
            { icon: Zap, label: 'Instant Payments' },
            { icon: Star, label: '4.9 App Rating' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon size={14} className="text-[#f5c842]" />
              <span className="text-[#777] text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <span className="text-[#555] text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#555] to-transparent" />
      </div>
    </section>
  );
}
