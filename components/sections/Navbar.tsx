"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "אודות",          href: "#top",     active: true  },
  { label: "המוצרים שלנו",   href: "#products"               },
  { label: "איך זה עובד",    href: "#how"                    },
  { label: "מי אנחנו",       href: "#who"                    },
  { label: "שאלות ותשובות",  href: "#faq"                    },
  { label: "דברו איתנו",     href: "#contact"                },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const bg     = useTransform(scrollY, [0, 80], ["rgba(10,31,61,0)", "rgba(10,31,61,0.85)"]);
  const blur   = useTransform(scrollY, [0, 80], ["blur(0px)", "blur(14px)"]);
  const border = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0)", "rgba(255,255,255,0.08)"]);
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      style={{ background: bg, backdropFilter: blur, borderColor: border }}
      className="fixed inset-x-0 top-0 z-50 border-b transition-colors"
    >
      <div className="max-shell pad-x flex h-[78px] items-center justify-between gap-6">
        {/* Logo */}
        <a href="#top" className="shrink-0">
          <Logo />
        </a>

        {/* Pill nav (desktop) */}
        <nav className="hidden items-center lg:flex">
          <div className="nav-pill">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                  item.active
                    ? "bg-teal-400 text-navy-900"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a href="#contact" className="pill-btn">בואו נדבר</a>
          <a href="#contact" className="pill-btn">אני רוצה להתחיל פרויקט</a>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          aria-label="Open menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="overflow-hidden border-t border-white/5 bg-navy-900/95 backdrop-blur lg:hidden"
      >
        <div className="pad-x flex flex-col gap-1 py-4">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-3 py-3 text-base ${
                item.active ? "bg-teal-400 text-navy-900" : "text-white/85 hover:bg-white/[0.04]"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" className="pill-btn-solid mt-3 text-sm">
            אני רוצה להתחיל פרויקט
          </a>
        </div>
      </motion.div>
    </motion.header>
  );
}

function Logo() {
  return (
    <span className="inline-flex items-baseline gap-1 font-display text-3xl font-bold tracking-tight text-white">
      TOMY
      <span className="inline-block h-2 w-2 translate-y-[-2px] rounded-full bg-teal-400" />
    </span>
  );
}
