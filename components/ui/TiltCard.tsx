"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Magic mouse-tilt wrapper. Children get a subtle 3D tilt that follows the
 * cursor with spring damping. Disables on touch + reduced motion via CSS hint.
 */
export default function TiltCard({
  children, className, max = 8, scaleOnHover = 1.02,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  scaleOnHover?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rx = useSpring(useTransform(my, [-0.5, 0.5], [max, -max]),  { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-max, max]),  { stiffness: 180, damping: 18 });
  const sc = useSpring(1, { stiffness: 200, damping: 22 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width  - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  };
  const onEnter  = () => sc.set(scaleOnHover);
  const onLeave  = () => { mx.set(0); my.set(0); sc.set(1); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, scale: sc, transformStyle: "preserve-3d" }}
      className={className}
    >
      <div style={{ transform: "translateZ(0)" }}>{children}</div>
    </motion.div>
  );
}
