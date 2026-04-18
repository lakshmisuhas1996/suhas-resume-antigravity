"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Zucitech",
    role: "Senior SDET",
    period: "Feb 2022 - Present",
    description: [
      "Engineered a scalable Playwright automation framework handling testing across diverse environments.",
      "Implemented comprehensive cross-browser and cross-device testing strategies to ensure uniformity.",
      "Integrated automated suites into CI/CD pipelines for shift-left testing.",
      "Developed hybrid frameworks supporting both robust API testing and UI verifications."
    ]
  },
  {
    company: "Entomo",
    role: "Software Developer in Test",
    period: "Oct 2020 - Jan 2022",
    description: [
      "Championed the adoption of Playwright to replace legacy testing frameworks.",
      "Successfully drove a massive migration from Selenium to Playwright, reducing execution time by 40%.",
      "Created internal tooling to assist developers with early test creation."
    ]
  },
  {
    company: "Fyle",
    role: "Member of Technical Staff",
    period: "Aug 2018 - Sep 2020",
    description: [
      "Built resilient Selenium automation scripts for key web features.",
      "Conducted extensive manual testing and exploratory testing for feature releases.",
      "Handled extensive API assertions to validate complex backend data structures."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional <span className="text-gradient">Journey</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Driving quality engineering across high-impact organizations.</p>
      </div>

      <div className="relative max-w-4xl mx-auto pl-4 md:pl-0">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent -translate-x-1/2" />

        <div className="space-y-16">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 top-0 w-8 h-8 -translate-x-1/2 rounded-full bg-[#0a0a0f] border-2 border-blue-500 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <Briefcase className="w-3.5 h-3.5 text-blue-400" />
              </div>

              {/* Content Card */}
              <div className="w-full md:w-1/2 ml-8 md:ml-0 md:px-8 py-2">
                <div className="glass-panel p-6 sm:p-8 rounded-2xl hover:border-blue-500/20 transition-colors">
                  <span className="text-blue-400 text-sm font-semibold tracking-wider block mb-2">{exp.period}</span>
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-gray-400 mb-6 font-medium">{exp.company}</h4>
                  
                  <ul className="space-y-3">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-gray-300 text-sm md:text-base flex gap-3">
                        <span className="text-purple-500 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
