"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface SubHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  breadcrumb?: { name: string; href: string }[];
}

export default function SubHero({
  title,
  subtitle,
  backgroundImage = "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1800&auto=format&fit=crop",
  breadcrumb = [],
}: SubHeroProps) {
  return (
    <section className="relative h-[60vh] min-h-[450px] flex flex-col items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(160deg, rgba(0,30,8,0.9) 0%, rgba(0,78,15,0.7) 50%, rgba(10,13,10,0.95) 100%), url('${backgroundImage}')`,
        }}
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-[1] bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:60px_60px]" />

      <div className="relative z-[2] text-center px-6 max-w-[900px] mt-20">
        {/* Breadcrumb */}
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.1 }}
           className="flex items-center justify-center gap-2 mb-6"
        >
          <Link href="/" className="text-[10px] tracking-[0.2em] uppercase text-white/50 hover:text-brand-gold transition-colors">
            Home
          </Link>
          {breadcrumb.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-[10px] text-white/20">/</span>
              <Link
                href={item.href}
                className="text-[10px] tracking-[0.2em] uppercase text-white/50 hover:text-brand-gold transition-colors"
                style={{ color: index === breadcrumb.length - 1 ? "var(--color-brand-gold)" : "" }}
              >
                {item.name}
              </Link>
            </div>
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-serif text-[clamp(36px,5vw,68px)] font-light leading-[1.1] text-white mb-6"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-sm font-light tracking-[0.1em] text-white/60 mb-8 max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-gold/30"
      />
    </section>
  );
}
