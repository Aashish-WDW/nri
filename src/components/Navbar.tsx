"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Phone, Linkedin, Twitter } from "lucide-react";

// Simple Navigation Link without movement effect
function NavLink({ children, href, active, isScrolled, pathname }: any) {
  return (
    <div className="relative group">
      <Link
        href={href}
        className={`text-[12px] font-bold tracking-[0.2em] uppercase transition-colors px-4 py-2 flex items-center gap-1 ${
          active ? "text-brand-gold" : (isScrolled || pathname !== "/" ? "text-brand-green-dark" : "text-white")
        } hover:text-brand-gold`}
      >
        {children}
      </Link>
      {active && (
        <motion.div 
          layoutId="nav-pill"
          className="absolute -bottom-1 left-4 right-4 h-[1px] bg-brand-gold"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      {!active && (
        <div className="absolute -bottom-1 left-4 right-4 h-[1px] bg-brand-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
      )}
    </div>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scroll Spy Logic
      if (pathname === "/") {
        const sections = ["about", "services", "projects", "upcoming", "contact"];
        const scrollPosition = window.scrollY + 100; // Offset for navbar height

        let current = "home";
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element && scrollPosition >= element.offsetTop) {
            current = section;
          }
        }
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/", id: "home" },
    { name: "About", href: "/about", id: "about" },
    { name: "Services", href: "/services", id: "services" },
    { name: "Portfolio", href: "/projects", id: "projects" },
    { name: "Upcoming", href: "/upcoming", id: "upcoming" },
    { name: "Contact", href: "/contact", id: "contact" },
  ];

  const isActive = (linkHref: string, id: string) => {
    // Current route match
    if (pathname === linkHref) return true;
    // Special case for home page sections scroll spy
    if (pathname === "/" && activeSection === id) return true;
    return false;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 md:px-16 transition-all duration-500 border-b ${
          isScrolled || pathname !== "/"
            ? "bg-white/95 backdrop-blur-2xl border-gray-100 shadow-sm py-4"
            : "bg-transparent border-transparent py-8"
        }`}
      >
        <Link href="/" className="flex items-center transition-transform hover:scale-105">
           <img 
            src="/logo.png" 
            alt="NRI INFRA" 
           className={`h-16 md:h-20 w-auto object-contain transition-all duration-500 ${
              isScrolled || pathname !== "/" ? "brightness-100" : " brightness-0 invert"
            }`}
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              href={link.href}
              active={isActive(link.href, link.id)}
              isScrolled={isScrolled}
              pathname={pathname}
            >
              {link.name}
            </NavLink>
          ))}
          
          <Link
            href="/contact"
            className={`ml-6 px-8 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase transition-all rounded-none ${
              isScrolled || pathname !== "/"
                ? "bg-brand-green-dark text-white hover:bg-brand-green"
                : "bg-white text-brand-green-dark hover:bg-brand-gold hover:text-white"
            }`}
          >
            Inquiry
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <div className="flex flex-col gap-1.5 items-end">
            <span className={`w-8 h-[1.5px] ${isScrolled || pathname !== "/" ? "bg-brand-green-dark" : "bg-white"}`} />
            <span className={`w-5 h-[1.5px] ${isScrolled || pathname !== "/" ? "bg-brand-green-dark" : "bg-white"}`} />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Popup */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, y: -20, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[1100] bg-brand-green-dark/98 backdrop-blur-3xl text-white p-8 pt-24 flex flex-col"
          >
             <div className="absolute top-0 left-0 right-0 h-20 flex justify-between items-center px-6 border-b border-white/10">
               <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                 <img src="/logo.png" alt="NRI INFRA" className="h-14 w-auto brightness-0 invert" />
               </Link>
               <button 
                 onClick={() => setIsMobileMenuOpen(false)}
                 className="p-3 bg-white/5 rounded-full hover:bg-brand-gold transition-colors"
               >
                 <X size={20} />
               </button>
             </div>

             <div className="flex flex-col gap-12 mt-4 overflow-y-auto pb-20">
               <ul className="flex flex-col gap-8 list-none">
                 {navLinks.map((link, idx) => (
                   <motion.li 
                     key={link.name}
                     initial={{ opacity: 0, x: -10 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.6, delay: 0.1 + idx * 0.08, ease: "easeOut" }}
                   >
                     <Link
                       href={link.href}
                       onClick={() => setIsMobileMenuOpen(false)}
                       className={`text-4xl font-serif tracking-wide hover:text-brand-gold transition-colors ${
                         isActive(link.href, link.id) ? "text-brand-gold italic" : "text-white"
                       }`}
                     >
                       {link.name}
                     </Link>
                   </motion.li>
                 ))}
               </ul>

               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: 0.8 }}
                 className="mt-12 pt-12 border-t border-white/10"
               >
                 <span className="block text-[10px] tracking-[0.4em] uppercase text-brand-gold mb-8 font-bold">Inquiries</span>
                 <div className="flex flex-col gap-6">
                    <a href="tel:+918041235678" className="flex items-center gap-4 text-xl font-light hover:text-brand-gold transition-colors">
                       <Phone size={20} className="text-brand-gold" /> +91 80 4123 5678
                    </a>
                    <div className="flex gap-4 mt-1">
                       <Link href="#" className="p-4 bg-white/5 hover:bg-brand-gold transition-colors rounded-full"><Linkedin size={20} /></Link>
                       <Link href="#" className="p-4 bg-white/5 hover:bg-brand-gold transition-colors rounded-full"><Twitter size={20} /></Link>
                    </div>
                 </div>
               </motion.div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
