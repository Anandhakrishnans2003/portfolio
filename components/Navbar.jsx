"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const links = [
  { label: "What I Do", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About Me", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${
        scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-[20px]" : "bg-transparent"
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center justify-between px-5 md:px-10 py-4 md:py-5">
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "#hero")}
          className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white"
        >
          Anandha Krishnan
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="relative text-[12px] font-medium tracking-[0.1em] uppercase text-white hover:text-white/70 transition-colors duration-350 py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-1 z-[1001]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className={`w-5 h-px bg-white transition-transform duration-350 ${mobileOpen ? "rotate-45 translate-y-[3px]" : ""}`} />
          <span className={`w-5 h-px bg-white transition-opacity duration-350 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-px bg-white transition-transform duration-350 ${mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 w-[280px] h-screen bg-[#0a0a0a]/97 backdrop-blur-[30px] flex flex-col justify-center gap-5 px-10 border-l border-white/[0.08] transition-transform duration-500 md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleClick(e, link.href)}
            className="text-[12px] font-medium tracking-[0.1em] uppercase text-white hover:text-white/70 transition-colors duration-350"
          >
            {link.label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
