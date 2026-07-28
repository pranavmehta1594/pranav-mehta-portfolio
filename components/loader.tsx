"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock scrolling while loader is active
    document.body.style.overflow = "hidden";

    // Keep loader on screen for 3.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "auto";
    }, 3500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] bg-[#050505] flex flex-col items-center justify-center"
        >
          {/* Glowing Minimalist Spinner */}
          <div className="relative flex items-center justify-center">
            {/* Outer spinning glow */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute w-32 h-32 rounded-full border border-t-cyan-500 border-r-transparent border-b-blue-500 border-l-transparent opacity-40 blur-md"
            />
            {/* Inner precise ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute w-24 h-24 rounded-full border border-t-cyan-400 border-r-transparent border-b-transparent border-l-transparent"
            />
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative z-10 w-20 h-20 rounded-full overflow-hidden border-2 border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              <img
                src="/images/pranav-image.webp"
                alt="Pranav Mehta"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Name & Loading Progress */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 flex flex-col items-center gap-4"
          >
            <h2 className="text-white font-display font-semibold text-2xl tracking-wide mb-2">
              Pranav Mehta
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-zinc-400 text-xs font-mono uppercase tracking-[0.4em]">
                Initializing
              </span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_5px_rgba(6,182,212,0.8)]"
              />
            </div>

            {/* Progress Bar */}
            <div className="w-48 h-[1px] bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.2, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_15px_rgba(6,182,212,0.8)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
