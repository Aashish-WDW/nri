"use client";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const BackgroundBeams = ({ className }: { className?: string }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={cn(
        "absolute inset-0 z-0 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]",
        className
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 1000"
        className="h-full w-full opacity-[0.03]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b8963e" stopOpacity="0" />
            <stop offset="50%" stopColor="#b8963e" stopOpacity="1" />
            <stop offset="100%" stopColor="#b8963e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="animate-beams">
          {[...Array(20)].map((_, i) => (
            <MotionPolyline
              key={i}
              points={`${Math.random() * 1000},0 ${Math.random() * 1000},1000`}
              stroke="url(#beam-gradient)"
              strokeWidth="1"
              style={{
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${15 + Math.random() * 10}s`,
              }}
            />
          ))}
        </g>
      </svg>
      <style jsx>{`
        .animate-beams polyline {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: beam-move linear infinite;
        }
        @keyframes beam-move {
          to {
            stroke-dashoffset: -1000;
          }
        }
      `}</style>
    </div>
  );
};

// Standardizing component name for proper JSX resolution
const MotionPolyline = ({ points, stroke, strokeWidth, style }: any) => (
  <polyline points={points} stroke={stroke} strokeWidth={strokeWidth} style={style} />
);
