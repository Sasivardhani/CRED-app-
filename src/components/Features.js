import { CreditCard, Trophy, TrendingUp, Zap, Coins, Gift, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: CreditCard,
    title: 'Credit Card Bill Pay',
    desc: 'Pay all your credit card bills from a single platform. Never miss a due date again.',
    tag: 'Most Popular',
    tagColor: 'bg-[#f5c84220] text-[#f5c842]',
    iconColor: 'text-[#f5c842]',
    iconBg: 'bg-[#f5c84210]',
    accent: '#f5c842',
    size: 'lg:col-span-2',
    metric: '₹47,000 Cr+',
    metricLabel: 'Bills Paid',
  },
  {
    icon: Trophy,
    title: 'CRED Rewards',
    desc: 'Earn CRED coins on every payment. Redeem for exclusive deals, flights, hotels, and luxury products.',
    tag: 'Exclusive',
    tagColor: 'bg-[#f9731620] text-[#f97316]',
    iconColor: 'text-[#f97316]',
    iconBg: 'bg-[#f9731610]',
    accent: '#f97316',
    size: '',
    metric: '1000+',
    metricLabel: 'Brand Partners',
  },
  {
    icon: TrendingUp,
    title: 'Credit Score',
    desc: 'Track your credit score for free. Get personalized tips to improve and maintain a healthy score.',
    tag: 'Free',
    tagColor: 'bg-[#10b98120] text-[#10b981]',
    iconColor: 'text-[#10b981]',
    iconBg: 'bg-[#10b98110]',
    accent: '#10b981',
    size: '',
    metric: '800+',
    metricLabel: 'Avg. Member Score',
  },
  {
    icon: Zap,
    title: 'UPI Payments',
    desc: 'Lightning-fast UPI transfers with rewards. Send money, pay merchants, split bills instantly.',
    tag: 'New',
    tagColor: 'bg-[#3b82f620] text-[#3b82f6]',
    iconColor: 'text-[#3b82f6]',
    iconBg: 'bg-[#3b82f610]',
    accent: '#3b82f6',
    size: '',
    metric: '0.2s',
    metricLabel: 'Avg. Transfer Time',
  },
  {
    icon: Coins,
    title: 'CRED Coins',
    desc: 'A premium currency that grows with every interaction. Use coins to unlock hidden rewards and VIP access.',
    tag: 'Premium',
    tagColor: 'bg-[#f5c84220] text-[#f5c842]',
    iconColor: 'text-[#f5c842]',
    iconBg: 'bg-[#f5c84210]',
    accent: '#f5c842',
    size: '',
    metric: '5Bn+',
    metricLabel: 'Coins Distributed',
  },
  {
    icon: Gift,
    title: 'Cashback & Offers',
    desc: 'Get cashback on utility bills, travel bookings, shopping, and more — exclusively for CRED members.',
    tag: 'Hot Deals',
    tagColor: 'bg-[#ec489920] text-[#ec4899]',
    iconColor: 'text-[#ec4899]',
    iconBg: 'bg-[#ec489910]',
    accent: '#ec4899',
    size: '',
    metric: '₹1,200',
    metricLabel: 'Avg. Monthly Savings',
  },
];

export default function Features() {

  return (
    <section id="features" className="relative py-28 bg-[#080808] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[900px] h-[400px]"
          style={{ background: 'radial-gradient(ellipse, rgba(245,200,66,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f5c842]" />
            <span className="text-[#aaa] text-xs font-medium tracking-widest uppercase">What We Offer</span>
          </div>
          <h2 className="stagger-1 text-[clamp(2rem,5vw,4rem)] font-black tracking-tight text-white mb-4">
            Everything you need,<br />
            <span className="text-gradient-gold">nothing you don't.</span>
          </h2>
          <p className="stagger-2 text-[#777] text-lg max-w-xl mx-auto">
            A complete financial ecosystem built around rewards and responsibility.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`${feature.size} group relative glass rounded-2xl p-7 border border-white/6 card-hover-lift overflow-hidden cursor-pointer`}
              style={{ '--accent': feature.accent }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${feature.accent}08 0%, transparent 70%)` }}
              />

              {/* Top row */}
              <div className="flex items-start justify-between mb-5 relative z-10">
                <div className={`w-11 h-11 ${feature.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon size={20} className={feature.iconColor} />
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${feature.tagColor}`}>
                  {feature.tag}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-white transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[#666] text-sm leading-relaxed mb-6">{feature.desc}</p>

                {/* Metric */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-black text-2xl" style={{ color: feature.accent }}>
                      {feature.metric}
                    </div>
                    <div className="text-[#555] text-xs mt-0.5">{feature.metricLabel}</div>
                  </div>
                  <div className="w-8 h-8 glass rounded-lg flex items-center justify-center border border-white/6 group-hover:border-white/12 transition-all group-hover:translate-x-1 duration-300">
                    <ArrowRight size={14} className="text-[#555] group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${feature.accent}, transparent)` }}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <button className="group bg-[#f5c842] text-black font-bold px-8 py-4 rounded-sm neopop-btn tracking-wide uppercase flex items-center gap-3 mx-auto">
            Explore All Features
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
