"use client";

import { motion } from "framer-motion";
import { BentoGrid, BentoGridItem } from "./ui/bento-grid";
import { 
  ShoppingBag, 
  HardHat, 
  BarChart3, 
  Globe2, 
  ShieldCheck, 
  Building2 
} from "lucide-react";

export default function Services() {
  const items = [
    {
      title: "Strategic Procurement",
      description: "Direct-to-manufacturer sourcing for cement, steel, and specialty materials at industrial scales.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('/services/procurement.png')" }} />,
      icon: <ShoppingBag className="h-4 w-4 text-brand-gold" />,
      className: "md:col-span-2",
    },
    {
      title: "Infrastructure EPC",
      description: "End-to-end civil engineering for elevated corridors and highways.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('/services/epc.png')" }} />,
      icon: <HardHat className="h-4 w-4 text-brand-gold" />,
      className: "md:col-span-1",
    },
    {
      title: "Technical Management",
      description: "Data-driven project oversight from site clearance to final possession.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('/services/management.png')" }} />,
      icon: <BarChart3 className="h-4 w-4 text-brand-gold" />,
      className: "md:col-span-1",
    },
    {
      title: "Global Supply Chain",
      description: "Accessing international manufacturers for specialized infrastructure components.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('/services/logistics.png')" }} />,
      icon: <Globe2 className="h-4 w-4 text-brand-gold" />,
      className: "md:col-span-2",
    },
    {
      title: "Quality Assurance",
      description: "Uncompromising ISO 9001:2015 standards and rigorous testing at every stage.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('/services/qa.png')" }} />,
      icon: <ShieldCheck className="h-4 w-4 text-brand-gold" />,
      className: "md:col-span-1",
    },
    {
      title: "Turnkey Industrial",
      description: "Comprehensive leadership taking complex designs from paper to physical reality.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('/services/turnkey.png')" }} />,
      icon: <Building2 className="h-4 w-4 text-brand-gold" />,
      className: "md:col-span-1",
    },
  ];

  return (
    <section id="services" className="py-24 md:py-40 bg-white overflow-hidden relative selection:bg-brand-gold selection:text-white">
      {/* Subtle Background Texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        <div className="max-w-3xl mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="block text-[11px] font-bold tracking-[0.5em] uppercase text-brand-gold mb-8"
          >
            Capabilities Matrix
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-serif text-[clamp(42px,5vw,78px)] font-light leading-[1.1] text-black"
          >
            Precision <em className="italic text-brand-gold-light font-normal text-brand-gold-light">Engineering.</em><br /> 
            Reliable Scale.
          </motion.h2>
        </div>

        <BentoGrid className="max-w-7xl mx-auto">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={item.className}
            >
              <BentoGridItem
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
              />
            </motion.div>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
