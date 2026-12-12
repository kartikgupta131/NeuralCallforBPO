// Magnetic wrapper: follows the cursor while it's within `padding` px of the element.
import { useEffect, useRef, type ReactNode } from "react";

export default function Magnet({ children, padding = 150, strength = 3, className = "" }: { children: ReactNode; padding?: number; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(hover: none)").matches) return;
    let active = false;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const inside = Math.abs(e.clientX - cx) < r.width / 2 + padding && Math.abs(e.clientY - cy) < r.height / 2 + padding;
      if (inside) {
        if (!active) { el.style.transition = "transform 0.3s ease-out"; active = true; }
        el.style.transform = `translate3d(${(e.clientX - cx) / strength}px, ${(e.clientY - cy) / strength}px, 0)`;
      } else if (active) {
        active = false; el.style.transition = "transform 0.6s ease-in-out"; el.style.transform = "translate3d(0,0,0)";
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [padding, strength]);
  return <div ref={ref} className={className} style={{ willChange: "transform" }}>{children}</div>;
}
