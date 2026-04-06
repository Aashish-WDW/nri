"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform, animate } from "framer-motion";
import { CheckCircle2, Map, Users, CalendarDays } from "lucide-react";

import { NumberTicker } from "./ui/number-ticker";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  return (
    <span className="font-serif text-[clamp(44px,5vw,64px)] font-light text-white leading-none tracking-tight">
      <NumberTicker value={value} />
      <span className="text-brand-gold ml-1">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const stats = [
    { label: "Completed", value: 240, suffix: "+", icon: CheckCircle2, sub: "Projects Delivered" },
    { label: "Presence", value: 18, suffix: "+", icon: Map, sub: "States Covered" },
    { label: "Suppliers", value: 500, suffix: "+", icon: Users, sub: "Verified Partners" },
    { label: "Established", value: 14, suffix: "+", icon: CalendarDays, sub: "Years of Trust" },
  ];

  return (
    <section id="stats" className="bg-[#0a0a0a] relative overflow-hidden selection:bg-brand-gold selection:text-brand-green-dark">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 relative z-10">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative py-8 lg:py-12 px-10 lg:px-16 text-center lg:text-left border-r border-b lg:border-b-0 border-white/10 last:border-r-0 hover:bg-white/[0.02] transition-colors overflow-hidden"
          >
            {/* Ornamental technical labels removed */}
            
            {/* Animated Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold/0 via-brand-gold/0 to-brand-gold/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="flex flex-col lg:items-start items-center relative z-10">
              <stat.icon size={22} className="text-brand-gold/40 mb-8 group-hover:text-brand-gold transition-colors duration-500" />
              <Counter value={stat.value} suffix={stat.suffix} />
              <div className="mt-6">
                 <div className="text-[12px] font-bold tracking-[0.3em] uppercase text-white/80 mb-1">
                   {stat.label}
                 </div>
                 <div className="text-[10px] tracking-[0.2em] uppercase text-white/30 group-hover:text-white/50 transition-colors">
                   {stat.sub}
                 </div>
              </div>
            </div>

            {/* Corner marks removed for cleaner look */}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
