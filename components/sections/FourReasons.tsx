"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Reveal from "@/components/animations/Reveal";

const REASONS = [
  {
    num:  "01",
    title:"תוכן שלא תופס את השוק",
    desc: "בזמן שאתם מנסים להוציא פוסט – המתחרים פרסמו 5. האלגוריתם זוכר.",
  },
  {
    num:  "02",
    title:"לידים שמתקררים לפני שעניתם",
    desc: "ליד שלא קיבל מענה תוך 5 דקות – שווה חצי. תוך שעה – רבע. למחרת – כבר אצל המתחרה.",
  },
  {
    num:  "03",
    title:"תקציב שיווק בלי שליטה",
    desc: "כסף נשרף בקמפיינים פעילים בלי שאף אחד עוצר את אלה שלא ממירים. אין מדידה – אין אופטימיזציה.",
  },
  {
    num:  "04",
    title:"אין דרך לשכפל מה שעובד",
    desc: "כל מקרה מתחיל מאפס. בלי תהליך מתועד, בלי מנוע שמייצר תוצאות חוזרות.",
  },
];

export default function FourReasons() {
  const [active, setActive] = useState(0);
  const r = REASONS[active];

  return (
    <section className="relative isolate overflow-hidden bg-paper-100 py-24 text-navy-900 sm:py-32">
      <div className="max-shell pad-x grid items-center gap-12 lg:grid-cols-12">
        {/* RIGHT (visually right in RTL): headline */}
        <Reveal preset="blurUp" className="lg:col-span-6 lg:col-start-7">
          <p className="h-eyebrow text-teal-600">בעיות ואתגרים</p>
          <h2 className="mt-5 font-display text-display-2 text-navy-800">
            ארבע סיבות שהשיווק שלך עדיין לא במקום שמגיע לך
          </h2>
          <p className="mt-5 max-w-[58ch] text-base text-navy-700/80 sm:text-lg">
            רוב המקצוענים המובילים מאבדים לקוחות, לידים ותקציבים, בלי לדעת בכלל למה.
          </p>
        </Reveal>

        {/* LEFT: animated dark card slider */}
        <Reveal preset="fadeUp" delay={0.1} className="lg:col-span-6 lg:row-start-1">
          <div className="relative">
            <div className="relative aspect-[5/6] overflow-hidden rounded-[28px] bg-navy-800 p-8 text-white shadow-soft sm:p-10">
              {/* Faded number */}
              <span
                aria-hidden
                className="absolute right-8 top-6 font-display text-[120px] leading-none text-white/[0.06]"
              >
                {r.num}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full flex-col items-center justify-center text-center"
                >
                  <h3 className="max-w-[18ch] font-display text-3xl text-white sm:text-4xl">
                    {r.title}
                  </h3>
                  <p className="mt-5 max-w-[34ch] text-sm text-white/70 sm:text-base">
                    {r.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Globe wireframe bottom-left */}
              <GlobeWireframe className="absolute -bottom-4 -left-4 w-[180px] sm:w-[220px]" />
            </div>

            {/* Slider dots */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {REASONS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`עבור לסיבה ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-teal-500" : "w-2 bg-navy-900/20 hover:bg-navy-900/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GlobeWireframe({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 220 220"
      className={className}
      aria-hidden
      animate={{ rotate: 360 }}
      transition={{ duration: 90, ease: "linear", repeat: Infinity }}
    >
      {/* longitude ellipses */}
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse
          key={i}
          cx="110"
          cy="110"
          rx="100"
          ry={12 + i * 11}
          fill="none"
          stroke="#3ED5DC"
          strokeOpacity={0.22 + (i % 3) * 0.08}
          strokeWidth="0.8"
          transform={`rotate(${i * 20} 110 110)`}
        />
      ))}
      <circle cx="110" cy="110" r="100" fill="none" stroke="#3ED5DC" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="60" cy="90" r="4" fill="#00C2CC" />
    </motion.svg>
  );
}
