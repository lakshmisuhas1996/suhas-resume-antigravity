"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["TypeScript", "JavaScript", "HTML5", "CSS3", "Node.js"],
  },
  {
    title: "Automation Tools",
    skills: ["Playwright", "Cypress", "Selenium", "WebDriverIO", "Appium"],
  },
  {
    title: "Frameworks & Patterns",
    skills: ["BDD", "Cucumber", "Page Object Model", "Component-Based Arch", "Mocha/Chai"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Git", "GitLab CI/CD", "Jenkins", "Jira", "VS Code", "Docker"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="text-gradient">Arsenal</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Modern tools and frameworks specialized for comprehensive end-to-end automation and CI/CD integration.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: catIdx * 0.1 }}
            className="glass-panel p-8 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-colors"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-3 relative z-10">
              <span className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">
                0{catIdx + 1}
              </span>
              {category.title}
            </h3>
            
            <div className="flex flex-wrap gap-3 relative z-10">
              {category.skills.map((skill, idx) => (
                <motion.div
                  key={skill}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.15)" }}
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-gray-300 backdrop-blur-sm cursor-default transition-colors"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
