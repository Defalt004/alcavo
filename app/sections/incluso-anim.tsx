"use client";

import { useEffect } from "react";

/*
  Movimento de #incluso (estilos em incluso.css):
  - avatar group hover (transitions-dev 11) nos três cartões de plataforma do diagrama: o cartão sob o ponteiro
    sobe 4px e cresce 5%, os vizinhos sobem menos (queda por distância) e todos voltam com mola ao sair;
  - entrada única do diagrama: na primeira vez que ele aparece, as linhas se desenham (~800ms) e os nós surgem
    em sequência; depois o atributo sai e nada mais se move.
  O diagram.js recria os nós a cada redimensionamento, por isso os eventos ficam no quadro (delegação).
  Sem script ou sob prefers-reduced-motion: o diagrama aparece parado e completo.
*/

const PLATFORMS = ["meta", "google", "tiktok"];
// a ordem de entrada: as plataformas, o núcleo, o relatório
const ORDER: Record<string, number> = { meta: 0, google: 1, tiktok: 2, alcavo: 3, relatorio: 4 };

// o kit dos diagramas: o layout pode já linkar; senão, entra aqui uma vez
function ensureKit() {
  if (!document.querySelector('link[href="/assets/diagrams/diagram.css"]')) {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "/assets/diagrams/diagram.css";
    document.head.appendChild(l);
  }
  if (!document.querySelector('script[src="/assets/diagrams/mount.js"]')) {
    const s = document.createElement("script");
    s.type = "module";
    s.src = "/assets/diagrams/mount.js";
    document.body.appendChild(s);
  }
}

export default function InclusoAnim() {
  useEffect(() => {
    ensureKit();
    const box = document.querySelector<HTMLElement>("#incluso .inc-dgbox");
    if (!box) return;
    const reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cleanups: Array<() => void> = [];

    /* ---------- avatar group hover */
    const cs = getComputedStyle(box);
    const num = (name: string, fb: number) => {
      const v = parseFloat(cs.getPropertyValue(name));
      return Number.isFinite(v) ? v : fb;
    };
    const ease = (name: string, fb: string) => cs.getPropertyValue(name).trim() || fb;
    const nodes = () =>
      PLATFORMS.map((id) => box.querySelector<HTMLElement>(`.dg-node[data-id="${id}"]`)).filter(
        (el): el is HTMLElement => !!el,
      );
    let active: number | null = null;

    const setShifts = (activeIdx: number | null, phase: "in" | "out") => {
      const lift = num("--avatar-lift", -4);
      const falloff = num("--avatar-falloff", 0.45);
      const scale = num("--avatar-scale", 1.05);
      const tf =
        phase === "out"
          ? ease("--avatar-ease-out", "cubic-bezier(0.34, 3.85, 0.64, 1)")
          : ease("--avatar-ease-in", "cubic-bezier(0.22, 1, 0.36, 1)");
      nodes().forEach((el, i) => {
        // a curva vai antes das variáveis: cada transição usa a curva vigente no momento da mudança
        el.style.transitionTimingFunction = `ease, var(--dg-ease), var(--dg-ease), var(--dg-ease), var(--dg-ease), ${tf}`;
        if (activeIdx == null) {
          el.style.setProperty("--shift", "0px");
          el.style.setProperty("--scale-active", "1");
          return;
        }
        const d = Math.abs(i - activeIdx);
        el.style.setProperty("--shift", (lift * Math.pow(falloff, d)).toFixed(3) + "px");
        el.style.setProperty("--scale-active", i === activeIdx ? String(scale) : "1");
      });
    };

    const onOver = (ev: PointerEvent) => {
      if (ev.pointerType === "touch" || reduceMQ.matches) return;
      const node = (ev.target as Element).closest<HTMLElement>(".dg-node");
      const idx = node ? PLATFORMS.indexOf(node.dataset.id || "") : -1;
      if (idx < 0) {
        if (active != null) {
          active = null;
          setShifts(null, "out");
        }
        return;
      }
      if (idx !== active) {
        active = idx;
        setShifts(idx, "in");
      }
    };
    const onLeave = () => {
      if (active == null) return;
      active = null;
      setShifts(null, "out");
    };
    box.addEventListener("pointerover", onOver);
    box.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      box.removeEventListener("pointerover", onOver);
      box.removeEventListener("pointerleave", onLeave);
    });

    /* ---------- entrada única: as linhas se desenham */
    if (!reduceMQ.matches && "IntersectionObserver" in window) {
      let started = false;
      let doneT = 0;
      let mo: MutationObserver | null = null;
      const finish = () => {
        window.clearTimeout(doneT);
        mo?.disconnect();
        delete box.dataset.draw;
        box.querySelectorAll("[pathLength]").forEach((p) => p.removeAttribute("pathLength"));
      };
      const start = () => {
        const svg = box.querySelector(".dg-svg");
        if (!svg) return false;
        // cada linha vai do nó de origem ao destino: o atraso segue o nó de origem
        box.querySelectorAll<SVGGElement>(".dg-e").forEach((g, i) => {
          const k = Math.min(i, 4);
          g.style.setProperty("--inc-i", String(k));
          g.querySelectorAll(":scope > .dg-line, :scope > .dg-lit").forEach((p) => p.setAttribute("pathLength", "1"));
        });
        box.querySelectorAll<SVGCircleElement>(".dg-port").forEach((p, i) =>
          p.style.setProperty("--inc-i", String(Math.min(Math.floor(i / 2), 4))),
        );
        box.querySelectorAll<HTMLElement>(".dg-node").forEach((n) =>
          n.style.setProperty("--inc-i", String(ORDER[n.dataset.id || ""] ?? 0)),
        );
        box.dataset.draw = "run";
        // o diagram.js redesenha ao redimensionar ou quando a fonte chega: aí a entrada termina na hora
        mo = new MutationObserver(finish);
        mo.observe(box.querySelector(".dg") as Node, { childList: true });
        // 800ms das linhas + 4 x 80ms de atraso + folga
        doneT = window.setTimeout(finish, 1400);
        return true;
      };
      let wait: MutationObserver | null = null;
      const io = new IntersectionObserver(
        (entries) => {
          if (started || !entries.some((e) => e.isIntersecting)) return;
          started = true;
          io.disconnect();
          if (start()) return;
          // na tela antes de o diagram.js desenhar: começa assim que o desenho entrar
          const dg = box.querySelector(".dg");
          if (!dg) return;
          wait = new MutationObserver(() => {
            if (start()) wait?.disconnect();
          });
          wait.observe(dg, { childList: true });
          cleanups.push(() => wait?.disconnect());
        },
        { rootMargin: "0px 0px -15% 0px", threshold: 0.25 },
      );
      io.observe(box);
      cleanups.push(() => {
        io.disconnect();
        finish();
      });
    }

    return () => cleanups.forEach((f) => f());
  }, []);
  return null;
}
