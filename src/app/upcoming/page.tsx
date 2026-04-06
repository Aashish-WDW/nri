"use client";

import Navbar from "@/components/Navbar";
import SubHero from "@/components/SubHero";
import Upcoming from "@/components/Upcoming";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Info, Map, ShieldCheck, Zap } from "lucide-react";

export default function UpcomingPage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      
      <SubHero 
        title="The Future of Infrastructure" 
        subtitle="A snapshot of our upcoming high-stakes developments and visionary townships across India." 
        backgroundImage="/upcoming-township.png"
        breadcrumb={[{ name: "Upcoming Projects", href: "/upcoming" }]}
      />

      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
               <span className="block text-[10px] font-bold tracking-[0.4em] uppercase text-brand-gold mb-4">Pipeline Status</span>
               <h2 className="text-3xl font-serif text-brand-green-dark">Visionary <br />Engineering.</h2>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
               {[
                 { icon: <Zap size={20} />, title: "Ready for Launch", text: "Several projects have completed land acquisition and are moving to the site mobilization phase." },
                 { icon: <Map size={20} />, title: "Strategic Locations", text: "Targeting high-growth corridors in Bangalore, Bellary, and Mumbai for maximum impact." },
                 { icon: <ShieldCheck size={20} />, title: "Permit Clearance", text: "All upcoming projects undergo rigorous environmental and regulatory audits before announcement." },
                 { icon: <Info size={20} />, title: "Early Interest", text: "We accept pre-launch expressions of interest for our premium plotted developments." }
               ].map((item, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, y: 10 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: idx * 0.1 }}
                   className="flex gap-4"
                 >
                    <div className="text-brand-gold shrink-0">{item.icon}</div>
                    <div>
                       <h4 className="text-[12px] font-bold uppercase tracking-wider text-brand-green-dark mb-2">{item.title}</h4>
                       <p className="text-[13px] text-gray-500 leading-relaxed">{item.text}</p>
                    </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>

      <Upcoming />

      <Footer />
    </main>
  );
}
