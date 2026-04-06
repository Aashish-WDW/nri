"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

export function NumberTicker({
  value,
  direction = "up",
  delay = 0,
  className,
}: {
  value: number;
  direction?: "up" | "down";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isInView && mounted && ref.current) {
        const controls = animate(direction === "up" ? 0 : value, direction === "up" ? value : 0, {
          duration: 2,
          delay: delay,
          onUpdate(latest) {
            if (ref.current) {
              ref.current.innerText = Math.round(latest).toLocaleString();
            }
          },
        });
        return () => controls.stop();
    }
  }, [isInView, mounted, value, direction, delay]);

  return (
    <span
      className={className}
      ref={ref}
    >
      {direction === "up" ? "0" : value.toLocaleString()}
    </span>
  );
}
