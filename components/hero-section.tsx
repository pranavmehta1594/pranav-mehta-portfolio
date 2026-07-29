"use client";

import { useState, useEffect } from "react";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import {
  ArrowRight,
  Github,
  Linkedin,
  Sparkles,
  Terminal,
  FileText,
  Code2,
  Cpu,
  Layers,
  Globe,
  CheckCircle2,
} from "lucide-react";

const ROLES = [
  "Frontend Developer",
  "React.js Developer",
  "Full-Stack Engineer",
  "UI/UX Enthusiast",
];

function TypewriterText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 35 : 75;
    const pauseDelay = isDeleting ? 0 : 1800;

    let timer: NodeJS.Timeout;

    if (!isDeleting && currentText === role) {
      timer = setTimeout(() => setIsDeleting(true), pauseDelay);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      timer = setTimeout(() => {
        const nextText = isDeleting
          ? role.substring(0, currentText.length - 1)
          : role.substring(0, currentText.length + 1);
        setCurrentText(nextText);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  return (
    <div className="flex flex-col items-start gap-2.5 my-4 w-full">
      {/* Sub-greeting with Glass Pill */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-inner">
        <span className="text-xs sm:text-sm font-medium text-zinc-400">
          Hello, I'm{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-zinc-100 bg-clip-text text-transparent font-bold">
            Pranav Mehta
          </span>{" "}
          👋
        </span>
      </div>

      {/* Main Animated Headline */}
      <div className="min-h-[72px] sm:min-h-[84px] lg:min-h-[104px] flex items-center">
        <h1 className="font-display text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-100 leading-[1.1] text-left">
          I am a{" "}
          <span className="inline-block relative bg-gradient-to-r from-cyan-200 via-sky-200 to-indigo-200 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(56,189,248,0.25)]">
            {currentText}
            <span className="inline-block w-[3px] h-[0.85em] bg-cyan-400 ml-1.5 align-baseline animate-pulse rounded-full shadow-[0_0_10px_#22d3ee]" />
          </span>
        </h1>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <div className="min-h-0 lg:min-h-screen flex flex-col justify-between bg-[#050505] text-zinc-100 pb-4 md:py-0">


      {/* Full Hero Presentation with Spotlight and Interactive Spline Scene */}
      <section className="relative flex-1 flex items-start lg:items-center w-full min-h-0 lg:min-h-[calc(100svh-4rem)] overflow-hidden pt-16 md:pt-0">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          size={350}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch w-full max-w-7xl min-h-0 lg:min-h-[calc(100svh-4rem)] mx-auto px-4 sm:px-6 pb-8 sm:pb-12 lg:pt-8 lg:pb-16">
          {/* Left Content Column */}
          <div className="lg:col-span-7 relative z-10 flex flex-col justify-start lg:justify-center items-start lg:pr-12">
            {/* Availability Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 backdrop-blur-md text-xs font-semibold text-cyan-300 mb-4 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-mono tracking-wide">Available for Frontend & React Roles</span>
            </div>

            {/* Dynamic Typewriter Greeting & Headline */}
            <TypewriterText />

            {/* Portfolio Description */}
            <p className="text-sm sm:text-base text-zinc-400 leading-7 font-normal mb-7 max-w-lg">
              Building interactive 3D web experiences, modern React.js applications, and high-performance user interfaces with cutting-edge web technologies.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto mb-8">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById("projects");
                  if (element) {
                    const top = element.getBoundingClientRect().top + window.scrollY - 64;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-zinc-100 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-xl shadow-cyan-500/25 border border-cyan-400/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/resume/pranav-mehta-resume.pdf"
                download="Pranav_Mehta_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-zinc-300 bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-white/30 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Tech Stack Pills */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-2 w-full sm:w-auto">
              {[
                { icon: Code2, label: "React 19" },
                { icon: Layers, label: "Next.js 16" },
                { icon: Cpu, label: "TypeScript" },
                { icon: Globe, label: "Tailwind CSS" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 sm:py-1.5 rounded-lg bg-white/[0.03] border border-white/10 backdrop-blur-md text-[13px] sm:text-xs font-mono font-medium text-zinc-400 hover:border-cyan-500/40 hover:text-zinc-200 transition-all shadow-sm"
                >
                  <item.icon className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Spline 3D Scene */}
          <div className="hidden lg:flex lg:col-span-5 relative w-full flex-col items-center justify-center overflow-visible lg:min-h-full mt-12 lg:mt-0">
            <div className="w-full h-full min-h-[400px]">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
