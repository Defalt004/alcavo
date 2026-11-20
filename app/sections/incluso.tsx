/* eslint-disable @next/next/no-img-element -- ícones locais do kit visual */
import type { ReactNode } from "react";
import "./incluso.css";
import InclusoAnim from "./incluso-anim";

/*
  INCLUÍDO EM TODOS OS PLANOS (#incluso): faixa dentro de #pricing, abaixo dos cartões.
  Esquerda: título, uma linha e os 6 itens comuns a todo plano. Direita: o único diagrama da página
  (kit assets/diagrams, layout fanin, preset fanin-warehouse com as palavras do cliente), parado:
  numa página de serviço (site-kind other) o diagram.js não roda pulsos nem desenha chão.
  Precisa de /assets/diagrams/diagram.css e /assets/diagrams/mount.js (o incluso-anim.tsx injeta os dois se faltarem).
  Ícones dos itens: glifos Lucide (ui:) do icons.mjs, em linha para pegar a cor do texto.
*/

const G = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

// ui:key-round, ui:crosshair, ui:pen-line, ui:message-circle, ui:sliders-horizontal, ui:calendar-x (Lucide, ISC)
const glyphs: Record<string, ReactNode> = {
  conta: (
    <>
      <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
    </>
  ),
  pixel: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M22 12h-4M6 12H2m10-6V2m0 20v-4" />
    </>
  ),
  artes: (
    <path d="M13 21h8m.174-14.188a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  ),
  relatorio: (
    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719" />
  ),
  ajuste: <path d="M10 5H3m9 14H3M14 3v4m2 10v4m5-9h-9m9 7h-5m5-14h-7m-6 5v4m0-2H3" />,
  cancelar: (
    <>
      <path d="M8 2v4m8-4v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18m-7 4l-4 4m0-4l4 4" />
    </>
  ),
};

const items = [
  { icon: "conta", title: "Contas no seu nome", text: "As contas de anúncio e os dados continuam seus." },
  { icon: "pixel", title: "Pixel e conversões configurados", text: "Compras, formulários e conversas medidos em cada campanha." },
  { icon: "artes", title: "Textos e artes dos anúncios", text: "Escrevemos os textos e montamos as artes de cada anúncio." },
  { icon: "relatorio", title: "Relatório semanal no WhatsApp", text: "Quanto foi gasto, em qual anúncio e o que cada um trouxe." },
  { icon: "ajuste", title: "Ajuste das campanhas toda semana", text: "Público, verba e anúncios mudam conforme o relatório mostra." },
  { icon: "cancelar", title: "Sem fidelidade", text: "Para cancelar, avise com 30 dias de antecedência." },
];

// fanin-warehouse (types: service) com os nomes do cliente: as três plataformas chegam à Alcavo,
// que devolve o relatório. "ground": "none" e "pulse": "none": o diagrama parado de uma página de serviço.
// Orientação automática: em pé no quadro alto do desktop (incluso.css estreita o .dg), deitado no tablet, em pé no celular.
const diagram = {
  layout: "fanin",
  gapMax: 140,
  alt: "Os anúncios no Meta Ads, no Google Ads e no TikTok Ads passam pela Alcavo e viram um relatório semanal no WhatsApp.",
  sources: [
    { id: "meta", label: "Meta Ads", icon: "meta", sub: "Facebook e Instagram" },
    { id: "google", label: "Google Ads", icon: "google-ads", sub: "Pesquisa e Shopping" },
    { id: "tiktok", label: "TikTok Ads", icon: "tiktok", sub: "Vídeos curtos" },
  ],
  target: { id: "alcavo", label: "Alcavo" },
  then: { id: "relatorio", label: "Relatório no WhatsApp", icon: "whatsapp", sub: "Toda semana" },
  ground: "none",
  halo: false,
  motion: { pulse: "none" },
};

export default function Incluso() {
  return (
    <section className="plan-inclusions" id="incluso" aria-labelledby="incluso-h">
        <div className="grid grid--top inc-grid">
          <div className="span-6 inc-col">
            <div className="section-head">
              <h3 id="incluso-h">Incluído em todos os planos</h3>
              <p>O plano muda as plataformas e o número de campanhas. O restante vale do Essencial ao Escala.</p>
            </div>
            <div className="inc-icons" aria-hidden="true">
              {["meta", "google-ads", "tiktok", "whatsapp"].map((i) => (
                <img key={i} className="ic" data-icon={i} src={`/assets/icons/${i}.svg`} alt="" width={32} height={32} loading="lazy" />
              ))}
            </div>
            <ul className="inc-list">
              {items.map((it) => (
                <li className="inc-item" key={it.icon}>
                  <span className="inc-item__ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" {...G}>
                      {glyphs[it.icon]}
                    </svg>
                  </span>
                  <div className="inc-item__body">
                    <h4 className="inc-item__t">{it.title}</h4>
                    <p>{it.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="inc-dgbox span-6 start-7">
            <div className="dg" data-diagram={JSON.stringify(diagram)} />
          </div>
        </div>
      <InclusoAnim />
    </section>
  );
}
