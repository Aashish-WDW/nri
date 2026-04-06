"use client";

import { motion } from "framer-motion";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "NRI INFRA delivered our 12-floor commercial complex three weeks ahead of schedule. Their procurement efficiency alone saved us 15% in material overhead. Precision is in their DNA.",
      name: "Rajesh Kumar",
      title: "MD",
      company: "Paramount Realty Group",
    },
    {
      quote: "The supply chain network they bring is unmatched in the Southern region. On-time delivery and a team that owns accountability. They are our default infrastructure partner.",
      name: "Anitha Pillai",
      title: "Director",
      company: "Karnataka State Infra Corp",
    },
    {
      quote: "From initial survey to final handover, NRI INFRA operates with world-class transparency. Their project management methodology is the industry benchmark for large-scale EPC.",
      name: "Suresh Menon",
      title: "CEO",
      company: "Greenfield Developers",
    },
    {
      quote: "Strategic procurement at scale combined with surgical execution. NRI INFRA is redefining how industrial infrastructure is built in India.",
      name: "Vikram Shah",
      title: "VP Operations",
      company: "Titanium Industries",
    },
    {
      quote: "Professionalism, precision, and performance. NRI INFRA doesn't just meet standards; they set them.",
      name: "Meera Reddy",
      title: "Chief Engineer",
      company: "Metro Rail Projects",
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-40 bg-brand-green-dark overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10 px-6 md:px-16 mb-20 text-center lg:text-left">
           <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="block text-[11px] font-bold tracking-[0.5em] uppercase text-brand-gold mb-8"
            >
              Client Ecosystem
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="font-serif text-[clamp(44px,5vw,72px)] font-light text-white leading-[1.1]"
            >
              Voices of <em className="italic text-brand-gold-light">Authority.</em>
            </motion.h2>
      </div>

      <div className="relative z-10">
        <InfiniteMovingCards
          items={testimonials}
          direction="left"
          speed="slow"
          className="w-full"
        />
      </div>
    </section>
  );
}
