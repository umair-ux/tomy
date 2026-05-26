"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useCallback } from "react";

export type MediaItem =
  | { type: "image"; src: string; alt?: string; caption?: string }
  | { type: "video"; src: string; poster?: string; caption?: string };

interface Props {
  open: boolean;
  items: MediaItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}

export default function Lightbox({ open, items, index, onClose, onIndex }: Props) {
  const item = items[index];

  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // RTL: left key = next visually-right card (which is "previous" in logical order), tweak if you want LTR
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, prev, next, onClose]);

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-navy-900/85 backdrop-blur-xl"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Close */}
          <button
            onClick={onClose}
            aria-label="סגור"
            className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition-colors hover:bg-white/15"
          >
            <X size={18} />
          </button>

          {/* Prev / Next */}
          <button
            onClick={prev}
            aria-label="הקודם"
            className="absolute left-5 top-1/2 z-10 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition-colors hover:bg-white/15"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            aria-label="הבא"
            className="absolute right-5 top-1/2 z-10 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition-colors hover:bg-white/15"
            style={{ insetInlineEnd: "20px", insetInlineStart: "auto" }}
          >
            <ChevronRight size={20} />
          </button>

          {/* Media */}
          <motion.div
            key={index}
            initial={{ scale: 0.92, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-[1] mx-6 max-h-[85vh] max-w-[min(1100px,92vw)] overflow-hidden rounded-3xl border border-white/10 bg-navy-800 shadow-glow"
          >
            {item.type === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.src}
                alt={item.alt ?? ""}
                className="block h-auto max-h-[85vh] w-auto max-w-full object-contain"
              />
            ) : (
              <video
                src={item.src}
                poster={item.poster}
                autoPlay
                controls
                playsInline
                className="block h-auto max-h-[85vh] w-auto max-w-full object-contain"
              />
            )}

            {item.caption && (
              <div className="border-t border-white/5 bg-navy-900/80 px-6 py-4 text-center text-sm text-white/80 backdrop-blur">
                {item.caption}
              </div>
            )}
          </motion.div>

          {/* Counter */}
          <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur">
            {index + 1} / {items.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
