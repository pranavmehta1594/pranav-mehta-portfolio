"use client";

import { motion } from "framer-motion";
import { 
  Briefcase, 
  Code2, 
  Laptop, 
  Rocket, 
  Target, 
  Code
} from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      id: "react-dev",
      role: "React.js Developer",
      company: "WebSenor pvt ltd",
      period: "October 2025 - Present",
      description: "Leading development of scalable web applications using React.js and modern frontend technologies. Architecting robust solutions and mentoring junior developers.",
      skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
      icon: Code2,
      nodeIcon: Briefcase,
      color: "text-cyan-400",
      borderColor: "border-cyan-500/50",
      bgColor: "bg-cyan-500/10",
      lineColor: "bg-cyan-500/50"
    },
    {
      id: "freelance",
      role: "Freelance Web Developer",
      company: "Self-Employed",
      period: "July 2025 - Present",
      description: "Built responsive and interactive user interfaces for diverse clients. Focused on creating seamless user experiences, managing end-to-end project lifecycles and delivering high-quality software.",
      skills: ["Full Stack", "React", "Node.js", "Framer Motion"],
      icon: Laptop,
      nodeIcon: Code,
      color: "text-fuchsia-400",
      borderColor: "border-fuchsia-500/50",
      bgColor: "bg-fuchsia-500/10",
      lineColor: "bg-fuchsia-500/50"
    },
    {
      id: "intern",
      role: "Web Development Intern",
      company: "WebSenor pvt ltd",
      period: "June 2025 - September 2025",
      description: "Started my journey in web development by contributing to live production projects. Assisted in debugging complex UI issues and learned core web technologies and best practices.",
      skills: ["JavaScript", "HTML/CSS", "React.js", "Git"],
      icon: Rocket,
      nodeIcon: Target,
      color: "text-emerald-400",
      borderColor: "border-emerald-500/50",
      bgColor: "bg-emerald-500/10",
      lineColor: "bg-emerald-500/50"
    },
  ];

  return (
    <section id="experience" className="relative py-24 bg-[#050505] border-t border-white/10 text-white overflow-hidden font-sans">
      
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-900/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-fuchsia-900/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header matching existing theme */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/30 backdrop-blur-md text-xs font-mono font-semibold text-cyan-300 mb-6 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>Professional Journey</span>
          </div>
          
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Experience That <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">Drives Results</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base md:text-lg">
            A journey of continuous learning, growth, and delivering impactful solutions through innovative technology.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Central Vertical Line (hidden on small screens) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2 z-0" />

          <div className="space-y-12 md:space-y-0 relative z-10">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={exp.id} className="relative flex flex-col md:flex-row items-center justify-between w-full md:min-h-[220px]">
                  
                  {/* Left Spacer / Card (Desktop) */}
                  <div className={`w-full md:w-[45%] flex ${isEven ? 'md:justify-end' : 'md:justify-start order-1 md:order-none'}`}>
                    {isEven && (
                      <TimelineCard exp={exp} isEven={isEven} />
                    )}
                  </div>

                  {/* Central Node & Connecting Lines (Desktop) */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 flex-col items-center justify-center w-[10%]">
                    {/* Node */}
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      className={`relative flex items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-[#0a0a0a] z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]`}
                    >
                      <div className={`absolute inset-0 rounded-full ${exp.bgColor} blur-sm`} />
                      <exp.nodeIcon className={`w-5 h-5 ${exp.color} relative z-10`} />
                      
                      {/* Connecting Line to Card */}
                      <div className={`absolute top-1/2 -translate-y-1/2 h-px w-8 lg:w-16 ${exp.lineColor} z-10 ${isEven ? 'right-full' : 'left-full'}`}>
                        {/* Dot on the card side */}
                        <div className={`absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${exp.lineColor} ${isEven ? 'left-0' : 'right-0'}`} />
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Spacer / Card (Desktop) */}
                  <div className={`w-full md:w-[45%] flex ${!isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                    {!isEven && (
                      <TimelineCard exp={exp} isEven={isEven} />
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

// Subcomponent for the card to keep the main code cleaner
function TimelineCard({ exp, isEven }: { exp: any, isEven: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group w-full bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 transition-all shadow-xl"
    >
      <div className="flex items-start gap-4 sm:gap-6 mb-4">
        {/* Icon Box */}
        <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/5 border border-white/10 shrink-0 group-hover:scale-110 transition-transform duration-500">
          <exp.icon className={`w-6 h-6 sm:w-7 sm:h-7 ${exp.color}`} />
        </div>
        
        {/* Title & Meta */}
        <div className="flex flex-col">
          <span className={`font-mono text-[10px] sm:text-xs font-medium uppercase tracking-wider ${exp.color} mb-1 opacity-90`}>
            {exp.period}
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-100 mb-1 group-hover:text-white transition-colors">
            {exp.role}
          </h3>
          <span className={`text-sm ${exp.color} opacity-80 font-medium`}>
            {exp.company}
          </span>
        </div>
      </div>

      <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6 group-hover:text-zinc-300 transition-colors">
        {exp.description}
      </p>

      {/* Skills Tags */}
      <div className="flex flex-wrap gap-2">
        {exp.skills.map((skill: string, i: number) => (
          <span
            key={i}
            className="px-2.5 py-1 text-[11px] font-mono font-medium rounded-md border border-white/10 bg-white/5 text-zinc-400 transition-colors group-hover:text-zinc-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
