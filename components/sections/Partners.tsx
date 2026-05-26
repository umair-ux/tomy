"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useScroll, useTransform, useSpring } from "framer-motion";
import { ease } from "@/lib/motion";

const LOGOS = ["character.ai", "stability.ai", "stripe", "Uber", "Framer"];

export default function Partners() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Travel through the corridor on scroll
  const z = useSpring(useTransform(scrollYProgress, [0, 1], [-200, 600]), { stiffness: 60, damping: 24 });

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-800">
      {/* Logo strip */}
      <div className="max-shell pad-x">
        <div className="grid grid-cols-2 items-center gap-x-8 gap-y-6 border-y border-white/10 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {LOGOS.map((l, i) => (
            <motion.span
              key={l}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: ease.out }}
              whileHover={{ y: -4, color: "#3ED5DC" }}
              className="cursor-pointer text-center text-lg font-semibold tracking-tight text-navy-200/55 transition-colors sm:text-xl"
            >
              {l}
            </motion.span>
          ))}
        </div>
      </div>

      {/* 3D blueprint corridor */}
      <div
        className="relative h-[420px] w-full overflow-hidden sm:h-[520px] md:h-[640px]"
        style={{ perspective: "900px", perspectiveOrigin: "50% 30%" }}
      >
        {/* Inner stage that moves toward the viewer on scroll */}
        <motion.div
          style={{ z, transformStyle: "preserve-3d" } as React.CSSProperties}
          className="absolute inset-0"
        >
          {/* Left wall */}
          <Wall side="left" />
          {/* Right wall (mirror) */}
          <Wall side="right" />
          {/* Floor */}
          <Floor />
        </motion.div>

        {/* Vanishing point glow */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[30%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: "radial-gradient(closest-side, rgba(0,194,204,0.9) 0%, rgba(0,194,204,0) 70%)",
            filter: "blur(8px)",
          }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[30%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-200"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
        />

        {/* Bottom fade to next section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-navy-800" />
      </div>
    </section>
  );
}

/* ------------------------------ Wall ------------------------------ */
function Wall({ side }: { side: "left" | "right" }) {
  const sign = side === "left" ? -1 : 1;
  // Each wall is a tall rectangle, rotated outward and pushed sideways
  // so its inner edge sits at the vanishing point on screen.
  return (
    <div
      aria-hidden
      className="absolute left-1/2 top-1/2"
      style={{
        width: "70vw",
        height: "120%",
        transform: `translate(-50%, -50%) translateX(${sign * 35}vw) rotateY(${sign * 65}deg)`,
        transformOrigin: "center center",
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,194,204,0.06) 0%, rgba(0,194,204,0.0) 100%)",
        }}
      />
      {/* Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(62,213,220,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(62,213,220,0.6) 1px, transparent 1px)",
          backgroundSize: "9% 9%",
          backgroundPosition: "0 0",
          maskImage:
            "linear-gradient(90deg, transparent 0%, #000 25%, #000 100%)",
        }}
      />
      {/* Subtle scanning glow */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 w-1/3"
        animate={{ x: side === "left" ? ["-100%", "200%"] : ["200%", "-100%"] }}
        transition={{ duration: 9, ease: "linear", repeat: Infinity, delay: side === "left" ? 0 : 2 }}
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(62,213,220,0.18), transparent)",
        }}
      />
    </div>
  );
}

/* ------------------------------ Floor ------------------------------ */
function Floor() {
  return (
    <div
      aria-hidden
      className="absolute bottom-0 left-1/2 h-[60vh] w-[180vw]"
      style={{
        transform: "translateX(-50%) rotateX(75deg)",
        transformOrigin: "50% 100%",
        backgroundImage:
          "linear-gradient(rgba(62,213,220,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(62,213,220,0.5) 1px, transparent 1px)",
        backgroundSize: "3.4% 6%",
        maskImage:
          "linear-gradient(0deg, transparent 0%, #000 35%)",
      }}
    />
  );
}
