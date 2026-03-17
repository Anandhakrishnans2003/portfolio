"use client";
import SectionReveal, { SectionLabel } from "./SectionReveal";
import Image from "next/image";

const kvData = [
  { label: "Based In", value: "Tamil Nadu, India" },
  { label: "Languages", value: "Tamil (native), English (fluent), Hindi (conversational)" },
  { label: "Studies", value: "B.E. Electronics & Communication Engineering" },
  { label: "Off the Clock", value: "Javelin throw, discus throw, handball, athletics training" },
  { label: "Current Obsession", value: "How automation and AI can transform network operations and infrastructure management" },
  { label: "Also Me", value: "Binge-watching series marathons, traveling to new places, gaming sessions, hitting the gym, and making memories with friends" },
];

const traits = ["Systems thinker", "Detail oriented", "Team player", "Disciplined", "Fast learner", "Calm under pressure"];

export default function About() {
  return (
    <section id="about" className="py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <SectionReveal>
          <SectionLabel>Nice to Meet You</SectionLabel>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="text-[clamp(36px,5vw,66px)] font-light leading-[1.1] tracking-[-0.04em] mb-16">
            Beyond the <strong className="font-semibold text-accent">portfolio</strong>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20">
          {/* Left: Photo + Description */}
          <SectionReveal delay={0.15}>
            <div className="relative h-[350px] md:h-[480px] w-full mb-8 overflow-hidden rounded-2xl bg-black" style={{ mixBlendMode: 'lighten' }}>
              <Image 
                src="/cover.jpg"
                alt="Portrait"
                fill
                className="object-cover object-center"
                style={{
                  filter: "grayscale(100%) contrast(1.1) brightness(0.9)",
                  WebkitMaskImage: "radial-gradient(ellipse 90% 90% at center, black 40%, transparent 100%)",
                  maskImage: "radial-gradient(ellipse 90% 90% at center, black 40%, transparent 100%)"
                }}
              />
            </div>
            <p className="text-[17.64px] font-normal leading-relaxed text-muted">
              I&#39;m the kind of person who finds packet flows oddly satisfying and thinks a well-configured network is a work of art. From routing protocols to full-stack apps, if it connects, communicates, or automates — I&#39;m already obsessed. I build tools, break things (on purpose, mostly), and won&#39;t rest until the system runs smoother than my coffee machine.
            </p>
          </SectionReveal>

          {/* Right: Key-Value Table */}
          <SectionReveal delay={0.25}>
            <div className="w-full">
              {kvData.map((kv) => (
                <div
                  key={kv.label}
                  className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-12 py-5 md:py-6 border-b border-border items-baseline"
                >
                  <div className="text-[11px] font-medium tracking-[0.15em] uppercase text-faded">
                    {kv.label}
                  </div>
                  <div className="text-[16px] font-normal text-foreground leading-relaxed">
                    {kv.value}
                  </div>
                </div>
              ))}

              {/* Colleague Traits */}
              <div className="mt-10">
                <div className="text-[11px] font-medium tracking-[0.15em] uppercase text-faded mb-5">
                  How Colleagues Describe Me
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {traits.map((t) => (
                    <span
                      key={t}
                      className="px-4 py-2 border border-border rounded-full text-[12px] font-normal text-muted hover:border-accent/40 hover:text-foreground transition-all duration-350 cursor-default"
                      data-hover=""
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
