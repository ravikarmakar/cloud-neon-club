"use client";

import { useEffect, useRef } from "react";

export default function FloatingParticles({ count = 30 }: { count?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";

      const size = Math.random() * 4 + 1;
      const colors = [
        "rgba(0, 243, 255, 0.6)",
        "rgba(168, 85, 247, 0.5)",
        "rgba(255, 0, 127, 0.4)",
        "rgba(16, 185, 129, 0.4)",
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.background = color;
      particle.style.boxShadow = `0 0 ${size * 3}px ${color}`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.bottom = `-${Math.random() * 20}%`;
      particle.style.animationDuration = `${Math.random() * 15 + 10}s`;
      particle.style.animationDelay = `${Math.random() * 10}s`;

      container.appendChild(particle);
    }

    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, [count]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    />
  );
}
