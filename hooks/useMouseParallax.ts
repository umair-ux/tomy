"use client";

import { useEffect, useRef } from "react";

/**
 * Pointer-driven parallax. The hosting element's children with
 * data-depth="<n>" attribute will translate proportional to mouse delta.
 */
export function useMouseParallax<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let tx = 0, ty = 0;
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-depth]"));

    const onMove = (e: MouseEvent) => {
      const r = root.getBoundingClientRect();
      const px = (e.clientX - r.left - r.width / 2) / r.width;
      const py = (e.clientY - r.top - r.height / 2) / r.height;
      tx = px; ty = py;
    };

    const tick = () => {
      for (const layer of layers) {
        const depth = parseFloat(layer.dataset.depth || "0");
        const dx = tx * depth * 24;
        const dy = ty * depth * 24;
        layer.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    root.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      root.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
