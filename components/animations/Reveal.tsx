"use client";

import { motion, type Variants, useReducedMotion } from "framer-motion";
import { fadeUp, blurUp, stagger } from "@/lib/motion";

type Preset = "fadeUp" | "blurUp" | "stagger";

interface RevealProps {
  children: React.ReactNode;
  preset?: Preset;
  delay?: number;
  distance?: number;
  className?: string;
  as?: keyof typeof motion;
  once?: boolean;
  amount?: number;
}

const PRESETS: Record<Preset, (d?: number, dist?: number) => Variants> = {
  fadeUp: (d, dist) => fadeUp(d, dist),
  blurUp: (d) => blurUp(d),
  stagger: () => stagger(),
};

export default function Reveal({
  children,
  preset = "fadeUp",
  delay = 0,
  distance = 28,
  className,
  as = "div",
  once = true,
  amount = 0.2,
}: RevealProps) {
  const reduce = useReducedMotion();
  const variants = reduce
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : PRESETS[preset](delay, distance);

  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
    >
      {children}
    </Tag>
  );
}
