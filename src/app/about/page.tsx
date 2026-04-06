"use client";

import Navbar from "@/components/Navbar";
import SubHero from "@/components/SubHero";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Shield, Target, Users, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      
      <SubHero 
        title="Engineering a Better India" 
        subtitle="Bangalore-headquartered infrastructure powerhouse operating across India since 2010." 
        breadcrumb={[{ name: "About Us", href: "/about" }]}
      />

      {/* Vision & Mission Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="block text-[10px] font-medium tracking-[0.45em] uppercase text-brand-gold mb-5">
                Our Purpose
              </span>
              <h2 className="font-serif text-[42px] leading-[1.15] text-brand-green-dark mb-8">
                Building with Integrity, <br />Execution at <em className="italic text-brand-green-light">Scale.</em>
              </h2>
              <p className="text-[16px] leading-[1.8] text-gray-500 mb-6">
                Founded in 2010, NRI INFRA began with a simple mission: to bridge the gap between complex infrastructure needs and reliable execution. Today, we stand as one of India&apos;s most trusted EPC and procurement firms.
              </p>
              <p className="text-[16px] leading-[1.8] text-gray-500">
                Our strength lies in our integrated ecosystem. By controlling the entire supply chain — from raw material procurement to final construction — we eliminate the delays and quality issues that plague traditional infrastructure projects.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Shield className="text-brand-gold" size={32} />, title: "Quality First", text: "ISO certified processes and rigorous material testing." },
                { icon: <Target className="text-brand-gold" size={32} />, title: "Precision", text: "Advanced project management and milestone tracking." },
                { icon: <Users className="text-brand-gold" size={32} />, title: "Expertise", text: "A team of 200+ engineering and logistics professionals." },
                { icon: <Zap className="text-brand-gold" size={32} />, title: "Agility", text: "Rapid mobilization of resources across 18+ cities." }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 bg-gray-50 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group"
                >
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="text-[14px] font-bold uppercase tracking-wider text-brand-green-dark mb-2">{item.title}</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Stats />

      {/* Philosophy Section */}
      <section className="py-24 bg-brand-cream overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
             <h2 className="font-serif text-[52px] text-brand-green-dark mb-8 italic">
               &ldquo;We don&apos;t just build structures; we build the backbone of a rising nation.&rdquo;
             </h2>
             <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-6" />
             <p className="text-[11px] tracking-[0.3em] uppercase text-brand-gold font-medium">
               The NRI INFRA Leadership Vision
             </p>
          </motion.div>
        </div>
      </section>


      <Footer />
    </main>
  );
}
