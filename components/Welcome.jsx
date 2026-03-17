"use client";
import SectionReveal from "./SectionReveal";

export default function Welcome() {
  return (
    <section className="py-28 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <SectionReveal>
          <h2 className="text-[clamp(36px,5vw,66px)] font-light leading-[1.1] tracking-[-0.04em] mb-6 max-w-[900px]">
            Hi, I&#39;m <strong className="font-semibold">Anand</strong>{" "}
            — I engineer network infrastructure, build developer tools, and
            automate everything that slows teams down, with the{" "}
            <strong className="font-semibold text-accent">discipline of an athlete</strong>.
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <p className="text-[17.64px] font-normal leading-relaxed text-muted max-w-[580px]">
            Networking Engineer & Developer at HCLTech — specializing in network systems, full-stack development, and test automation.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
