"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Terminal, PlayCircle } from "lucide-react";
import { useEffect, useState } from "react";

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText(text.substring(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  return <span>{displayedText}</span>;
};

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 flex flex-col items-center justify-center min-h-[95vh] overflow-visible">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl aspect-square bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center z-10 w-full">
        {/* Left Column: Text & CTA */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-left w-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glass-border bg-blue-500/10 border border-blue-400/20 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-medium text-blue-300 tracking-wide uppercase">Open to new opportunities</span>
          </motion.div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-white leading-[1.1]">
            <span className="block text-gray-300 text-3xl sm:text-4xl lg:text-5xl mb-2 font-semibold">Hi, I'm</span>
            Nuvusetty <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 animate-gradient">
              Lakshmi Suhas
            </span>
          </h1>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px bg-white/20 w-12" />
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-300 tracking-wide uppercase">
              Senior SDET
            </h2>
          </div>
          
          <p className="text-lg text-gray-400 mb-10 max-w-xl font-light leading-relaxed">
            I engineer <span className="text-white font-medium">scalable, reliable, and intelligent</span> test automation architectures. Specializing in Playwright and CI/CD integrations to ship flawless software at lightning speed.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)] relative overflow-hidden group"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
              View Architecture <ArrowRight size={18} />
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf"
              target="_blank"
              download="Lakshmi_Suhas_Resume.pdf"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-card text-white hover:text-blue-300 hover:border-blue-400/30 font-semibold flex items-center justify-center gap-2 transition-all"
            >
              Resume <Download size={18} />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column: Code Editor Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          style={{ perspective: 1000 }}
          className="relative w-full max-w-lg mx-auto lg:ml-auto"
        >
          {/* Glass Editor Container */}
          <div className="glass-card rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/40 backdrop-blur-xl relative">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
            
            {/* Editor Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                <Terminal size={14} className="text-blue-400" /> e2e-tests.spec.ts
              </div>
              <div className="w-12" /> {/* Spacer for centering */}
            </div>
            
            {/* Editor Body */}
            <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-gray-300">
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">1</span>
                <span><span className="text-purple-400">import</span> {'{'} test, expect {'}'} <span className="text-purple-400">from</span> <span className="text-green-400">'@playwright/test'</span>;</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">2</span>
                <span className="min-h-[1.5rem]"></span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">3</span>
                <span><span className="text-blue-400">test</span>(<span className="text-green-400">'critical payment gateway flows'</span>, <span className="text-purple-400">async</span> ({'{'} page {'}'}) <span className="text-purple-400">{'=>'}</span> {'{'}</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">4</span>
                <span className="ml-4"><span className="text-gray-500">// Navigate securely to checkout</span></span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">5</span>
                <span className="ml-4"><span className="text-purple-400">await</span> page.<span className="text-blue-400">goto</span>(<span className="text-green-400">'/checkout'</span>);</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">6</span>
                <span className="ml-4"><span className="text-purple-400">await</span> page.<span className="text-blue-400">fill</span>(<span className="text-green-400">'#email'</span>, <span className="text-green-400">'user@example.com'</span>);</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">7</span>
                <span className="min-h-[1.5rem]"></span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">8</span>
                <span className="ml-4"><span className="text-purple-400">await</span> page.<span className="text-blue-400">click</span>(<span className="text-green-400">'[data-testid="pay"]'</span>);</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">9</span>
                <span className="ml-4"><span className="text-purple-400">await</span> <span className="text-blue-400">expect</span>(page.<span className="text-blue-400">locator</span>(<span className="text-green-400">'.success'</span>)).<span className="text-blue-400">toBeVisible</span>();</span>
              </div>
              <div className="flex">
                <span className="text-gray-600 mr-4 select-none">10</span>
                <span>{'}'});</span>
              </div>
              
              {/* Fake Execution Terminal below it */}
              <div className="mt-4 pt-4 border-t border-white/5 font-mono text-xs">
                <div className="text-gray-400 flex items-center gap-2 mb-2">
                  <PlayCircle size={14} className="text-green-400" /> Running tests...
                </div>
                <div className="text-green-400 font-semibold mb-1">
                  <TypewriterText text="✓ 1 passed (1.2s)" delay={1500} />
                </div>
                <div className="text-gray-500">
                  <TypewriterText text="100% stable. No flakiness detected." delay={2500} />
                </div>
              </div>
            </div>
            
            {/* Glowing borders around the mockup */}
            <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-transparent rounded-2xl blur-lg -z-10 opacity-70" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
