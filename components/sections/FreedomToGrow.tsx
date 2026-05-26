"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import CursorGlow from "@/components/animations/CursorGlow";
import { ease } from "@/lib/motion";

export default function FreedomToGrow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const xLeft  = useTransform(scrollYProgress, [0, 1], ["-30px", "30px"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["30px", "-30px"]);
  const scale  = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-800 py-28 text-center sm:py-36">
      <CursorGlow />

      {/* Slow ambient light bars */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(62,213,220,0.5), transparent)" }}
        animate={{ x: ["-30%", "30%"] }}
        transition={{ duration: 8, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      />

      <motion.h2
        style={{ scale }}
        initial={{ opacity: 0, filter: "blur(20px)", y: 30 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, ease: ease.out }}
        className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[1.05]"
      >
        <motion.span style={{ x: xLeft }} className="inline-block text-teal-grad">
          החופש לצמוח
        </motion.span>
        <motion.span
          aria-hidden
          className="mx-3 inline-block h-3 w-3 translate-y-[-0.4em] rounded-full bg-teal-400"
          animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7], boxShadow: ["0 0 0 0 rgba(0,194,204,0.6)", "0 0 0 14px rgba(0,194,204,0)", "0 0 0 0 rgba(0,194,204,0)"] }}
          transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity }}
        />
        <motion.span style={{ x: xRight }} className="inline-block text-white">
          בלי גבולות!
        </motion.span>
      </motion.h2>
    </section>
  );
}
