"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X, MapPin, ShieldCheck, HardHat } from "lucide-react";

export default function Projects() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "NH-75 Elevated Corridor",
      tag: "Infrastructure · Bangalore",
      loc: "Electronic City Phase II — 14.2 km stretch",
      bg: "https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=1000&auto=format&fit=crop",
      isBig: true,
      description: "A marquee infrastructure project involving the construction of a 6-lane elevated expressway across Bangalore's busiest tech corridor. The project utilized advanced pre-cast segmented technology to minimize traffic disruption.",
      specs: [
        { label: "Pillars", value: "480+ RCC Columns" },
        { label: "Tech", value: "Pre-cast Segmental" },
        { label: "Completion", value: "24 Months" }
      ]
    },
    {
      id: 2,
      title: "Skyline Towers",
      tag: "Residential · Hyderabad",
      loc: "Gachibowli — 32 floors",
      bg: "/projects/skyline.png",
      description: "A luxury high-rise development featuring state-of-the-art earthquake-resistant engineering and premium RCC finishes. NRI Infra handled the entire core-and-shell procurement and execution.",
      specs: [
        { label: "Floors", value: "32 Stories" },
        { label: "Steel", value: "Fe550D TMT" },
        { label: "Status", value: "Handed Over" }
      ]
    },
    {
      id: 3,
      title: "Nexus Business Park",
      tag: "Commercial · Chennai",
      loc: "OMR Corridor — 8.5 lakh sqft",
      bg: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&auto=format&fit=crop",
      description: "A sprawling IT park complex designed for global enterprises. The project involved deep basement excavations and high-tension electrical infrastructure installation.",
      specs: [
        { label: "Area", value: "8.5 Lakh sqft" },
        { label: "HVAC", value: "Centralized VRV" },
        { label: "Grid", value: "11kV Dedicated" }
      ]
    },
    {
      id: 4,
      title: "Chakan Logistics Hub",
      tag: "Industrial · Pune",
      loc: "MIDC — 40 acre facility",
      bg: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&auto=format&fit=crop",
      description: "A world-class warehousing facility featuring FM2-certified flooring and rapid-deployment PEB structures. This hub serves as a node for major automotive supply chains.",
      specs: [
        { label: "Land", value: "40 Acres" },
        { label: "Flooring", value: "VNA/FM2 Laser" },
        { label: "Loading", value: "48 Dock Levelers" }
      ]
    },
  ];

  const selectedProject = projects.find(p => p.id === selectedId);

  // Lock scroll when modal is open
  useEffect(() => {
    if (selectedId) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [selectedId]);

  return (
    <section id="projects" className="py-16 lg:py-48 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="block text-[11px] font-bold tracking-[0.45em] uppercase text-brand-gold mb-5"
            >
              Our Impact
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="font-serif text-[clamp(42px,5vw,68px)] font-light leading-[1.15] text-brand-green-dark"
            >
              Infrastructure <em className="italic text-brand-green-light font-normal text-brand-gold-light">Legacies.</em>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Link
              href="/projects"
              className="group flex items-center gap-4 text-[12px] font-bold tracking-[0.2em] uppercase text-brand-green-dark no-underline"
            >
              Full Portfolio
              <span className="w-12 h-[1px] bg-brand-gold group-hover:w-16 transition-all" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              layoutId={`card-${project.id}`}
              key={project.id}
              onClick={() => setSelectedId(project.id)}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden aspect-[3/4] cursor-pointer bg-brand-green-dark ${
                project.isBig ? "md:col-span-2 md:aspect-[16/9]" : ""
              }`}
            >
              <motion.div 
                layoutId={`image-${project.id}`}
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-70"
                style={{ backgroundImage: `url('${project.bg}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark via-brand-green-dark/20 to-transparent p-10 flex flex-col justify-end">
                <motion.div layoutId={`tag-${project.id}`} className="text-[10px] tracking-[0.3em] uppercase text-brand-gold mb-3 font-bold opacity-80">
                  {project.tag}
                </motion.div>
                <motion.div layoutId={`title-${project.id}`} className="font-serif text-[26px] font-normal text-white mb-2 leading-tight">
                  {project.title}
                </motion.div>
                <motion.div layoutId={`loc-${project.id}`} className="text-[13px] text-white/50 tracking-wider font-light flex items-center gap-2">
                  <MapPin size={14} className="text-brand-gold" />
                  {project.loc}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hero Modal - Project Detail */}
      <AnimatePresence>
        {selectedId && selectedProject && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-brand-green-dark/95 backdrop-blur-md"
            />
            
            <motion.div 
              layoutId={`card-${selectedId}`}
              className="relative bg-white w-full max-w-5xl h-[85vh] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white text-white hover:text-brand-green-dark backdrop-blur-xl rounded-full transition-all"
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-1/2 h-80 md:h-full relative overflow-hidden">
                <motion.div 
                  layoutId={`image-${selectedId}`}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${selectedProject.bg}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="w-full md:w-1/2 p-10 md:p-20 overflow-y-auto flex flex-col">
                <motion.span layoutId={`tag-${selectedId}`} className="text-[11px] tracking-[0.4em] uppercase text-brand-gold mb-6 font-bold">
                  {selectedProject.tag}
                </motion.span>
                <motion.h3 layoutId={`title-${selectedId}`} className="font-serif text-[clamp(32px,4vw,48px)] text-brand-green-dark mb-8 leading-tight">
                  {selectedProject.title}
                </motion.h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 py-8 border-y border-gray-100">
                   {selectedProject.specs.map((spec, i) => (
                      <div key={i} className="flex flex-col gap-1">
                         <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">{spec.label}</span>
                         <span className="text-[15px] font-medium text-brand-green-dark">{spec.value}</span>
                      </div>
                   ))}
                </div>

                <p className="text-[16px] leading-[1.8] text-gray-500 font-light mb-10">
                  {selectedProject.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-4">
                   <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      <ShieldCheck size={16} className="text-brand-gold" /> Quality Certified
                   </div>
                   <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      <HardHat size={16} className="text-brand-gold" /> HSE Compliant
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
