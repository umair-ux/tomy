"use client";

import { motion } from "framer-motion";

const LINKS = ["מי אנחנו", "אודות", "איך זה עובד", "המוצרים שלנו", "שאלות ותשובות", "דברו איתנו"];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-paper-100 py-20 text-navy-800">
      <div className="max-shell pad-x grid items-center gap-12 lg:grid-cols-12">
        {/* LEFT — wireframe globe */}
        <div className="relative lg:col-span-4">
          <Globe />
        </div>

        {/* CENTER — nav links */}
        <nav className="text-center lg:col-span-4">
          <ul className="space-y-4">
            {LINKS.map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="text-base text-navy-800/85 transition-colors hover:text-teal-600"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* RIGHT — TOMY mark + about + socials */}
        <div className="text-right lg:col-span-4">
          <span className="inline-flex items-baseline gap-1 font-display text-5xl font-bold tracking-tight text-navy-900">
            TOMY
            <span className="inline-block h-3 w-3 translate-y-[-3px] rounded-full bg-teal-400" />
          </span>
          <p className="mt-5 max-w-[44ch] text-sm leading-[1.7] text-navy-800/75">
            סוכנות הצמיחה ההיברידית הראשונה בישראל למקצועות חופשיים. אנחנו משלבים אסטרטגיית מיתוג של פירמה מובילה עם צבא סוכני AI שמנהל את העסק שלך מסביב לשעון.
          </p>
          <div className="mt-7 flex items-center justify-end gap-3">
            {[
              { l: "Facebook",  i: <FbIcon />   },
              { l: "Instagram", i: <IgIcon />   },
              { l: "X",         i: <XIconSvg /> },
              { l: "LinkedIn",  i: <LiIcon />   },
            ].map((s) => (
              <a
                key={s.l}
                href="#"
                aria-label={s.l}
                className="grid h-10 w-10 place-items-center rounded-full bg-teal-400 text-navy-900 transition-transform duration-300 hover:-translate-y-1 hover:bg-teal-300"
              >
                {s.i}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-shell pad-x mt-14 border-t border-navy-900/10 pt-6 text-center text-xs text-navy-800/55">
        © {new Date().getFullYear()} TOMY · כל הזכויות שמורות
      </div>
    </footer>
  );
}

/* --- Wireframe globe --- */
function Globe() {
  return (
    <motion.svg
      viewBox="0 0 320 320"
      className="mx-auto h-[260px] w-[260px] sm:h-[300px] sm:w-[300px]"
      aria-hidden
      animate={{ rotate: 360 }}
      transition={{ duration: 80, ease: "linear", repeat: Infinity }}
    >
      <circle cx="160" cy="160" r="150" fill="none" stroke="#3ED5DC" strokeOpacity="0.55" />
      {/* longitudes */}
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse
          key={i}
          cx="160"
          cy="160"
          rx="150"
          ry={150}
          fill="none"
          stroke="#3ED5DC"
          strokeOpacity="0.3"
          strokeWidth="0.8"
          transform={`rotate(${(i * 180) / 9} 160 160) scale(${1 - (i % 7) * 0.06}, 1)`}
        />
      ))}
      {/* latitudes */}
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={i}
          cx="160"
          cy="160"
          rx="150"
          ry={18 + i * 18}
          fill="none"
          stroke="#3ED5DC"
          strokeOpacity="0.25"
          strokeWidth="0.7"
        />
      ))}
      {/* pulsing dots */}
      {[
        [105, 110], [220, 95], [80, 200], [240, 220], [160, 60],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="#00C2CC">
          <animate attributeName="opacity" values="1;0.3;1" dur={`${2 + i * 0.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </motion.svg>
  );
}

/* --- social icons --- */
function FbIcon()    { return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M13 22v-8h3l1-4h-4V8c0-1.1.3-2 2-2h2V2.2C16.2 2.1 15 2 13.7 2c-3 0-5 1.7-5 4.8V10H6v4h2.7v8H13z"/></svg>; }
function IgIcon()    { return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>; }
function XIconSvg()  { return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M18.244 3H21l-6.55 7.47L22.5 21H16.1l-5.014-6.56L5.4 21H2.643l7-7.99L1.5 3h6.56l4.534 5.99L18.244 3z"/></svg>; }
function LiIcon()    { return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5.01A2.5 2.5 0 014.98 3.5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.04 0 4.78 2.66 4.78 6.12V21h-4v-5.42c0-1.3-.02-2.97-1.81-2.97-1.81 0-2.09 1.41-2.09 2.87V21h-4V9z"/></svg>; }
