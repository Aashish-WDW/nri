"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DraftingGrid, CornerMark, TechnicalLabel } from "./Ornamental";

export default function CTA() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Subtle parallax for the background watermark
  const nriY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section 
      id="cta" 
      ref={containerRef}
      className="py-24 md:py-40 bg-brand-green-dark overflow-hidden relative selection:bg-brand-gold selection:text-white"
    >
      {/* Architectural Background Grid */}
      <DraftingGrid opacity={0.03} size={80} />
      
      {/* Parallax NRI Watermark */}
      <motion.div 
        style={{ y: nriY }}
        className="absolute left-[-20px] top-1/2 -translate-y-1/2 font-serif text-[clamp(150px,25vw,400px)] font-light italic text-white/[0.04] leading-none pointer-events-none select-none z-0"
      >
        NRI
      </motion.div>

      {/* Ornamental Marks */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-40">
        <CornerMark position="top-left" className="m-8" />
        <CornerMark position="bottom-right" className="m-8" />
        <TechnicalLabel text="AUTH-INFRA / 2026" className="top-12 left-24" />
        <TechnicalLabel text="SEC-CTA / L-04" className="bottom-12 right-24" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-16 text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
           viewport={{ once: true }}
        >
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 0.8, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-[10px] font-bold tracking-[0.5em] uppercase text-brand-gold mb-8"
          >
             Ready to Begin
          </motion.span>
          
          <h2 className="font-serif text-[clamp(42px,6vw,84px)] font-light leading-[1.1] text-white mb-8">
            Let&apos;s Build Something <br />
            <span className="italic text-brand-gold-light">That Lasts.</span>
          </h2>
          
          <p className="text-[16px] md:text-lg text-white/50 mb-14 tracking-wide max-w-2xl mx-auto font-light leading-relaxed">
            Infrastructure at scale. Procurement at precision. <br className="hidden md:block" />
            Delivered with absolute transparency and technical integrity.
          </p>
          
          <div className="flex flex-col items-center gap-6">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-4 bg-white text-brand-green-dark text-[12px] font-bold tracking-[0.3em] uppercase px-14 py-6 transition-all hover:bg-brand-cream hover:-translate-y-1 no-underline overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                Request a Quote
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div 
                className="absolute inset-0 bg-brand-gold opacity-0 group-hover:opacity-10 transition-opacity duration-500"
              />
            </Link>
            
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 0.3 }}
               transition={{ delay: 0.5 }}
               className="flex items-center gap-4 mt-4"
            >
               <div className="w-12 h-[1px] bg-white"></div>
               <span className="text-[9px] font-mono tracking-[0.4em] uppercase text-white">Project Protocol 1.0</span>
               <div className="w-12 h-[1px] bg-white"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
