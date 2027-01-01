"use client";

import { useEffect } from "react";

// Las fotos con .aparece entran suaves al bajar. Sin JavaScript o con "reducir
// movimiento" no se agrega .anima y se ven directamente. Lo que ya está a la vista
// al cargar se marca antes, así no parpadea.
export default function RevealOnScroll() {
  useEffect(() => {
    const root = document.querySelector(".w27");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("vista");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    for (const el of root.querySelectorAll(".aparece")) {
      const { top, bottom } = el.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) el.classList.add("vista");
      else observer.observe(el);
    }
    root.classList.add("anima");
    return () => observer.disconnect();
  }, []);

  return null;
}
