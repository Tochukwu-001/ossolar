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

const projects = [
  { id: 1, title: "Residential Rooftop System", location: "Kubwa, Abuja",      kw: "5kW",  bg: "from-amber-100 to-orange-50",  emoji: "🏠" },
  { id: 2, title: "Commercial Installation",    location: "Wuse II, Abuja",     kw: "30kW", bg: "from-sky-100 to-blue-50",       emoji: "🏢" },
  { id: 3, title: "Off-Grid Farm System",       location: "Bwari, FCT",         kw: "10kW", bg: "from-emerald-100 to-green-50",  emoji: "🌾" },
  { id: 4, title: "School Solar Project",       location: "Gwagwalada, FCT",    kw: "15kW", bg: "from-violet-100 to-purple-50",  emoji: "🏫" },
  { id: 5, title: "Apartment Block System",     location: "Maitama, Abuja",     kw: "25kW", bg: "from-rose-100 to-pink-50",      emoji: "🏗️" },
  { id: 6, title: "Hospital Backup Power",      location: "Garki, Abuja",       kw: "40kW", bg: "from-teal-100 to-cyan-50",      emoji: "🏥" },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="gallery" className="py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-5">
            Our Projects
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4 text-gray-900">
            Solar Installations{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Across Abuja</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            From small rooftop systems to large commercial arrays — every project completed with precision and care.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <div key={p.id}
              onClick={() => setLightbox(p)}
              className={`group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer border border-gray-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-400/20 transition-all duration-400 hover:-translate-y-1.5
                ${inView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
              style={{ transitionDelay: `${i * 70}ms` }}>

              <div className={`absolute inset-0 bg-gradient-to-br ${p.bg}`} />

              {/* Panel grid overlay */}
              <div className="absolute inset-0 opacity-15"
                style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 22px,#f59e0b 22px,#f59e0b 23px),repeating-linear-gradient(90deg,transparent,transparent 22px,#f59e0b 22px,#f59e0b 23px)" }} />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`text-7xl transition-all duration-500 ${i % 2 === 0 ? "opacity-25" : "opacity-20"} group-hover:opacity-40 group-hover:scale-110`}>
                  {p.emoji}
                </div>
              </div>

              {/* Bottom info — slides up on hover */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-2 py-0.5 rounded-full bg-amber-400/90 text-black text-[10px] font-bold mb-1.5">
                  {p.kw} System
                </span>
                <h3 className="font-bold text-white text-base leading-tight">{p.title}</h3>
                <p className="text-white/70 text-xs mt-0.5">{p.location}</p>
              </div>

              {/* Expand icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-md">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#92400e" strokeWidth="2.5">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setLightbox(null)}>
          <div className="relative w-full max-w-2xl rounded-3xl overflow-hidden border border-amber-200 shadow-2xl bg-white"
            onClick={(e) => e.stopPropagation()}>
            <div className={`aspect-[16/9] bg-gradient-to-br ${lightbox.bg} flex items-center justify-center relative`}>
              <div className="absolute inset-0 opacity-20"
                style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 28px,#f59e0b 28px,#f59e0b 29px),repeating-linear-gradient(90deg,transparent,transparent 28px,#f59e0b 28px,#f59e0b 29px)" }} />
              <div className="text-9xl opacity-30">{lightbox.emoji}</div>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-gray-900">{lightbox.title}</h3>
                <p className="text-gray-400 text-sm mt-0.5">{lightbox.location} · {lightbox.kw} System</p>
              </div>
              <span className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 font-bold text-sm">
                {lightbox.kw}
              </span>
            </div>
            <button onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 shadow flex items-center justify-center text-gray-600 hover:text-gray-900 transition-colors font-bold text-sm">
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}