"use client";

import { useEffect, useRef } from "react";
import ArchMark from "@/components/ArchMark";

/**
 * Desktop-only custom cursor: the gold Archway "L" mark that tracks the mouse and a
 * trailing ring that grows over links/buttons and turns into a "Drag" disc
 * over anything marked data-cursor="drag" (or horizontal scrollers).
 * Hidden on touch devices and when the user prefers reduced motion.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!fine || reduced || !dot || !ring) return;

    let mx = -100, my = -100, rx = -100, ry = -100, raf = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      document.body.classList.add("has-cursor");
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    };
    const leave = () => document.body.classList.remove("has-cursor");
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || !t.closest) return;
      const drag = !!t.closest("[data-cursor='drag']");
      const hover = !drag && !!t.closest("a, button, input, select, textarea, label, [role='button']");
      ring.classList.toggle("is-drag", drag);
      ring.classList.toggle("is-hover", hover);
    };
    const trail = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(trail);
    };

    document.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(trail);
    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true">
        <ArchMark className="h-full w-full" />
      </div>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span className="cursor-label">Drag</span>
      </div>
    </>
  );
}
