"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col relative overflow-hidden">

      {/* Centered Portrait — in front of marquee text */}
      {/* Centered Portrait — in front of marquee text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 2 }}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-portrait-wrapper">
          <Image
            src="/hero-portrait.jpg"
            alt="Anandha Krishnan — Portrait"
            fill
            priority
            className="hero-portrait-img"
          />
        </div>
      </motion.div>

      {/* Spacer to push marquee to upper-center area */}
      <div className="flex-1" />

      {/* Marquee Name — positioned in upper-center zone, layered IN FRONT of portrait */}
      <motion.div
        className="relative w-full overflow-hidden mb-auto pointer-events-none"
        style={{
          marginTop: "-8vh",
          zIndex: 3,
          WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 45%, rgba(0,0,0,0) 65%, rgba(0,0,0,1) 85%, rgba(0,0,0,1) 100%)",
          maskImage: "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 45%, rgba(0,0,0,0) 65%, rgba(0,0,0,1) 85%, rgba(0,0,0,1) 100%)"
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="flex whitespace-nowrap w-max"
          style={{ animation: "marqueeScroll 38s linear infinite" }}
        >
          {/* Block 1 */}
          <div className="flex shrink-0">
            <span
              className="text-[clamp(80px,20vw,382px)] font-semibold leading-[0.85] tracking-[-0.06em] text-foreground pr-16 md:pr-20"
              style={{ textShadow: "0 2px 40px rgba(0,0,0,0.5)", zIndex: 1 }}
            >
              Anandha Krishnan
            </span>
            <span
              className="text-[clamp(80px,20vw,382px)] font-semibold leading-[0.85] tracking-[-0.06em] text-foreground pr-16 md:pr-20"
              style={{ textShadow: "0 2px 40px rgba(0,0,0,0.5)", zIndex: 1 }}
            >
              Anandha Krishnan
            </span>
          </div>

          {/* Block 2 (Duplicate for seamless loop) */}
          <div className="flex shrink-0">
            <span
              className="text-[clamp(80px,20vw,382px)] font-semibold leading-[0.85] tracking-[-0.06em] text-foreground pr-16 md:pr-20"
              style={{ textShadow: "0 2px 40px rgba(0,0,0,0.5)", zIndex: 1 }}
            >
              Anandha Krishnan
            </span>
            <span
              className="text-[clamp(80px,20vw,382px)] font-semibold leading-[0.85] tracking-[-0.06em] text-foreground pr-16 md:pr-20"
              style={{ textShadow: "0 2px 40px rgba(0,0,0,0.5)", zIndex: 1 }}
            >
              Anandha Krishnan
            </span>
          </div>
        </div>
      </motion.div>

      <div className="flex-1" />

      {/* Bottom Bar: Location (left) + Role (right) — matching laugon.com */}
      <motion.div
        className="absolute bottom-8 left-6 right-6 md:left-8 md:right-8 flex justify-between items-end"
        style={{ zIndex: 4 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Left — 12px, weight 500, tracking 0.1em, uppercase — exact laugon match */}
        <span className="text-[12px] font-medium tracking-[0.1em] uppercase text-white">
          Based in Tamil Nadu, India
        </span>

        {/* Right — 32px, weight 500, tracking -0.025em, line-height 36px — exact laugon match */}
        <div className="text-right hidden md:block" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
          <span className="text-[clamp(48px,4vw,64px)] leading-[1.1] tracking-[-0.025em] text-white block" style={{ fontWeight: 350 }}>
            Networking Engineer
          </span>
          <span className="text-[clamp(48px,4vw,64px)] leading-[1.1] tracking-[-0.025em] text-white block" style={{ fontWeight: 350 }}>
            Developer &amp; AI
          </span>
        </div>
      </motion.div>
    </section>
  );
}
