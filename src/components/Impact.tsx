"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Zap, GitMerge } from "lucide-react";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

const AnimatedCounter = ({ end, suffix = "", duration = 2 }: CounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, end, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
      {count}{suffix}
    </span>
  );
};

export default function Impact() {
  const metrics = [
    {
      icon: ShieldCheck,
      value: 60,
      suffix: "%",
      label: "Reduced Test Flakiness",
      description: "Implemented robust locators and auto-wait strategies."
    },
    {
      icon: Zap,
      value: 40,
      suffix: "%",
      label: "Faster Execution Time",
      description: "Via parallel execution and API-seeded test states."
    },
    {
      icon: GitMerge,
      value: 100,
      suffix: "%",
      label: "CI/CD Pipeline Coverage",
      description: "Automated regression suites integrated into pull requests."
    }
  ];

  return (
    <section className="py-20">
      <div className="glass-panel border-y border-white/10 py-16 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Automation <span className="text-white">Excellence</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Measurable improvements delivered across testing architectures.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {metrics.map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex flex-col items-center p-6"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                  <metric.icon className="w-8 h-8 text-blue-400" />
                </div>
                <div className="mb-2">
                  <AnimatedCounter end={metric.value} suffix={metric.suffix} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{metric.label}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{metric.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
