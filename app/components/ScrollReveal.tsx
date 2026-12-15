"use client";

import { useEffect } from "react";

/** Observa todos os elementos .reveal e adiciona .is-visible quando entram na tela. */
export function ScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Marca <html> com .is-scrolling enquanto a página rola (e até 200 ms depois),
  // para o CSS pausar o fundo animado e a rolagem ficar leve.
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (!timer) root.classList.add("is-scrolling");
      clearTimeout(timer);
      timer = setTimeout(() => {
        root.classList.remove("is-scrolling");
        timer = undefined;
      }, 200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      root.classList.remove("is-scrolling");
    };
  }, []);

  return null;
}
