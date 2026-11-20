import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";
import "./landing.css";
import KitScripts from "./kit-scripts";
import MotionExtras from "./motion-extras";

// Nome provisório da marca: "Alcavo" (names.json). Trocar quando houver a marca definitiva.
export const metadata: Metadata = {
  referrer: "no-referrer",
  title: "Alcavo: gestão de anúncios para lojas e marcas",
  description:
    "Campanhas no Meta, no Google e no TikTok para lojas virtuais, lojas físicas e marcas de todo o Brasil, com relatório semanal no WhatsApp. Planos a partir de R$ 1.490 por mês.",
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e2e2e2",
};

// Tokens impressos por `start.mjs css --page service --palette oxblood-grey --type newsreader`
// (.taste-skill/root.css). Ficam depois do layout.css, que redefine --ly-scale.
const rootTokens = `:root {
  --p-bg: #e2e2e2; --p-surface: #d6d6d6; --p-ink: #7d0c14; --p-muted: #7a4a4e;
  --p-accent: #7d0c14; --p-accent-ink: #e2e2e2; --p-action: #7d0c14; --p-action-ink: #e2e2e2;
  --p-inv-bg: #7d0c14; --p-inv-surface: #862323; --p-inv-ink: #e2e2e2; --p-inv-muted: #d0b3af;
  --p-inv-accent: #e2e2e2; --p-inv-accent-ink: #7d0c14; --p-inv-action: #e2e2e2; --p-inv-action-ink: #7d0c14;
  --font-display: "Newsreader", Georgia, serif;
  --font-text: "Hanken Grotesk", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.018em;
  --display-tracking-xl: -0.025em;
  --ly-scale: 1.06;
}`;

// CSS da página: só o que fica dentro de um visual e o kit não tem.
const pageCss = `
.svc__name { display: inline-flex; align-items: center; gap: var(--s-3); }
.svc__name .ic { --ic-s: 24px; width: 24px; }
.plan-icons { display: inline-flex; gap: var(--s-3); }
.plan-icons .ic { --ic-s: 24px; width: 24px; }
@media (min-width: 1024px) { .faq-col { grid-column: 7 / -1; } }
.split-photo { position: relative; overflow: clip; aspect-ratio: 4 / 3; border-radius: var(--r-lg); background: var(--surface); }
.split-photo > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.split-photo.frame--fill { aspect-ratio: auto; width: 100%; min-height: 200px; }
@media (max-width: 639px) {
  .footer__lede { display: none; }
  #segmentos .grid > .tile { grid-column: 1 / -1; }
  .grid.fill > .split-photo.frame--fill { max-height: 480px; }
}
@media (min-width: 640px) { .faq > .faq__item.faq__item--phone { display: none; } }
/* transitions-polish: a barra do celular abre em 250ms e recolhe em 150ms (fechar mais rápido que abrir) */
@media (max-width: 639px) and (prefers-reduced-motion: no-preference) {
  .actionbar { transition: transform 250ms cubic-bezier(.22, 1, .36, 1); }
  .actionbar[data-bar="hidden"] { transition: transform 150ms cubic-bezier(.22, 1, .36, 1), visibility 0s 150ms; }
}
@media (min-width: 640px) and (max-width: 1023px) {
  #faq .section-head p { display: none; }
  #pricing .card { gap: var(--s-2); }
  #pricing .section-head { margin-bottom: var(--s-6); }
  #segmentos .grid > .tile { grid-column: span 4; }
  #segmentos .tile__media { aspect-ratio: 3 / 4; }
}
.tag-exemplo { display: inline-flex; align-items: center; height: 24px; padding: 0 var(--s-3); border-radius: 999px;
  font: 500 var(--t-label)/1 var(--font-text); color: var(--ink); border: 1px dashed currentColor; }
`;

// A entrada do hero (motion.md) e a guarda dos momentos: antes da primeira pintura.
const enterGuard =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-type="service"
      data-radius="soft"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="object-src 'none'; base-uri 'none'; form-action 'none'"
        />
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Alcavo: gestão de anúncios para lojas e marcas" />
        <meta
          property="og:description"
          content="Anúncios no Meta, no Google e no TikTok com relatório semanal. Planos a partir de R$ 1.490 por mês."
        />
        {/* trocar por URL absoluta (https://[domínio]/share.jpg) quando o domínio existir */}
        <meta property="og:image" content="/share.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        {/* <link rel="canonical" href="https://[domínio da marca]/"> quando o domínio existir */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..700&family=Hanken+Grotesk:wght@400..600&display=swap"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/moments/pinned-chapters/moment.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <style dangerouslySetInnerHTML={{ __html: rootTokens + pageCss }} />
        <script dangerouslySetInnerHTML={{ __html: enterGuard }} />
        {/* baixa os scripts do kit cedo; eles rodam depois da hidratação (kit-scripts.tsx) */}
        <link rel="modulepreload" href="/assets/system.js" />
        <link rel="modulepreload" href="/assets/motion/motion.js" />
        <link rel="modulepreload" href="/assets/layout/layout.js" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/pinned-chapters/moment.js" />
        <link rel="modulepreload" href="/assets/diagrams/mount.js" />
        <link rel="modulepreload" href="/assets/diagrams/diagram.js" />
      </head>
      <body>
        {children}
        <KitScripts />
        <MotionExtras />
      </body>
    </html>
  );
}
