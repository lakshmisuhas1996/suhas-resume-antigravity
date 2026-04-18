"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { GithubIcon } from "./Icons";

const projects = [
  {
    title: "Playwright Automation Framework",
    description: "A highly scalable end-to-end framework built with Playwright and TypeScript, integrated securely with GitLab CI/CD for continuous testing.",
    tags: ["Playwright", "TypeScript", "POM", "GitLab CI"],
    github: "https://github.com/lakshmisuhas1996",
  },
  {
    title: "Cross-Browser Matrix Tester",
    description: "System to automatically run parallel test executions across Chrome, Firefox, WebKit, and mobile viewports, dramatically reducing feedback loops.",
    tags: ["JavaScript", "BrowserStack", "Parallel Execution"],
    github: "https://github.com/lakshmisuhas1996",
  },
  {
    title: "API+UI Hybrid Test Architecture",
    description: "A custom testing architecture that seeds databases via APIs before executing fast UI verifications to eliminate flaky state configurations.",
    tags: ["Node.js", "Jest", "Supertest", "Playwright"],
    github: "https://github.com/lakshmisuhas1996",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Open-source contributions and framework architectures that solve real-world testing challenges.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="group h-full"
          >
            <div className="glass-card h-full flex flex-col p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-colors duration-500" />
              
              <div className="mb-6 flex justify-between items-start z-10">
                <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <Code2 className="text-blue-400 w-6 h-6" />
                </div>
                <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <GithubIcon size={22} />
                </a>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 tracking-tight z-10">{project.title}</h3>
              <p className="text-gray-400 mb-8 flex-grow z-10 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto z-10">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
