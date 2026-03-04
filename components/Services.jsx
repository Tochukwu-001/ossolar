"use client";
import { useEffect, useRef, useState } from "react";

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

const services = [
  { icon: "🏠", title: "Residential Solar Installation", desc: "Custom-designed solar systems for homes — sized to your energy needs and budget. Enjoy stable power and zero electricity bills.", tag: "Most Popular" },
  { icon: "🏢", title: "Commercial Solar Solutions",     desc: "Scale your business with industrial-grade solar infrastructure. Reduce overheads and power your operations 24/7.", tag: null },
  { icon: "🔋", title: "Inverter & Battery Systems",     desc: "High-capacity battery banks and inverter systems for reliable backup power, day and night.", tag: null },
  { icon: "☀️", title: "Solar Panel Sales",              desc: "Premium monocrystalline & polycrystalline panels from trusted global brands. Retail and wholesale available.", tag: null },
  { icon: "🔧", title: "Maintenance & Repairs",          desc: "Regular servicing, diagnostics, and emergency repairs to keep your solar system at peak efficiency.", tag: null },
  { icon: "💡", title: "Energy Consultation",            desc: "Our experts assess your energy needs and design the most cost-effective solution for your property.", tag: "Free" },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [hovered, setHovered] = useState(null);

  return (
    <section id="services" className="py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-5">
            Our Services
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4 text-gray-900">
            Everything Solar,{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Done Right</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            From consultation to installation to ongoing support — we're your one-stop solar partner in Nigeria.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <div key={svc.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`group relative rounded-2xl border p-7 cursor-default transition-all duration-300 overflow-hidden
                ${hovered === i
                  ? "border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 -translate-y-2 shadow-2xl shadow-amber-300/30"
                  : "border-gray-100 bg-white shadow-sm hover:shadow-lg hover:shadow-amber-900/8"}
                ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 80}ms` }}>

              {svc.tag && (
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-[10px] font-bold uppercase tracking-wide">
                  {svc.tag}
                </div>
              )}

              <div className={`text-4xl mb-5 inline-block transition-transform duration-300 ${hovered === i ? "scale-110" : ""}`}>
                {svc.icon}
              </div>
              <h3 className={`font-bold text-lg mb-3 transition-colors duration-200 ${hovered === i ? "text-amber-600" : "text-gray-800"}`}>
                {svc.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>

              <div className={`mt-5 flex items-center gap-2 text-amber-500 text-sm font-semibold transition-all duration-300 ${hovered === i ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3"}`}>
                Learn More
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-14 text-center transition-all duration-700 delay-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <a href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold text-lg shadow-xl shadow-amber-400/30 hover:shadow-amber-400/50 hover:scale-105 transition-all duration-300">
            Get a Free Quote
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}