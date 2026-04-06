"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Globe, ArrowRight, CheckCircle, Ship, Building, Hammer } from "lucide-react";
import { DraftingGrid, CornerMark, TechnicalLabel, ScaleMarker } from "./Ornamental";

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "sending" | "success">("idle");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    setTimeout(() => {
      setFormState("success");
    }, 2000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: "Headquarters",
      val: "No. 42, 3rd Floor, Brigade Road, Bangalore – 560025",
      sub: "Karnataka, India"
    },
    {
      icon: Phone,
      label: "Regional Support",
      val: "+91 80 4123 5678",
      sub: "Mon - Sat, 9am - 7pm"
    },
    {
      icon: Mail,
      label: "Institutional Sales",
      val: "projects@nriinfra.in",
      sub: "24/7 Response Portal"
    },
  ];

  const presences = [
    { city: "Bangalore", type: "HQ" },
    { city: "Mumbai", type: "Regional" },
    { city: "Dubai", type: "Global Desk" },
    { city: "Hyderabad", type: "Liaison" }
  ];

  return (
    <section id="contact" className="py-16 lg:py-48 bg-white overflow-hidden relative selection:bg-brand-gold selection:text-white">
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32">
          
          {/* Left Column: Connectivity */}
          <div className="lg:col-span-5 relative">
             <TechnicalLabel text="COORD-REF / 77.59" className="-top-8 left-0" />
             <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="block text-[11px] font-bold tracking-[0.5em] uppercase text-brand-gold mb-8"
              >
                Connect With NRI INFRA
              </motion.span>
              
              <h2 className="font-serif text-[clamp(44px,5vw,72px)] font-light text-brand-green-dark leading-[1] mb-12">
                Infrastructure <br />
                at Your <em className="italic text-brand-green-light font-normal text-brand-gold-light">Command.</em>
              </h2>

              <p className="text-lg text-gray-500 font-light leading-relaxed mb-16 max-w-md">
                Whether you’re initiating a pan-India procurement strategy or a complex civil development, our specialists are ready to execute.
              </p>

              <div className="flex flex-col gap-10">
                 {contactInfo.map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="group flex gap-6 relative"
                    >
                       <div className="w-12 h-12 shrink-0 border border-brand-green-dark/10 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-all duration-500 relative">
                          <item.icon size={20} />
                       </div>
                       <div>
                          <span className="block text-[10px] tracking-[0.3em] font-bold uppercase text-gray-400 mb-1">
                             {item.label}
                          </span>
                          <span className="block text-lg text-brand-green-dark font-medium mb-1">
                             {item.val}
                          </span>
                          <span className="block text-sm text-gray-400">
                             {item.sub}
                          </span>
                       </div>
                    </motion.div>
                 ))}
              </div>

              {/* Global Presence Mini-Grid */}
              <div className="mt-20 pt-12 border-t border-gray-100 grid grid-cols-2 gap-8 relative">
                 <TechnicalLabel text="NET-01" className="-top-4 right-0" />
                 {presences.map((p, i) => (
                    <div key={i}>
                       <span className="block text-[12px] font-bold text-brand-green-dark mb-1">{p.city}</span>
                       <span className="block text-[10px] tracking-wider text-gray-400 uppercase">{p.type}</span>
                    </div>
                 ))}
              </div>
          </div>

          {/* Right Column: Precise Form & Map */}
          <div className="lg:col-span-7 flex flex-col gap-10">
             <div className="bg-gray-50 p-10 lg:p-20 relative border border-gray-200/50">
                <CornerMark position="top-right" className="m-4" />
                <CornerMark position="bottom-left" className="m-4" />
                <ScaleMarker orientation="vertical" length={200} className="-right-4 top-1/4" />
                <TechnicalLabel text="CH-01 / INQ" className="top-4 left-4" />
                
                <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.02] pointer-events-none">
                   <Globe size={180} />
                </div>

                <AnimatePresence mode="wait">
                   {formState === "success" ? (
                     <motion.div 
                       initial={{ opacity: 0, scale: 0.9 }}
                       animate={{ opacity: 1, scale: 1 }}
                       className="h-full flex flex-col items-center justify-center text-center p-10"
                     >
                        <div className="w-20 h-20 bg-brand-green text-white rounded-full flex items-center justify-center mb-8">
                           <CheckCircle size={40} />
                        </div>
                        <h3 className="text-3xl font-serif text-brand-green-dark mb-4">Message Transmitted</h3>
                        <p className="text-gray-500 font-light max-w-sm">
                           Your inquiry has been logged in our central procurement system. A specialist will contact you within 24 business hours.
                        </p>
                        <button 
                          onClick={() => setFormState("idle")}
                          className="mt-10 text-[10px] font-bold tracking-[0.3em] uppercase text-brand-gold hover:text-brand-green-dark transition-colors"
                        >
                           Send Another Request
                        </button>
                     </motion.div>
                   ) : (
                     <motion.form 
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       exit={{ opacity: 0 }}
                       onSubmit={handleSubmit}
                       className="relative z-10 flex flex-col gap-10"
                     >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                           <div className="group relative">
                              <label className="text-[10px] tracking-[0.3em] font-bold uppercase text-gray-400 group-focus-within:text-brand-gold transition-colors">
                                 Principal Name
                              </label>
                              <input required type="text" placeholder="Full Name" className="w-full mt-4 bg-transparent border-b border-gray-200 py-4 text-brand-green-dark focus:border-brand-gold outline-none focus:placeholder:opacity-0 transition-all placeholder:text-gray-300" />
                           </div>
                           <div className="group relative">
                              <label className="text-[10px] tracking-[0.3em] font-bold uppercase text-gray-400 group-focus-within:text-brand-gold transition-colors">
                                 Institutional Email
                              </label>
                              <input required type="email" placeholder="email@company.com" className="w-full mt-4 bg-transparent border-b border-gray-200 py-4 text-brand-green-dark focus:border-brand-gold outline-none transition-all placeholder:text-gray-300" />
                           </div>
                        </div>

                        <div className="group relative">
                           <label className="text-[10px] tracking-[0.3em] font-bold uppercase text-gray-400 group-focus-within:text-brand-gold transition-colors">
                              Sectors of Interest
                           </label>
                           <div className="flex flex-wrap gap-4 mt-6">
                              {["EPC", "Procurement", "Joint Venture", "Logistics"].map(s => (
                                <label key={s} className="flex items-center gap-2 cursor-pointer group/item">
                                   <input type="checkbox" className="hidden peer" />
                                   <span className="px-6 py-2 border border-gray-200 text-[10px] uppercase tracking-widest font-bold text-gray-400 peer-checked:bg-brand-green-dark peer-checked:text-white peer-checked:border-brand-green-dark group-hover/item:border-brand-gold transition-all">
                                      {s}
                                   </span>
                                </label>
                              ))}
                           </div>
                        </div>

                        <div className="group relative">
                           <label className="text-[10px] tracking-[0.3em] font-bold uppercase text-gray-400 group-focus-within:text-brand-gold transition-colors">
                              Project Brief
                           </label>
                           <textarea required rows={4} placeholder="Describe your project vision and scale..." className="w-full mt-4 bg-transparent border-b border-gray-200 py-4 text-brand-green-dark focus:border-brand-gold outline-none transition-all resize-none placeholder:text-gray-300" />
                        </div>

                        <button 
                          disabled={formState === "sending"}
                          className="group relative w-full bg-brand-green-dark text-white py-6 overflow-hidden flex items-center justify-center gap-4 hover:bg-brand-green transition-colors disabled:opacity-50"
                        >
                           <span className="text-[12px] font-bold tracking-[0.3em] uppercase relative z-10 transition-transform group-hover:-translate-x-2">
                              {formState === "sending" ? "Processing..." : "Initiate Consultation"}
                           </span>
                           <ArrowRight size={18} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                           
                           {/* Button Background Sweep */}
                           <div className="absolute top-0 -left-full w-full h-full bg-brand-gold/20 skew-x-12 group-hover:left-full transition-all duration-1000" />
                        </button>
                     </motion.form>
                   )}
                </AnimatePresence>
             </div>

             {/* Map Section */}
             <div className="w-full h-[400px] bg-gray-100 border border-gray-200/50 relative overflow-hidden group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0202951717013!2d77.7289!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae112325195829%3A0xf29ce567c5417382!2sBrigade%20IRV%20Centre!5e0!3m2!1sen!2sin!4v1712253063421!5m2!1sen!2sin"
                  className="w-full h-full border-0 absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <CornerMark position="top-right" className="m-4 pointer-events-none" />
                <CornerMark position="bottom-left" className="m-4 pointer-events-none" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
