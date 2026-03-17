"use client";
import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "./SectionReveal";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Anandha has an outstanding ability to diagnose and resolve complex network issues under pressure. His deep understanding of Cisco IOS XR infrastructure and automation scripting has significantly improved our deployment efficiency. He approaches every challenge with the precision of a seasoned engineer.",
    name: "Team Lead",
    role: "HCLTech Networking",
    align: "left",
    rotate: -2,
  },
  {
    quote:
      "His ability to quickly understand complex networking infrastructure and build automation around it is impressive. From RPM deployments to protocol testing, he approaches problems with the mindset of an athlete — structured, focused, and relentless. A true full-stack network engineer.",
    name: "Senior Engineer",
    role: "Network Systems",
    align: "right",
    rotate: 1.5,
  },
  {
    quote:
      "Working with Anandha means knowing that quality is never compromised. Whether it's building internal tools, writing test automation, or debugging XR router environments — he brings the same competitive drive from his athletics career to engineering. Always pushing for better results.",
    name: "Project Manager",
    role: "Enterprise Solutions",
    align: "left",
    rotate: -1,
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);
  const labelRef = useRef(null);
  const cardsRef = useRef([]);
  const isInView = useInView(labelRef, { once: true, amount: 0.3 });

  useEffect(() => {
    const section = sectionRef.current;
    const marquee = marqueeRef.current;
    if (!section) return;

    // Marquee opacity: bold white → subtle ghost as user scrolls into section
    if (marquee) {
      gsap.fromTo(
        marquee,
        { opacity: 1 },
        {
          opacity: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            end: "top -10%",
            scrub: 1,
          },
        }
      );
    }

    // Animate each card as it enters viewport — with tilt, scale, and slide
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const t = testimonials[i];
      const isRight = t.align === "right";

      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 100,
          x: isRight ? 80 : -80,
          rotation: isRight ? 6 : -6,
          scale: 0.92,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          rotation: t.rotate,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "top 35%",
            scrub: 1,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 md:py-40">
      {/* Label */}
      <div ref={labelRef} className="px-6 md:px-16 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel>Testimonials</SectionLabel>
        </motion.div>
      </div>

      {/* Giant Marquee — starts bold white, fades to ghost on scroll */}
      <div
        ref={marqueeRef}
        className="relative w-full overflow-hidden mb-16 md:mb-24"
      >
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marqueeScroll 60s linear infinite" }}
        >
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="text-[clamp(60px,14vw,200px)] font-bold leading-none tracking-[-0.05em] text-foreground pr-12 md:pr-20 shrink-0"
            >
              What people say about me
            </span>
          ))}
        </div>
      </div>

      {/* Flowing vertical cards — staggered left/right with tilt */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div className="flex flex-col gap-24 md:gap-36">
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className={`flex ${
                t.align === "right" ? "justify-end" : "justify-start"
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="bg-card border border-border rounded-2xl p-8 md:p-12 w-full max-w-[680px] transition-all duration-500 hover:border-accent/30 hover:shadow-[0_8px_40px_rgba(0,0,0,0.3)] group">
                {/* Quote icon */}
                <div className="text-accent/30 text-3xl font-serif mb-4 leading-none select-none">&ldquo;</div>
                <p className="text-[17.64px] font-normal leading-relaxed text-foreground/90 mb-8">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 border-t border-border pt-6">
                  <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-foreground">
                    {t.name}
                  </span>
                  <span className="w-1 h-1 bg-accent/50 rounded-full" />
                  <span className="text-[13px] text-muted">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
