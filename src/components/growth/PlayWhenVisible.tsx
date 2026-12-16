"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Runs the CSS loop animations inside only while they are on screen.
 * Sets `data-play` on the wrapper; CSS pauses every animation without it.
 */
export function PlayWhenVisible({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) el.setAttribute("data-play", "");
        else el.removeAttribute("data-play");
      },
      { rootMargin: "80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`gs-pausable ${className}`}>
      {children}
    </div>
  );
}
