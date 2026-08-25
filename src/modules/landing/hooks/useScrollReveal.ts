"use client";

import { useEffect, useRef } from "react";

export function useScrollReveal<T extends HTMLElement>(threshold = 0.1) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const makeVisible = () => {
      el.classList.add("visible");
      const children = el.querySelectorAll(".fade-in-up");
      children.forEach((child) => child.classList.add("visible"));
    };

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      makeVisible();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            const children = entry.target.querySelectorAll(".fade-in-up");
            children.forEach((child) => child.classList.add("visible"));
          }
        });
      },
      { threshold, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    const fadeChildren = el.querySelectorAll(".fade-in-up");
    fadeChildren.forEach((child) => observer.observe(child));

    const timer = setTimeout(makeVisible, 300);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [threshold]);

  return ref;
}
