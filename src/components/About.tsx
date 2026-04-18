"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const strengths = [
    "Framework Design & Architecture",
    "Cross-Browser Automation",
    "CI/CD Integration & Pipelines",
    "Flaky Test Reduction",
    "Agile Collaboration",
  ];

  return (
    <section id="about" className="py-20 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6 z-10">
            <h2 className="text-3xl md:text-4xl font-bold">
              Engineering <span className="text-gradient">Quality</span> at Scale
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              With over <span className="text-white font-semibold">6 years of experience</span> as a Senior Quality Assurance Automation Engineer (SDET), I specialize in building robust and scalable test automation frameworks from the ground up.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              My expertise spans across modern tools like <span className="text-blue-400 font-medium">Playwright, Cypress, Selenium, WebDriverIO,</span> and <span className="text-blue-400 font-medium">Appium</span>. I focus not just on writing tests, but on architecting solutions that seamlessly integrate into CI/CD pipelines to ensure rapid, reliable delivery without compromising quality.
            </p>
          </div>

          <div className="flex-1 w-full bg-white/5 rounded-2xl p-6 border border-white/10 z-10">
            <h3 className="text-xl font-semibold mb-6 text-white border-b border-white/10 pb-4">
              Core Strengths
            </h3>
            <ul className="space-y-4">
              {strengths.map((str, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  className="flex items-center gap-3 text-gray-200"
                >
                  <CheckCircle2 className="text-blue-500 w-5 h-5 flex-shrink-0" />
                  <span className="font-medium text-sm md:text-base">{str}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
