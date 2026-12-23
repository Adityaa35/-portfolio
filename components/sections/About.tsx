"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { User, Code2, Cpu, Zap } from "lucide-react";
import { PERSONAL } from "@/lib/data";

function CounterBox({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [cur, setCur] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = value / 40;
    const t = setInterval(() => {
      start = Math.min(start + step, value);
      setCur(Math.round(start));
      if (start >= value) clearInterval(t);
    }, 30);
    return () => clearInterval(t);
  }, [inView, value]);

  return (
    <div ref={ref} className="glass border border-white/5 rounded-2xl p-5 text-center">
      <div className="text-3xl font-bold grad-text">
        {cur}
        {suffix}
      </div>
      <div className="text-xs text-slate-500 mt-1">{label}</div>
    </div>
  );
}

const HIGHLIGHTS = [
  { icon: Code2, label: "Clean Code", color: "text-accent-cyan" },
  { icon: Cpu, label: "ML Systems", color: "text-accent-violet" },
  { icon: Zap, label: "Fast Builds", color: "text-accent-green" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-28 px-6 bg-bg-secondary">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs text-accent-cyan tracking-[0.3em] uppercase font-mono">
            01. About
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Avatar + floating badges */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative flex justify-center"
          >
            {/* Spinning ring */}
            <div
              className="spin-ring absolute inset-0 m-auto w-56 h-56 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #00D4FF, #8B5CF6, #10B981, #00D4FF)",
                padding: 2,
                borderRadius: "50%",
              }}
            >
              <div className="w-full h-full rounded-full bg-bg-secondary" />
            </div>

            {/* Avatar initials */}
            {/* Profile Photo */}
<div className="relative z-10 w-52 h-52 rounded-full overflow-hidden border-2 border-white/10 shadow-xl">
  <img
    src="/profile.jpg"
    alt="Aditya Rai"
    className="w-full h-full object-cover object-center"
  />
</div>

            {/* Floating badges */}
            {[
              { label: "BCA @ CU", color: "border-accent-cyan/30 text-accent-cyan", delay: 0 },
              { label: "CGPA 8.0", color: "border-accent-green/30 text-accent-green", delay: 0.2 },
              { label: "Open to Work", color: "border-accent-violet/30 text-accent-violet", delay: 0.4 },
            ].map((b, i) => (
              <motion.div
                key={b.label}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, delay: b.delay, ease: "easeInOut" }}
                className={`absolute text-xs px-3 py-1.5 rounded-full glass border ${b.color} ${
                  i === 0 ? "-top-4 left-4" : i === 1 ? "-bottom-4 right-4" : "top-1/2 -right-10"
                }`}
              >
                {b.label}
              </motion.div>
            ))}
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <User size={20} className="text-accent-cyan" />
              <h3 className="text-xl font-semibold text-white">
                Aditya Rai
              </h3>
            </div>

            <p className="text-slate-400 leading-relaxed mb-8">{PERSONAL.bio}</p>

            {/* Highlights */}
            <div className="flex gap-4 mb-10">
              {HIGHLIGHTS.map((h) => (
                <div key={h.label} className="glass border border-white/5 rounded-xl p-4 flex flex-col items-center gap-2 flex-1">
                  <h.icon size={20} className={h.color} />
                  <span className="text-xs text-slate-400">{h.label}</span>
                </div>
              ))}
            </div>

            {/* Counters */}
            <div className="grid grid-cols-2 gap-4">
              {PERSONAL.stats.map((s) => (
                <CounterBox key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
