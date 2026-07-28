"use client";

import { Github, Linkedin, Terminal } from "lucide-react";
import Image from "next/image";

interface NavbarProps {
  onNavigate?: (section: string) => void;
  activeSection?: string;
}

export default function Navbar({ onNavigate, activeSection = "hero" }: NavbarProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, section: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(section);
    }
  };

  const navLinks = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="w-full border-b border-white/10 bg-[#050505]/70 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" onClick={(e) => handleNav(e, 'hero')} className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-cyan-500/30 group-hover:border-cyan-400 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <img 
              src="/images/pranav-image.webp"
              alt="Pranav Mehta"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-zinc-100 font-bold text-lg tracking-tight group-hover:text-cyan-200 transition-colors">
            Pranav Mehta
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNav(e, link.id)}
              className={`relative transition-colors hover:text-zinc-100 ${
                activeSection === link.id ? "text-zinc-100 font-semibold" : ""
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
              )}
            </a>
          ))}
        </nav>

        {/* Action & Socials */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/pranavmehta1594"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="p-2 text-zinc-500 hover:text-zinc-100 hover:bg-white/10 rounded-lg transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/pranav-mehta-736a4232b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 text-zinc-500 hover:text-zinc-100 hover:bg-white/10 rounded-lg transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNav(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center px-4.5 py-2 text-xs font-semibold text-zinc-100 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg shadow-lg shadow-cyan-500/20 transition-all border border-cyan-400/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </header>
  );
}
