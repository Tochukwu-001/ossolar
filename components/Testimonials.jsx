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

const testimonials = [
  { name: "Emeka Okonkwo",   role: "Homeowner, Kubwa",           avatar: "EO", stars: 5, date: "2 months ago", color: "from-amber-400 to-orange-500",  review: "A great place for all your solar energy systems quality services. They installed a complete 5kW system in my home and the results have been outstanding. No more NEPA wahala! Very professional team." },
  { name: "Fatima Abdullahi",role: "Business Owner, Abuja",      avatar: "FA", stars: 5, date: "3 months ago", color: "from-blue-400 to-indigo-500",    review: "A very good shop for everything solar energy services. OS. Solar handled my boutique installation in Kubwa and my electricity bills dropped by 90%. Highly recommended!" },
  { name: "Chukwudi Eze",    role: "Engineer, Gwagwalada",       avatar: "CE", stars: 5, date: "1 month ago",  color: "from-emerald-400 to-teal-500",   review: "Outstanding service from start to finish. Their team did a site survey, explained everything clearly, and completed installation within 2 days. The system has been running perfectly ever since." },
  { name: "Amina Musa",      role: "Pharmacist, Bwari",          avatar: "AM", stars: 4, date: "4 months ago", color: "from-rose-400 to-pink-500",      review: "Excellent quality products and neatly done installation. My clinic now runs fully on solar and I have peace of mind. Very responsive customer service whenever I have questions." },
  { name: "Tunde Adeleke",   role: "Landlord, Kubwa",            avatar: "TA", stars: 5, date: "6 months ago", color: "from-purple-400 to-violet-500",  review: "I installed solar for all 6 apartments in my building through OS. Solar. The tenants are extremely happy and my property value has gone up. Best investment I've made." },
  { name: "Blessing Okafor", role: "Teacher, FCT",               avatar: "BO", stars: 5, date: "5 months ago", color: "from-cyan-400 to-blue-500",      review: "Very trustworthy company. They delivered exactly what they promised, on time and within budget. Would definitely recommend to everyone looking for reliable solar services." },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24"
          fill={i <= count ? "#f59e0b" : "none"}
          stroke={i <= count ? "#f59e0b" : "#d1d5db"}
          strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="py-28 bg-stone-50">
      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-5">
            Customer Reviews
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-6 text-gray-900">
            What Our{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Customers Say</span>
          </h2>
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-amber-100 shadow-sm">
            <div className="text-3xl font-black text-amber-500">4.5</div>
            <div>
              <Stars count={5} />
              <div className="text-gray-400 text-xs mt-0.5">Based on Google Reviews</div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div key={t.name}
              onMouseEnter={() => setActive(i)}
              className={`p-6 rounded-2xl border transition-all duration-400 cursor-default
                ${i === active
                  ? "border-amber-200 bg-white shadow-xl shadow-amber-400/15 -translate-y-1"
                  : "border-gray-100 bg-white shadow-sm hover:shadow-md"}
                ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${i * 80}ms` }}>

              <div className={`text-5xl font-serif leading-none mb-3 transition-colors duration-300 ${i === active ? "text-amber-300" : "text-gray-200"}`}>"</div>

              <p className="text-gray-500 text-sm leading-relaxed mb-5 italic">{t.review}</p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-gray-800 text-sm truncate">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                </div>
                <div className="flex-shrink-0 text-right">
                  <Stars count={t.stars} />
                  <div className="text-gray-300 text-[10px] mt-1">{t.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}