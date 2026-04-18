"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 flex flex-col items-center justify-center min-h-[90vh]">
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center z-10 max-w-4xl px-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-block mb-4 px-4 py-1.5 rounded-full glass-border bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <span className="text-sm font-medium text-blue-400">Available for new opportunities</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white">
          <span className="block mb-2">Nuvusetty</span>
          <span className="block mb-2">Lakshmi Suhas</span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gradient">
          Senior QA Automation Engineer | SDET
        </h2>
        
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          "Building scalable, reliable, and intelligent test automation systems."
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          >
            View Projects <ArrowRight size={18} />
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/resume.pdf"
            target="_blank"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg glass-card text-white hover:text-blue-400 font-medium flex items-center justify-center gap-2 transition-colors border border-white/10"
          >
            Download Resume <Download size={18} />
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium flex items-center justify-center gap-2 transition-colors border border-white/10"
          >
            Contact Me <Mail size={18} />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
