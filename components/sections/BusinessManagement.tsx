"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import Reveal from "@/components/animations/Reveal";

export default function BusinessManagement() {
  const root = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx     = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy     = useSpring(my, { stiffness: 50, damping: 18 });
  const sxNeg  = useSpring(useTransform(mx, (v) => -v), { stiffness: 50, damping: 18 });

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const onMove = (e: MouseEvent) => {
      const r = node.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width  - 0.5) * 30);
      my.set(((e.clientY - r.top)  / r.height - 0.5) * 20);
    };
    const onLeave = () => { mx.set(0); my.set(0); };
    node.addEventListener("mousemove", onMove);
    node.addEventListener("mouseleave", onLeave);
    return () => { node.removeEventListener("mousemove", onMove); node.removeEventListener("mouseleave", onLeave); };
  }, [mx, my]);

  return (
    <section ref={root} className="relative isolate overflow-hidden bg-navy-800 py-24 text-white sm:py-32">
      {/* Wireframe sphere — LEFT */}
      <motion.div style={{ x: sx, y: sy }} className="absolute -left-32 top-1/2 -translate-y-1/2">
        <Sphere className="h-[640px] w-[640px] opacity-70" />
      </motion.div>
      {/* Wireframe sphere — RIGHT (opposite parallax for depth) */}
      <motion.div style={{ x: sxNeg, y: sy }} className="absolute -right-32 top-1/2 -translate-y-1/2">
        <Sphere className="h-[640px] w-[640px] opacity-70" reverse />
      </motion.div>

      {/* Far-back orbital ring */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-400/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, ease: "linear", repeat: Infinity }}
      />

      {/* Tiny floating cyan dot */}
      <motion.span
        aria-hidden
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        className="absolute bottom-24 right-[18%] h-3 w-3 rounded-full bg-teal-400 shadow-[0_0_20px_4px_rgba(0,194,204,0.6)]"
      />

      <div className="max-shell pad-x relative text-center">
        <Reveal preset="blurUp">
          <p className="h-eyebrow text-white/65">
            מערכת ניהול העסק <span className="mx-2 opacity-40">—</span> התשתית שמחברת את הכל.
          </p>
          <h2 className="mx-auto mt-6 max-w-[22ch] font-display text-display-1 text-white">
            כל ליד, כל פגישה, כל תשלום
            <span className="block text-teal-grad">— במקום אחד</span>
          </h2>
        </Reveal>
        <Reveal preset="fadeUp" delay={0.15}>
          <a href="#contact" className="pill-btn-solid mt-12">בואו נעבוד יחד</a>
        </Reveal>
      </div>
    </section>
  );
}

function Sphere({ className, reverse }: { className?: string; reverse?: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 320 320"
      className={className}
      aria-hidden
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration: 100, ease: "linear", repeat: Infinity }}
    >
      <defs>
        <radialGradient id={`g-${reverse ? "l" : "r"}`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#3ED5DC" stopOpacity="0.2" />
          <stop offset="1" stopColor="#3ED5DC" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="160" r="150" fill={`url(#g-${reverse ? "l" : "r"})`} />
      {/* Longitude */}
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse
          key={`lng-${i}`}
          cx="160"
          cy="160"
          rx="150"
          ry={150}
          fill="none"
          stroke="#3ED5DC"
          strokeOpacity={0.18 + (i % 3) * 0.08}
          strokeWidth="0.7"
          transform={`rotate(${(i * 180) / 14} 160 160) scale(${1 - (i % 7) * 0.04}, 1)`}
        />
      ))}
      {/* Latitude */}
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse
          key={`lat-${i}`}
          cx="160"
          cy="160"
          rx="150"
          ry={10 + i * 15}
          fill="none"
          stroke="#3ED5DC"
          strokeOpacity={0.16}
          strokeWidth="0.6"
        />
      ))}
      <circle cx="160" cy="160" r="150" fill="none" stroke="#3ED5DC" strokeOpacity="0.45" strokeWidth="1" />
    </motion.svg>
  );
}
