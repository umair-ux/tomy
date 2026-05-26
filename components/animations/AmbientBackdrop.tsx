"use client";

import { motion } from "framer-motion";

/**
 * Soft, slowly drifting blue glow orbs + grid + noise.
 * Lives behind hero / dark sections to add depth.
 */
export default function AmbientBackdrop({ subdued = false }: { subdued?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Faint grid */}
      <div className="absolute inset-0 grid-faint opacity-[0.55]" />

      {/* Glow orbs */}
      <motion.div
        className="absolute -top-32 left-1/2 h-[680px] w-[680px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(0,107,192,0.55) 0%, rgba(0,107,192,0.15) 45%, transparent 75%)",
          filter: "blur(10px)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: subdued ? [0.45, 0.6, 0.45] : [0.7, 0.95, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-180px] right-[-80px] h-[520px] w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(91,163,224,0.45) 0%, rgba(91,163,224,0.1) 40%, transparent 70%)",
          filter: "blur(20px)",
        }}
        animate={{ x: [-20, 20, -20], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 left-[-120px] h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(0,107,192,0.35) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Noise */}
      <div className="noise" />
    </div>
  );
}
