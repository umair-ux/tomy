"use client";

import { motion, useScroll, useTransform, useReducedMotion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Lightbox, { type MediaItem } from "@/components/ui/Lightbox";
import { fadeUp, blurUp, stagger, ease } from "@/lib/motion";

/**
 * TOMY Hero — smile-arc of polaroid cards with 3D tilt on hover,
 * floating bob, pulsing glow on the centre card, and a soft cursor-driven
 * parallax for the whole arc.
 */

const MEDIA: MediaItem[] = [
  { type: "image", src: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=900&q=80&auto=format&fit=crop", alt: "Social apps", caption: "תוכן סושיאל אוטומטי" },
  { type: "image", src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80&auto=format&fit=crop", alt: "Laptop work", caption: "ניהול הקמפיינים שלך" },
  { type: "image", src: "https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=900&q=80&auto=format&fit=crop", alt: "Lightbulb idea", caption: "אסטרטגיית מותג" },
  { type: "image", src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop", alt: "Analytics", caption: "Smart Control · דשבורד מאוחד" },
  { type: "image", src: "https://images.unsplash.com/photo-1612865547334-09cb8cb455da?w=900&q=80&auto=format&fit=crop", alt: "Emoji wall", caption: "מותג שהקהל מרגיש" },
];

/** Arc geometry constants — tuned so all 5 cards lay nicely on a smile arc */
const SPREAD_DEG = 70;
const RADIUS     = 560;
const CARD_W     = 180;
const CARD_H     = 240;

export default function Hero() {
  const ref     = useRef<HTMLElement>(null);
  const arcRef  = useRef<HTMLDivElement>(null);
  const reduce  = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yArc  = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -40]);

  // Cursor parallax (smooth)
  const mx = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.4 });

  useEffect(() => {
    const node = arcRef.current;
    if (!node) return;
    const onMove = (e: MouseEvent) => {
      const r = node.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 20);
    };
    const onLeave = () => { mx.set(0); };
    node.addEventListener("mousemove", onMove);
    node.addEventListener("mouseleave", onLeave);
    return () => { node.removeEventListener("mousemove", onMove); node.removeEventListener("mouseleave", onLeave); };
  }, [mx]);

  const [lbOpen, setLbOpen]   = useState(false);
  const [lbIndex, setLbIndex] = useState(0);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-navy-800 pt-[110px] pb-24"
    >
      {/* Ambient teal glow behind the headline */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px]"
        animate={{ opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(50% 60% at 50% 30%, rgba(0,194,204,0.18) 0%, rgba(0,194,204,0.0) 75%)",
        }}
      />

      {/* Faint grid wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(62,213,220,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(62,213,220,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at 50% 0%, #000 30%, transparent 75%)",
        }}
      />

      <div className="max-shell pad-x relative">
        {/* Centered text */}
        <motion.div
          style={{ y: yText }}
          initial="hidden"
          animate="visible"
          variants={stagger(0.07, 0.1)}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.p variants={fadeUp(0)} className="text-2xl font-medium text-white sm:text-3xl">
            בזמן שאת/ה ישן/ה,
          </motion.p>

          <motion.h1
            variants={blurUp(0.1)}
            className="mt-3 font-display text-display-1 leading-[0.96] text-white"
          >
            העסק שלך גדל!
          </motion.h1>

          <motion.p variants={fadeUp(0.2)} className="mx-auto mt-7 max-w-[58ch] text-balance text-base text-white/75 sm:text-lg">
            TOMY היא סוכנות הצמיחה ההיברידית הראשונה בישראל למקצועות חופשיים.
            אנחנו משלבים אסטרטגיית מיתוג של פירמה מובילה עם צבא סוכני AI שמנהל את העסק שלך מסביב לשעון.
          </motion.p>

          <motion.div variants={fadeUp(0.3)} className="mt-9 flex items-center justify-center">
            <a href="#contact" className="pill-btn-solid relative overflow-hidden">
              <span className="relative z-10">אני רוצה להגדיל את העסק</span>
              <ButtonShine />
            </a>
          </motion.div>
        </motion.div>

        {/* Arc container */}
        <motion.div
          ref={arcRef}
          style={{ y: yArc, x: px, perspective: 1400 }}
          className="relative mx-auto mt-20 h-[300px] w-full max-w-[1200px] sm:h-[360px] md:h-[400px] lg:h-[440px]"
        >
          {/* Center radial glow */}
          <motion.div
            aria-hidden
            className="absolute left-1/2 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full"
            style={{
              background: "radial-gradient(closest-side, rgba(0,194,204,0.45) 0%, rgba(0,194,204,0.0) 70%)",
              filter: "blur(10px)",
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Smile arc guide line */}
          <ArcGuide />

          {/* Cards */}
          {MEDIA.map((m, i) => {
            const t = i / (MEDIA.length - 1);            // 0..1
            const angleDeg = -SPREAD_DEG / 2 + t * SPREAD_DEG;
            const angleRad = (angleDeg * Math.PI) / 180;

            // Smile arc: card sits on the bottom of an inverted circle.
            // x = R*sin(θ), y = R*(1 - cos(θ))
            const xArc = Math.sin(angleRad) * RADIUS;
            const yArcPos = RADIUS * (1 - Math.cos(angleRad));

            // Wrapper sits at center-top of container; CARD itself is centered
            // around its own anchor with marginLeft/marginTop offsets.
            const left = `calc(50% + ${xArc}px)`;
            const top  = yArcPos * 0.7;                  // visual compression
            const isMiddle = i === Math.floor(MEDIA.length / 2);
            const depth = i - (MEDIA.length - 1) / 2;

            return (
              <motion.button
                key={i}
                type="button"
                onClick={() => { setLbIndex(i); setLbOpen(true); }}
                aria-label={`פתח מדיה ${i + 1}`}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 80, rotate: angleDeg + 10, scale: 0.8 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, rotate: angleDeg, scale: 1 }}
                transition={{ duration: 1.0, delay: 0.5 + i * 0.08, ease: ease.out }}
                whileHover={{
                  y: -22,
                  scale: 1.1,
                  rotate: angleDeg * 0.35,
                  zIndex: 50,
                  transition: { duration: 0.45, ease: ease.out },
                }}
                whileTap={{ scale: 0.97 }}
                style={{
                  position: "absolute",
                  left,
                  top,
                  width:  CARD_W,
                  height: CARD_H,
                  marginLeft: -CARD_W / 2,
                  marginTop:   0,
                  zIndex: 30 - Math.abs(depth) * 5,
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
                className="group cursor-pointer"
              >
                <PolaroidCard media={m} isMiddle={isMiddle} index={i} />
              </motion.button>
            );
          })}

          {/* WhatsApp floating chat */}
          <motion.a
            href="https://wa.me/972500000000"
            aria-label="WhatsApp"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: 1.4 },
              scale:   { duration: 0.7, delay: 1.4 },
              y:       { duration: 3.5, ease: "easeInOut", repeat: Infinity },
            }}
            whileHover={{ scale: 1.12 }}
            className="absolute bottom-[-10px] right-[6%] grid h-14 w-14 place-items-center rounded-full bg-teal-400 text-navy-900 shadow-glow sm:h-16 sm:w-16"
          >
            <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          </motion.a>
        </motion.div>
      </div>

      <Lightbox open={lbOpen} items={MEDIA} index={lbIndex} onClose={() => setLbOpen(false)} onIndex={setLbIndex} />
    </section>
  );
}

/* ----------------------------- Polaroid card ----------------------------- */
function PolaroidCard({ media, isMiddle, index }: { media: MediaItem; isMiddle: boolean; index: number }) {
  return (
    <motion.div
      className="relative h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-navy-700 shadow-polaroid"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5 + (index % 3), ease: "easeInOut", repeat: Infinity, delay: index * 0.3 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Pulsing glow on the centre card */}
      {isMiddle && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl"
          animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.06, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ background: "radial-gradient(closest-side, rgba(0,194,204,0.6), transparent 70%)", filter: "blur(8px)" }}
        />
      )}

      {/* Media */}
      {media.type === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={media.src}
          alt={media.alt ?? ""}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full select-none object-cover transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <video
          src={media.src}
          poster={media.poster}
          autoPlay muted loop playsInline preload="metadata"
          className="h-full w-full object-cover"
        />
      )}

      {/* Hover sheen */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Bottom gradient + caption */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 pb-3 pt-10 text-[11px] font-medium text-white/90">
        {media.caption}
      </span>

      {/* Cyan corner accent */}
      <span className="pointer-events-none absolute right-2 top-2 h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_12px_3px_rgba(0,194,204,0.7)]" />

      {/* Play icon for video */}
      {media.type === "video" && (
        <span className="absolute left-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-black/50 text-white backdrop-blur">▶</span>
      )}
    </motion.div>
  );
}

/* ------------------------------ Arc guide ------------------------------ */
function ArcGuide() {
  const halfRad = (SPREAD_DEG / 2) * Math.PI / 180;
  const startX = -RADIUS * Math.sin(halfRad);
  const startY = RADIUS * (1 - Math.cos(halfRad)) * 0.7;
  const endX   =  RADIUS * Math.sin(halfRad);
  const endY   = startY;

  return (
    <svg
      aria-hidden
      viewBox={`${-RADIUS} 0 ${RADIUS * 2} 350`}
      preserveAspectRatio="xMidYMin meet"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id="arcline" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0"  stopColor="#3ED5DC" stopOpacity="0" />
          <stop offset=".5" stopColor="#3ED5DC" stopOpacity="0.6" />
          <stop offset="1"  stopColor="#3ED5DC" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`M ${startX} ${startY} Q 0 ${-RADIUS * 0.12} ${endX} ${endY}`}
        fill="none"
        stroke="url(#arcline)"
        strokeWidth="1.5"
        strokeDasharray="3 7"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.4, ease: ease.out }}
      />
    </svg>
  );
}

/* --------------------------- Button shine sweep --------------------------- */
function ButtonShine() {
  return (
    <motion.span
      aria-hidden
      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
      animate={{ x: ["100%", "-100%"] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5 }}
    />
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M20.5 3.5A11 11 0 003.4 17l-1.4 5 5.1-1.3a11 11 0 0013.4-17.2zm-3.4 12.7c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1l-.9 1.1c-.2.2-.3.2-.5.1-.3-.2-1.2-.5-2.3-1.4-.9-.7-1.4-1.7-1.6-2-.2-.2 0-.4.1-.5l.3-.4c.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5L9 7.5c-.1-.3-.3-.3-.5-.3h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.5.7.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}
