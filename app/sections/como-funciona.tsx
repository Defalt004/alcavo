/* eslint-disable @next/next/no-img-element -- export estático: as fotos já saem do photos.mjs com srcset e tamanhos */
import type { CSSProperties } from "react";

/*
  COMO FUNCIONA: momento pinned-chapters (references/moments.md), copiado de
  public/assets/moments/_demo/in-page-service.html. A seção é o host, duas telas de altura (--h: 2);
  de 2 a 4 etapas, cada uma com título, duas linhas e uma foto no desktop. No celular, os passos formam uma lista numerada. O moment.js (carregado pelo moments.js)
  segura a seção enquanto as etapas abrem uma por vez; a moldura .mo-pc__visuals fica vazia no HTML.
  Fotos: provisórias (Wikimedia Commons, busca ao vivo), a trocar por fotos da marca.
*/

type Vars = CSSProperties & Record<`--${string}`, string>;

function photo(id: string, sizes: string) {
  return {
    src: `/assets/img/photo-${id}.webp`,
    srcSet: `/assets/img/photo-${id}-500.webp 500w, /assets/img/photo-${id}-960.webp 960w, /assets/img/photo-${id}.webp 1280w`,
    sizes,
    width: 1280,
    height: 853,
  };
}

const steps = [
  {
    title: "Conversa de diagnóstico no WhatsApp",
    text: "Você conta o que vende, onde estão seus clientes e quanto pode investir por mês em anúncios.",
    img: "f58816981",
    alt: "Mão segurando um celular diante de um notebook aberto sobre uma mesa de madeira",
    subject: "conversa pelo celular",
  },
  {
    title: "Plano de campanha",
    text: "Mostramos em quais plataformas anunciar, para quais públicos e com qual verba começar.",
    img: "f193756511",
    alt: "Mão anotando num caderno aberto ao lado de um notebook",
    subject: "plano anotado no caderno",
  },
  {
    title: "Criação e publicação dos anúncios",
    text: "Escrevemos os textos, montamos as artes, configuramos as contas e instalamos o pixel que mede as conversões.",
    img: "f195963594",
    alt: "Mãos digitando num notebook, com um despertador apoiado ao lado do teclado",
    subject: "anúncios sendo escritos no notebook",
  },
  {
    title: "Ajustes toda semana e relatório no WhatsApp",
    text: "Pausamos o anúncio que não traz contato nem venda e reforçamos o que traz. O relatório chega no seu WhatsApp.",
    img: "f196345392",
    alt: "Celular sobre uma agenda na mesa, com uma pessoa digitando no notebook ao fundo",
    subject: "relatório que chega no celular",
  },
];

const SIZES = "(max-width: 639px) 100vw, (max-width: 1439px) 50vw, 680px";

export default function ComoFunciona() {
  return (
    <section
      className="section ground-surface"
      id="como-funciona"
      style={{ "--h": "2" } as Vars}
      data-moment="pinned-chapters"
      aria-labelledby="como-funciona-h"
    >
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="como-funciona-h">Da primeira conversa ao relatório semanal</h2>
          <ol className="mo-pc__steps">
            {steps.map((s, index) => (
              <li className="mo-pc__step" key={s.img}>
                <span className="process-number" aria-hidden="true">{index + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <figure className="mo-pc__visual">
                  <img
                    {...photo(s.img, SIZES)}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    data-source="stand-in"
                    data-subject={s.subject}
                  />
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame"></div>
      </div>
    </section>
  );
}
