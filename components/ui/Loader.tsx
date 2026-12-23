"use client";
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-primary"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-6xl font-display font-bold grad-text mb-3"
      >
        AR
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-xs tracking-[0.3em] text-slate-500 uppercase mb-10"
      >
        Full-Stack · Backend · ML
      </motion.p>

      {/* Progress bar */}
      <div className="w-48 h-[2px] bg-slate-800 rounded-full overflow-hidden">
        <div className="loader-bar h-full bg-gradient-to-r from-accent-cyan to-accent-violet rounded-full" />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 0.6 }}
        className="text-xs text-slate-600 mt-5 tracking-widest"
      >
        Initializing experience...
      </motion.p>
    </motion.div>
  );
}
