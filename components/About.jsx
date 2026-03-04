"use client";
import { useEffect, useRef, useState } from "react";

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

const pillars = [
  { icon: "🏆", title: "Premium Quality", desc: "We source only top-tier solar components from certified manufacturers." },
  { icon: "⚡", title: "Expert Installation", desc: "Our certified technicians ensure safe, efficient, and code-compliant setups." },
  { icon: "🔧", title: "After-Sales Support", desc: "Ongoing maintenance and monitoring so your system performs optimally." },
  { icon: "❤️", title: "Customer First", desc: "4.5-star Google rating earned through honest service and consistent results." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section id="about" className="py-28 bg-stone-50">
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Visual card */}
          <div className={`transition-all duration-1000 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>
            <div className="relative">
              <div className="rounded-3xl bg-white border border-amber-100 shadow-2xl shadow-amber-900/10 p-8">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 border border-amber-100 flex items-center justify-center relative overflow-hidden">
                  {/* decorative grid */}
                  <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 28px,#f59e0b 28px,#f59e0b 29px),repeating-linear-gradient(90deg,transparent,transparent 28px,#f59e0b 28px,#f59e0b 29px)" }} />
                  <div className="relative text-center z-10">
                    <div className="text-8xl mb-3">☀️</div>
                    <div className="text-gray-500 text-sm font-medium">OS. Solar Nigeria Limited</div>
                    <div className="text-amber-600 font-bold mt-1">Kubwa, Abuja</div>
                  </div>
                  <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-amber-400 rounded-tl-lg" />
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-amber-400 rounded-br-lg" />
                </div>

                <div className="flex items-center gap-3 mt-6">
                  {[
                    { v: "4.5★", l: "Google Rating", accent: true },
                    { v: "500+", l: "Projects Done", accent: false },
                    { v: "7+",   l: "Years Active",  accent: false },
                  ].map((s) => (
                    <div key={s.l} className={`flex-1 text-center p-3 rounded-xl border ${s.accent ? "bg-amber-50 border-amber-200" : "bg-gray-50 border-gray-100"}`}>
                      <div className={`text-xl font-black ${s.accent ? "text-amber-500" : "text-gray-800"}`}>{s.v}</div>
                      <div className="text-[11px] text-gray-400 mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* floating badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-2xl px-4 py-3 shadow-xl shadow-amber-400/30 font-bold text-sm">
                <div className="text-[10px] text-white/75 uppercase tracking-wide">Trusted in</div>
                <div>Abuja & Beyond</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className={`transition-all duration-1000 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-5">
              About Us
            </span>
            <h2 className="text-4xl sm:text-5xl font-black leading-tight mb-6 text-gray-900">
              Abuja's{" "}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Solar Energy</span>{" "}
              Specialists
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-4">
              OS. Solar Nigeria Limited is a premier solar energy company based in Kubwa, FCT, dedicated to delivering world-class solar solutions to homes and businesses across Nigeria.
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              From our base beside Taj Bank Central Market in Kubwa, we've built a reputation for quality installations, honest pricing, and outstanding after-sales service — earning us a proud{" "}
              <span className="text-amber-600 font-semibold">4.5-star Google rating</span>{" "}
              from our satisfied customers.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {pillars.map((p, i) => (
                <div key={p.title}
                  className={`group p-5 rounded-2xl border border-gray-100 bg-white hover:border-amber-200 hover:shadow-lg hover:shadow-amber-900/8 transition-all duration-300 cursor-default ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}>
                  <div className="text-2xl mb-3">{p.icon}</div>
                  <div className="font-bold text-gray-800 mb-1 group-hover:text-amber-600 transition-colors">{p.title}</div>
                  <div className="text-sm text-gray-400 leading-relaxed">{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}