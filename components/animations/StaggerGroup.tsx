"use client";

import { motion } from "framer-motion";
import { stagger, fadeUp } from "@/lib/motion";

export function StaggerGroup({
  children, gap = 0.08, delay = 0.1, className,
}: { children: React.ReactNode; gap?: number; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger(gap, delay)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children, className, distance = 24,
}: { children: React.ReactNode; className?: string; distance?: number }) {
  return (
    <motion.div className={className} variants={fadeUp(0, distance)}>
      {children}
    </motion.div>
  );
}
