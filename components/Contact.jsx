"use client";
import SectionReveal, { SectionLabel } from "./SectionReveal";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen relative overflow-hidden">
      <div className="min-h-screen flex flex-col justify-between pt-24 md:pt-28 pb-0">
        {/* Section label */}
        <SectionReveal className="px-6 md:px-16">
          <SectionLabel>Contact</SectionLabel>
        </SectionReveal>

        {/* Massive heading — both lines white, tighter spacing */}
        <SectionReveal className="flex-1 flex items-end px-6 md:px-16 pb-10">
          <h2 className="text-[clamp(80px,16.5vw,235px)] font-semibold leading-[0.85] tracking-[-0.04em]">
            <span className="text-white">Let&#39;s</span>
            <br />
            <span className="text-white">connect</span>
          </h2>
        </SectionReveal>

        {/* Footer bar */}
        <div className="flex flex-wrap justify-between items-center px-6 md:px-16 py-5 md:py-6 border-t border-border gap-y-4">
          <div className="flex items-center gap-6 md:gap-10">
            {["Privacy", "Legal", "Resume"].map((label) => (
              <a
                key={label}
                href="#"
                className="relative text-[11px] font-normal tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors duration-350 group"
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 w-full h-px bg-foreground scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-6 md:gap-10">
            <a
              href="https://www.linkedin.com/in/anandha-krishnan-366b72248"
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-[11px] font-normal tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors duration-350 group"
            >
              LinkedIn
              <span className="absolute -bottom-0.5 left-0 w-full h-px bg-foreground scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
            </a>
            <a
              href="https://github.com/Anandhakrishnans2003"
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-[11px] font-normal tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors duration-350 group"
            >
              GitHub
              <span className="absolute -bottom-0.5 left-0 w-full h-px bg-foreground scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
            </a>
            <a
              href="mailto:anandhakrishnans2003@gmail.com"
              className="relative text-[11px] font-normal tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors duration-350 group"
            >
              Email
              <span className="absolute -bottom-0.5 left-0 w-full h-px bg-foreground scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
