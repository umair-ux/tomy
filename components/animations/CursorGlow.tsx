"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Soft glow that gently follows the cursor across the parent section.
 * Spring-damped for cinematic feel. Disables itself on touch + reduced-motion.
 */
export default function CursorGlow({
  color = "rgba(0,194,204,0.35)", size = 480,
}: { color?: string; size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 80, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 80, damping: 22, mass: 0.6 });

  useEffect(() => {
    const node = ref.current?.parentElement;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const r = node.getBoundingClientRect();
      x.set(e.clientX - r.left - size / 2);
      y.set(e.clientY - r.top  - size / 2);
    };
    node.addEventListener("mousemove", onMove);
    return () => node.removeEventListener("mousemove", onMove);
  }, [x, y, size]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute -z-0 rounded-full opacity-70 mix-blend-screen"
      style={{
        x: sx, y: sy, width: size, height: size,
        background: `radial-gradient(closest-side, ${color} 0%, transparent 70%)`,
        filter: "blur(20px)",
      }}
    />
  );
}
