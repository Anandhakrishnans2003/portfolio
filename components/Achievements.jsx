"use client";
import SectionReveal, { SectionLabel } from "./SectionReveal";

const achievements = [
  {
    num: "01",
    title: "Government Design Patent",
    detail: "Filed and received a Government of India design patent for innovative work in technology and design systems.",
    badge: "Patent Holder",
    accent: true,
  },
  {
    num: "02",
    title: "State Level Javelin Throw",
    detail: "State level champion in javelin throw — combining power, precision and technique at the highest competitive level.",
    badge: "State Champion",
    accent: false,
  },
  {
    num: "03",
    title: "National Athletics Competitor",
    detail: "Represented at the national level in athletics, competing against the best athletes in the country.",
    badge: "National Level",
    accent: false,
  },
  {
    num: "04",
    title: "Multiple Medals — Discus & Handball",
    detail: "Earned multiple medals across discus throw and handball competitions, showcasing versatility in athletics.",
    badge: "Multi-Sport Athlete",
    accent: false,
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <SectionReveal>
          <SectionLabel>Recognition</SectionLabel>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="text-[clamp(36px,5vw,66px)] font-light leading-[1.1] tracking-[-0.04em] mb-6">
            The <strong className="font-semibold">athlete&#39;s</strong> mindset
          </h2>
          <p className="text-[17.64px] font-normal leading-relaxed text-muted mb-16 max-w-[640px]">
            Discipline, precision, and competitive drive — the same principles that power national-level athletics fuel my approach to engineering.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((a, i) => (
            <SectionReveal key={a.num} delay={0.1 + i * 0.08}>
              <div 
                className={`relative bg-[rgba(10,10,10,0.5)] border rounded-2xl p-8 md:p-10 min-h-[280px] md:min-h-[320px] flex flex-col overflow-hidden transition-all duration-500 hover:border-[#00b6b6]/60 hover:shadow-[0_0_30px_rgba(0,182,182,0.1)] group backdrop-blur-sm ${
                  a.accent ? "border-accent/40" : "border-border"
                }`}
              >
                {/* Background Hover Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,182,182,0.35),transparent_75%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Huge Background Watermark Number */}
                <span className="absolute top-4 right-8 text-[clamp(100px,12vw,160px)] font-bold text-foreground/[0.02] tracking-[-0.04em] select-none leading-none group-hover:text-[#00b6b6]/[0.05] transition-colors duration-700 pointer-events-none">
                  {a.num}
                </span>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top Bar: Small Cyan Number + Featured Badge */}
                  <div className="flex justify-between items-start mb-6 w-full">
                    <span className="text-[12px] font-medium text-[#00b6b6] tracking-[0.1em] opacity-80 group-hover:opacity-100 transition-opacity mt-1">
                      {a.num}
                    </span>
                    {a.accent && (
                      <span className="px-3 py-1 border border-accent/40 rounded-full text-[10px] font-semibold tracking-[0.1em] uppercase text-accent ml-auto">
                        ★ Featured
                      </span>
                    )}
                  </div>
                  
                  {/* Title */}
                  <h4 className="text-[clamp(20px,2.5vw,28px)] font-semibold tracking-[-0.02em] mb-4 text-foreground group-hover:text-white transition-colors duration-300">
                    {a.title}
                  </h4>

                  {/* Description */}
                  <p className="text-[14px] text-muted leading-relaxed mb-auto group-hover:text-[rgba(242,242,242,0.7)] transition-colors duration-300 md:pr-10">
                    {a.detail}
                  </p>

                  {/* Bottom Bar: Action Badge + Decorative Line */}
                  <div className="mt-8 flex justify-between items-end w-full">
                    <span className="inline-block px-3.5 py-1.5 border border-accent/30 rounded-full text-[10px] font-semibold tracking-[0.1em] uppercase text-accent">
                      {a.badge}
                    </span>
                    {/* Decorative Bottom Line */}
                    <div className="h-[2px] w-8 bg-[#00b6b6]/30 group-hover:bg-[#00b6b6] transition-colors duration-500" />
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
