"use client";

import { motion, useInView } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";
import React, { useRef, useState, useEffect } from "react";

const projects = [
  {
    id: 1,
    type: "company",
    title: "First Choice Limo",
    description:
      "Experience luxury transportation services in Nassau, Bahamas. First Choice Limo offers professional chauffeurs, premium fleet, and exceptional service for all your travel needs.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    videoUrl: "/videos/fcl-video.mp4",
    liveUrl: "https://www.fchoicelimo.com/",
  },
  {
    id: 2,
    type: "company",
    title: "Roadside Tire Rescue",
    description:
      "Fast & reliable 24/7 roadside tyre rescue in Bahamas. Get emergency tire repair, battery jumpstart, towing & lockout services anytime, anywhere.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    videoUrl: "/videos/rtr-video.mp4",
    liveUrl: "https://roadsidetirerescue.com/",
  },
  {
    id: 3,
    type: "company",
    title: "Setlo",
    description:
      "India's circular debt settlement app. Track informal debts, detect debt loops, and close obligations without money transfer.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    videoUrl: "/videos/setlo-video.mp4",
    liveUrl: "https://www.setlo.in/",
  },
  {
    id: 4,
    type: "personal",
    title: "EntryEdge",
    description:
      "Professional business consulting firm offering company registration, GST, accounting, taxation, and business growth solutions.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    videoUrl: "/videos/entry-edge-video.mp4",
    liveUrl: "https://www.entryedge.in/",
  },
  {
    id: 5,
    type: "personal",
    title: "3S Technoplast",
    description:
      "Trusted HDPE plastic packaging manufacturer in Changodar, Ahmedabad. Bottles, jars, jerry cans and tablet containers for pharma, cosmetics, food & chemicals.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    videoUrl: "/videos/3s-technoplast.mp4",
    liveUrl: "https://teal-weave-solutions.vercel.app/",
  },
  {
    id: 6,
    type: "company",
    title: "NLF Flower & Cake",
    description:
      "Hand-tied bouquets, cakes, and thoughtful gifts delivered with care. Same-day delivery available across the city.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    videoUrl: "/videos/flowerstore-video.mp4",
    liveUrl: "https://flowersstoreonline.in/",
  },
  {
    id: 7,
    type: "personal",
    title: "GO Clinic",
    description:
      "Transform your clinic operations with GO Clinic - India's leading healthcare SaaS platform. WhatsApp appointments, AI-powered consultations, ABDM compliance, and smart billing.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    videoUrl: "/videos/goclinic-video.mp4",
    liveUrl: "https://www.goclinic.online/",
  }
];

const LaptopMockup = ({ videoUrl }: { videoUrl?: string }) => {
  return (
    <div className="relative mx-auto w-full max-w-[600px] perspective-1000">
      <motion.div
        initial={{ rotateX: 15, opacity: 0, y: 50 }}
        whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="relative rounded-t-2xl border-[6px] border-zinc-800 bg-zinc-950 p-2 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          <div className="relative overflow-hidden rounded-lg bg-black border border-zinc-800/50 aspect-[16/10]">
            <div className="absolute top-0 inset-x-0 mx-auto w-16 h-3 bg-zinc-800 rounded-b-md flex justify-center items-end pb-[2px] z-20">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500/20 shadow-[0_0_8px_rgba(59,130,246,0.5)] flex items-center justify-center">
                <div className="w-0.5 h-0.5 bg-zinc-400 rounded-full"></div>
              </div>
            </div>
            {videoUrl ? (
              <video
                key={videoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover z-10 animate-in fade-in duration-700"
                src={videoUrl}
              />
            ) : (
              <div className="absolute inset-0 h-full w-full bg-zinc-900 z-10 flex items-center justify-center">
                <span className="text-zinc-600 font-medium">No Signal</span>
              </div>
            )}
          </div>
        </div>
        <div className="relative mx-auto w-[105%] -ml-[2.5%] h-3 sm:h-4 rounded-b-2xl bg-gradient-to-b from-zinc-500 to-zinc-700 shadow-xl overflow-hidden flex flex-col justify-between">
          <div className="h-0.5 bg-zinc-400 w-full opacity-50" />
          <div className="h-1 sm:h-1.5 bg-zinc-800 w-24 sm:w-32 mx-auto rounded-t-sm shadow-[inset_0_1px_1px_rgba(0,0,0,0.5)]" />
        </div>
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-6 bg-black/60 blur-xl rounded-[100%]" />
      </motion.div>
    </div>
  );
};

const TimelineProjectItem = ({
  project,
  index,
  activeProjectIndex,
  setActiveProjectIndex,
}: {
  project: (typeof projects)[0];
  index: number;
  activeProjectIndex: number;
  setActiveProjectIndex: (index: number) => void;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (isInView) {
      setActiveProjectIndex(index);
    }
  }, [isInView, index, setActiveProjectIndex]);

  const isActive = activeProjectIndex === index;

  return (
    <div
      className="min-h-0 lg:min-h-[90vh] flex flex-col justify-center py-12 lg:py-24 relative"
    >
      {/* Timeline Node */}
      <div className="absolute left-0 top-20 lg:top-1/2 -translate-y-1/2 flex items-center justify-center w-12 bg-[#050505] py-4 z-20">
        <div
          className={`font-mono transition-all duration-500 ${isActive
            ? "text-emerald-400 text-2xl font-bold scale-110 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]"
            : "text-zinc-700 text-lg font-medium"
            }`}
        >
          {(index + 1).toString().padStart(2, "0")}
        </div>
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className="w-full pl-16 sm:pl-20 lg:pr-12"
      >
        {/* Mobile Laptop Visual - only visible on small screens */}
        <div className="block lg:hidden w-full mb-8 pointer-events-none">
          <LaptopMockup videoUrl={project.videoUrl} />
        </div>

        <div className="flex items-center gap-3 mb-4">
          <span
            className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md ${project.type === "company"
              ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
              : "bg-purple-500/10 text-purple-400 border border-purple-500/20"
              }`}
          >
            {project.type === "company" ? "Company Project" : "Personal / Freelance"}
          </span>
        </div>
        <h3 className={`text-4xl lg:text-5xl font-bold mb-6 transition-colors duration-500 ${isActive ? 'text-white' : 'text-zinc-400'}`}>
          {project.title}
        </h3>
        
        <div className="bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm p-6 lg:p-8 rounded-2xl mb-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
          <ul className="list-disc pl-5 space-y-3 text-zinc-300 leading-relaxed text-base lg:text-lg marker:text-emerald-500/70">
            {project.description.split('.').map((point, i) => {
              const trimmed = point.trim();
              return trimmed ? (
                <li key={i}>{trimmed}.</li>
              ) : null;
            })}
          </ul>
        </div>

        <div className="flex flex-nowrap sm:flex-wrap gap-2 mb-6 sm:mb-10 overflow-x-auto pb-1 sm:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="whitespace-nowrap px-2.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-sm font-medium text-emerald-300/80 bg-emerald-500/10 border border-emerald-500/20 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3.5 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10 w-full sm:w-auto text-sm sm:text-base"
          >
            View Project <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default function ProjectsSection() {
  const [filter, setFilter] = useState<"all" | "company" | "personal">("all");
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.type === filter
  );

  useEffect(() => {
    setActiveProjectIndex(0);
  }, [filter]);

  return (
    <section className="relative py-10 md:py-16 bg-[#050505]">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[128px] -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[128px] translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Header and Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-2xl text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/30 backdrop-blur-md text-xs font-mono font-semibold text-cyan-300 mb-4 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>Selected Works</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
              Featured <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-lg text-zinc-400">
              A collection of my recent work, highlighting my expertise in building
              scalable web applications and modern user interfaces.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 w-full sm:w-auto sm:flex sm:inline-flex items-center max-w-full"
          >
            {(["all", "company", "personal"] as const).map((tab) => {
              const tabLabels: Record<string, React.ReactNode> = {
                all: "All",
                company: (
                  <>
                    <span className="sm:hidden">Company</span>
                    <span className="hidden sm:inline">Company Projects</span>
                  </>
                ),
                personal: (
                  <>
                    <span className="sm:hidden">Personal</span>
                    <span className="hidden sm:inline">Personal / Freelance</span>
                  </>
                )
              };
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`relative flex items-center justify-center w-full sm:w-auto px-2 py-3 sm:px-6 sm:py-3 text-[11px] sm:text-sm font-semibold transition-colors duration-300 whitespace-nowrap overflow-hidden border-r border-zinc-800/50 last:border-r-0 ${isActive
                      ? "text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]"
                      : "text-zinc-500 hover:text-zinc-300"
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute inset-0 border-b-2 border-cyan-400"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{tabLabels[tab]}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Scrollable Timeline Layout */}
        <div className="flex relative items-start">

          {/* Left Side: Scrollable Text with Timeline */}
          <div className="w-full lg:w-1/2 flex flex-col relative z-10">
            {/* The Vertical Line */}
            {filteredProjects.length > 0 && (
              <div className="absolute left-6 top-12 bottom-12 w-[2px] bg-zinc-800/50 rounded-full z-0 overflow-hidden">
                <motion.div
                  className="w-full bg-emerald-500 rounded-full"
                  initial={{ height: "0%" }}
                  animate={{ height: `${((activeProjectIndex + 1) / filteredProjects.length) * 100}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
            )}

            {filteredProjects.length === 0 ? (
              <div className="min-h-[50vh] flex items-center pl-16 text-zinc-500">
                No projects found.
              </div>
            ) : (
              filteredProjects.map((project, index) => (
                <TimelineProjectItem
                  key={project.id}
                  project={project}
                  index={index}
                  activeProjectIndex={activeProjectIndex}
                  setActiveProjectIndex={setActiveProjectIndex}
                />
              ))
            )}
          </div>

          {/* Right Side: Sticky Laptop (Desktop Only) */}
          {filteredProjects.length > 0 && (
            <div className="hidden lg:flex w-1/2 sticky top-0 h-screen items-center justify-center pointer-events-none">
              <LaptopMockup
                videoUrl={filteredProjects[activeProjectIndex]?.videoUrl}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
