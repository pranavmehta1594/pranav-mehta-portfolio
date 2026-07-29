"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  User,
  Code2,
  Atom,
  PanelsTopLeft,
  Braces,
  FileCode2,
  Paintbrush,
  Component,
  Palette,
  Layout,
  Zap,
  Sparkles,
  Cpu,
  Layers,
  Globe,
  Wrench,
  GitBranch,
  GitMerge,
  Webhook,
  Network,
  RefreshCw,
  PackageCheck,
  Monitor,
  Sliders,
  Terminal,
} from "lucide-react";

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<"flowchart" | "slider">("flowchart");

  const pillars = [
    {
      icon: Code2,
      title: "React & Next.js Architecture",
      description:
        "Building scalable, modular web applications utilizing Server-Side Rendering (SSR), App Router, and component-driven architecture.",
      tags: ["React 19", "Next.js 15", "TypeScript"],
    },
    {
      icon: Layout,
      title: "Modern UI/UX & Responsive Design",
      description:
        "Crafting pixel-perfect, highly intuitive user interfaces with Tailwind CSS, custom glassmorphism, and responsive breakpoints.",
      tags: ["Tailwind CSS", "shadcn/ui", "Glassmorphism"],
    },
    {
      icon: Zap,
      title: "State & Performance Optimization",
      description:
        "Engineered for speed with efficient state management, lazy loading, asset optimization, and lightweight client-side bundles.",
      tags: ["Redux Toolkit", "Context API", "Performance"],
    },
    {
      icon: Sparkles,
      title: "Interactive Micro-Animations",
      description:
        "Elevating user engagement with smooth dynamic transitions, canvas physics, hover micro-interactions, and visual feedback.",
      tags: ["HTML5 Canvas", "CSS Animations", "UX Motion"],
    },
  ];

  const skillCategories = [
    {
      title: "Frontend Core",
      icon: Cpu,
      color: "from-cyan-500 to-blue-600",
      skills: [
        { name: "React.js", icon: Atom, level: "Expert", desc: "Hooks, Fiber, Context, Performance" },
        { name: "Next.js 15", icon: PanelsTopLeft, level: "Advanced", desc: "App Router, SSR, SSG, Server Actions" },
        { name: "TypeScript", icon: Braces, level: "Advanced", desc: "Strict Typing, Generics, Interfaces" },
        { name: "JavaScript", icon: FileCode2, level: "Expert", desc: "ES6+, Async/Await, Closures, DOM" },
      ],
    },
    {
      title: "UI & Styling",
      icon: Layers,
      color: "from-sky-400 to-cyan-500",
      skills: [
        { name: "Tailwind CSS", icon: Paintbrush, level: "Expert", desc: "Utility-first, Custom Themes, v4" },
        { name: "shadcn/ui", icon: Component, level: "Advanced", desc: "Radix UI Primitives, Accessible Components" },
        { name: "Glassmorphism", icon: Palette, level: "Expert", desc: "Backdrop Blur, Glowing Gradients" },
        { name: "CSS3 / SASS", icon: Layout, level: "Advanced", desc: "Flexbox, Grid, Keyframe Animations" },
      ],
    },
    {
      title: "State & Data",
      icon: Globe,
      color: "from-indigo-500 to-blue-500",
      skills: [
        { name: "Redux Toolkit", icon: GitMerge, level: "Advanced", desc: "Slices, RTK Query, Global State" },
        { name: "REST & Axios", icon: Webhook, level: "Expert", desc: "API Integration, Interceptors, Error Handling" },
        { name: "GraphQL", icon: Network, level: "Intermediate", desc: "Queries, Mutations, Apollo Client" },
        { name: "React Query", icon: RefreshCw, level: "Advanced", desc: "Server State, Caching, Revalidation" },
      ],
    },
    {
      title: "Tools & Workflow",
      icon: Wrench,
      color: "from-blue-400 to-teal-400",
      skills: [
        { name: "Git & GitHub", icon: GitBranch, level: "Expert", desc: "Version Control, CI/CD, Pull Requests" },
        { name: "Vite & Webpack", icon: Zap, level: "Advanced", desc: "Bundling, HMR, Module Resolution" },
        { name: "npm / pnpm", icon: PackageCheck, level: "Expert", desc: "Package Management, Workspaces" },
        { name: "VS Code", icon: Monitor, level: "Expert", desc: "Refactoring, Debugging, Custom Configs" },
      ],
    },
  ];

  const skillIconColors: Record<string, string> = {
    "React.js": "text-cyan-300",
    "Next.js 15": "text-zinc-100",
    TypeScript: "text-blue-300",
    JavaScript: "text-yellow-300",
    "Tailwind CSS": "text-sky-300",
    "shadcn/ui": "text-violet-300",
    Glassmorphism: "text-fuchsia-300",
    "CSS3 / SASS": "text-orange-300",
    "Redux Toolkit": "text-indigo-300",
    "REST & Axios": "text-emerald-300",
    GraphQL: "text-pink-300",
    "React Query": "text-red-300",
    "Git & GitHub": "text-orange-400",
    "Vite & Webpack": "text-violet-300",
    "npm / pnpm": "text-red-400",
    "VS Code": "text-blue-300",
  };

  const categoryIconColors = [
    "text-cyan-300",
    "text-sky-300",
    "text-indigo-300",
    "text-emerald-300",
  ];

  // Flat array for continuous infinite marquee slider
  const marqueeItems = [
    { name: "React 19", category: "Core", icon: Atom, tone: "text-cyan-300" },
    { name: "Next.js 15", category: "Framework", icon: PanelsTopLeft, tone: "text-zinc-100" },
    { name: "TypeScript", category: "Language", icon: Braces, tone: "text-blue-300" },
    { name: "Tailwind CSS", category: "Styling", icon: Paintbrush, tone: "text-sky-300" },
    { name: "Redux Toolkit", category: "State", icon: GitMerge, tone: "text-indigo-300" },
    { name: "shadcn/ui", category: "UI System", icon: Component, tone: "text-violet-300" },
    { name: "JavaScript ES6+", category: "Language", icon: FileCode2, tone: "text-yellow-300" },
    { name: "HTML5 Canvas", category: "Graphics", icon: Code2, tone: "text-orange-300" },
    { name: "REST APIs", category: "Data", icon: Webhook, tone: "text-emerald-300" },
    { name: "Git & GitHub", category: "Workflow", icon: GitBranch, tone: "text-orange-400" },
  ];

  return (
    <section id="about" className="relative py-10 md:py-16 bg-[#050505] border-t border-white/10 text-white overflow-hidden">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[250px] bg-blue-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/30 backdrop-blur-md text-xs font-mono font-semibold text-cyan-300 mb-4 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <User className="w-3.5 h-3.5 text-cyan-400" />
            <span>About Me & Technical Expertise</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl leading-[1.12]">
            Designing Digital Experiences{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              That Feel Effortless
            </span>{" "}
            & Perform Beautifully
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
            I&apos;m <strong className="text-slate-200">Pranav Mehta</strong>, a frontend developer building fast, accessible, and engaging interfaces with React, Next.js, and thoughtful motion.
          </p>
        </div>

        {/* 4 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 mb-24 border-y border-white/10">
          {pillars.map((pillar, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative py-8 md:py-10 border-b border-white/10 last:border-b-0 md:border-b-0"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-xs text-cyan-400/70">
                  0{index + 1}
                </span>
                <pillar.icon className="w-5 h-5 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />
                <span className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 to-transparent" />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-zinc-100 mb-3 tracking-tight group-hover:text-cyan-200 transition-colors">
                {pillar.title}
              </h3>

              <p className="text-sm text-zinc-400 leading-relaxed mb-6 max-w-xl">
                {pillar.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {pillar.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono font-medium text-zinc-500 transition-colors group-hover:text-zinc-300"
                  >
                    {tag}{tIdx < pillar.tags.length - 1 ? "  /" : ""}
                  </span>
                ))}
              </div>

              <span className="absolute bottom-0 left-0 h-px w-0 bg-cyan-400 transition-all duration-500 group-hover:w-2/3" />
            </motion.article>
          ))}
        </div>

        {/* ── TECHNICAL SKILLSET SECTION WITH ANIMATED UI ──────────────── */}
        <div className="pt-12 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div className="flex items-start gap-4">
              <span className="pt-1 font-mono text-xs text-cyan-400/70">02</span>
              <div>
                <div className="flex items-center gap-2 mb-3 text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  <span className="h-px w-6 bg-cyan-400" />
                  Expertise Index
                </div>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
                  Technical Skillset <span className="text-cyan-300">&amp; Stack</span>
                </h3>
                <p className="text-sm text-zinc-500 mt-2 max-w-xl">
                  A focused overview of the tools and systems I use to build reliable, high-performance digital products.
                </p>
              </div>
            </div>

            {/* View Mode Toggle Buttons */}
            <div className="flex items-center gap-5 border-b border-white/10 self-start lg:self-auto">
              <button
                onClick={() => setActiveTab("flowchart")}
                aria-label="Show skill categories"
                className={`flex items-center gap-2 px-1 py-2.5 border-b-2 text-xs font-semibold transition-all ${activeTab === "flowchart"
                  ? "border-cyan-400 text-cyan-300"
                  : "border-transparent text-zinc-500 hover:text-zinc-200"
                  }`}
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>Flowchart Map</span>
              </button>
              <button
                onClick={() => setActiveTab("slider")}
                aria-label="Show animated skill slider"
                className={`flex items-center gap-2 px-1 py-2.5 border-b-2 text-xs font-semibold transition-all ${activeTab === "slider"
                  ? "border-cyan-400 text-cyan-300"
                  : "border-transparent text-zinc-500 hover:text-zinc-200"
                  }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Animated Slider</span>
              </button>
            </div>
          </div>

          {/* MODE 1: INTERACTIVE FLOWCHART NODE DIAGRAM */}
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "flowchart" && (
              <motion.div
                key="flowchart"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="relative py-8 sm:py-10 overflow-hidden"
              >
                {/* Core capability index */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-2 pb-4 border-b border-white/10 relative z-10">
                  <div className="flex items-center gap-3 group">
                    <span className="font-mono text-xs text-cyan-400/70">01</span>
                    <Terminal className="w-4 h-4 text-cyan-400 transition-transform duration-300 group-hover:rotate-12" />
                    <span className="font-mono font-semibold text-xs text-zinc-200 uppercase tracking-[0.16em]">
                      Core technical stack
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-600 uppercase tracking-[0.18em]">
                    04 domains / 16 skills
                  </span>
                </div>

                {/* Flowchart Branches (4 Domain Nodes) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 relative z-10">
                  {skillCategories.map((category, catIdx) => (
                    <motion.article
                      key={catIdx}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: catIdx * 0.08 }}
                      className="relative flex flex-col py-5 lg:px-5 lg:border-r border-white/10 last:border-0 group"
                    >
                      {/* Top Connector Branch Badge */}
                      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
                        <category.icon className={`w-4 h-4 ${categoryIconColors[catIdx]}`} />
                        <h4 className="text-xs font-bold text-zinc-200 uppercase tracking-wider font-mono">
                          {category.title}
                        </h4>
                      </div>

                      {/* Node Children Skills */}
                      <div className="space-y-0 flex-1">
                        {category.skills.map((skill, sIdx) => (
                          <motion.div
                            key={sIdx}
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.35 }}
                            whileHover={{ x: 6 }}
                            transition={{ duration: 0.35, delay: sIdx * 0.06 }}
                            className="group/item py-3.5 border-b border-white/5 transition-colors hover:border-cyan-500/30"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2.5">
                                <motion.span
                                  whileHover={{ rotate: 10, scale: 1.18 }}
                                  className="shrink-0"
                                >
                                  <skill.icon className={`w-4 h-4 ${skillIconColors[skill.name] ?? "text-cyan-300"}`} />
                                </motion.span>
                                <span className="text-xs font-bold text-zinc-300 group-hover/item:text-cyan-200 transition-colors">
                                  {skill.name}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400/80">
                                {skill.level}
                              </span>
                            </div>
                            <p className="text-[11px] text-zinc-500 leading-snug">
                              {skill.desc}
                            </p>
                            <div className="mt-2 h-px w-full bg-white/5 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{
                                  width:
                                    skill.level === "Expert"
                                      ? "92%"
                                      : skill.level === "Advanced"
                                        ? "78%"
                                        : "62%",
                                }}
                                viewport={{ once: true, amount: 0.35 }}
                                transition={{ duration: 0.8, delay: sIdx * 0.06 + 0.15, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400"
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}

            {/* MODE 2: DUAL-DIRECTION CONTINUOUS ANIMATED MARQUEE SLIDER */}
            {activeTab === "slider" && (
              <motion.div
                key="slider"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="relative py-8 border-y border-white/10 overflow-hidden space-y-6"
              >
                <div className="flex items-center gap-3 px-1 mb-2">
                  <span className="h-px w-6 bg-cyan-400" />
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.16em]">
                    Hover to pause and inspect
                  </span>
                </div>

                {/* Row 1: Left Moving Infinite Marquee */}
                <div className="overflow-hidden w-full relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent z-10" />
                  <div className="animate-marquee gap-4">
                    {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -4, scale: 1.04 }}
                        className="group flex items-center gap-3 px-4 py-3 border-l border-white/15 text-zinc-300 transition-colors hover:border-cyan-400 hover:text-zinc-100 shrink-0"
                      >
                        <motion.span
                          whileHover={{ rotate: 12, scale: 1.15 }}
                          className="shrink-0"
                        >
                          <item.icon className={`w-5 h-5 ${item.tone}`} />
                        </motion.span>
                        <div>
                          <div className="text-sm font-bold tracking-tight">{item.name}</div>
                          <div className="text-[10px] font-mono opacity-70 uppercase tracking-wider">
                            {item.category}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050505] to-transparent z-10" />
                </div>

                {/* Row 2: Right Moving Infinite Marquee */}
                <div className="overflow-hidden w-full relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent z-10" />
                  <div className="animate-marquee-reverse gap-4">
                    {[...marqueeItems, ...marqueeItems].reverse().map((item, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -4, scale: 1.04 }}
                        className="group flex items-center gap-3 px-4 py-3 border-l border-white/15 text-zinc-300 transition-colors hover:border-cyan-400 hover:text-zinc-100 shrink-0"
                      >
                        <motion.span
                          whileHover={{ rotate: -12, scale: 1.15 }}
                          className="shrink-0"
                        >
                          <item.icon className={`w-5 h-5 ${item.tone}`} />
                        </motion.span>
                        <div>
                          <div className="text-sm font-bold tracking-tight">{item.name}</div>
                          <div className="text-[10px] font-mono opacity-70 uppercase tracking-wider">
                            {item.category}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050505] to-transparent z-10" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
