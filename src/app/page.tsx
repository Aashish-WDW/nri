"use client";

import dynamic from "next/dynamic";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Loader />
      <Navbar />
      
      <Hero />
      <Stats />
      <About />
      <Services />
      <Projects />
      <Contact />
      
      <CTA />

      <Footer />
    </main>
  );
}
