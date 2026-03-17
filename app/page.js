import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Principles from "@/components/Principles";
import Testimonials from "@/components/Testimonials";
import Innovation from "@/components/Innovation";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import SmoothScroll from "@/components/SmoothScroll";
import { Divider } from "@/components/SectionReveal";

export default function Home() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />

      {/* Edge Glow */}
      <div className="fixed top-0 right-0 w-[300px] h-full bg-gradient-to-l from-[rgba(20,40,80,0.12)] to-transparent pointer-events-none z-0" />

      <SmoothScroll>
        <main>
          <Hero />
          <Welcome />
          <Divider />
          <Services />
          <Divider />
          <Projects />
          <Divider />
          <Experience />
          <Divider />
          <About />
          <Divider />
          <Principles />
          <Divider />
          <Testimonials />
          <Divider />
          <Innovation />
          <Divider />
          <Achievements />
          <Divider />
          <Contact />
        </main>
      </SmoothScroll>
    </>
  );
}
