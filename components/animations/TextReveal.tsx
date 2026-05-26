"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Word-by-word reveal with a subtle blur+rise. Use for big display headlines.
 * Renders an inline-block per word so spacing and Hebrew RTL behave naturally.
 */
export default function TextReveal({
  text, className, delay = 0, once = true,
}: { text: string; className?: string; delay?: number; once?: boolean }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  const words = text.split(" ");

  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block will-change-transform"
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once, amount: 0.4 }}
          transition={{ duration: 0.7, delay: delay + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          {w}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </span>
  );
}
