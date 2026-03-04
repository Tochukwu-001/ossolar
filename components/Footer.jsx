"use client";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Projects", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Residential Solar Installation",
  "Commercial Solar Solutions",
  "Inverter & Battery Systems",
  "Solar Panel Sales",
  "Maintenance & Repairs",
  "Energy Consultation",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060c17] border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />

      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-amber-500/4 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="4" fill="white" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div className="font-black text-white">OS. <span className="text-amber-400">Solar</span></div>
                <div className="text-[10px] text-white/40 tracking-widest uppercase">Nigeria Limited</div>
              </div>
            </div>

            <p className="text-white/40 text-sm leading-relaxed mb-5">
              Abuja's trusted solar energy installation company. Quality products, expert installation, unbeatable service — since day one.
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2 text-white/40">
                <span className="mt-0.5">📍</span>
                <span>Building Materials Section, beside Taj Bank Central Market, Kubwa, FCT</span>
              </div>
              <div className="flex items-center gap-2 text-white/40">
                <span>🕐</span>
                <span>Open Daily · Closes 7:00 PM</span>
              </div>
              <a href="tel:08035915516" className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors">
                <span>📞</span>
                <span>0803 591 5516</span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/40 hover:text-amber-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-amber-400/40 group-hover:bg-amber-400 transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-widest mb-5">Our Services</h4>
            <ul className="space-y-2.5">
              {services.map((svc) => (
                <li key={svc}>
                  <a
                    href="#services"
                    className="text-white/40 hover:text-amber-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-amber-400/40 group-hover:bg-amber-400 transition-colors" />
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA column */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-widest mb-5">Get In Touch</h4>
            <p className="text-white/40 text-sm mb-5">
              Ready to go solar? Contact us today for a free site assessment and custom quote.
            </p>

            <a
              href="#contact"
              className="block text-center px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold text-sm hover:shadow-lg hover:shadow-amber-500/30 hover:scale-105 transition-all duration-300 mb-3"
            >
              Free Consultation
            </a>
            <a
              href="tel:08035915516"
              className="block text-center px-5 py-3 rounded-xl border border-amber-400/30 text-amber-400 font-bold text-sm hover:bg-amber-400/10 transition-all"
            >
              📞 Call Now
            </a>

            <div className="mt-6 p-3 rounded-xl bg-amber-400/8 border border-amber-400/15 text-center">
              <div className="text-amber-400 font-black text-xl">4.5★</div>
              <div className="text-white/40 text-xs">Google Rating</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs text-center sm:text-left">
            © {year} OS. Solar Nigeria Limited. All rights reserved. · Solar Installation in Abuja · Solar Company in Kubwa · Solar Energy Nigeria
          </p>
          <div className="flex items-center gap-1 text-white/20 text-xs">
            <span>Made with</span>
            <span className="text-amber-400">☀️</span>
            <span>in Nigeria</span>
          </div>
        </div>
      </div>
    </footer>
  );
}