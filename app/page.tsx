/* eslint-disable @next/next/no-img-element -- export estático: as fotos já saem do photos.mjs com srcset e tamanhos */
import type { CSSProperties } from "react";
import ComoFunciona from "./sections/como-funciona";
import Relatorio from "./sections/relatorio";
import Incluso from "./sections/incluso";

/*
  tipo: service (agência de gestão de anúncios) · site-kind other · página única
  sorteio: paleta oxblood-grey (cinza-pedra e vinho: sóbria, lê como assessoria), tipo newsreader,
           hero split (texto primeiro no celular), nav nav-split sem painel (nav-mega sorteado não serve a uma página única),
           close close-type, footer footer-dark, ritmo surface-pairs (planos + resultados), botões arrow, marca dots
  momento: pinned-chapters na seção #como-funciona (a frase word-highlight saiu a pedido do usuário)
  fotos: todas provisórias (Wikimedia Commons / biblioteca da skill), a trocar por fotos da marca
*/

const WA =
  "https://wa.me/5531993326939?text=" +
  encodeURIComponent("Olá! Quero saber mais sobre a gestão de anúncios da Alcavo.");

const MAIN = "Chamar no WhatsApp";

type Vars = CSSProperties & Record<`--${string}`, string>;

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function Logo() {
  return (
    <a className="nav__logo" href="#top">
      <span className="mark" data-mark="dots" aria-hidden="true" />
      Alcavo
    </a>
  );
}

const services = [
  {
    icon: "meta",
    name: "Meta Ads",
    line: "Facebook e Instagram: feed, stories e reels, com público por interesse e por região.",
    value: "Todos os planos",
  },
  {
    icon: "google-ads",
    name: "Google Ads",
    line: "Pesquisa, Shopping e YouTube, para quem já procura o que você vende.",
    value: "Crescimento e Escala",
  },
  {
    icon: "tiktok",
    name: "TikTok Ads",
    line: "Vídeos curtos para apresentar a marca a quem ainda não conhece.",
    value: "Plano Escala",
  },
];

const segments = [
  {
    img: "f120365144",
    alt: "Mãos enchendo de palha de papel uma caixa de papelão para envio",
    title: "Vender na loja virtual",
    text: "Campanhas de catálogo e de remarketing que levam o cliente de volta ao produto que ele viu.",
    more: "Planos para loja virtual",
  },
  {
    img: "m61716670",
    alt: "Café saindo da máquina de espresso para uma xícara branca no balcão",
    title: "Trazer clientes à loja física",
    text: "Anúncios para quem está perto da loja, com botão de rota e conversa no WhatsApp.",
    more: "Planos para loja física",
  },
  {
    img: "f51440522",
    alt: "Notebook aberto sobre uma mesa de madeira, com estante de livros ao fundo",
    title: "Gerar contatos para serviços",
    text: "Formulários e conversas no WhatsApp para quem vende orçamento, consulta ou curso.",
    more: "Planos para serviços",
  },
];

const plans = [
  {
    name: "Essencial",
    who: "Para quem vai começar a anunciar.",
    price: "R$ 1.490",
    cta: "Escolher plano",
    icons: ["meta"],
    items: ["Meta Ads (Facebook e Instagram)", "Até 2 campanhas ativas", "Reunião mensal de resultados"],
  },
  {
    name: "Crescimento",
    who: "Para lojas que já vendem e querem mais pedidos.",
    price: "R$ 2.890",
    cta: "Escolher plano",
    featured: true,
    icons: ["meta", "google-ads"],
    items: ["Meta Ads e Google Ads", "Até 5 campanhas ativas", "Reunião quinzenal de resultados", "Catálogo e Google Shopping"],
  },
  {
    name: "Escala",
    who: "Para marcas que anunciam em vários canais.",
    price: "R$ 4.690",
    cta: "Escolher plano",
    icons: ["meta", "google-ads", "tiktok"],
    items: ["Meta Ads, Google Ads e TikTok Ads", "Campanhas sem limite", "Reunião semanal de resultados", "Teste de criativos todo mês"],
  },
];

const faq = [
  {
    q: "A verba dos anúncios está no preço do plano?",
    a: "Não. O plano paga a gestão. A verba vai direto para o Meta, o Google ou o TikTok, no seu cartão, e você decide o valor.",
  },
  {
    q: "Preciso ter loja virtual?",
    a: "Não. Para loja física, os anúncios levam a pessoa ao WhatsApp da loja ou mostram a rota até ela.",
  },
  {
    q: "Vocês criam as artes e os vídeos?",
    a: "Escrevemos os textos e montamos as artes. Os vídeos usam o material que você grava, e dizemos o que gravar.",
  },
  {
    q: "Quanto devo investir em anúncios por mês?",
    a: "Depende do valor do que você vende e de onde estão seus clientes. Na primeira conversa sugerimos uma verba inicial e ajustamos pelos resultados.",
  },
  {
    q: "Atendem fora da minha cidade?",
    a: "Sim. O atendimento é online, para todo o Brasil, por WhatsApp e videochamada.",
  },
  {
    q: "Preciso dar acesso às minhas contas?",
    a: "Sim. Você nos adiciona como parceiro no gerenciador da Meta e no Google Ads. As contas e os dados continuam seus.",
    phone: true,
  },
  {
    q: "Em quanto tempo aparecem os resultados?",
    a: "As primeiras semanas servem para testar públicos e anúncios. Depois, os ajustes seguem o que o relatório semanal mostra.",
    phone: true,
  },
  {
    q: "Quem cria as contas de anúncio?",
    a: "Se você ainda não tem, criamos junto com você, no seu nome e no seu cartão. Se já tem, usamos as contas que existem.",
  },
  {
    q: "Como chegam os relatórios?",
    a: "Toda semana, por mensagem no WhatsApp: gasto por plataforma, resultado de cada anúncio e o que vamos mudar. A reunião segue o plano: mensal, quinzenal ou semanal.",
  },
  {
    q: "Vocês cuidam das postagens do Instagram?",
    a: "Não. O trabalho é só com anúncios pagos. As postagens do perfil continuam com você ou com quem já faz.",
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim. Avise com 30 dias de antecedência e o plano termina no fim do ciclo pago.",
  },
];

function photo(id: string, sizes: string) {
  const big = id === "f120365136" ? `${id}-1280` : id;
  return {
    src: `/assets/img/photo-${big}.jpg`,
    // as duas fotos de divisão têm também 750 px (gerado localmente), para o celular sem esticar nem pesar
    srcSet: `/assets/img/photo-${id}-500.jpg 500w, ${
      ["f69023035", "f61684225"].includes(id) ? `/assets/img/photo-${id}-750.jpg 750w, ` : ""
    }/assets/img/photo-${id}-960.jpg 960w, /assets/img/photo-${big}.jpg 1280w`,
    sizes,
    width: 1280,
    height: 853,
  };
}

export default function Home() {
  return (
    <>
      {/* NAV: nav-split sem painel, o nome no meio, a ação principal à direita */}
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Pular para o conteúdo
          </a>
          <Logo />
          <nav className="nav__links" aria-label="Principal">
            <div className="nav__item"><a className="nav__link" href="#servicos">Serviços</a></div>
            <div className="nav__item"><a className="nav__link" href="#como-funciona">Como funciona</a></div>
            <div className="nav__item"><a className="nav__link" href="#pricing">Planos</a></div>
            <div className="nav__item"><a className="nav__link" href="#faq">Perguntas</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={WA} target="_blank" rel="noopener">
              {MAIN}
              <Arrow />
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO split: oferta e ações primeiro; a fotografia recebe um enquadramento próprio no celular. */}
        <section className="hero hero--split alcavo-hero" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-6">
                <h1 id="hero-h">Gestão de anúncios para lojas e serviços</h1>
                <p className="hero__lead">
                  Criamos e ajustamos suas campanhas no Meta, no Google e no TikTok. Toda semana, você recebe no WhatsApp o que mudou e o que vamos testar.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={WA} target="_blank" rel="noopener">
                    {MAIN}
                    <Arrow />
                  </a>
                  <a className="btn btn--secondary" href="#pricing">
                    Ver planos
                  </a>
                </div>
              </div>
              <figure className="hero__media span-6 start-7">
                <img
                  {...photo("f69023035", "(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 720px")}
                  alt="Dedo tocando a tela de um celular sobre uma mesa clara"
                  fetchPriority="high"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="celular, onde os anúncios aparecem"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* SERVIÇOS: faixa com as três plataformas e os planos em que cada uma está disponível. */}
        <section className="section" id="servicos" aria-labelledby="servicos-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="servicos-h">Onde seus anúncios aparecem</h2>
            </div>
            <ul className="rows service-platforms">
              {services.map((s) => (
                <li key={s.name}>
                  <span className="rows__name svc__name">
                    <img className="ic" data-icon={s.icon} src={`/assets/icons/${s.icon}.svg`} alt="" width={24} height={24} loading="lazy" />
                    {s.name}
                  </span>
                  <span className="rows__value">{s.value}</span>
                  <p>{s.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SEGMENTOS: três tiles abertos com foto, cada um leva aos planos */}
        <section className="section" id="segmentos" style={{ "--hm": "2" } as Vars} aria-labelledby="segmentos-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="segmentos-h">Para lojas virtuais, lojas físicas e serviços</h2>
              <p>Loja virtual busca venda, loja física busca visita e serviço busca orçamento. A campanha segue esse objetivo.</p>
            </div>
            <div className="grid">
              {segments.map((s) => (
                <a className="tile span-4" href="#pricing" key={s.title}>
                  <div className="tile__media">
                    <img
                      {...photo(s.img, "(max-width: 1023px) 100vw, 410px")}
                      alt={s.alt}
                      loading="lazy"
                      decoding="async"
                      data-source={s.img.startsWith("m") ? "library-057" : "stand-in"}
                      data-subject={s.title}
                    />
                  </div>
                  <div className="tile__head">
                    <h3>{s.title}</h3>
                  </div>
                  <p>{s.text}</p>
                  <span className="t-learn">
                    {s.more}
                    <span className="t-learn-chevron" aria-hidden="true">
                      <svg viewBox="0 0 16 16">
                        <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
                        <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
                      </svg>
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* RELATÓRIO: mock da conversa no WhatsApp (números de exemplo) */}
        <Relatorio />

        {/* COMO FUNCIONA: momento pinned-chapters (ground-surface) */}
        <ComoFunciona />

        {/* PLANOS: pricing-three, mensal, sem alternância */}
        <section className="section" id="pricing" aria-labelledby="planos-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="planos-h">Planos e preços</h2>
              <p>Compare as plataformas, o número de campanhas e a frequência das reuniões.</p>
            </div>
            <div className="grid plan-grid">
              {plans.map((p) => (
                <article className={`card card--plan span-4${p.featured ? " is-featured" : ""}`} key={p.name}>
                  <h3>{p.name}</h3>
                  <p className="plan-for">{p.who}</p>
                  <div className="plan-meta">
                    <span className="plan-icons">
                      {p.icons.map((i) => (
                        <img key={i} className="ic" data-icon={i} src={`/assets/icons/${i}.svg`} alt="" width={24} height={24} loading="lazy" />
                      ))}
                    </span>
                    {p.featured ? <span className="plan-badge">Recomendado</span> : null}
                  </div>
                  <div className="plan-rate">
                    <p className="price">
                      <span className="t-stat">{p.price}</span>
                      <span className="muted">por mês</span>
                    </p>
                    <p className="plan-budget">Verba de anúncios à parte</p>
                  </div>
                  <a
                    className={`btn ${p.featured ? "btn--primary" : "btn--secondary"}`}
                    href={
                      "https://wa.me/5531993326939?text=" +
                      encodeURIComponent(`Olá! Tenho interesse no plano ${p.name} da Alcavo.`)
                    }
                    target="_blank"
                    rel="noopener"
                    aria-label={`Escolher plano ${p.name} no WhatsApp`}
                  >
                    {p.cta}
                    {p.featured ? <Arrow /> : null}
                  </a>
                  <ul className="checks">
                    {p.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {/* INCLUÍDO: o que todo plano tem, com o diagrama das plataformas */}
            <Incluso />
          </div>
        </section>

        {/* PERGUNTAS: faq aberto, no split da página */}
        <section className="section" id="faq" style={{ "--hm": "2" } as Vars} aria-labelledby="perguntas-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-6">
                <div className="section-head">
                  <h2 id="perguntas-h">Perguntas frequentes</h2>
                  <p>Verba, contrato, artes e atendimento fora da sua cidade.</p>
                </div>
              </div>
              <div className="faq faq-col">
                {faq.map((f, i) => (
                  <div
                    className={("phone" in f && f.phone ? "faq__item faq__item--phone" : "faq__item") + " t-acc"}
                    data-open={i < 2 ? "true" : "false"}
                    key={f.q}
                  >
                    <h3>
                      <button
                        className="t-acc-head"
                        type="button"
                        aria-expanded={i < 2}
                        aria-controls={`faq-${i}`}
                      >
                        {f.q}
                      </button>
                    </h3>
                    <div className="t-acc-panel" id={`faq-${i}`} inert={i >= 2}>
                      <div className="t-acc-panel-inner">
                        <p>{f.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RESULTADOS: espaço reservado e marcado como exemplo, a pedido do cliente; trocar por cases reais antes de publicar */}
        <section className="section" id="resultados" style={{ "--hm": "2" } as Vars} aria-labelledby="resultados-h">
          <div className="wrap">
            <div className="grid grid--top fill">
              <div className="span-6">
                <div className="section-head">
                  <h2 id="resultados-h">Resultados de clientes</h2>
                  <p>
                    <span className="tag-exemplo" data-placeholder="">Exemplo</span> Espaço para cases reais. Os números
                    entram quando o cliente autorizar.
                  </p>
                </div>
                <ul className="rows" data-placeholder="">
                  <li>
                    <span className="rows__name">Loja de roupas online</span>
                    <span className="rows__value">Exemplo</span>
                    <p>Meta Ads e Google Ads: verba, período e retorno sobre o investimento.</p>
                  </li>
                  <li>
                    <span className="rows__name">Loja física de bairro</span>
                    <span className="rows__value">Exemplo</span>
                    <p>Meta Ads com público local: conversas no WhatsApp por mês.</p>
                  </li>
                  <li>
                    <span className="rows__name">Prestador de serviço</span>
                    <span className="rows__value">Exemplo</span>
                    <p>Google Ads de pesquisa: pedidos de orçamento e custo por contato.</p>
                  </li>
                </ul>
              </div>
              <div className="split-photo frame--fill span-6 start-7">
                <img
                  {...photo("f61684225", "(max-width: 639px) 190vw, (max-width: 1023px) 160vw, 1100px")}
                  alt="Notebook e monitor sobre uma mesa clara perto da janela"
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="mesa de trabalho"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER.CLOSING: close-type + footer-dark */}
      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Vamos planejar seus anúncios?</h2>
              <p>Conte o que você vende, quem quer alcançar e quanto pensa investir por mês.</p>
            </div>
            <a className="btn btn--primary btn--xl" href={WA} target="_blank" rel="noopener">
              {MAIN}
              <Arrow />
            </a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <Logo />
                <p className="footer__lede">Anúncios no Meta, no Google e no TikTok, com relatório semanal no WhatsApp.</p>
              </div>
              <div className="span-2 start-9 footer__col">
                <h3>Página</h3>
                <ul>
                  <li><a href="#servicos">Serviços</a></li>
                  <li><a href="#segmentos">Segmentos</a></li>
                  <li><a href="#como-funciona">Como funciona</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Contratar</h3>
                <ul>
                  <li><a href="#pricing">Planos</a></li>
                  <li><a href="#faq">Perguntas</a></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 Alcavo · Nomes e logos de produtos são marcas de seus donos.</span>
              <a className="credits" href="/credits.html">
                Fotos via Wikimedia Commons
              </a>
            </div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Ações rápidas" data-bar="hidden" inert>
        <a className="btn btn--primary" href={WA} target="_blank" rel="noopener">
          {MAIN}
          <Arrow />
        </a>
      </nav>
    </>
  );
}
