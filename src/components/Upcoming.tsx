"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Layers, Briefcase } from "lucide-react";
import { DraftingGrid, CornerMark, TechnicalLabel } from "./Ornamental";

export default function Upcoming() {
  const upcoming = [
    {
      num: "01",
      tag: "Residential / Eco-Living",
      date: "Launch Soon",
      title: "Swaminarayan Eco Township – Bellary",
      banner: "/upcoming-township.png",
      text: "A 110-acre visionary blend of education and eco-living. Featuring a 10-acre Swaminarayan School, 60ft main roads, and premium residential plots with concealed infrastructure near Jindal Factory.",
      badge: "Bhoomi Pooja Soon",
      icon: MapPin,
      highlights: [
        "100-acre residential plotted layout",
        "10-acre Swaminarayan School campus",
        "60 ft main roads with elegant arches",
        "10% lush green zones and parks",
        "Concealed water, power, and drainage"
      ]
    },
  ];

  return (
    <section id="upcoming" className="py-16 lg:py-48 bg-white overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-10">
           <div className="max-w-2xl relative">
              <TechnicalLabel text="SCH-101 / PLAN" className="-top-8 left-0" />
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="block text-[11px] font-bold tracking-[0.5em] uppercase text-brand-gold mb-8"
              >
                The Future Pipeline
              </motion.span>
              <h2 className="font-serif text-[clamp(44px,5vw,72px)] font-light text-brand-green-dark leading-[1] mb-0">
                Strategic <em className="italic text-brand-green-light font-normal text-brand-gold-light">Expansion.</em>
              </h2>
           </div>
           <div className="hidden lg:block relative">
              <TechnicalLabel text="UNIT-F01" className="-top-8 right-0" />
              <div className="text-[12px] tracking-[0.3em] font-bold uppercase text-brand-green-dark/40 flex items-center gap-4">
                 <span className="w-12 h-[1px] bg-brand-gold/30" />
                 Pipeline 2025-2026
              </div>
           </div>
        </div>

        <div className="flex flex-col gap-16">
          {upcoming.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col bg-white/40 backdrop-blur-sm border border-brand-green-dark/[0.03] hover:border-brand-gold/20 transition-all duration-500 overflow-hidden"
            >
              {/* Image Banner */}
              {item.banner && (
                <div className="relative w-full aspect-[21/9] overflow-hidden border-b border-brand-green-dark/10">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${item.banner}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-40" />
                </div>
              )}

              <div className="flex flex-col md:flex-row gap-10 items-start relative px-8 py-10">
                <div className="relative shrink-0">
                  <span className="font-serif text-[80px] font-light text-brand-gold/10 leading-none block group-hover:text-brand-gold/20 transition-colors">
                    {item.num}
                  </span>
                  <item.icon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-gold group-hover:scale-110 transition-transform duration-500" size={32} />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <span className="px-3 py-1 bg-brand-gold/10 text-brand-gold text-[10px] font-bold tracking-widest uppercase">
                      {item.tag}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest flex items-center gap-2">
                      <div className="w-1 h-1 bg-brand-gold rounded-full" />
                      {item.date}
                    </span>
                    {item.badge && (
                      <span className="px-3 py-1 border border-brand-gold/20 text-brand-gold text-[10px] font-bold tracking-widest uppercase">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-3xl text-brand-green-dark mb-4 group-hover:text-brand-gold transition-colors duration-500">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-gray-500 mb-8 max-w-2xl font-light">
                    {item.text}
                  </p>

                  {item.highlights && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
                      {item.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-3 text-[12px] font-medium tracking-wide text-brand-green-dark uppercase">
                          <div className="w-1.5 h-1.5 bg-brand-gold" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-8">
                     <button className="flex items-center gap-4 group/btn">
                       <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-green-dark">Enquire</span>
                       <div className="w-8 h-[1px] bg-brand-gold group-hover/btn:w-12 transition-all duration-300" />
                     </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
