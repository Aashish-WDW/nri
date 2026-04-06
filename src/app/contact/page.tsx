"use client";

import Navbar from "@/components/Navbar";
import SubHero from "@/components/SubHero";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  const offices = [
    { city: "Bangalore", address: "No. 42, 3rd Floor, Brigade Road, 560025", phone: "+91 80 4123 5678" },
    { city: "Mumbai", address: "12th Floor, Nariman Point, 400021", phone: "+91 22 2123 5678" },
    { city: "Hyderabad", address: "Techno Park, HITEC City, 500081", phone: "+91 40 3123 5678" },
  ];

  return (
    <main className="relative min-h-screen">
      <Navbar />
      
      <SubHero 
        title="Get In Touch" 
        subtitle="Our team is ready to mobilize resources for your next infrastructure project." 
        breadcrumb={[{ name: "Contact Us", href: "/contact" }]}
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92fb1ab?w=1800&auto=format&fit=crop"
      />

      <div className="bg-white">
        <Contact />
      </div>

      {/* Regional Offices Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {offices.map((office, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-10 border border-gray-100 shadow-sm"
              >
                 <div className="text-[10px] tracking-[0.3em] uppercase text-brand-gold mb-4 font-bold">
                   Regional Hub
                 </div>
                 <h3 className="font-serif text-[24px] text-brand-green-dark mb-4">
                   {office.city} Office
                 </h3>
                 <div className="flex flex-col gap-3">
                   <div className="flex gap-3 items-start">
                     <MapPin size={18} className="text-brand-green shrink-0 mt-1" />
                     <span className="text-[14px] text-gray-500 font-light">{office.address}</span>
                   </div>
                   <div className="flex gap-3 items-center">
                     <Phone size={18} className="text-brand-green shrink-0" />
                     <span className="text-[14px] text-gray-500 font-light">{office.phone}</span>
                   </div>
                 </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-24 bg-brand-green-dark text-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-12">
          <div>
            <h2 className="font-serif text-[42px] leading-tight mb-4 italic">
              Project Enquiries?
            </h2>
            <p className="text-white/60 text-sm max-w-md font-light">
              We respond to all detailed project briefs within 24 hours. For urgent procurement needs, please state &ldquo;URGENT&rdquo; in the subject.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="mailto:projects@nriinfra.in" className="flex items-center justify-center gap-3 bg-brand-gold text-white px-10 py-5 text-[12px] uppercase font-medium tracking-widest hover:bg-brand-gold-light transition-all no-underline">
              <Mail size={18} />
              Email Us
            </a>
            <a href="tel:+918041235678" className="flex items-center justify-center gap-3 border border-white/30 text-white px-10 py-5 text-[12px] uppercase font-medium tracking-widest hover:bg-white/10 transition-all no-underline">
              <Phone size={18} />
              Call Directly
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
