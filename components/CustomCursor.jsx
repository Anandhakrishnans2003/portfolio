"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const dot = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(true); // default hidden for SSR

  useEffect(() => {
    setIsTouch("ontouchstart" in window);
  }, []);

  useEffect(() => {
    if (isTouch) return;
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);

    let raf;
    const lerp = (a, b, f) => a + (b - a) * f;

    const animate = () => {
      dot.current.x = lerp(dot.current.x, mouse.current.x, 0.25);
      dot.current.y = lerp(dot.current.y, mouse.current.y, 0.25);
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.12);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.12);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dot.current.x - 4}px, ${dot.current.y - 4}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 18}px, ${ring.current.y - 18}px)`;
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    // Hover states
    const hoverEls = document.querySelectorAll("a, button, [data-hover]");
    const addHover = () => {
      dotRef.current?.classList.add("hover");
      ringRef.current?.classList.add("hover");
    };
    const removeHover = () => {
      dotRef.current?.classList.remove("hover");
      ringRef.current?.classList.remove("hover");
    };
    hoverEls.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      hoverEls.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[99999] mix-blend-difference transition-[width,height] duration-250 ease-out [&.hover]:w-12 [&.hover]:h-12 [&.hover]:bg-accent/15"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className="cursor-ring fixed top-0 left-0 w-9 h-9 border border-accent/35 rounded-full pointer-events-none z-[99998] transition-[width,height,border-color] duration-350 ease-out [&.hover]:w-15 [&.hover]:h-15 [&.hover]:border-accent/50"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
