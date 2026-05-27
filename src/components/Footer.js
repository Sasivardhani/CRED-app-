import { MessageCircle, Camera, Users, PlayCircle, ArrowRight, Mail } from 'lucide-react';

const footerLinks = {
  Company: ['About Us', 'Careers', 'Press', 'Blog', 'Contact'],
  Products: ['Credit Card Bills', 'CRED UPI', 'CRED Coins', 'Credit Score', 'CRED Store'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Grievance Policy', 'Refund Policy'],
  Support: ['Help Center', 'FAQs', 'Community', 'Security Tips', 'Status Page'],
};

const socialLinks = [
  { icon: MessageCircle, label: 'Twitter', href: 'https://twitter.com' },
  { icon: Camera, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Users, label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { icon: PlayCircle, label: 'YouTube', href: 'https://www.youtube.com' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/6 overflow-hidden">
      {/* Top gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(245,200,66,0.04) 0%, transparent 70%)' }} />

      {/* Newsletter section */}
      <div className="relative border-b border-white/6">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-[clamp(1.5rem,3vw,2.5rem)] font-black text-white mb-3">
                Stay in the loop.<br />
                <span className="text-gradient-gold">Stay exclusive.</span>
              </h3>
              <p className="text-[#666] text-base">
                Get updates on new features, exclusive offers, and financial tips — straight to your inbox.
              </p>
            </div>
            <div className="flex gap-3">
              <div className="flex-1 flex items-center gap-3 glass rounded-sm border border-white/8 px-4 py-3">
                <Mail size={16} className="text-[#555] shrink-0" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent text-white text-sm flex-1 outline-none placeholder-[#444]"
                />
              </div>
              <button className="bg-[#f5c842] text-black font-bold text-sm px-5 py-3 rounded-sm neopop-btn uppercase tracking-wide flex items-center gap-2 whitespace-nowrap">
                Subscribe
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-[#f5c842] rounded-sm flex items-center justify-center">
                <span className="text-black font-black text-lg">C</span>
              </div>
              <span className="text-white font-black text-xl tracking-widest uppercase">CRED</span>
            </a>
            <p className="text-[#555] text-sm leading-relaxed mb-6 max-w-xs">
              India's most rewarding credit card payment platform. Built for the creditworthy few.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 glass rounded-lg border border-white/8 flex items-center justify-center hover:border-white/16 hover:bg-white/5 transition-all group"
                >
                  <Icon size={14} className="text-[#666] group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-5">{heading}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="/"
                      className="text-[#555] text-sm hover:text-[#aaa] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App download */}
        <div className="border-t border-white/6 pt-10 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-[#555] text-sm mb-3 uppercase tracking-widest">Download the app</p>
              <div className="flex flex-wrap gap-3">
                {[
                  { store: 'App Store', sub: 'Download on the', logo: '🍎', href: 'https://www.apple.com/app-store/' },
                  { store: 'Play Store', sub: 'Get it on', logo: '▶', href: 'https://play.google.com/store' },
                ].map((app) => (
                  <a
                    key={app.store}
                    href={app.href}
                    className="glass border border-white/8 rounded-xl px-5 py-3 flex items-center gap-3 hover:border-white/16 transition-all group"
                  >
                    <span className="text-lg">{app.logo}</span>
                    <div>
                      <div className="text-[#555] text-xs">{app.sub}</div>
                      <div className="text-white text-sm font-semibold group-hover:text-[#f5c842] transition-colors">{app.store}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-3">
              {['RBI Regulated', 'PCI DSS', 'ISO 27001'].map((cert) => (
                <div key={cert} className="glass rounded-full px-4 py-1.5 border border-white/8">
                  <span className="text-[#666] text-xs font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#444] text-xs">
            &copy; {new Date().getFullYear()} Dreamplug Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-[#444] text-xs">All systems operational</span>
          </div>
          <p className="text-[#333] text-xs">
            CRED is not a bank. Payments are processed by partner banks.
          </p>
        </div>
      </div>
    </footer>
  );
}
