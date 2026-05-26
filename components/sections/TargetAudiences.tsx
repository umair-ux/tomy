"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/animations/Reveal";

const PILLS = [
  "מוסדות לימוד ומכללות",
  "מרכזי ספורט ו-wellness",
  "יועצים פיננסיים וביטוח",
  "משרדי עורכי דין",
  "יזמי נדל\"ן וקבלנים",
  "קליניקות וביוטי",
  "אדריכלים ומעצבי פנים",
  "גני אירועים וכנסים",
];

export default function TargetAudiences() {
  return (
    <section id="who" className="relative isolate overflow-hidden bg-paper-100 py-24 text-navy-900 sm:py-32">
      <div className="max-shell pad-x text-center">
        <Reveal preset="blurUp">
          <p className="h-eyebrow text-teal-600">קהלי יעד</p>
          <h2 className="mt-6 font-display text-display-1 text-navy-800">
            Premium SMBs.
            <br />
            בשבילם בנינו את <span className="font-display">TOMY</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[62ch] text-base text-navy-700/80 sm:text-lg">
            מקצועות חופשיים <span className="font-medium text-navy-800">High-Ticket</span> – שלקוח אחד שלהם שווה במו עשרה אצל אחרים.
          </p>
        </Reveal>

        {/* Pills */}
        <div className="mx-auto mt-12 flex max-w-5xl flex-wrap items-center justify-center gap-3">
          {PILLS.map((p, i) => (
            <motion.span
              key={p}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.04 * i, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                y: -8, scale: 1.05,
                backgroundColor: "#0A1F3D", color: "#fff",
                boxShadow: "0 18px 38px -16px rgba(0,194,204,0.7)",
                transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
              }}
              className="cursor-pointer rounded-full border border-navy-900/10 bg-white px-5 py-2.5 text-sm font-medium text-navy-800 shadow-soft transition-colors"
            >
              {p}
            </motion.span>
          ))}
        </div>

        {/* Pull-quote */}
        <Reveal preset="blurUp" delay={0.15}>
          <h3 className="mx-auto mt-24 max-w-5xl font-display text-display-2 leading-[1.15] text-navy-800">
            הם לא קונים שיווק.
            <br />
            הם קונים <span className="text-teal-grad">ביטוח</span> נגד איבוד עסקאות.
          </h3>
        </Reveal>
      </div>
    </section>
  );
}
