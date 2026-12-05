"use client";
import { useEffect, useRef } from "react";

// Плавное появление блока при прокрутке. Без JS контент остаётся видимым.
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("opacity-0", "translate-y-6");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.remove("opacity-0", "translate-y-6");
      observer.disconnect();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`transition duration-700 ${className}`}>{children}</div>;
}
