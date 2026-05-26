"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/animations/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/animations/StaggerGroup";
import TiltCard from "@/components/ui/TiltCard";

const PRODUCTS = [
  {
    num:     "רכיב 1",
    tone:    "bg-tint-mint",
    title:   "צוות הדיגיטל",
    sub:     "אנשים. אסטרטגיה. תוצאות.",
    body:    "צוות מומחים שמתכנן ומבצע את כל מה שמותג מוביל צריך: SEO · PPC · יח״צ ותוכן באתרים המובילים · ניהול סושיאל · פודקאסטים · השתתפויות בלווידיו · משפיענים · יוצרי תוכן · ניהול כרטיס Google Business · GDN · קידום AI-GEO · אאוטבריין/טאבולה.",
    tagline: "כל מה שסוכנות פרימיום עושה — תחת קורת גג אחת.",
  },
  {
    num:     "רכיב 2",
    tone:    "bg-tint-lilac",
    title:   "מערכת ניהול העסק",
    sub:     "הלב הפועם של העסק שלך.",
    body:    "פלטפורמת SaaS ייעודית שמאחדת את כל מה שעסק צריך כדי לרוץ: ניהול לידים – כל ליד נתפס, מסונן, מטופל · ניהול לקוחות – תיק דיגיטלי מלא לכל לקוח · יומן פגישות – חכם, אוטומטי, מסונכרן · דרישות תשלום וגביה – בלי מרדפים · סליקה – מובנית, מאובטחת, מהירה · קטלוג מוצרים ושירותים.",
    tagline: "מערכת אחת. שליטה מלאה.",
  },
  {
    num:     "רכיב 3",
    tone:    "bg-tint-peach",
    title:   "צוות סוכני ה-AI",
    sub:     "העובדים שאף פעם לא ישנים.",
    body:    "שלושה סוכני בינה מלאכותית, מאומנים על העסק שלך, פועלים 24/7: SDR Agent – עונה ללידים תוך שניות, מסנן, מתאם פגישות · Creative Agent – מייצר תוכן, מודעות וקריאייטיב באופן רציף · Contact Agent – שומר על קשר עם הלקוחות הקיימים, מטפל בפניות, מזהה הזדמנויות.",
    tagline: "כמו לשכור שלושה עובדים מצוינים. בלי שכר. בלי חופשות. בלי טעויות.",
  },
];

export default function Products() {
  return (
    <section id="products" className="relative isolate overflow-hidden bg-paper-100 py-24 text-navy-900 sm:py-32">
      <div className="max-shell pad-x relative">
        <Reveal preset="blurUp" className="mx-auto max-w-4xl text-center">
          <p className="h-eyebrow text-teal-600">המוצרים שלנו</p>
          <h2 className="mt-5 font-display text-display-2 text-navy-800">
            מחלקת שיווק שלמה.
            <br />
            בלי לגייס אף אחד.
          </h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-base text-navy-700/80 sm:text-lg">
            שלושה רכיבים. מערכת אחת. עסק שעובד בשבילכם.
          </p>
        </Reveal>

        <StaggerGroup gap={0.09} delay={0.15} className="mt-16 grid gap-6 lg:grid-cols-3" >
          {PRODUCTS.map((p, i) => (
            <StaggerItem key={i}>
              <TiltCard className="h-full" max={6}>
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] ${p.tone} p-8 shadow-soft`}
                >
                  {/* Shimmer streak on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -inset-x-full top-0 h-full -translate-x-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-1000 group-hover:translate-x-1/2 group-hover:opacity-100"
                  />
                  <div className="relative text-right">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-navy-700/55">
                      {p.num}
                    </span>
                  </div>
                  <h3 className="relative mt-3 font-display text-3xl text-navy-900 sm:text-4xl">{p.title}</h3>
                  <p className="relative mt-2 text-sm font-medium text-navy-700/85">{p.sub}</p>
                  <p className="relative mt-6 text-[15px] leading-[1.7] text-navy-800/85">{p.body}</p>
                  <p className="relative mt-auto pt-8 font-display text-base font-bold text-navy-900">
                    {p.tagline}
                  </p>
                </article>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
