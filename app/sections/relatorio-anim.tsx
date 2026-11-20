"use client";

import { useEffect, useState } from "react";

/*
  Entrada do mock do relatório (estilos em relatorio.css), uma vez só, sem loop:
  "digitando…" por --rel-typing → os balões da Alcavo sobem um a um (18-texts-reveal:
  opacity + 12px + blur 3px, 500ms, ease-smooth-out) a cada --rel-step → a resposta do cliente →
  o "visto" fica azul.
  Só esconde algo depois de marcar o mock com [data-anim], e só se ele ainda estiver fora da tela:
  sem JS, com movimento reduzido ou com o mock já à vista no carregamento, a conversa aparece completa.
*/

function ms(el: Element, name: string, fallback: number) {
  const v = parseFloat(getComputedStyle(el).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}

const highlights = [
  { id: "relatorio-mudanca", label: "O que mudou" },
  { id: "relatorio-proximo", label: "Próximo passo" },
] as const;

export function RelatorioDestaques() {
  const [active, setActive] = useState<string>();

  return (
    <div className="rel-highlights" role="group" aria-label="Destacar no relatório">
      {highlights.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-controls={id}
          aria-pressed={active === id}
          onClick={() => setActive(active === id ? undefined : id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default function RelatorioAnim() {
  useEffect(() => {
    const phone = document.querySelector<HTMLElement>("#relatorio [data-rel-chat]");
    if (!phone) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off = document.documentElement.dataset.motion === "off";
    if (reduce || off || !("IntersectionObserver" in window)) return;
    // já visível no carregamento (recarga no meio da página): fica no estado final, sem piscar
    if (phone.getBoundingClientRect().top < window.innerHeight) return;

    const msgs = Array.from(phone.querySelectorAll<HTMLElement>(".rel-msg"));
    const typing = phone.querySelector<HTMLElement>(".rel-typing");
    if (!msgs.length) return;

    const scope = phone.closest("#relatorio") ?? phone;
    const typingFor = ms(scope, "--rel-typing", 900);
    const step = ms(scope, "--rel-step", 450);
    const fade = ms(document.documentElement, "--duration-very-slow", 500);

    phone.setAttribute("data-anim", "");
    const timers: number[] = [];
    const at = (t: number, fn: () => void) => timers.push(window.setTimeout(fn, t));

    const play = () => {
      if (typing) typing.style.top = `${msgs[0].offsetTop}px`;
      phone.classList.add("is-typing");

      let t = typingFor;
      at(t, () => phone.classList.remove("is-typing"));
      msgs.forEach((m, i) => {
        const out = m.classList.contains("rel-msg--out");
        // a resposta do cliente demora um passo a mais: quem lê, lê antes de responder
        t += i === 0 ? 0 : out ? step * 1.6 : step;
        at(t, () => m.classList.add("is-in"));
      });
      at(t + fade, () => phone.classList.add("is-read", "is-done"));
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        play();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.2 },
    );
    io.observe(phone);

    return () => {
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      phone.removeAttribute("data-anim");
      phone.classList.remove("is-typing", "is-read", "is-done");
      msgs.forEach((m) => m.classList.remove("is-in"));
    };
  }, []);

  return null;
}
