"use client";
import SectionReveal, { SectionLabel } from "./SectionReveal";

const experiences = [
  {
    title: "TPMS&nbsp;Systems<br/>Intern",
    company: "Wheels India Limited",
    companyLogo: "/logos/wheelsindia.png", // Will be placeholder if image isn't available
    color: "bg-accent", // global accent color matching 'Project Experience' title text
    textColor: "text-[#2e2e2e]", // The dark grey from the screenshot text
    mutedColor: "text-[#2e2e2e]/90", // Slightly faded text from screenshot text
    desc: "Analyzed Tire Pressure Monitoring Systems (TPMS) data to understand real-time performance impacts and mobile application integrations for vehicle safety.",
  },
  {
    title: "Personal<br/>Projects",
    company: "INDEPENDENT",
    companyLogo: null,
    color: "bg-[#f4f4f4]", // Light gray/off-white from screenshot
    textColor: "text-[#2e2e2e]", // The dark grey from the screenshot text
    mutedColor: "text-[#2e2e2e]/90",
    desc: "Driven by curiosity, I've designed and built various full-stack websites, custom web applications, and Chrome extensions purely to experiment with new technologies.",
  },
  {
    title: "Network<br/>Engineering",
    company: "HCLTech",
    companyLogo: null,
    color: "bg-[#0a0a0a] border border-[#333333]", // Dark with subtle border from screenshot
    textColor: "text-[#f4f4f4]", // The off-white text color from the screenshot
    mutedColor: "text-[#f4f4f4]/90", // Slightly faded text
    desc: "Managed enterprise-scale network infrastructure, focusing on Cisco IOS XR router configuration, RPM management, and comprehensive protocol testing.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 md:py-40">
      <div className="max-w-[1560px] mx-auto px-4 md:px-6">
        <SectionReveal>
          <SectionLabel>Project Experience</SectionLabel>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="text-[clamp(36px,5vw,66px)] font-light leading-[1.1] tracking-[-0.04em] mb-6">
            Building <strong className="font-semibold text-accent">expertise</strong> through practice
          </h2>
          <p className="text-[17.64px] font-normal leading-relaxed text-muted max-w-[640px] mb-16">
            From analyzing sensory data systems during my internship, to building full-stack applications independently, to managing massive enterprise network infrastructures at scale — my engineering journey spans across the stack.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px]">
          {experiences.map((exp, i) => (
            <SectionReveal 
              key={exp.title} 
              delay={0.1 + i * 0.08}
            >
              <div
                className={`relative ${exp.color} rounded-[24px] p-[32px] md:p-[48px] h-[660px] flex flex-col justify-between group overflow-hidden transition-all duration-[400ms] ease-[ease] hover:-translate-y-[8px] shadow-[0_10px_40px_rgba(0,0,0,0.3)]`}
              >
                {/* Top Logo / Company */}
                <div className={`${exp.textColor}`}>
                  {exp.companyLogo ? (
                    <div className="flex flex-col gap-2">
                       <img src={exp.companyLogo} alt={exp.company} className="h-14 w-auto object-contain object-left brightness-0 opacity-80 -ml-1" />
                    </div>
                  ) : (
                    <div className="font-bold text-2xl tracking-tighter flex items-center gap-2">
                      {exp.company}
                    </div>
                  )}
                </div>
                
                {/* Bottom Content Area */}
                <div className="mt-auto space-y-5">
                  {/* Middle Title */}
                  <h3 className={`text-[clamp(32px,3.8vw,52px)] font-semibold tracking-[-0.05em] leading-[0.95] ${exp.textColor}`}>
                    <span dangerouslySetInnerHTML={{ __html: exp.title }} />
                  </h3>

                  {/* Bottom Description */}
                  <p className={`text-[17px] md:text-[19px] max-w-[420px] font-normal leading-[1.4] ${exp.mutedColor} tracking-[-0.01em]`}>
                    {exp.desc}
                  </p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
