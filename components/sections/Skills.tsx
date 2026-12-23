"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SKILLS_DATA, TECH_CLOUD } from "@/lib/data";

const BAR_COLOR: Record<string, string> = {
  cyan: "linear-gradient(90deg, #00D4FF, #38BDF8)",
  violet: "linear-gradient(90deg, #8B5CF6, #A78BFA)",
  green: "linear-gradient(90deg, #10B981, #34D399)",
  amber: "linear-gradient(90deg, #F59E0B, #FCD34D)",
};

function SkillBar({
  name,
  pct,
  color,
  inView,
  delay,
}: {
  name: string;
  pct: number;
  color: string;
  inView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="mb-5"
    >
      <div className="flex justify-between text-sm mb-2">
        <span className="text-slate-300">{name}</span>
        <span className="text-slate-500 font-mono">{pct}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="skill-fill h-full rounded-full"
          style={{
            background: BAR_COLOR[color],
            width: inView ? `${pct}%` : "0%",
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-28 px-6 bg-bg-secondary">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs text-accent-cyan tracking-[0.3em] uppercase font-mono">
            03. Skills
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
            Tech Stack
          </h2>
        </motion.div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {SKILLS_DATA.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass border border-white/5 rounded-2xl p-6"
            >
              <h3
                className="text-sm font-semibold mb-5 uppercase tracking-widest"
                style={{ color: `var(--accent-${cat.color})` }}
              >
                {cat.category}
              </h3>
              {cat.items.map((item, ii) => (
                <SkillBar
                  key={item.name}
                  name={item.name}
                  pct={item.pct}
                  color={cat.color}
                  inView={inView}
                  delay={ci * 0.1 + ii * 0.07}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-xs text-slate-600 tracking-widest uppercase mb-6">
            Also worked with
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {TECH_CLOUD.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.04 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 glass border border-white/5 rounded-full text-sm text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/30 transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
