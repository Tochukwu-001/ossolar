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

const serviceOptions = [
  "Residential Solar Installation",
  "Commercial Solar Solutions",
  "Inverter & Battery Systems",
  "Solar Panel Sales",
  "Maintenance & Repairs",
  "Energy Consultation",
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^[0-9+\-\s]{7,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.service) e.service = "Please select a service";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  const inputBase = "w-full border rounded-xl px-4 py-3 text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 transition-all bg-white text-sm";
  const inputOk   = `${inputBase} border-gray-200 focus:border-amber-400 focus:ring-amber-100 hover:border-amber-200`;
  const inputErr  = `${inputBase} border-red-300 focus:border-red-400 focus:ring-red-100`;

  return (
    <section id="contact" className="py-28 bg-stone-50">
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-5">
            Contact Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4 text-gray-900">
            Let's{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Get Started</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Reach out for a free consultation and site survey. We'll design the perfect solar solution for your needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">

          {/* Info */}
          <div className={`lg:col-span-2 space-y-4 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            {[
              { icon: "📍", title: "Our Location", content: "Building Materials Section, beside Taj Bank Central Market, Kubwa, 901101, FCT, Nigeria", href: null },
              { icon: "📞", title: "Phone Number", content: "0803 591 5516", href: "tel:08035915516" },
              { icon: "🕐", title: "Business Hours", content: "Open Daily · Closes at 7:00 PM", href: null },
              { icon: "⭐", title: "Google Rating", content: "4.5 Stars — Verified Customer Reviews", href: null },
            ].map((info) => (
              <div key={info.title} className="flex gap-4 p-5 rounded-2xl border border-gray-100 bg-white hover:border-amber-200 hover:shadow-md hover:shadow-amber-900/6 transition-all group">
                <div className="text-2xl mt-0.5 flex-shrink-0">{info.icon}</div>
                <div>
                  <div className="text-gray-400 text-xs uppercase tracking-widest mb-1">{info.title}</div>
                  {info.href
                    ? <a href={info.href} className="font-bold text-amber-500 hover:text-amber-600 transition-colors text-lg">{info.content}</a>
                    : <div className="text-gray-700 font-medium text-sm leading-relaxed">{info.content}</div>
                  }
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden aspect-[4/3] flex flex-col items-center justify-center gap-3 shadow-sm">
              <div className="text-4xl">📍</div>
              <div className="text-gray-400 text-sm text-center px-4">Kubwa, FCT, Nigeria</div>
              <a href="https://maps.google.com/?q=Building+Materials+Section+Taj+Bank+Central+Market+Kubwa+Abuja"
                target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 text-sm font-semibold hover:bg-amber-100 transition-colors">
                Open in Google Maps →
              </a>
            </div>
          </div>

          {/* Form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="rounded-3xl border border-gray-100 bg-white shadow-xl shadow-amber-900/8 p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-20 h-20 rounded-full bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-4xl mb-6">✅</div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3">Message Sent!</h3>
                  <p className="text-gray-400 max-w-sm">Our team will contact you within 24 hours to schedule your free consultation.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name:"", phone:"", email:"", service:"", message:"" }); }}
                    className="mt-8 px-6 py-3 rounded-xl border border-amber-200 text-amber-600 hover:bg-amber-50 transition-colors font-medium">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <h3 className="text-xl font-black text-gray-900 mb-6">Request a Free Consultation</h3>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-gray-500 text-sm mb-1.5">Full Name <span className="text-amber-500">*</span></label>
                      <input type="text" value={form.name} placeholder="Your full name"
                        onChange={(e) => { setForm({...form, name: e.target.value}); setErrors({...errors, name:""}); }}
                        className={errors.name ? inputErr : inputOk} />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    {/* Phone */}
                    <div>
                      <label className="block text-gray-500 text-sm mb-1.5">Phone Number <span className="text-amber-500">*</span></label>
                      <input type="tel" value={form.phone} placeholder="e.g. 0803 591 5516"
                        onChange={(e) => { setForm({...form, phone: e.target.value}); setErrors({...errors, phone:""}); }}
                        className={errors.phone ? inputErr : inputOk} />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-gray-500 text-sm mb-1.5">Email Address <span className="text-gray-300 text-xs">(optional)</span></label>
                    <input type="email" value={form.email} placeholder="you@example.com"
                      onChange={(e) => { setForm({...form, email: e.target.value}); setErrors({...errors, email:""}); }}
                      className={errors.email ? inputErr : inputOk} />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-gray-500 text-sm mb-1.5">Service Needed <span className="text-amber-500">*</span></label>
                    <select value={form.service}
                      onChange={(e) => { setForm({...form, service: e.target.value}); setErrors({...errors, service:""}); }}
                      className={`appearance-none ${errors.service ? inputErr : inputOk}`}>
                      <option value="" disabled>Select a service...</option>
                      {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-gray-500 text-sm mb-1.5">Message <span className="text-amber-500">*</span></label>
                    <textarea rows={4} value={form.message} placeholder="Tell us about your property and energy needs..."
                      onChange={(e) => { setForm({...form, message: e.target.value}); setErrors({...errors, message:""}); }}
                      className={`resize-none ${errors.message ? inputErr : inputOk}`} />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button type="submit" disabled={loading}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold text-lg shadow-lg shadow-amber-400/30 hover:shadow-amber-400/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    {loading ? (
                      <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                    ) : (
                      <>Send Message <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" /></svg></>
                    )}
                  </button>

                  <p className="text-gray-400 text-xs text-center">
                    Or call us directly:{" "}
                    <a href="tel:08035915516" className="text-amber-500 hover:text-amber-600 font-semibold">0803 591 5516</a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}