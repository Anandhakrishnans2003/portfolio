"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionReveal, { SectionLabel } from "./SectionReveal";
import Image from "next/image";

const projects = [
  {
    id: "dashboard",
    title: "Network Operations Dashboard",
    category: "Internal Tools · HCLTech",
    year: "2026",
    desc: "A comprehensive internal dashboard for network operations featuring real-time device monitoring, deployment tracking, and data visualization. Built to streamline team workflows and reduce manual processes across Cisco XR environments.",
    highlights: ["React Dashboard", "Real-Time Monitoring", "Data Visualization", "Network API Integration"],
    image: "/projects/1.png",
  },
  {
    id: "walkmate",
    title: "Smart Assistive WalkMate Stick",
    category: "IoT · Hardware",
    year: "2024",
    desc: "An innovative smart stick designed to assist visually impaired individuals with real-time obstacle detection, navigation assistance, and emergency alerts using integrated sensors and microcontrollers.",
    highlights: ["Obstacle Detection", "Sensor Integration", "Emergency Alerts", "Hardware Design"],
    image: "/projects/2.png",
  },
  {
    id: "photography",
    title: "Photography Portfolio",
    category: "Web Development · Freelance",
    year: "2024",
    desc: "A custom, visually stunning portfolio website designed and developed for a solo freelance photographer friend purely out of passion and curiosity. Built with Next.js, Tailwind CSS, and GSAP to deliver high-performance image galleries and seamless smooth scroll animations.",
    highlights: ["React & Next.js", "Tailwind CSS", "GSAP Animations", "Image Optimization"],
    image: "/projects/3.png",
  },
  {
    id: "extension",
    title: "Chrome Extension",
    category: "Productivity · Extension",
    year: "2024",
    desc: "A Chrome extension that intelligently converts ChatGPT conversations into cleanly formatted documents, with export support for Google Docs, Word, Notion, Gmail, and Slack. Includes smart formatting preservation and batch export capabilities.",
    highlights: ["Chrome Extension API", "Document Formatting", "Multi-platform Export", "Content Parsing"],
    image: "/projects/4.png",
  },
];

function ProjectCard({ project, isActive }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      className={`transition-all duration-500 ${isActive ? "block" : "hidden"}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16">
        {/* Left: Project Visual */}
        <div className="relative bg-card border border-border rounded-2xl overflow-hidden h-[300px] md:h-[420px] flex items-center justify-center group">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <span className="text-[clamp(80px,12vw,160px)] font-bold text-foreground/[0.03] tracking-[-0.04em] select-none">
              {project.id.slice(0, 2).toUpperCase()}
            </span>
          )}
          <div className="absolute bottom-6 left-6 text-[11px] font-medium tracking-[0.15em] uppercase text-white bg-black/50 px-3 py-1 rounded backdrop-blur-sm shadow-sm z-10 transition-opacity duration-300 opacity-100 group-hover:opacity-0">
            {project.category}
          </div>
        </div>

        {/* Right: Project Details */}
        <div className="flex flex-col justify-center">
          <div className="text-[11px] font-medium tracking-[0.15em] uppercase text-faded mb-4">
            {project.category} · {project.year}
          </div>
          <h3 className="text-[clamp(28px,3.5vw,44px)] font-semibold tracking-[-0.03em] leading-tight mb-5">
            {project.title}
          </h3>
          <p className="text-[17.64px] font-normal leading-relaxed text-muted mb-8">
            {project.desc}
          </p>
          <ul className="space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-[15px] text-foreground/80">
                <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="projects" className="py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <SectionReveal>
          <SectionLabel>Projects</SectionLabel>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="text-[clamp(36px,5vw,66px)] font-light leading-[1.1] tracking-[-0.04em] mb-16">
            Projects I&#39;ve <strong className="font-semibold">built</strong>
          </h2>
        </SectionReveal>

        {/* Tab Switcher */}
        <SectionReveal delay={0.15}>
          <div className="flex flex-wrap gap-3 mb-12 md:mb-16">
            {projects.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActiveIdx(i)}
                className={`px-5 py-2.5 border rounded-full text-[12px] font-medium tracking-[0.06em] uppercase transition-all duration-350 cursor-pointer ${
                  activeIdx === i
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-muted hover:border-border-hover hover:text-foreground"
                }`}
                data-hover=""
              >
                {p.title}
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Active Project */}
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} isActive={activeIdx === i} />
        ))}
      </div>
    </section>
  );
}
