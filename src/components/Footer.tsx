"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Linkedin, Twitter, Mail, MapPin, Phone, ArrowUpRight, ShieldCheck, MessageCircle } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/projects" },
    { name: "Upcoming Projects", href: "/upcoming" },
    { name: "Contact", href: "/contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-white pt-24 pb-32 lg:pb-12 overflow-hidden relative border-t border-brand-green/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20 border-b border-gray-100">
            <div className="lg:col-span-4">
              <Link href="/" className="mb-10 block max-w-[280px]">
                <img 
                  src="/logo.png" 
                  alt="NRI INFRA" 
                  className="h-20 md:h-24 w-auto"
                />
              </Link>
              <p className="text-[15px] text-brand-green-dark/60 leading-[1.8] max-w-[340px] font-light mb-10">
                Transforming India&apos;s landscape through clinical engineering and ethical procurement. Delivering grade-A infrastructure since 2010.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: <Linkedin size={20} />, href: "#" },
                  { icon: <Twitter size={20} />, href: "#" },
                  { icon: <Mail size={20} />, href: "mailto:projects@nriinfra.in" }
                ].map((social, i) => (
                  <Link 
                    key={i} 
                    href={social.href} 
                    className="w-12 h-12 flex items-center justify-center rounded-full border border-brand-green/10 text-brand-green/50 hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div>
                <span className="block text-[11px] tracking-[0.3em] uppercase text-brand-gold mb-8 font-bold">
                  Quick Navigation
                </span>
                <ul className="flex flex-col gap-4 list-none p-0 m-0">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-2 text-[14px] text-brand-green-dark/60 hover:text-brand-green transition-all no-underline font-light"
                      >
                        <span className="w-0 h-[1px] bg-brand-gold group-hover:w-3 transition-all" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <span className="block text-[11px] tracking-[0.3em] uppercase text-brand-gold mb-8 font-bold">
                  Headquarters
                </span>
                <div className="flex flex-col gap-6">
                  <div className="flex gap-4">
                    <MapPin size={18} className="text-brand-gold shrink-0 mt-1" />
                    <p className="text-[14px] text-brand-green-dark/60 leading-relaxed font-light">
                      NRI INFRA GROUP, 4th Floor, Tech Hub,<br />
                      Outer Ring Road, Bangalore - 560103
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <Phone size={18} className="text-brand-gold shrink-0" />
                    <p className="text-[14px] text-brand-green-dark/60 font-light">+91 80 4123 5678</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-12 flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="flex flex-col lg:flex-row items-center gap-8 text-[12px] text-brand-green/40 tracking-wider">
                <span>© 2024 NRI INFRA GROUP</span>
                <div className="hidden lg:block w-[1px] h-3 bg-brand-green/10" />
                <span>BANGALORE · MUMBAI · DUBAI</span>
            </div>
            
            <div className="flex items-center gap-6">
                <span className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-brand-gold/80 uppercase">
                  <ShieldCheck size={14} className="text-brand-gold/60" /> ISO 9001:2015 Certified
                </span>
                <button 
                  onClick={scrollToTop}
                  className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-brand-green/50 hover:text-brand-gold transition-colors"
                >
                  Back to Top <ArrowUpRight size={14} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Actions */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[1000] flex gap-3 px-6 py-3 bg-[#0a0a0a] border border-white/10 rounded-full shadow-2xl backdrop-blur-xl">
        <Link
          href="/contact"
          className="flex items-center gap-3 px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase text-white hover:text-brand-gold transition-colors"
        >
          <Phone size={14} className="text-brand-gold" /> Contact
        </Link>
        <div className="w-[1px] h-4 bg-white/10 self-center" />
        <Link
          href="https://wa.me/918041235678"
          target="_blank"
          className="flex items-center gap-4 px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase text-white hover:text-brand-gold transition-colors"
        >
          <MessageCircle size={14} className="text-brand-gold" /> WhatsApp
        </Link>
      </div>
    </>
  );
}
