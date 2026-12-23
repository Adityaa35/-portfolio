"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { EXPERIENCE_DATA, CERTIFICATIONS_DATA } from "@/lib/data";

const DOT_GLOW: Record<string, string> = {
  cyan: "shadow-[0_0_12px_rgba(0,212,255,0.6)] bg-accent-cyan",
  violet: "shadow-[0_0_12px_rgba(139,92,246,0.6)] bg-accent-violet",
  green: "shadow-[0_0_12px_rgba(16,185,129,0.6)] bg-accent-green",
};
const PERIOD_COLOR: Record<string, string> = {
  cyan: "text-accent-cyan",
  violet: "text-accent-violet",
  green: "text-accent-green",
};

function TimelineItem({ item, i }: { item: (typeof EXPERIENCE_DATA)[0]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.12 }}
      className="relative pl-8"
    >
      {/* Dot */}
      <div
        className={`absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full ${DOT_GLOW[item.color]}`}
      />
      <div className="glass border border-white/5 rounded-2xl p-5 mb-6">
        <span className={`text-xs font-mono ${PERIOD_COLOR[item.color]} mb-1 block`}>
          {item.period}
        </span>
        <h3 className="text-base font-semibold text-white">{item.title}</h3>
        <p className="text-sm text-accent-cyan/80 mb-2">{item.org}</p>
        <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  );
}

function CertCard({ cert, i }: { cert: (typeof CERTIFICATIONS_DATA)[0]; i: number }) {
  const COLOR: Record<string, string> = {
    cyan: "border-accent-cyan/20 hover:border-accent-cyan/50",
    violet: "border-accent-violet/20 hover:border-accent-violet/50",
    amber: "border-accent-amber/20 hover:border-accent-amber/50",
  };
  const TEXT: Record<string, string> = {
    cyan: "text-accent-cyan",
    violet: "text-accent-violet",
    amber: "text-accent-amber",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.12 }}
      className={`glass border rounded-2xl p-5 transition-all ${COLOR[cert.color]}`}
    >
      <Award size={18} className={`${TEXT[cert.color]} mb-3`} />
      <h3 className="text-sm font-semibold text-white mb-1">{cert.title}</h3>
      <p className="text-xs text-slate-500">{cert.issuer}</p>
      <p className="text-xs text-slate-700 font-mono mt-2">ID: {cert.id}</p>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-28 px-6 bg-bg-primary grid-bg">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs text-accent-cyan tracking-[0.3em] uppercase font-mono">
            04. Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
            Education &amp; Certs
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Timeline */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <GraduationCap size={18} className="text-accent-cyan" />
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">
                Education
              </h3>
            </div>

            {/* Animated line */}
            <div className="relative border-l border-white/10 ml-1">
              <motion.div
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute left-0 top-0 w-px bg-gradient-to-b from-accent-cyan to-transparent origin-top"
                style={{ height: "100%" }}
              />
              {EXPERIENCE_DATA.map((item, i) => (
                <TimelineItem key={item.id} item={item} i={i} />
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <Award size={18} className="text-accent-violet" />
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">
                Certifications
              </h3>
            </div>
            <div className="flex flex-col gap-5">
              {CERTIFICATIONS_DATA.map((cert, i) => (
                <CertCard key={cert.id} cert={cert} i={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
