"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 bg-[#050505] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-32">

        {/* Left Column: Typography & Contact Info */}
        <div className="flex-1 flex flex-col justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05] mb-8">
              Let's start a <br className="hidden sm:block" />
              <span className="text-zinc-600">project together.</span>
            </h2>
            <p className="text-zinc-400 text-lg sm:text-xl max-w-md leading-relaxed mb-16">
              I'm currently available for freelance work and full-time opportunities. Drop me a line and let's talk about your project.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-10"
          >
            <div className="flex flex-col gap-2 group">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-[0.2em]">Contact Details</span>
              <a
                href="mailto:pranavmehta933@gmail.com"
                className="text-lg sm:text-xl font-medium text-zinc-200 hover:text-white transition-colors relative inline-flex w-max"
              >
                pranavmehta933@gmail.com
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-[0.2em]">Based In</span>
              <span className="text-lg sm:text-xl font-medium text-zinc-200">
                Ahmedabad, Gujarat
              </span>
            </div>


          </motion.div>
        </div>

        {/* Right Column: Sleek Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full lg:w-[500px]"
        >
          <form className="flex flex-col gap-8 w-full">

            <div className="relative group">
              <input
                type="text"
                id="name"
                required
                className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent"
                placeholder="What's your name?"
              />
              <label
                htmlFor="name"
                className="absolute left-0 top-4 text-zinc-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-valid:-top-3 peer-valid:text-xs peer-valid:text-zinc-500 cursor-text"
              >
                What's your name?
              </label>
            </div>

            <div className="relative group">
              <input
                type="email"
                id="email"
                required
                className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent"
                placeholder="Your email address"
              />
              <label
                htmlFor="email"
                className="absolute left-0 top-4 text-zinc-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-valid:-top-3 peer-valid:text-xs peer-valid:text-zinc-500 cursor-text"
              >
                Your email address
              </label>
            </div>

            <div className="relative group">
              <input
                type="text"
                id="subject"
                required
                className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent"
                placeholder="Subject"
              />
              <label
                htmlFor="subject"
                className="absolute left-0 top-4 text-zinc-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-valid:-top-3 peer-valid:text-xs peer-valid:text-zinc-500 cursor-text"
              >
                Subject
              </label>
            </div>

            <div className="relative group mt-2">
              <textarea
                id="message"
                required
                rows={4}
                className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent resize-none"
                placeholder="Tell me about your project"
              />
              <label
                htmlFor="message"
                className="absolute left-0 top-4 text-zinc-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-valid:-top-3 peer-valid:text-xs peer-valid:text-zinc-500 cursor-text"
              >
                Tell me about your project...
              </label>
            </div>

            <button
              type="submit"
              onClick={(e) => e.preventDefault()}
              className="mt-6 flex items-center justify-center gap-3 w-full sm:w-auto self-start px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 hover:scale-105 active:scale-95 transition-all"
            >
              Send Message
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
