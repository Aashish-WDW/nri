"use client";

import Navbar from "@/components/Navbar";
import SubHero from "@/components/SubHero";
import Projects from "@/components/Projects";
import Upcoming from "@/components/Upcoming";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function ProjectsPage() {
  const projectStats = [
    { label: "Highways Covered", value: "850 km+" },
    { label: "Industrial Units", value: "140+" },
    { label: "Urban Projects", value: "220+" },
    { label: "Sqft Delivered", value: "25M+" },
  ];

  return (
    <main className="relative min-h-screen">
      <Navbar />
      
      <SubHero 
        title="Our Infrastructure Portfolio" 
        subtitle="Exploring the milestones that define our legacy across the Indian landscape." 
        breadcrumb={[{ name: "Portfolio", href: "/projects" }]}
        backgroundImage="https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=1800&auto=format&fit=crop"
      />

      {/* Stats Bar */}
      <section className="bg-brand-green-dark border-t border-white/10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4">
          {projectStats.map((stat, idx) => (
            <div key={idx} className="p-8 md:p-12 text-center border-r border-white/5 last:border-r-0">
               <div className="font-serif text-[32px] text-white font-light tracking-tight mb-2">
                 {stat.value}
               </div>
               <div className="text-[10px] tracking-[0.2em] uppercase text-white/40">
                 {stat.label}
               </div>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-white">
        <Projects />
      </div>

      <Upcoming />

      {/* CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-[42px] leading-tight text-brand-green-dark mb-8">
              Want to See More? <br />Request our <em className="italic text-brand-green-light">Detailed Portfolio.</em>
            </h2>
            <a href="/contact" className="inline-block bg-brand-gold text-white text-[12px] font-medium tracking-[0.2em] uppercase px-12 py-5 transition-all hover:bg-brand-gold-light hover:-translate-y-0.5 no-underline">
              Contact Sales →
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
