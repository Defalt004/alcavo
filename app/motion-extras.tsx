"use client";

import { useEffect } from "react";

/*
  Movimento extra da página (estilos em motion.css):
  - entradas em cascata ao rolar (uma vez só; os elementos que entram juntos sobem em sequência);
  - cabeçalho com sombra ao rolar, que recolhe ao descer e volta ao subir;
  - indicador que desliza até o link da seção atual;
  - accordion das perguntas frequentes.
  Sem script ou sob prefers-reduced-motion, tudo aparece parado.
*/

const REVEAL = [
  "main .section:not(.statement) .section-head > *",
  "main .rows > li",
  "#segmentos .tile",
  "#pricing .card--plan",
  "#faq .faq > *",
  "#resultados .split-photo",
  ".closing__cta .section-head > *",
  ".closing__cta > .btn",
].join(",");

export default function MotionExtras() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    /* ---------- entradas em cascata */
    if (!reduce && "IntersectionObserver" in window) {
      const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
      for (const el of els) el.dataset.rv = el.classList.contains("split-photo") ? "clip" : "";
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .map((e) => e.target as HTMLElement)
            .sort((a, b) => {
              const ra = a.getBoundingClientRect();
              const rb = b.getBoundingClientRect();
              return ra.top - rb.top || ra.left - rb.left;
            });
          visible.forEach((el, i) => {
            el.style.setProperty("--rv-i", String(Math.min(i, 5)));
            el.classList.add("is-shown");
            io.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
      );
      els.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
      // o foco do teclado nunca cai num elemento ainda escondido: ele aparece na hora
      const onFocus = (e: FocusEvent) => {
        const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-rv]:not(.is-shown)");
        if (el) {
          el.classList.add("is-shown", "rv-now");
          io.unobserve(el);
        }
      };
      document.addEventListener("focusin", onFocus);
      cleanups.push(() => document.removeEventListener("focusin", onFocus));
    }

    /* ---------- cabeçalho */
    const nav = document.querySelector<HTMLElement>("header.nav");
    const links = nav ? Array.from(nav.querySelectorAll<HTMLAnchorElement>(".nav__links .nav__link")) : [];
    const sections = links
      .map((a) => document.querySelector<HTMLElement>(a.getAttribute("href") || ""))
      .filter((s): s is HTMLElement => !!s);

    let ind: HTMLSpanElement | null = null;
    const bar = nav?.querySelector(".nav__links");
    if (nav && bar) {
      ind = document.createElement("span");
      ind.className = "nav-ind is-jump";
      ind.setAttribute("aria-hidden", "true");
      bar.appendChild(ind);
      const prog = document.createElement("span");
      prog.className = "nav-progress";
      prog.setAttribute("aria-hidden", "true");
      nav.appendChild(prog);
      cleanups.push(() => {
        ind?.remove();
        prog.remove();
      });
    }

    let current = -1;
    const place = (i: number, jump = false) => {
      if (!ind || !bar) return;
      links.forEach((a, k) => a.classList.toggle("is-current", k === i));
      if (i < 0) {
        ind.classList.remove("is-on");
        return;
      }
      const a = links[i];
      const box = bar.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      const pad = 12;
      if (jump) ind.classList.add("is-jump");
      ind.style.width = `${Math.max(0, r.width - pad * 2)}px`;
      ind.style.transform = `translateX(${r.left - box.left + pad}px)`;
      if (jump) {
        void ind.offsetWidth;
        ind.classList.remove("is-jump");
      }
      ind.classList.add("is-on");
    };

    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        if (nav) {
          nav.dataset.scrolled = String(y > 8);
          const dy = y - lastY;
          if (y < window.innerHeight * 0.8 || dy < -6) nav.dataset.hidden = "false";
          else if (dy > 6 && !reduce) nav.dataset.hidden = "true";
        }
        lastY = y;

        const line = window.innerHeight * 0.4;
        let idx = -1;
        sections.forEach((s, k) => {
          const r = s.getBoundingClientRect();
          if (r.top <= line && r.bottom > line) idx = k;
        });
        if (idx !== current) {
          const first = current === -1;
          current = idx;
          place(idx, first);
        }
      });
    };
    const onResize = () => place(current, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    });

    /* ---------- accordion */
    const heads = Array.from(document.querySelectorAll<HTMLButtonElement>(".t-acc-head"));
    const toggle = (e: Event) => {
      const head = e.currentTarget as HTMLButtonElement;
      const item = head.closest<HTMLElement>(".t-acc");
      const panel = item?.querySelector<HTMLElement>(".t-acc-panel");
      if (!item || !panel) return;
      const open = item.dataset.open === "true";
      item.dataset.open = String(!open);
      head.setAttribute("aria-expanded", String(!open));
      panel.inert = open;
    };
    // no desktop as onze perguntas cabem numa tela com só a primeira aberta (no celular, as duas primeiras)
    if (window.matchMedia("(min-width: 1024px)").matches) {
      document.querySelectorAll<HTMLElement>("#faq .t-acc").forEach((item, i) => {
        if (i === 0) return;
        item.dataset.open = "false";
        item.querySelector(".t-acc-head")?.setAttribute("aria-expanded", "false");
        const panel = item.querySelector<HTMLElement>(".t-acc-panel");
        if (panel) panel.inert = true;
      });
    }
    heads.forEach((h) => h.addEventListener("click", toggle));
    cleanups.push(() => heads.forEach((h) => h.removeEventListener("click", toggle)));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
