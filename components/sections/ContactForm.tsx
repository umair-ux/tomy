"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/animations/Reveal";

type FormState = {
  firstName: string; lastName: string; company: string;
  email: string; phone: string; message: string;
};
const initial: FormState = { firstName: "", lastName: "", company: "", email: "", phone: "", message: "" };

export default function ContactForm() {
  const [form, setForm]     = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "ok">("idle");

  const set = (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("ok");
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <div className="grid lg:grid-cols-2">
        {/* LEFT — dark navy form */}
        <Reveal preset="fadeUp" className="relative overflow-hidden bg-navy-800 px-6 py-20 sm:px-12 lg:px-20 lg:py-28">
          {/* Drifting cyan beam */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute -inset-y-10 right-1/3 w-1/2 -skew-x-[30deg] opacity-40"
            animate={{ x: ["-120%", "120%"] }}
            transition={{ duration: 7, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(0,194,204,0.18) 50%, transparent 100%)",
              filter: "blur(30px)",
            }}
          />
          <p className="h-eyebrow text-white/60">יצירת קשר</p>
          <h2 className="mt-4 font-display text-display-1 text-white">מוכנים להתחיל?</h2>
          <p className="mt-4 text-base text-white/70">
            שיחת היכרות של 30 דקות. בלי התחייבויות.
          </p>

          <motion.form
            onSubmit={submit}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid gap-4"
          >
            <input className="field" placeholder="שם פרטי*" value={form.firstName} onChange={set("firstName")} required />
            <input className="field" placeholder="שם משפחה*" value={form.lastName}  onChange={set("lastName")}  required />
            <input className="field" placeholder="שם חברה"   value={form.company}   onChange={set("company")} />
            <input className="field" type="email" placeholder="אימייל*" value={form.email} onChange={set("email")} required />
            <input className="field" type="tel"   placeholder="טלפון*" value={form.phone} onChange={set("phone")} required />
            <textarea
              className="field resize-none"
              rows={4}
              placeholder="זה המקום לכתוב חופשי :)"
              value={form.message}
              onChange={set("message")}
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="pill-btn-solid mt-3 w-full disabled:opacity-60"
            >
              {status === "ok" ? "✓ נשלח · נחזור מיד" : status === "loading" ? "שולחים..." : "בואו נעבוד יחד"}
            </button>
          </motion.form>
        </Reveal>

        {/* RIGHT — sepia AI-agency photo */}
        <div className="relative min-h-[420px] overflow-hidden bg-navy-900 lg:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=1400&q=85&auto=format&fit=crop&sat=-100"
            alt="THE GRAND AI AGENCY"
            className="h-full w-full object-cover [filter:sepia(0.7)_contrast(1.05)_brightness(0.85)]"
            loading="lazy"
          />
          {/* Hanging-sign overlay */}
          <div className="pointer-events-none absolute inset-x-0 top-10 flex items-center justify-center gap-6 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-100/80 sm:text-xs">
            <SignPlate text="EST. 1892" />
            <SignPlate text="THE GRAND AI AGENCY" big />
            <SignPlate text="OPERATING 24/7" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-28 flex items-center justify-center gap-6 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-100/80 sm:text-xs">
            <SignPlate text="HUMAN INTELLIGENCE OPTIMIZED" />
          </div>
        </div>
      </div>
    </section>
  );
}

function SignPlate({ text, big = false }: { text: string; big?: boolean }) {
  return (
    <span
      className={`rounded-sm border border-amber-700/40 bg-amber-900/30 px-3 py-1 backdrop-blur-sm ${
        big ? "text-sm" : ""
      }`}
    >
      {text}
    </span>
  );
}
