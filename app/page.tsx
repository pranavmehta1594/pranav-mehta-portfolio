"use client";

import { useRef, useState, useEffect } from "react";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import ExperienceSection from "@/components/experience-section";
import ContactSection from "@/components/contact-section";
import FloatingSocials from "@/components/floating-socials";
import Loader from "@/components/loader";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sectionRefs = [
        { id: "hero", ref: heroRef },
        { id: "experience", ref: experienceRef },
        { id: "projects", ref: projectsRef },
        { id: "about", ref: aboutRef },
        { id: "contact", ref: contactRef },
      ];

      // We add an offset (e.g., 300px) so the section becomes active 
      // right as its title enters the top portion of the screen.
      const scrollPosition = window.scrollY + 300; 

      let currentActive = "hero";
      for (const section of sectionRefs) {
        if (section.ref.current) {
          const offsetTop = section.ref.current.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= offsetTop) {
            currentActive = section.id;
          }
        }
      }

      setActiveSection(currentActive);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Trigger immediately on load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      // Offset for the sticky navbar height (64px)
      const top = ref.current.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-zinc-100">
      <Loader />
      
      <Navbar 
        activeSection={activeSection}
        onNavigate={(section) => {
          if (section === "hero") scrollToSection(heroRef);
          if (section === "about") scrollToSection(aboutRef);
          if (section === "experience") scrollToSection(experienceRef);
          if (section === "projects") scrollToSection(projectsRef);
          if (section === "contact") scrollToSection(contactRef);
        }}
      />
      
      <div id="hero" ref={heroRef}>
        <HeroSection />
      </div>
      <div id="experience" ref={experienceRef}>
        <ExperienceSection />
      </div>
      <div id="projects" ref={projectsRef}>
        <ProjectsSection />
      </div>
      <div id="about" ref={aboutRef}>
        <AboutSection />
      </div>
      <div id="contact" ref={contactRef}>
        <ContactSection />
      </div>

      <footer className="w-full py-8 text-center border-t border-white/10 bg-[#050505] text-zinc-500 text-sm">
        <p>© {new Date().getFullYear()} Pranav Mehta. All rights reserved.</p>
      </footer>

      <FloatingSocials />
    </main>
  );
}
