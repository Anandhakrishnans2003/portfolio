"use client";
import SectionReveal, { SectionLabel } from "./SectionReveal";

const services = [
  {
    title: "Networking & Infrastructure",
    accent: "Networking",
    desc: "Designing, configuring, and troubleshooting enterprise network infrastructure at scale. Cisco IOS XR routers, protocol testing, RPM management, and complex multi-vendor environments that connect millions of endpoints.",
    tags: ["Cisco IOS XR", "Network Protocols", "RPM Deployment", "Router Configuration", "Linux", "Troubleshooting"],
  },
  {
    title: "Full-Stack Development",
    accent: "Development",
    desc: "Building production-grade tools and applications — from React dashboards and Chrome extensions to Python-based backend services. End-to-end development with clean architecture, responsive design, and seamless user experience.",
    tags: ["React", "Next.js", "Python", "JavaScript", "REST APIs", "UI Dashboard Development"],
  },
  {
    title: "Automation & Testing",
    accent: "Automation",
    desc: "Creating robust automation frameworks and CI/CD pipelines that accelerate delivery. Comprehensive test coverage — from manual exploratory testing to fully automated regression suites that eliminate human error.",
    tags: ["Selenium", "Pytest", "CI/CD Pipelines", "Jenkins", "Shell Scripting", "Test Strategy"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        
        <div className="flex flex-col gap-32 md:gap-40">
          {services.map((s, i) => (
            <div key={s.title} className="flex flex-col border-t border-border pt-12">
              <SectionReveal>
                {/* Only show "WHAT I DO" on the first item */}
                {i === 0 && (
                  <div className="mb-8">
                    <SectionLabel>What I Do</SectionLabel>
                  </div>
                )}
                
                {/* Massive Heading */}
                <h2 className="text-[clamp(44px,7vw,110px)] font-light leading-[1.05] tracking-[-0.04em] mb-16">
                  {s.title}
                </h2>
              </SectionReveal>

              <SectionReveal delay={0.1}>
                {/* Alternating Two-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                  
                  {/* Text Column (Left on Even, Right on Odd) */}
                  <div className={`order-1 ${i % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <p className="text-[17.64px] font-normal leading-relaxed text-muted max-w-[600px]">
                      {s.desc}
                    </p>
                  </div>

                  {/* Tags Column (Right on Even, Left on Odd) */}
                  <div className={`order-2 ${i % 2 === 0 ? 'lg:order-2' : 'lg:order-1 flex justify-end lg:justify-start'}`}>
                    <div className="flex flex-wrap gap-[12px] max-w-[600px] justify-start lg:justify-center">
                      {s.tags.map((tag, tagIndex) => {
                        const tiltAngle = tagIndex % 2 === 0 ? '-2deg' : '3deg';
                        // Alternate the spin direction for a more organic feel
                        const spinClass = tagIndex % 2 === 0 ? 'animate-[spin_4s_linear_infinite]' : 'animate-[spin_4s_linear_infinite_reverse]';
                        return (
                          <div
                            key={tag}
                            className="
                              relative inline-flex overflow-hidden rounded-full p-[1px]
                              shadow-[0_0_12px_rgba(0,182,182,0.08),0_0_28px_rgba(0,182,182,0.04)]
                              hover:shadow-[0_0_20px_rgba(0,182,182,0.2),0_0_40px_rgba(0,182,182,0.1)]
                              hover:-translate-y-1 transition-all duration-300 group
                            "
                            style={{ 
                              transform: `rotate(${tiltAngle})`,
                              // Add a dark background base so when the gradient beam passes, the rest is subtly styled
                              backgroundColor: 'rgba(20,20,20,0.5)' 
                            }}
                          >
                            {/* The Revolving Beam Layer */}
                            <div className={`absolute top-1/2 left-1/2 w-[300%] aspect-square -translate-x-1/2 -translate-y-1/2 ${spinClass} opacity-70 group-hover:opacity-100 transition-opacity`}
                                 style={{ 
                                   background: 'conic-gradient(from 0deg, transparent 0%, transparent 10%, rgba(0, 182, 182, 0.3) 20%, rgba(0, 182, 182, 1) 25%, rgba(0, 182, 182, 0.3) 30%, transparent 40%, transparent 100%)' 
                                 }} 
                            />
                            {/* The Inner Pill */}
                            <span className="
                              relative z-10 flex items-center justify-center rounded-[9999px] bg-black 
                              px-[14px] py-[6px] text-[11px] md:text-[14px] font-medium text-[#f2f2f2]
                              whitespace-nowrap tracking-wide
                            ">
                              {tag}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </SectionReveal>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
