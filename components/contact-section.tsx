"use client";

import { motion } from "framer-motion";
import { ContactForm } from "./contact-form";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-10 md:py-16 bg-[#050505] text-white border-t border-white/10">
      <style dangerouslySetInnerHTML={{
        __html: `
        .react-tel-input .country-list .country:hover .country-name,
        .react-tel-input .country-list .country.highlight .country-name,
        .react-tel-input .country-list .country:hover .dial-code,
        .react-tel-input .country-list .country.highlight .dial-code {
          color: #000 !important;
        }
      `}} />
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-32">

        {/* Left Column: Typography & Contact Info */}
        <div className="flex-1 flex flex-col gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05] mb-8">
              Let's start a <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">project together.</span>
            </h2>
            <p className="text-zinc-400 text-lg sm:text-xl max-w-md leading-relaxed">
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
          <ContactForm />
        </motion.div>

      </div>
    </section>
  );
}
