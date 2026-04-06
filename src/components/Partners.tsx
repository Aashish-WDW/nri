"use client";

import { motion } from "framer-motion";

export default function Partners() {
  const companies = [
    { name: "NRI Infra Projects", sub: "Construction & EPC", initials: "NI" },
    { name: "NRI Materials", sub: "Procurement & Supply", initials: "NM" },
    { name: "NRI Realty", sub: "Real Estate Development", initials: "NR" },
    { name: "NRI Tech Build", sub: "Smart Infrastructure", initials: "NT" },
  ];

  return (
    <section id="group" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="block text-[10px] font-medium tracking-[0.45em] uppercase text-brand-gold mb-5"
        >
          Our Ecosystem
        </motion.span>
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: 48 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="h-[1px] bg-brand-gold mb-9"
        />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="font-serif text-[clamp(34px,4vw,56px)] font-light leading-[1.15] text-brand-green-dark"
        >
          Group of <em className="italic text-brand-green-light">Companies</em>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200 mt-16 md:mt-20 overflow-hidden">
          {companies.map((company, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white p-10 md:p-12 flex flex-col items-center justify-center gap-4 transition-colors hover:bg-brand-green-dark"
            >
              <div className="w-16 h-16 bg-gray-50 border border-gray-100 flex items-center justify-center font-serif text-[22px] font-normal text-brand-green transition-all group-hover:bg-white/10 group-hover:border-white/15 group-hover:text-brand-gold">
                {company.initials}
              </div>
              <div className="text-[13px] font-medium tracking-wider text-gray-800 text-center transition-colors group-hover:text-white">
                {company.name}
              </div>
              <div className="text-[11px] text-gray-400 tracking-wide text-center transition-colors group-hover:text-white/40">
                {company.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
