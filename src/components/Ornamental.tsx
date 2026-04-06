"use client";

import { motion } from "framer-motion";

/**
 * Procedural Blueprint Grid
 */
export function DraftingGrid({ opacity = 0.05, size = 100 }: { opacity?: number; size?: number }) {
  return (
    <div 
      className="absolute inset-0 pointer-events-none z-0" 
      style={{ 
        backgroundImage: `
          linear-gradient(rgba(0,78,15,${opacity}) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,78,15,${opacity}) 1px, transparent 1px)
        `,
        backgroundSize: `${size}px ${size}px`
      }} 
    />
  );
}

/**
 * Architectural Corner L-Marks
 */
export function CornerMark({ position = "top-left", className = "" }: { position?: "top-left" | "top-right" | "bottom-left" | "bottom-right", className?: string }) {
  const styles = {
    "top-left": "top-0 left-0 border-t border-l",
    "top-right": "top-0 right-0 border-t border-r",
    "bottom-left": "bottom-0 left-0 border-b border-l",
    "bottom-right": "bottom-0 right-0 border-b border-r",
  };

  return (
    <div className={`absolute w-12 h-12 border-brand-gold/20 pointer-events-none transition-colors group-hover:border-brand-gold/40 ${styles[position]} ${className}`} />
  );
}

/**
 * Crosshair Grid Intersection Mark
 */
export function Crosshair({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute w-3 h-3 flex items-center justify-center pointer-events-none ${className}`}>
      <div className="absolute w-[1px] h-full bg-brand-gold/30" />
      <div className="absolute h-[1px] w-full bg-brand-gold/30" />
    </div>
  );
}

/**
 * Monospaced Technical Label
 */
export function TechnicalLabel({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`absolute text-[8px] font-mono tracking-[0.3em] uppercase text-brand-gold/40 pointer-events-none select-none ${className}`}>
       {text}
    </div>
  );
}

/**
 * Industrial Ruler / Scale Marker
 */
export function ScaleMarker({ orientation = "vertical", length = 100, className = "" }: { orientation?: "horizontal" | "vertical", length?: number; className?: string }) {
  const isVert = orientation === "vertical";
  return (
    <div 
      className={`absolute flex ${isVert ? "flex-col" : "flex-row"} gap-1 pointer-events-none ${className}`}
      style={{ [isVert ? "height" : "width"]: length }}
    >
      {[...Array(10)].map((_, i) => (
        <div key={i} className={`${isVert ? "w-1 h-[1px]" : "h-1 w-[1px]"} bg-brand-gold/20`} style={{ opacity: i % 5 === 0 ? 0.6 : 0.2 }} />
      ))}
    </div>
  );
}
