/* eslint-disable @next/next/no-img-element -- export estático: ícones locais em /assets/icons */
import "./relatorio.css";
import RelatorioAnim, { RelatorioDestaques } from "./relatorio-anim";

/*
  RELATÓRIO DA SEMANA: split de duas colunas.
  À esquerda o h2, a linha de apoio e o que vem no relatório; à direita um mock em HTML/CSS de uma
  conversa de WhatsApp (o cliente recebendo o relatório da Alcavo).
  Os números do mock são EXEMPLO (valores redondos, selo "Exemplo"): trocar por um print real autorizado
  ou manter o selo. A entrada animada fica em relatorio-anim.tsx; sem JS ou com movimento reduzido,
  a conversa já aparece completa.
*/

const items = [
  { b: "Gasto por plataforma.", t: "Quanto foi para cada plataforma do seu plano." },
  { b: "Conversas e vendas por anúncio.", t: "Qual anúncio trouxe cliente e qual não trouxe." },
  { b: "O que mudou na semana.", t: "Anúncios pausados, verba remanejada e artes novas." },
  { b: "O próximo passo.", t: "O teste ou o ajuste da semana seguinte." },
];

const spend = [
  { icon: "meta", name: "Meta Ads", value: "R$ 1.200" },
  { icon: "google-ads", name: "Google Ads", value: "R$ 800" },
  { icon: "tiktok", name: "TikTok Ads", value: "R$ 300" },
];

const ads = [
  { name: "Vídeo do provador", talks: "40", sales: "10" },
  { name: "Carrossel de verão", talks: "20", sales: "5" },
];

function Ticks() {
  return (
    <svg className="rel-ticks" viewBox="0 0 18 12" aria-hidden="true">
      <path d="M1.5 6.5 4.6 9.6 11 3" />
      <path d="M7.4 9.6 7.6 9.8 14 3.2" />
    </svg>
  );
}

export default function Relatorio() {
  return (
    <section className="section" id="relatorio" aria-labelledby="relatorio-h">
      <div className="wrap">
        <div className="grid rel-grid">
          <div className="span-5 rel-text">
            <div className="section-head">
              <h2 id="relatorio-h">O relatório da semana</h2>
              <p>Uma mensagem por semana no seu WhatsApp, com os números dos anúncios e o que vamos fazer com eles.</p>
            </div>
            <ul className="rel-list">
              {items.map((i) => (
                <li key={i.b}>
                  <strong>{i.b}</strong>
                  <span>{i.t}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="rel-stage span-6 start-7" data-visual="" aria-label="Exemplo de relatório semanal enviado pela Alcavo no WhatsApp">
            <div className="rel-stage__row">
              <span className="rel-stage__app">
                <img className="ic" data-icon="whatsapp" src="/assets/icons/whatsapp.svg" alt="" width={20} height={20} loading="lazy" />
                WhatsApp
              </span>
            </div>

            <div className="rel-phone" data-rel-chat="" data-ui="chat">
              <div className="rel-phone__head">
                <svg className="rel-phone__back" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M10 3 5 8l5 5" />
                </svg>
                <span className="rel-phone__av" aria-hidden="true">
                  <span className="mark" data-mark="dots" />
                </span>
                <span className="rel-phone__who">
                  <span className="rel-phone__name">Alcavo</span>
                  <span className="rel-phone__status">
                    <span className="rel-phone__on">online</span>
                    <span className="rel-phone__typing-label" aria-hidden="true">
                      digitando…
                    </span>
                  </span>
                </span>
              </div>

              <div className="rel-phone__body">
                <div className="rel-thread">
                  <span className="rel-day" data-placeholder="">Exemplo de relatório</span>

                  <span className="rel-typing" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>

                  <div className="rel-msg rel-msg--in rel-report">
                    <p className="rel-report__title">Relatório da semana</p>
                    <p className="rel-report__period">10 a 16 de novembro</p>

                    <p className="rel-report__label">Gasto por plataforma</p>
                    <ul className="rel-report__spend">
                      {spend.map((s) => (
                        <li key={s.name}>
                          <img className="ic" data-icon={s.icon} src={`/assets/icons/${s.icon}.svg`} alt="" width={14} height={14} loading="lazy" />
                          <span>{s.name}</span>
                          <b>{s.value}</b>
                        </li>
                      ))}
                    </ul>

                    <p className="rel-report__label">Por anúncio</p>
                    <table className="rel-report__ads">
                      <thead>
                        <tr>
                          <th scope="col">Anúncio</th>
                          <th scope="col">Conversas</th>
                          <th scope="col">Vendas</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ads.map((a) => (
                          <tr key={a.name}>
                            <th scope="row">{a.name}</th>
                            <td>{a.talks}</td>
                            <td>{a.sales}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <span className="rel-time">09:02</span>
                  </div>

                  <p className="rel-msg rel-msg--in rel-msg--decision" id="relatorio-mudanca">
                    <b>O que mudou</b>
                    Pausamos o anúncio de frete grátis, que custava R$ 30 por conversa, e passamos a verba para o vídeo.
                    <span className="rel-time">09:02</span>
                  </p>

                  <p className="rel-msg rel-msg--in rel-msg--decision" id="relatorio-proximo">
                    <b>Próximo passo</b>
                    Três artes novas no Instagram a partir de segunda.
                    <span className="rel-time">09:03</span>
                  </p>

                  <p className="rel-msg rel-msg--out">
                    Combinado, pode seguir.
                    <span className="rel-time">
                      09:15
                      <Ticks />
                    </span>
                  </p>
                </div>
              </div>

              <div className="rel-phone__input" aria-hidden="true">
                <span className="rel-phone__field">Mensagem</span>
                <span className="rel-phone__mic">
                  <svg viewBox="0 0 16 16">
                    <rect x="5.5" y="1.5" width="5" height="8.5" rx="2.5" />
                    <path d="M3 7.5a5 5 0 0 0 10 0M8 12.5v2" />
                  </svg>
                </span>
              </div>
            </div>
            <RelatorioDestaques />
          </figure>
        </div>
      </div>
      <RelatorioAnim />
    </section>
  );
}
