"use client";
import SectionReveal, { SectionLabel } from "./SectionReveal";

const principles = [
  {
    num: "01",
    title: "Build Resilient Systems",
    desc: "Networks and software should be designed to handle failure gracefully. I engineer infrastructure and code that stays reliable under pressure — tested, monitored, and ready for anything.",
  },
  {
    num: "02",
    title: "Automate Everything",
    desc: "If you're doing it twice, automate it. From deployment pipelines to test suites to network configuration — I build scripts and frameworks that eliminate repetitive work at scale.",
  },
  {
    num: "03",
    title: "Athlete's Discipline",
    desc: "National-level athletics taught me that consistency beats talent. The same discipline I bring to the track — early mornings, structured practice, relentless improvement — I bring to engineering.",
  },
  {
    num: "04",
    title: "Think End-to-End",
    desc: "Great engineering means understanding the full picture — from network packets to user interfaces. I approach every problem by considering the complete system, not just the component in front of me.",
  },
];

export default function Principles() {
  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <SectionReveal>
          <SectionLabel>What I Stand For</SectionLabel>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="text-[clamp(36px,5vw,66px)] font-light leading-[1.1] tracking-[-0.04em] mb-16">
            My <strong className="font-semibold">principles</strong>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {principles.map((p, i) => (
            <SectionReveal key={p.num} delay={0.1 + i * 0.08}>
              <div className="relative bg-[rgba(10,10,10,0.5)] border border-border rounded-2xl p-8 md:p-10 min-h-[280px] md:min-h-[320px] flex flex-col overflow-hidden transition-all duration-500 hover:border-[#00b6b6]/60 hover:shadow-[0_0_30px_rgba(0,182,182,0.1)] group backdrop-blur-sm">
                
                {/* Background Hover Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,182,182,0.35),transparent_75%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Huge Background Watermark Number */}
                <span className="absolute top-4 right-8 text-[clamp(100px,12vw,160px)] font-bold text-foreground/[0.02] tracking-[-0.04em] select-none leading-none group-hover:text-[#00b6b6]/[0.05] transition-colors duration-700 pointer-events-none">
                  {p.num}
                </span>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Small Cyan Number - Top Left */}
                  <span className="text-[12px] font-medium text-[#00b6b6] tracking-[0.1em] mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                    {p.num}
                  </span>

                  {/* Title */}
                  <h4 className="text-[clamp(24px,3vw,32px)] font-semibold tracking-[-0.02em] mb-6 text-foreground group-hover:text-white transition-colors duration-300">
                    {p.title}
                  </h4>

                  {/* Description */}
                  <p className="text-[15px] text-muted leading-relaxed mb-auto group-hover:text-[rgba(242,242,242,0.7)] transition-colors duration-300 md:pr-10">
                    {p.desc}
                  </p>

                  {/* Decorative Bottom Line */}
                  <div className="mt-10 h-[2px] w-8 bg-[#00b6b6]/30 group-hover:bg-[#00b6b6] transition-colors duration-500" />
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
