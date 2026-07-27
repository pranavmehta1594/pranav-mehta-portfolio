"use client";

import KineticGrid from "@/components/ui/kinetic-grid";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  FileText,
  Code2,
  Cpu,
  Layers,
  Globe,
  CheckCircle2,
} from "lucide-react";

export default function HeroSection() {
  return (
    <KineticGrid globalColor="default" className="min-h-screen">
      {/* Navigation Header */}
      <header className="w-full border-b border-white/10 bg-slate-950/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 group-hover:border-blue-400/40 transition-colors">
              <Terminal className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-white font-semibold text-lg tracking-tight group-hover:text-blue-300 transition-colors">
              Alex Rivera
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          {/* Action & Socials */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-lg shadow-blue-500/20 transition-all border border-blue-400/30"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 flex flex-col items-center text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md text-xs font-medium text-blue-300 mb-8 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Available for New Projects & Senior Roles</span>
        </div>

        {/* Main Headline */}
        <h1 className="max-w-4xl text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
          Architecting High-Performance{" "}
          <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
            Digital Experiences
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed mb-10">
          Full-Stack Engineer & Systems Architect specializing in interactive UI,
          high-scale cloud architectures, and modern web applications.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/25 border border-blue-400/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#resume"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/15 hover:border-white/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <FileText className="w-4 h-4 text-slate-300" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 max-w-3xl mb-16">
          {[
            { icon: Code2, label: "React / Next.js" },
            { icon: Layers, label: "TypeScript" },
            { icon: Cpu, label: "Node.js & Python" },
            { icon: Globe, label: "Tailwind CSS" },
            { icon: CheckCircle2, label: "GraphQL & REST" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/60 border border-white/10 backdrop-blur-sm text-xs font-medium text-slate-300 hover:border-white/20 transition-colors"
            >
              <item.icon className="w-3.5 h-3.5 text-blue-400" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          {[
            { metric: "5+", label: "Years Experience" },
            { metric: "35+", label: "Completed Projects" },
            { metric: "99.9%", label: "System Reliability" },
            { metric: "100k+", label: "Active Users Served" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-slate-900/40 border border-white/10 backdrop-blur-md text-center hover:border-blue-500/30 transition-all hover:bg-slate-900/60"
            >
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1 tracking-tight">
                {stat.metric}
              </div>
              <div className="text-xs text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </KineticGrid>
  );
}
