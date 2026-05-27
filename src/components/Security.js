import { Shield, Lock, Eye, Server, Key, CheckCircle } from 'lucide-react';

const securityFeatures = [
  {
    icon: Shield,
    title: '256-bit SSL Encryption',
    desc: 'All data in transit is protected with industry-standard AES-256 encryption.',
    color: 'text-[#10b981]',
    iconBg: 'bg-[#10b98110]',
  },
  {
    icon: Lock,
    title: 'Multi-Factor Auth',
    desc: 'Two-factor authentication and biometric login protect your account at every step.',
    color: 'text-[#3b82f6]',
    iconBg: 'bg-[#3b82f610]',
  },
  {
    icon: Eye,
    title: 'Real-time Monitoring',
    desc: 'AI-powered fraud detection monitors every transaction 24/7 in real time.',
    color: 'text-[#f5c842]',
    iconBg: 'bg-[#f5c84210]',
  },
  {
    icon: Server,
    title: 'Secure Infrastructure',
    desc: 'Data is stored on ISO 27001 certified servers with multiple redundancy layers.',
    color: 'text-[#f97316]',
    iconBg: 'bg-[#f9731610]',
  },
  {
    icon: Key,
    title: 'Zero Data Selling',
    desc: 'We never sell your personal or financial data to third parties. Ever.',
    color: 'text-[#ec4899]',
    iconBg: 'bg-[#ec489910]',
  },
  {
    icon: CheckCircle,
    title: 'RBI Compliant',
    desc: 'Fully compliant with Reserve Bank of India regulations and data protection norms.',
    color: 'text-[#10b981]',
    iconBg: 'bg-[#10b98110]',
  },
];

const certifications = ['ISO 27001', 'PCI DSS', 'RBI Compliant', 'SOC 2 Type II', 'GDPR Ready'];

export default function Security() {
  return (
    <section id="security" className="relative py-28 bg-[#070707] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px]"
          style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-[#aaa] text-xs font-medium tracking-widest uppercase">Security First</span>
          </div>
          <h2 className="stagger-1 text-[clamp(2rem,5vw,4rem)] font-black tracking-tight text-white mb-4">
            Your money is safe.<br />
            <span className="text-[#10b981]">We guarantee it.</span>
          </h2>
          <p className="stagger-2 text-[#777] text-lg max-w-2xl mx-auto">
            We built CRED with security as the foundation, not an afterthought. Every layer of our platform is designed to keep you protected.
          </p>
        </div>

        {/* Central shield visual + features */}
        <div className="grid lg:grid-cols-3 gap-5 mb-14">
          {/* Left features */}
          <div className="space-y-5">
            {securityFeatures.slice(0, 3).map((feat, i) => (
              <div
                key={feat.title}
                className="glass rounded-2xl p-6 border border-white/6 card-hover-lift"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 ${feat.iconBg} rounded-xl flex items-center justify-center shrink-0 mt-0.5`}>
                    <feat.icon size={18} className={feat.color} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm mb-1.5">{feat.title}</h3>
                    <p className="text-[#666] text-xs leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Center: Shield */}
          <div className="flex items-center justify-center py-10 lg:py-0">
            <div className="relative">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-[#10b981]/10 animate-spin-slow"
                style={{ width: 260, height: 260, top: '50%', left: '50%', transform: 'translate(-50%,-50%) rotate(0deg)' }} />

              {/* Middle ring */}
              <div className="absolute rounded-full border border-[#10b981]/15"
                style={{ width: 200, height: 200, top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />

              {/* Center card */}
              <div className="glass rounded-3xl p-10 border border-[#10b981]/20 text-center relative"
                style={{ boxShadow: '0 0 60px rgba(16,185,129,0.1)' }}>
                <div className="w-16 h-16 bg-[#10b98115] rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Shield size={32} className="text-[#10b981]" />
                </div>
                <div className="text-[#10b981] font-black text-3xl mb-1">100%</div>
                <div className="text-white font-semibold text-sm mb-1">Secure Platform</div>
                <div className="text-[#555] text-xs">Zero fraud guarantee</div>

                {/* Pulse rings */}
                <div className="absolute inset-0 rounded-3xl animate-pulse-glow opacity-30 pointer-events-none" />
              </div>

              {/* Orbit dots */}
              {['#f5c842', '#3b82f6', '#f97316', '#ec4899'].map((color, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-full border-2"
                  style={{
                    borderColor: color,
                    top: `${50 + 44 * Math.sin((i / 4) * 2 * Math.PI)}%`,
                    left: `${50 + 44 * Math.cos((i / 4) * 2 * Math.PI)}%`,
                    transform: 'translate(-50%,-50%)',
                    boxShadow: `0 0 8px ${color}60`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right features */}
          <div className="space-y-5">
            {securityFeatures.slice(3).map((feat, i) => (
              <div
                key={feat.title}
                className="glass rounded-2xl p-6 border border-white/6 card-hover-lift"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 ${feat.iconBg} rounded-xl flex items-center justify-center shrink-0 mt-0.5`}>
                    <feat.icon size={18} className={feat.color} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm mb-1.5">{feat.title}</h3>
                    <p className="text-[#666] text-xs leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="text-center">
          <p className="text-[#555] text-sm mb-5 uppercase tracking-widest">Certified & Compliant</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {certifications.map((cert) => (
              <div key={cert} className="glass rounded-full px-5 py-2 border border-white/8 flex items-center gap-2">
                <CheckCircle size={12} className="text-[#10b981]" />
                <span className="text-[#aaa] text-xs font-semibold">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
