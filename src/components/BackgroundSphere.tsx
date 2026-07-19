"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

export function BackgroundSphere() {
  const rootRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<Point>({ x: 0.5, y: 0.42 });
  const currentRef = useRef<Point>({ x: 0.5, y: 0.42 });
  const rafRef = useRef<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      targetRef.current = {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
      };
      root.dataset.active = "true";
    };

    const onLeave = () => {
      targetRef.current = { x: 0.5, y: 0.42 };
      root.dataset.active = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    const tick = () => {
      const current = currentRef.current;
      const target = targetRef.current;
      const ease = 0.08;

      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;

      root.style.setProperty("--mx", `${(current.x * 100).toFixed(2)}%`);
      root.style.setProperty("--my", `${(current.y * 100).toFixed(2)}%`);
      root.style.setProperty(
        "--sx",
        `${((current.x - 0.5) * 28).toFixed(2)}px`,
      );
      root.style.setProperty(
        "--sy",
        `${((current.y - 0.42) * 22).toFixed(2)}px`,
      );

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-active="false"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden [--mx:50%] [--my:42%] [--sx:0px] [--sy:0px]"
    >
      <div className="bg-cursor-glow absolute inset-0 opacity-40 md:opacity-35" />

      <div className="bg-cursor-blob absolute size-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/35 blur-3xl opacity-40 md:size-36 md:bg-teal-400/30 md:opacity-35" />

      <div className="absolute inset-0 opacity-40 md:opacity-50">
        <div className="bg-sphere-stage absolute left-1/2 top-[38%] size-[min(115vw,780px)] md:top-[42%] md:size-[min(88vw,720px)]">
          <div
            className={`absolute inset-0 rounded-full bg-teal-500/25 blur-3xl md:bg-teal-500/30 ${reducedMotion ? "" : "animate-sphere-breathe"}`}
          />

          <svg
            viewBox="0 0 600 600"
            className="size-full text-sphere"
            fill="none"
          >
            <defs>
              <pattern
                id="dot-pattern"
                x="0"
                y="0"
                width="14"
                height="14"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1.15" fill="currentColor" />
              </pattern>
              <linearGradient
                id="orbit-glow"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#94a3b8" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            <circle
              cx="300"
              cy="300"
              r="250"
              fill="url(#dot-pattern)"
              opacity="0.85"
            />

            <g
              className={reducedMotion ? undefined : "animate-sphere-spin"}
              style={{ transformOrigin: "300px 300px" }}
            >
              <circle
                cx="300"
                cy="300"
                r="250"
                stroke="url(#orbit-glow)"
                strokeWidth="1.25"
                strokeDasharray="3 11"
                opacity="0.9"
                className={reducedMotion ? undefined : "animate-orbit-dash"}
              />
              <ellipse
                cx="300"
                cy="300"
                rx="250"
                ry="88"
                stroke="currentColor"
                strokeWidth="1.15"
                opacity="0.7"
              />
              <ellipse
                cx="300"
                cy="300"
                rx="88"
                ry="250"
                stroke="currentColor"
                strokeWidth="1.15"
                opacity="0.7"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
