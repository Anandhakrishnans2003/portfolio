"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function SectionReveal({ children, className = "", delay = 0, threshold = 0.15 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3.5 text-[11px] font-medium tracking-[0.15em] uppercase text-accent mb-8">
      <span className="w-8 h-px bg-accent shrink-0" />
      {children}
    </div>
  );
}

export function Divider() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      className="w-full h-px bg-border origin-left"
      initial={{ scaleX: 0 }}
      animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
