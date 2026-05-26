"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Reveal from "@/components/animations/Reveal";
import TiltCard from "@/components/ui/TiltCard";

const FEATURES = [
  {
    title: "שליטה חכמה",
    desc:  "כל מאמצי הצמיחה מתחברים לדשבורד אחד. מדידת ROI בזמן אמת, שקיפות מלאה — על כל שקל שמושקע.",
  },
  {
    title: "סוכן לידים · SDR Agent",
    desc:  "ה-AI שלנו עונה לכל פנייה בשניות, מסנן את הרציניים וקובע פגישות איכותיות ישירות ביומן שלך.",
  },
  {
    title: "מכונת תוכן",
    desc:  "לוקח את החומרים שלך ומפיק עשרות סרטונים ופוסטים, ומפרסם אותם ברציפות לאורך כל החודש.",
  },
];

export default function Capabilities() {
  const [slide, setSlide] = useState(3); // 0..3 — fourth dot is "active" per the screenshot

  return (
    <section id="solution" className="relative isolate overflow-hidden bg-navy-800 py-24 text-white sm:py-32">
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(50% 40% at 50% 20%, rgba(0,194,204,0.08), transparent 70%)",
        }}
      />

      <div className="max-shell pad-x relative">
        <Reveal preset="blurUp" className="mx-auto max-w-4xl text-center">
          <p className="h-eyebrow text-white/55">הפתרון</p>
          <h2 className="mt-5 font-display text-display-1 text-white">
            עם <span className="font-display">TOMY</span>, כל השיווק של העסק שלך מתנהל ממקום אחד.
          </h2>
          <p className="mx-auto mt-6 max-w-[62ch] text-base text-white/75 sm:text-lg">
            כמו מנהל שיווק חכם שלא הולך הביתה: מודד הכל, מכניס לאוטומציה,
            סוגר לידים – וממלא לך את היומן בפגישות.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3" style={{ perspective: "1200px" }}>
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard max={8} className="h-full">
                <article className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-[24px] bg-card-blue p-8 ring-1 ring-white/10">
                  {/* Cyan corner spark */}
                  <motion.span
                    aria-hidden
                    className="absolute right-5 top-5 h-2 w-2 rounded-full bg-teal-400"
                    animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.4, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                    style={{ boxShadow: "0 0 14px 3px rgba(0,194,204,0.7)" }}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(120% 80% at 50% 0%, rgba(0,194,204,0.22), transparent 60%)" }}
                  />
                  <h3 className="font-display text-2xl text-white sm:text-3xl">{f.title}</h3>
                  <p className="mt-4 text-[15px] leading-[1.7] text-white/80">{f.desc}</p>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Carousel dots — pill style matching screenshot */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`עבור לעמוד ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === slide ? "w-9 bg-teal-400" : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
