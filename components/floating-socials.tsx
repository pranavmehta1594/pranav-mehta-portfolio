"use client";

import { Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingSocials() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 flex flex-col gap-4"
    >
      <a
        href="https://github.com/pranavmehta1594"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub Profile"
        className="group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-cyan-500/10 sm:bg-black/50 border border-cyan-500/50 sm:border-white/10 text-white sm:text-zinc-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 shadow-xl backdrop-blur-md"
      >
        <Github className="w-5 h-5 sm:w-6 sm:h-6 scale-110 sm:scale-100 group-hover:scale-110 transition-transform duration-300" />
      </a>
      <a
        href="https://www.linkedin.com/in/pranav-mehta-736a4232b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn Profile"
        className="group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-500/10 sm:bg-black/50 border border-blue-500/50 sm:border-white/10 text-white sm:text-zinc-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 shadow-xl backdrop-blur-md"
      >
        <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 scale-110 sm:scale-100 group-hover:scale-110 transition-transform duration-300" />
      </a>
    </motion.div>
  );
}
