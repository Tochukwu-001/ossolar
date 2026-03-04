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

function Counter({ target, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) setStarted(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return;
    let s = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => { s = Math.min(s + step, target); setCount(Math.floor(s)); if (s >= target) clearInterval(t); }, 16);
    return () => clearInterval(t);
  }, [started, target, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { target: 500, suffix: "+", label: "Installations" },
  { target: 4,   suffix: ".5★", label: "Google Rating" },
  { target: 100, suffix: "%", label: "Satisfaction" },
  { target: 7,   suffix: "+", label: "Years Active" },
];

const reasons = [
  { icon: "🔋", title: "High-Quality Components",         desc: "Only certified Grade-A solar panels, inverters, and batteries from globally recognised manufacturers." },
  { icon: "👷", title: "Certified Installation Experts",   desc: "Our trained, certified engineers follow international best practices on every single project." },
  { icon: "💰", title: "Affordable & Transparent Pricing", desc: "Competitive pricing with no hidden fees. Flexible payment options to suit every budget." },
  { icon: "⚡", title: "Fast Project Delivery",            desc: "From site survey to full installation — delivered on time, without cutting corners." },
  { icon: "⭐", title: "Excellent Customer Reviews",       desc: "Our 4.5-star Google rating reflects the consistent trust our clients place in us." },
  { icon: "📍", title: "Conveniently Located in Kubwa",    desc: "Based beside Taj Bank Central Market, Kubwa — easily accessible and serving all of Abuja." },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section id="why-us" className="py-28 bg-stone-50">
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-5">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4 text-gray-900">
            The{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">OS. Solar</span>{" "}
            Difference
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            We don't just install solar panels — we deliver complete energy solutions backed by expertise and integrity.
          </p>
        </div>

        {/* Stats banner */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {stats.map((s) => (
            <div key={s.label} className="text-center p-6 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-400/30">
              <div className="text-4xl font-black text-white mb-1"><Counter target={s.target} suffix={s.suffix} /></div>
              <div className="text-white/80 text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Reasons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <div key={r.title}
              className={`group flex gap-4 p-6 rounded-2xl border border-gray-100 bg-white hover:border-amber-200 hover:shadow-lg hover:shadow-amber-900/8 transition-all duration-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${300 + i * 80}ms` }}>
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-2xl group-hover:bg-amber-100 group-hover:border-amber-200 transition-colors">
                {r.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1.5 group-hover:text-amber-600 transition-colors">{r.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}