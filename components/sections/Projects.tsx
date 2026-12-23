"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";
import { PROJECTS_DATA, PROJECT_FILTERS } from "@/lib/data";

const ACCENT: Record<string, string> = {
  cyan: "text-accent-cyan border-accent-cyan/30 bg-accent-cyan/5",
  violet: "text-accent-violet border-accent-violet/30 bg-accent-violet/5",
  green: "text-accent-green border-accent-green/30 bg-accent-green/5",
  amber: "text-accent-amber border-accent-amber/30 bg-accent-amber/5",
};

const GLOW: Record<string, string> = {
  cyan: "rgba(0,212,255,0.08)",
  violet: "rgba(139,92,246,0.08)",
  green: "rgba(16,185,129,0.08)",
  amber: "rgba(245,158,11,0.08)",
};

function ProjectCard({ p, i }: { p: (typeof PROJECTS_DATA)[0]; i: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMouseMove = (e: React.MouseEvent) => {
    const r = cardRef.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: x * 10, y: -y * 10 });
  };
  const onMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        transform: `perspective(700px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
        transition: "transform 0.15s ease",
        background: `linear-gradient(135deg, rgba(10,18,34,0.9), ${GLOW[p.accent]})`,
      }}
      className="glass border border-white/5 rounded-2xl p-6 group relative overflow-hidden"
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl border ${ACCENT[p.accent]}`}>
          <Folder size={18} />
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white"
            >
              <ExternalLink size={14} />
            </a>
          )}
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white"
            >
              <Github size={14} />
            </a>
          )}
        </div>
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-5">{p.desc}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {p.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 font-mono"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const visible = PROJECTS_DATA.filter(
    (p) => filter === "all" || p.cat === filter
  );

  return (
    <section id="projects" className="py-28 px-6 bg-bg-primary grid-bg">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs text-accent-cyan tracking-[0.3em] uppercase font-mono">
            02. Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
            What I&apos;ve Built
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-5 py-2 rounded-full text-sm transition-all ${
                filter === f.value
                  ? "bg-gradient-to-r from-accent-cyan to-accent-violet text-bg-primary font-semibold"
                  : "glass border border-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
