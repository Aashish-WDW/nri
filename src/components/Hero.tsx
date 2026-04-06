"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { BackgroundBeams } from "./ui/background-beams";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1.05, 1.2]);

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden bg-brand-green-dark">
      <BackgroundBeams className="opacity-[0.04]" />
      {/* Background with Parallax and Scale */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-100 linear"
          style={{
            backgroundImage: `linear-gradient(160deg, rgba(0,30,8,0.92) 0%, rgba(0,78,15,0.7) 50%, rgba(0,20,5,0.95) 100%), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')`,
          }}
        />
      </motion.div>

      {/* Grainy Texture Overlay */}
      <div className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Old Grid Architecture (Reverted & Animated) */}
      <motion.div 
        animate={{ backgroundPositionY: ["0px", "-100px"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-[2] bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:100px_100px] pointer-events-none" 
      />
      
      <div className="absolute inset-0 z-[3] pointer-events-none">
         {/* Ornamental marks removed for cleaner look */}
      </div>

      <motion.div 
        style={{ opacity }}
        className="relative z-[3] text-center px-6 max-w-[1000px]"
      >
        <div className="overflow-hidden mb-6">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10px] font-bold tracking-[0.5em] uppercase text-brand-gold inline-flex items-center gap-4"
          >
            <span className="w-8 h-[1px] bg-brand-gold/30"></span>
            Bangalore · Pan India · Est. 2010
            <span className="w-8 h-[1px] bg-brand-gold/30"></span>
          </motion.div>
        </div>
        
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(48px,8vw,96px)] font-light leading-[1.1] text-white"
          >
            Building the <br />
            <span className="italic relative inline-block">
               <span className="relative z-10 text-brand-gold-light">Future</span>
               <motion.span 
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 transition={{ duration: 1, delay: 2.2 }}
                 className="absolute bottom-[10%] left-0 h-[2px] bg-brand-gold/40"
               />
            </span> of India.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="text-lg font-light tracking-[0.05em] text-white/60 mb-14 max-w-2xl mx-auto leading-relaxed"
        >
          An integrated EPC and Procurement powerhouse delivering high-stakes infrastructure with clinical precision and uncompromising integrity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="flex flex-wrap gap-6 justify-center"
        >
          <Link
            href="/contact"
            className="group relative overflow-hidden bg-brand-gold text-white px-12 py-5 transition-all hover:bg-brand-gold-light"
          >
            <span className="relative z-10 text-[11px] font-bold tracking-[0.2em] uppercase">Start a Project</span>
            <motion.div 
              className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
            />
          </Link>
          <Link
            href="/projects"
            className="group px-12 py-5 border border-white/20 text-white transition-all hover:border-white hover:bg-white/5"
          >
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase">Explore Portal</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3 }}
        className="absolute bottom-10 left-10 hidden lg:flex flex-col items-center gap-4"
      >
        <span className="vertical-text text-[9px] tracking-[0.4em] uppercase text-white/30 mb-2">Scroll to Discover</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/20 to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-brand-gold"
          />
        </div>
      </motion.div>
      
      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </section>
  );
}
