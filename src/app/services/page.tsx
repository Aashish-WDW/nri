"use client";

import Navbar from "@/components/Navbar";
import SubHero from "@/components/SubHero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Hammer, Truck, ShieldCheck, Cog } from "lucide-react";

export default function ServicesPage() {
  const deepDiveServices = [
    {
      title: "Procurement & Materials",
      icon: <Truck className="text-brand-gold" size={42} />,
      image: "/services/deep-dive-procurement.png",
      text: "We leverage a verified network of 500+ vendors to source high-quality cement, structural steel, and aggregates. Our logistics team ensures just-in-time delivery to even the most remote project sites across India.",
      features: ["Verified Quality Sources", "Optimized Logistics", "Bulk Pricing Advantages"]
    },
    {
      title: "EPC & Construction",
      icon: <Hammer className="text-brand-gold" size={42} />,
      image: "/services/deep-dive-epc.png",
      text: "From urban infrastructure to industrial hubs, our construction team brings the precision and discipline needed to execute at scale. We handle everything from site preparation to final handover.",
      features: ["Precision Engineering", "Timely Handover", "ISO quality standards"]
    },
    {
      title: "Project Management",
      icon: <Cog className="text-brand-gold" size={42} />,
      image: "/services/deep-dive-mgmt.png",
      text: "Using advanced project management methodologies, we provide transparent oversight of every milestone. Clients receive real-time reporting on progress, budgets, and compliance.",
      features: ["Milestone tracking", "Transparent Reporting", "Budget Management"]
    }
  ];

  return (
    <main className="relative min-h-screen">
      <Navbar />
      
      <SubHero 
        title="Comprehensive Infrastructure Solutions" 
        subtitle="End-to-end services that eliminate complexity and maximize reliability." 
        breadcrumb={[{ name: "Services", href: "/services" }]}
      />

      {/* Grid Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16">
          <div className="flex flex-col gap-24">
            {deepDiveServices.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="lg:w-1/2">
                   <div className="mb-6">{service.icon}</div>
                   <h2 className="font-serif text-[42px] leading-tight text-brand-green-dark mb-6">
                     {service.title}
                   </h2>
                   <p className="text-[16px] leading-[1.8] text-gray-500 mb-8 font-light">
                     {service.text}
                   </p>
                   <ul className="flex flex-col gap-4 list-none">
                     {service.features.map((feat, fIdx) => (
                       <li key={fIdx} className="flex items-center gap-3 text-[14px] font-medium tracking-wide text-brand-green-dark uppercase">
                         <div className="w-1.5 h-1.5 bg-brand-gold" />
                         {feat}
                       </li>
                     ))}
                   </ul>
                </div>
                <div className="lg:w-1/2 aspect-video bg-gray-50 border border-gray-100 flex items-center justify-center p-0 overflow-hidden">
                   <div className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{ backgroundImage: `url('${service.image}')` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-gray-50">
        <Services />
      </div>

      <Footer />
    </main>
  );
}
