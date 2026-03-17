"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionReveal, { SectionLabel } from "./SectionReveal";
import Image from "next/image";

const patentDetails = [
  { label: "Design Number", value: "462707-001", accent: true },
  { label: "Registration", value: "19 June 2025", accent: true },
  { label: "Authority", value: "IP India", accent: false },
  { label: "Under", value: "Designs Act 2000", accent: false },
];

const tags = [
  "Industrial Design",
  "Assistive Technology",
  "Government IP",
  "IoT-Ready",
  "Mobility Aid",
  "Patent Registered",
];

export default function Innovation() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      id="innovation"
      ref={sectionRef}
      className="py-28 md:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        {/* Label */}
        <SectionReveal>
          <SectionLabel>Innovation &amp; IP</SectionLabel>
        </SectionReveal>

        {/* Heading — Laura-style large with accent */}
        <SectionReveal delay={0.1}>
          <h2 className="text-[clamp(36px,5vw,66px)] font-light leading-[1.1] tracking-[-0.04em] mb-6">
            Innovation &{" "}
            <strong className="font-semibold text-accent">intellectual property</strong>
          </h2>
          <p className="text-[17.64px] font-normal leading-relaxed text-muted max-w-[640px] mb-20">
            Building beyond code — from patented hardware designs to recognized
            contributions in assistive technology and smart devices.
          </p>
        </SectionReveal>

        {/* Patent row — Laura-style list item with divider */}
        <SectionReveal delay={0.18}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-20 py-14 md:py-16 border-t border-border">
            {/* Left: Title + Image */}
            <div>
              <h3 className="text-[clamp(24px,3vw,38px)] font-semibold tracking-[-0.03em] leading-tight mb-8">
                Smart Assistive WalkMate Stick
              </h3>

              {/* Certificate Image */}
              <div className="relative rounded-2xl overflow-hidden border border-border bg-card">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/certificate.webp"
                    alt="Certificate of Registration of Design — Smart Assistive WalkMate Stick"
                    fill
                    className="object-contain p-3"
                    sizes="(max-width: 1024px) 100vw, 35vw"
                  />
                </div>
              </div>
            </div>

            {/* Right: Description + Details + Tags */}
            <div className="flex flex-col justify-center">
              {/* Badge */}
              <span className="inline-flex items-center gap-2 w-fit px-4 py-2 border border-accent/30 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase text-accent mb-8">
                🏛 Government Registered
              </span>

              {/* Description */}
              <p className="text-[17.64px] font-normal leading-relaxed text-muted mb-10 max-w-[520px]">
                An innovative assistive technology concept designed to enhance
                mobility and navigation for individuals with movement challenges.
                Registered as intellectual property with the Government of India.
              </p>

              {/* Key-value grid */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-5 mb-10">
                {patentDetails.map((d) => (
                  <div key={d.label}>
                    <div className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted mb-1.5">
                      {d.label}
                    </div>
                    <div
                      className={`text-[15px] font-semibold ${
                        d.accent ? "text-accent" : "text-foreground"
                      }`}
                    >
                      {d.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tags — Laura-style pills */}
              <div className="flex flex-wrap gap-2.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 border border-border rounded-full text-[12px] font-normal tracking-[0.03em] text-muted hover:border-accent/40 hover:text-foreground transition-all duration-350 cursor-default"
                    data-hover=""
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Verification */}
              <div className="flex items-center gap-2 text-[13px] text-muted/70 border-t border-border pt-6 mt-8">
                <span className="text-accent">✓</span>
                Officially registered with the Government of India
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
