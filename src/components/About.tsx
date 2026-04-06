"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Award, Users2, Building2, MapPin } from "lucide-react";

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const features = [
    { title: "Scale", text: "Active in 18+ Tier-1 & Tier-2 cities", icon: MapPin },
    { title: "Network", text: "500+ verified industrial suppliers", icon: Users2 },
    { title: "Quality", text: "ISO 9001:2015 Tier-1 standards", icon: Award },
    { title: "Execution", text: "Integrated EPC project delivery", icon: Building2 },
  ];

  return (
    <section id="about" ref={containerRef} className="py-16 lg:py-48 bg-white overflow-hidden relative">
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          
          {/* Parallax Image Composition */}
          <div className="relative">
            <motion.div
              style={{ y: y1 }}
              className="relative z-10 w-[85%] aspect-[4/5] overflow-hidden"
            >
              <div 
                className="w-full h-full bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-1000"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19480c5?w=1200&auto=format&fit=crop')`,
                }}
              />
            </motion.div>
            
            <motion.div
              style={{ y: y2 }}
              className="absolute -bottom-20 -right-4 md:right-0 w-[55%] aspect-[1/1.2] z-20 overflow-hidden border-[15px] border-white shadow-2xl"
            >
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1503387762-592dea58ef4e?w=800&auto=format&fit=crop')`,
                }}
              />
            </motion.div>

            {/* Floating Experience Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 12, delay: 0.5 }}
              className="absolute top-20 -left-10 z-[30] w-32 h-32 bg-brand-gold flex flex-col items-center justify-center text-white shadow-2xl rounded-sm"
            >
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-80 mb-1 font-bold">Since</span>
              <span className="font-serif text-4xl font-light">2010</span>
            </motion.div>
          </div>

          {/* Content Side */}
          <div className="relative pt-20 lg:pt-0">
            <div className="absolute -top-10 -left-10 text-[180px] font-serif italic text-gray-50 leading-none pointer-events-none select-none z-0">
              Heritage
            </div>
            
            <div className="relative z-10">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="block text-[11px] font-bold tracking-[0.5em] uppercase text-brand-gold mb-8"
              >
                The NRI INFRA Mission
              </motion.span>
              
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="font-serif text-[clamp(44px,6vw,78px)] font-light leading-[1] text-brand-green-dark mb-10"
              >
                Engineering <em className="italic text-brand-green-light font-normal text-brand-gold-light">Trust</em> <br />
                at Industrial Scale.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-lg text-gray-500 leading-relaxed font-light mb-12 max-w-xl"
              >
                We don&apos;t just procure materials; we engineer supply chains. We don&apos;t just build projects; we define skylines. NRI INFRA is India&apos;s answer to integrated, accountable infrastructure development.
              </motion.p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {features.map((feat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="flex items-center gap-4 mb-4">
                       <div className="relative">
                          <span className="p-3 bg-brand-green-dark/5 text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-all duration-500 block">
                             <feat.icon size={18} />
                          </span>
                       </div>
                       <h4 className="text-[12px] font-bold tracking-[0.2em] uppercase text-brand-green-dark">
                          {feat.title}
                       </h4>
                    </div>
                    <p className="text-[14px] text-gray-400 font-light leading-relaxed">
                       {feat.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                viewport={{ once: true }}
                className="mt-16 pt-12 border-t border-gray-100 flex items-center gap-10"
              >
                 <div className="flex flex-col">
                    <span className="text-3xl font-serif text-brand-green-dark leading-none mb-2">₹500Cr+</span>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-bold">Portfolio Managed</span>
                 </div>
                 <div className="w-[1px] h-10 bg-gray-100" />
                 <div className="flex flex-col">
                    <span className="text-3xl font-serif text-brand-green-dark leading-none mb-2">14+</span>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-bold">Years of Trust</span>
                 </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
