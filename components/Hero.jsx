"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4, dx: (Math.random() - 0.5) * 0.25,
      dy: -Math.random() * 0.35 - 0.1, opacity: Math.random() * 0.6 + 0.15,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,200,50,${p.opacity})`; ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

      {/* Real solar panel background via Unsplash */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1920&q=80')",
        }}
      />

      {/* Layered overlays for contrast + warm tone */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/25 via-transparent to-orange-950/35" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.5) 100%)" }} />

      {/* Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">


        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6 tracking-tight drop-shadow-2xl">
          <span className="text-white">Power Your Home</span>
          <br />
          <span className="text-white">&amp; Business with</span>
          <br />
          <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
            Reliable Solar Energy
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
          Cut your electricity bills, go green, and enjoy{" "}
          <span className="text-white font-semibold">uninterrupted power</span>{" "}
          — even during grid outages. Professional solar installations for homes and businesses across Nigeria.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#contact"
            className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold text-lg shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Request a Free Consultation</span>
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/15 transition-colors duration-300" />
          </a>
          <a
            href="tel:08035915516"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl border border-white/30 backdrop-blur-sm bg-white/10 text-white font-semibold text-lg hover:bg-white/20 hover:border-amber-300/60 transition-all duration-300"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-amber-300">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
            </svg>
            Call Now: 0803 591 5516
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { val: "500+", label: "Installations" },
            { val: "4.5★", label: "Google Rating" },
            { val: "100%", label: "Satisfaction" },
            { val: "24/7", label: "Support" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 hover:border-amber-300/50 hover:bg-white/15 transition-all group"
            >
              <div className="text-2xl font-black text-amber-300 group-hover:scale-110 transition-transform">
                {stat.val}
              </div>
              <div className="text-xs text-white/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs">
        <span className="tracking-widest uppercase text-[10px]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-amber-300/60 to-transparent animate-bounce" />
      </div>
    </section>
  );
}