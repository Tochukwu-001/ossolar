"use client";
import { useEffect, useRef, useState } from "react";

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section className="py-28 px-5 sm:px-8 bg-white">
      <div ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-400 via-orange-400 to-orange-500 p-12 sm:p-16 shadow-2xl shadow-amber-400/40 text-center">

          {/* Corner accents */}
          <div className="absolute top-5 left-5 w-8 h-8 border-t-2 border-l-2 border-white/40 rounded-tl-xl" />
          <div className="absolute top-5 right-5 w-8 h-8 border-t-2 border-r-2 border-white/40 rounded-tr-xl" />
          <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-white/40 rounded-bl-xl" />
          <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-white/40 rounded-br-xl" />

          {/* Dot grid overlay */}
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

          <div className="relative">
            <div className="text-6xl mb-6">☀️</div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 text-white leading-tight">
              Ready to Switch<br />to Solar?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Join hundreds of homes and businesses across Abuja that trust OS. Solar Nigeria Limited for reliable, affordable, and professional solar installations.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact"
                className="group w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-amber-600 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                Get a Free Quote Today
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="tel:08035915516"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl border-2 border-white/50 text-white font-bold text-lg hover:bg-white/15 transition-all duration-300 flex items-center justify-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
                </svg>
                0803 591 5516
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8 border-t border-white/25">
              {["✅ Free Site Survey", "⚡ Fast Installation", "🔒 Quality Guarantee", "📞 24/7 Support"].map((item) => (
                <span key={item} className="text-white/70 text-sm">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}