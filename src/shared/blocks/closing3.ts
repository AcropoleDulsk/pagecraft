import { b } from './base';

// Third batch: the rest of pricing, faq, proof, cta and footer (taste-skill blueprints, MIT).
// Interactive bits use radios/details + :has(), so they work on the published page with no script.

const SR = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
const ARROW = `<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><path d="M12 36 36 12M16 12h20v20"/></svg>`;

export const PRICING3 = [
  b(
    'price-figure',
    'pricing',
    'Preço gigante, plano único',
    'pricing-price-as-display-figure',
    `
<div class="pfg-grid" id="precos">
  <div class="pfg-copy"><h2 class="pcb-d">Um plano, tudo incluso</h2><p>Um parágrafo curto: para quem é, o que resolve e por que não precisa de mais nada.</p></div>
  <div class="pfg-fig">
    <p class="pfg-num pcb-d"><sup>R$</sup>49<small>por mês</small></p>
    <img class="pcb-ph pfg-obj" src="{{img:produto}}" alt="">
    <ul><li>Configuração no mesmo dia</li><li>Suporte em até 2 horas</li><li>Relatórios toda semana</li><li>Cancele quando quiser</li></ul>
    <a class="pcb-btn" href="#comecar">{{cta}}</a>
  </div>
</div>`,
    `
.pcb-price-figure{min-height:80svh;display:grid;align-items:center;padding-block:96px}
.pcb-price-figure .pfg-grid{display:grid;grid-template-columns:4fr 1fr 7fr;align-items:start}
.pcb-price-figure .pfg-copy h2{font-size:clamp(28px,2.6vw,36px);line-height:1.05;margin-bottom:16px}
.pcb-price-figure .pfg-copy p{font-size:17px;max-width:34ch}
.pcb-price-figure .pfg-fig{grid-column:3;position:relative;display:grid;justify-items:start;gap:28px}
.pcb-price-figure .pfg-num{position:relative;z-index:0;font-size:clamp(120px,16vw,240px);line-height:.85;letter-spacing:-.05em;font-weight:700}
.pcb-price-figure .pfg-num sup{font-size:.5em;vertical-align:top;position:relative;top:.05em;letter-spacing:-.02em}
.pcb-price-figure .pfg-num small{font-size:18px;letter-spacing:0;font-weight:400;margin-left:8px}
.pcb-price-figure .pfg-obj{position:absolute;z-index:1;top:-4%;left:min(48vw,520px);width:clamp(120px,14vw,220px);height:auto;aspect-ratio:1;border-radius:var(--pcb-radius)}
.pcb-price-figure ul{display:grid;gap:4px;font-size:18px}
.pcb-price-figure .pcb-btn{border-radius:0}
@media (max-width:760px){.pcb-price-figure .pfg-grid{grid-template-columns:1fr;gap:40px}.pcb-price-figure .pfg-fig{grid-column:1}.pcb-price-figure .pfg-num{font-size:34vw}.pcb-price-figure .pfg-obj{left:auto;right:0;width:33vw}.pcb-price-figure ul{font-size:17px}.pcb-price-figure .pcb-btn{width:100%}}
`
  ),

  b(
    'price-sentence',
    'pricing',
    'O preço dentro de uma frase',
    'pricing-one-sentence-price',
    `
<h2 class="pst-s pcb-d" id="precos">Tudo isso por <span class="pst-p">R$ 49</span> ao mês.</h2>
<div class="pst-row"><p>Inclui configuração, suporte em até 2 horas e relatórios toda semana. Sem taxa escondida.</p><div class="pst-act"><a class="pcb-btn" href="#comecar">{{cta}}</a><a class="pcb-link" href="#anual">Ou R$ 490 por ano</a></div></div>`,
    `
.pcb-price-sentence{min-height:80svh;display:flex;flex-direction:column;justify-content:center;background:var(--pcb-tone);padding-block:96px}
.pcb-price-sentence .pst-s{font-size:clamp(48px,8.5vw,150px);line-height:.95;letter-spacing:-.04em;font-weight:700;max-width:12em}
.pcb-price-sentence .pst-p{background:var(--pcb-accent);color:var(--pcb-accent-ink);padding:0 .15em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.pcb-price-sentence .pst-row{display:flex;justify-content:space-between;align-items:flex-start;gap:32px;margin-top:64px}
.pcb-price-sentence .pst-row p{font-size:20px;max-width:40ch}
.pcb-price-sentence .pst-act{display:grid;gap:12px;justify-items:end}
.pcb-price-sentence .pcb-btn{border-radius:0}
@media (max-width:640px){.pcb-price-sentence .pst-s{font-size:11vw}.pcb-price-sentence .pst-p{display:inline-block}.pcb-price-sentence .pst-row{flex-direction:column}.pcb-price-sentence .pst-row p{font-size:17px}.pcb-price-sentence .pst-act{justify-items:stretch;width:100%;text-align:center}}
`
  ),

  b(
    'price-menu',
    'pricing',
    'Preços como cardápio de restaurante',
    'pricing-menu-list',
    `
<div class="pmn-grid" id="precos">
  <div class="pmn-side"><h2 class="pcb-d">Serviços e valores</h2><img class="pcb-ph" src="{{img:foto 4:5}}" alt=""></div>
  <div class="pmn-cols">
    <div class="pmn-g"><h3>Para começar <small>R$</small></h3>
      <div class="pmn-i"><p><span>Consulta inicial</span><span>90</span></p><small>Uma linha sobre o que está incluso.</small></div>
      <div class="pmn-i"><p><span>Avaliação completa</span><span>180</span></p><small>Uma linha sobre o que está incluso.</small></div>
      <div class="pmn-i"><p><span>Plano personalizado</span><span>240</span></p><small>Uma linha sobre o que está incluso.</small></div>
    </div>
    <div class="pmn-g"><h3>Acompanhamento <small>R$</small></h3>
      <div class="pmn-i"><p><span>Sessão avulsa</span><span>120</span></p><small>Uma linha sobre o que está incluso.</small></div>
      <div class="pmn-i"><p><span>Pacote com 4</span><span>420</span></p><small>Uma linha sobre o que está incluso.</small></div>
      <div class="pmn-i"><p><span>Pacote com 10</span><span>950</span></p><small>Uma linha sobre o que está incluso.</small></div>
    </div>
  </div>
</div>`,
    `
.pcb-price-menu{padding-block:clamp(80px,14vh,150px)}
.pcb-price-menu .pmn-grid{display:grid;grid-template-columns:3fr 1fr 8fr;align-items:start}
.pcb-price-menu h2{font-size:clamp(30px,3vw,40px);line-height:1.05}
.pcb-price-menu .pmn-side img{margin-top:32px;aspect-ratio:4/5;height:auto}
.pcb-price-menu .pmn-cols{grid-column:3;display:grid;grid-template-columns:1fr 1fr;gap:0 64px}
.pcb-price-menu h3{font-size:24px;font-weight:500;margin:0 0 22px}
.pcb-price-menu h3 small{font-size:15px;color:var(--pcb-soft);font-weight:400}
.pcb-price-menu .pmn-i+.pmn-i{margin-top:22px}
.pcb-price-menu .pmn-i p{display:flex;justify-content:space-between;gap:16px;font-size:19px;font-variant-numeric:tabular-nums}
.pcb-price-menu .pmn-i small{display:block;font-size:16px;color:var(--pcb-soft);max-width:36ch}
@media (max-width:760px){.pcb-price-menu .pmn-grid{grid-template-columns:1fr;gap:32px}.pcb-price-menu h2{font-size:28px}.pcb-price-menu .pmn-side img{width:60%}.pcb-price-menu .pmn-cols{grid-column:1;grid-template-columns:1fr;gap:40px}.pcb-price-menu h3{font-size:20px}.pcb-price-menu .pmn-i p{font-size:17px}}
`
  ),

  b(
    'price-index',
    'pricing',
    'Lista de planos, o preço muda ao escolher',
    'pricing-plan-index-live-figure',
    `
<div class="pix-grid" id="precos">
  <div class="pix-names" role="radiogroup" aria-label="Planos">
    <label><input type="radio" name="pix-{{uid}}"><span class="pcb-d">Básico</span></label>
    <label><input type="radio" name="pix-{{uid}}" checked><span class="pcb-d">Completo</span></label>
    <label><input type="radio" name="pix-{{uid}}"><span class="pcb-d">Equipe</span></label>
  </div>
  <div class="pix-stage">
    <div class="pix-s"><p class="pix-price pcb-d">R$29<small>/mês</small></p><p>Para quem está começando: o painel completo, relatórios mensais e suporte por e-mail.</p><a class="pcb-btn" href="#comecar">Escolher Básico</a></div>
    <div class="pix-s"><p class="pix-price pcb-d">R$59<small>/mês</small></p><p>O mais escolhido: tudo do Básico, relatórios semanais, alertas e suporte em até 2 horas.</p><a class="pcb-btn" href="#comecar">Escolher Completo</a></div>
    <div class="pix-s"><p class="pix-price pcb-d">R$129<small>/mês</small></p><p>Para times: até 15 pessoas, permissões, integrações e um gerente dedicado.</p><a class="pcb-btn" href="#comecar">Escolher Equipe</a></div>
  </div>
</div>`,
    `
.pcb-price-index{padding-block:clamp(80px,14vh,150px)}
.pcb-price-index .pix-grid{display:grid;grid-template-columns:6fr 1fr 5fr;align-items:start}
.pcb-price-index .pix-names{display:grid}
.pcb-price-index label{position:relative;cursor:pointer;font-size:clamp(40px,5vw,84px);line-height:1.1;font-weight:700;letter-spacing:-.03em;color:var(--pcb-soft);padding-left:.5em;transition:color .2s}
.pcb-price-index label input{${SR}}
.pcb-price-index label:has(input:checked){color:var(--pcb-ink)}
.pcb-price-index label:has(input:checked)::before{content:"";position:absolute;left:0;top:.42em;width:.3em;height:.3em;border-radius:50%;background:var(--pcb-accent)}
.pcb-price-index label:has(input:focus-visible){outline:2px solid var(--pcb-accent);outline-offset:4px}
.pcb-price-index .pix-stage{grid-column:3;display:grid}
.pcb-price-index .pix-s{grid-area:1/1;display:grid;gap:20px;justify-items:start;opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s}
.pcb-price-index .pix-grid:has(label:nth-child(1) input:checked) .pix-s:nth-child(1),.pcb-price-index .pix-grid:has(label:nth-child(2) input:checked) .pix-s:nth-child(2),.pcb-price-index .pix-grid:has(label:nth-child(3) input:checked) .pix-s:nth-child(3){opacity:1;visibility:visible}
.pcb-price-index .pix-price{font-size:clamp(56px,9vw,150px);line-height:.9;letter-spacing:-.04em;font-weight:700}
.pcb-price-index .pix-price small{font-size:18px;font-weight:400;letter-spacing:0;margin-left:6px}
.pcb-price-index .pix-s p:not(.pix-price){font-size:18px;max-width:36ch}
.pcb-price-index .pcb-btn{border-radius:0}
@media (max-width:760px){.pcb-price-index .pix-grid{grid-template-columns:1fr;gap:32px}.pcb-price-index .pix-stage{grid-column:1}.pcb-price-index label{font-size:10vw}.pcb-price-index .pix-price{font-size:20vw}.pcb-price-index .pcb-btn{width:100%}}
`
  ),

  b(
    'price-steps',
    'pricing',
    'Três planos em degraus coloridos',
    'pricing-stepped-colour-tiles',
    `
<div class="psp-row" id="precos">
  <h2 class="psp-h pcb-d">Escolha o tamanho certo</h2>
  <div class="psp-t"><b>Básico</b><strong class="pcb-d">R$29</strong><ul><li>1 pessoa</li><li>5 projetos</li></ul><a href="#comecar">Escolher →</a></div>
  <div class="psp-t"><b>Completo</b><strong class="pcb-d">R$59</strong><ul><li>3 pessoas</li><li>Projetos ilimitados</li><li>Relatório semanal</li><li>Suporte em 2 horas</li></ul><a href="#comecar">{{cta}} →</a></div>
  <div class="psp-t"><b>Equipe</b><strong class="pcb-d">R$129</strong><ul><li>Até 15 pessoas</li><li>Projetos ilimitados</li><li>Relatório diário</li><li>Integrações</li><li>Permissões</li><li>Gerente dedicado</li></ul><a href="#comecar">Escolher →</a></div>
</div>`,
    `
.pcb-price-steps{padding-block:clamp(80px,14vh,150px)}
.pcb-price-steps .psp-row{position:relative;display:grid;grid-template-columns:repeat(3,1fr);align-items:end;gap:8px}
.pcb-price-steps .psp-h{position:absolute;top:0;left:0;width:60%;font-size:clamp(34px,4vw,64px);line-height:1;letter-spacing:-.03em}
.pcb-price-steps .psp-t{position:relative;display:flex;flex-direction:column;gap:6px;padding:28px 28px 92px;border-radius:var(--pcb-radius);overflow:hidden;--c:var(--pcb-tone2);background:var(--c);color:var(--pcb-ink)}
.pcb-price-steps .psp-t:nth-of-type(1){height:360px}
.pcb-price-steps .psp-t:nth-of-type(2){height:480px;--c:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-price-steps .psp-t:nth-of-type(3){height:600px;--c:var(--pcb-ink);color:var(--pcb-bg)}
.pcb-price-steps .psp-t b{font-size:28px}
.pcb-price-steps .psp-t strong{font-size:56px;line-height:1;letter-spacing:-.03em;margin-bottom:12px}
.pcb-price-steps .psp-t ul{font-size:17px;line-height:1.6}
.pcb-price-steps .psp-t a{position:absolute;inset:auto 0 0;height:64px;display:flex;align-items:center;padding:0 28px;background:color-mix(in srgb,var(--c) 78%,#000);font-weight:600;text-decoration:none}
.pcb-price-steps .psp-t a:hover{background:color-mix(in srgb,var(--c) 65%,#000)}
@media (max-width:760px){.pcb-price-steps .psp-row{grid-template-columns:1fr}.pcb-price-steps .psp-h{position:static;width:auto;font-size:9vw;margin-bottom:24px}.pcb-price-steps .psp-t{height:auto!important}.pcb-price-steps .psp-t strong{font-size:44px}}
`
  ),
];

export const FAQ3 = [
  b(
    'faq-reading',
    'faq',
    'Perguntas como texto corrido',
    'faq-open-two-column-reading',
    `
<div class="frd-grid" id="perguntas">
  <h2 class="pcb-d">Dúvidas comuns</h2>
  <div class="frd-text">
    <p><b>Quanto tempo leva para começar?</b> Responda de forma direta, como você falaria no balcão. Uma ou duas frases.</p>
    <p><b>Posso cancelar quando quiser?</b> Sim. Diga como funciona e se há alguma condição.</p>
    <p><b>Tem período de teste?</b> Responda de forma direta, sem rodeio.</p>
    <p><b>Como funciona o suporte?</b> Por onde a pessoa fala, em que horário e em quanto tempo recebe resposta.</p>
    <p><b>Quais formas de pagamento?</b> Pix, cartão ou boleto. Diga se tem desconto em alguma.</p>
    <p><b>Funciona no celular?</b> Responda de forma direta, sem rodeio.</p>
    <p><b>Meus dados ficam seguros?</b> Explique em uma frase onde ficam e quem tem acesso.</p>
    <p><b>Emite nota fiscal?</b> Responda de forma direta, sem rodeio.</p>
    <p><b>Atende minha cidade?</b> Diga onde atende e se existe atendimento à distância.</p>
    <p><b>Posso trocar de plano?</b> Sim, a qualquer momento. Diga como fica a cobrança.</p>
  </div>
</div>`,
    `
.pcb-faq-reading{padding-block:clamp(80px,14vh,140px)}
.pcb-faq-reading .frd-grid{display:grid;grid-template-columns:3fr 1fr 8fr;align-items:start}
.pcb-faq-reading h2{font-size:clamp(26px,2.4vw,32px);line-height:1.1}
.pcb-faq-reading .frd-text{grid-column:3;columns:2;column-gap:56px;font-size:17px;line-height:1.55}
.pcb-faq-reading .frd-text p{break-inside:avoid;margin-bottom:20px}
.pcb-faq-reading .frd-text b{font-weight:600}
@media (max-width:760px){.pcb-faq-reading .frd-grid{grid-template-columns:1fr;gap:24px}.pcb-faq-reading h2{font-size:24px}.pcb-faq-reading .frd-text{grid-column:1;columns:1;font-size:16px}.pcb-faq-reading .frd-text p{margin-bottom:18px}}
`
  ),

  b(
    'faq-indented',
    'faq',
    'Título largo, perguntas recuadas',
    'faq-wide-heading-indented-list',
    `
<h2 class="fin-h pcb-d" id="perguntas">Antes de você perguntar</h2>
<div class="fin-list">
  <details><summary>Quanto tempo leva para começar?<i></i></summary><p>Responda de forma direta, como você falaria pessoalmente. Duas ou três frases bastam.</p></details>
  <details><summary>Posso cancelar quando quiser?<i></i></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
  <details><summary>Tem período de teste?<i></i></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
  <details><summary>Como funciona o suporte?<i></i></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
  <details><summary>Quais formas de pagamento?<i></i></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
  <details><summary>Funciona no celular?<i></i></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
</div>`,
    `
.pcb-faq-indented{padding-block:clamp(80px,14vh,150px)}
.pcb-faq-indented .fin-h{font-size:clamp(40px,5.5vw,96px);line-height:1;letter-spacing:-.03em;max-width:14em}
.pcb-faq-indented .fin-list{margin:80px 0 0 33.3%;display:grid;gap:12px}
.pcb-faq-indented details{margin:0 -24px;padding:12px 24px;border-radius:var(--pcb-radius);transition:background .25s}
.pcb-faq-indented details[open]{background:var(--pcb-tone)}
.pcb-faq-indented summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:44px;font-size:clamp(19px,1.7vw,24px);cursor:pointer}
.pcb-faq-indented summary::-webkit-details-marker{display:none}
.pcb-faq-indented summary i{width:11px;height:11px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;rotate:45deg;translate:0 -3px;transition:rotate .25s;flex:none}
.pcb-faq-indented details[open] summary i{rotate:225deg;translate:0 3px}
.pcb-faq-indented details p{padding:8px 0 12px;font-size:17px;max-width:48ch}
@media (max-width:760px){.pcb-faq-indented .fin-h{font-size:10vw}.pcb-faq-indented .fin-list{margin:48px 0 0}.pcb-faq-indented details{margin:0 calc(-1 * clamp(20px,4vw,48px));padding:8px clamp(20px,4vw,48px);border-radius:0}.pcb-faq-indented details p{font-size:16px}}
`
  ),

  b(
    'faq-pane',
    'faq',
    'Perguntas à esquerda, resposta grande à direita',
    'faq-question-index-answer-pane',
    `
<div class="fpn-grid" id="perguntas">
  <div class="fpn-q" role="radiogroup" aria-label="Perguntas">
    <p class="pcb-soft">Dúvidas comuns</p>
    <label><input type="radio" name="fpn-{{uid}}" checked><span>Quanto tempo leva para começar?</span></label>
    <label><input type="radio" name="fpn-{{uid}}"><span>Posso cancelar quando quiser?</span></label>
    <label><input type="radio" name="fpn-{{uid}}"><span>Tem período de teste?</span></label>
    <label><input type="radio" name="fpn-{{uid}}"><span>Como funciona o suporte?</span></label>
    <label><input type="radio" name="fpn-{{uid}}"><span>Quais formas de pagamento?</span></label>
    <label><input type="radio" name="fpn-{{uid}}"><span>Funciona no celular?</span></label>
  </div>
  <div class="fpn-a">
    <p>Em menos de três minutos. Você cria a conta, responde duas perguntas e já pode usar.</p>
    <p>Pode, a qualquer momento, direto no painel. Sem multa e sem precisar falar com ninguém.</p>
    <p>Sim: 14 dias com tudo liberado. Não pedimos cartão para testar.</p>
    <p>Por mensagem, de segunda a sábado. A primeira resposta chega em até 2 horas.</p>
    <p>Pix, cartão em até 12 vezes ou boleto. No Pix tem 5% de desconto.</p>
    <p>Funciona inteiro no celular, pelo navegador. Não precisa instalar nada.</p>
  </div>
</div>`,
    `
.pcb-faq-pane{padding-block:clamp(80px,14vh,150px);overflow:clip}
.pcb-faq-pane .fpn-grid{display:grid;grid-template-columns:5fr 1fr 6fr;align-items:start}
.pcb-faq-pane .fpn-q{display:grid;gap:18px;font-size:18px}
.pcb-faq-pane .fpn-q label{position:relative;display:flex;align-items:baseline;gap:14px;cursor:pointer;color:var(--pcb-soft);transition:color .15s}
.pcb-faq-pane .fpn-q label::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--pcb-soft);translate:0 -2px;transition:background .15s}
.pcb-faq-pane .fpn-q input{${SR}}
.pcb-faq-pane .fpn-q label:hover,.pcb-faq-pane .fpn-q label:has(input:checked){color:var(--pcb-ink)}
.pcb-faq-pane .fpn-q label:has(input:checked)::before{background:var(--pcb-accent)}
.pcb-faq-pane .fpn-q label:has(input:focus-visible){outline:2px solid var(--pcb-accent);outline-offset:4px}
.pcb-faq-pane .fpn-a{grid-column:3;position:sticky;top:120px;display:grid}
.pcb-faq-pane .fpn-a p{grid-area:1/1;font-size:clamp(22px,2vw,28px);line-height:1.3;max-width:30ch;opacity:0;visibility:hidden;transition:opacity .15s,visibility .15s}
${[1, 2, 3, 4, 5, 6].map((i) => `.pcb-faq-pane .fpn-grid:has(label:nth-of-type(${i}) input:checked) .fpn-a p:nth-child(${i})`).join(',')}{opacity:1;visibility:visible}
@media (max-width:760px){.pcb-faq-pane .fpn-grid{grid-template-columns:1fr;gap:28px}.pcb-faq-pane .fpn-a{grid-column:1;position:static;padding:20px;background:var(--pcb-tone);border-radius:var(--pcb-radius)}.pcb-faq-pane .fpn-a p{font-size:19px}}
`
  ),

  b(
    'faq-cards',
    'faq',
    'Perguntas em fichas com abas',
    'faq-tabbed-index-cards',
    `
<h2 class="fcd-h pcb-d" id="perguntas">Arquivo de dúvidas</h2>
<div class="fcd-stack">
  <details name="fcd-{{uid}}" open style="--i:0"><summary><span class="fcd-tab">Começo</span><span class="fcd-q">Quanto tempo leva para começar?</span></summary><p>Responda de forma direta, como você falaria pessoalmente. Duas ou três frases bastam.</p></details>
  <details name="fcd-{{uid}}" style="--i:1"><summary><span class="fcd-tab">Contrato</span><span class="fcd-q">Posso cancelar quando quiser?</span></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
  <details name="fcd-{{uid}}" style="--i:2"><summary><span class="fcd-tab">Teste</span><span class="fcd-q">Tem período de teste?</span></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
  <details name="fcd-{{uid}}" style="--i:3"><summary><span class="fcd-tab">Suporte</span><span class="fcd-q">Como funciona o suporte?</span></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
  <details name="fcd-{{uid}}" style="--i:4"><summary><span class="fcd-tab">Pagamento</span><span class="fcd-q">Quais formas de pagamento?</span></summary><p>Responda de forma direta, como você falaria pessoalmente.</p></details>
</div>`,
    `
.pcb-faq-cards{padding-block:clamp(80px,14vh,150px)}
.pcb-faq-cards .fcd-h,.pcb-faq-cards .fcd-stack{margin-inline:16.6%}
.pcb-faq-cards .fcd-h{font-size:clamp(34px,4vw,64px);line-height:1;letter-spacing:-.03em;margin-bottom:48px}
.pcb-faq-cards details{--tw:200px;--tx:calc(var(--i) * 150px);position:relative;margin-top:-20px;padding:40px 28px 24px;background:var(--pcb-tone2);clip-path:polygon(var(--tx) 0,calc(var(--tx) + var(--tw)) 0,calc(var(--tx) + var(--tw)) 40px,100% 40px,100% 100%,0 100%,0 40px,var(--tx) 40px);filter:drop-shadow(0 -1px 0 rgba(0,0,0,.06))}
.pcb-faq-cards details:first-child{margin-top:0}
.pcb-faq-cards details:nth-child(3n+2){background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-faq-cards details:nth-child(3n){background:var(--pcb-tone)}
.pcb-faq-cards summary{list-style:none;cursor:pointer;display:block;min-height:56px}
.pcb-faq-cards summary::-webkit-details-marker{display:none}
.pcb-faq-cards .fcd-tab{position:absolute;top:0;left:var(--tx);width:var(--tw);height:40px;display:flex;align-items:center;padding:0 18px;font-size:16px}
.pcb-faq-cards .fcd-q{display:block;padding-top:16px;font-size:20px;font-weight:500}
.pcb-faq-cards details p{font-size:17px;max-width:50ch;padding:8px 0 24px}
@media (max-width:760px){.pcb-faq-cards .fcd-h,.pcb-faq-cards .fcd-stack{margin-inline:0}.pcb-faq-cards .fcd-h{font-size:9vw}.pcb-faq-cards details{--tw:120px;--tx:calc(var(--i) * 48px);padding:40px 20px 16px}.pcb-faq-cards .fcd-tab{padding:0 12px;font-size:14px}.pcb-faq-cards .fcd-q{font-size:18px}.pcb-faq-cards details p{font-size:16px}}
`
  ),
];

const NAMES = ['Empresa Um', 'Casa Azul', 'Studio Norte', 'Grupo Lima', 'Padaria Sol', 'Rede Vida', 'Clínica Mar', 'Café Prado', 'Loja Terra', 'Escola Viva', 'Ateliê Rosa', 'Banco Ponte'];

export const PROOF3 = [
  b(
    'proof-sentence',
    'proof',
    'Nomes numa frase só, um aceso por vez',
    'proof-names-run-on-sentence',
    `
<p class="prs-p pcb-d"><b>Já trabalhamos com</b> ${NAMES.map((n, i) => `<span style="animation-delay:${i * 2}s">${n}</span>`).join(', ')}.</p>`,
    `
.pcb-proof-sentence{padding-block:120px}
.pcb-proof-sentence .prs-p{font-size:clamp(40px,5vw,76px);line-height:1;letter-spacing:-.02em;color:color-mix(in srgb,var(--pcb-ink) 42%,var(--pcb-bg))}
.pcb-proof-sentence .prs-p b{color:var(--pcb-ink);font-weight:inherit}
.pcb-proof-sentence .prs-p span{animation:pcb-prs ${NAMES.length * 2}s infinite}
@keyframes pcb-prs{0%,1.5%{color:color-mix(in srgb,var(--pcb-ink) 42%,var(--pcb-bg))}3%,7%{color:var(--pcb-ink)}9%,100%{color:color-mix(in srgb,var(--pcb-ink) 42%,var(--pcb-bg))}}
@media (max-width:640px){.pcb-proof-sentence .prs-p{font-size:9vw}}
`
  ),

  b(
    'proof-columns',
    'proof',
    'Nomes em colunas de texto',
    'proof-plain-columns',
    `
<div class="pcl-grid">
  <h2 class="pcb-d">Quem confia</h2>
  <div class="pcl-cols">
    <ul><li class="pcb-soft">Clientes</li>${NAMES.slice(0, 7).map((n) => `<li>${n}</li>`).join('')}</ul>
    <ul><li class="pcb-soft">Imprensa</li><li>Jornal da Cidade</li><li>Revista do Setor</li><li>Rádio Local</li><li>Portal de Notícias</li></ul>
    <ul><li class="pcb-soft">Parceiros</li>${NAMES.slice(7).map((n) => `<li>${n}</li>`).join('')}</ul>
  </div>
</div>`,
    `
.pcb-proof-columns{padding-block:120px}
.pcb-proof-columns .pcl-grid{display:grid;grid-template-columns:3fr 1fr 8fr;align-items:start}
.pcb-proof-columns h2{font-size:clamp(26px,2.4vw,32px);line-height:1.1}
.pcb-proof-columns .pcl-cols{grid-column:3;display:grid;grid-template-columns:repeat(3,1fr);gap:32px;align-items:start;font-size:clamp(18px,1.5vw,22px);line-height:1.5}
@media (max-width:760px){.pcb-proof-columns .pcl-grid{grid-template-columns:1fr;gap:24px}.pcb-proof-columns h2{font-size:26px}.pcb-proof-columns .pcl-cols{grid-column:1;grid-template-columns:1fr 1fr;gap:32px 20px;font-size:17px}}
`
  ),

  b(
    'proof-awards',
    'proof',
    'Prêmios e menções numa tabela limpa',
    'proof-recognition-table',
    `
<h2 class="paw-h pcb-d"><span>Prêmios e</span><span>menções</span></h2>
<table class="paw-t">
  <tbody>
    <tr><td class="paw-y">2025</td><td>Projeto de exemplo</td><td>Prêmio do Setor</td><td>Ouro</td></tr>
    <tr><td></td><td>Campanha de exemplo</td><td>Revista Nacional</td><td>Destaque</td></tr>
    <tr class="paw-gap"><td colspan="4"></td></tr>
    <tr><td class="paw-y">2024</td><td>Serviço de exemplo</td><td>Associação Regional</td><td>Finalista</td></tr>
    <tr><td></td><td>Produto de exemplo</td><td>Jornal da Cidade</td><td>Matéria</td></tr>
    <tr><td></td><td>Loja de exemplo</td><td>Guia Local</td><td>Recomendado</td></tr>
    <tr class="paw-gap"><td colspan="4"></td></tr>
    <tr><td class="paw-y">2023</td><td>Projeto de exemplo</td><td>Prêmio do Setor</td><td>Prata</td></tr>
  </tbody>
</table>`,
    `
.pcb-proof-awards{padding-block:clamp(80px,14vh,150px)}
.pcb-proof-awards .paw-h{font-size:clamp(40px,5vw,84px);line-height:1;letter-spacing:-.03em;margin-bottom:72px}
.pcb-proof-awards .paw-h span{display:block}
.pcb-proof-awards .paw-h span+span{padding-left:16.6%}
.pcb-proof-awards .paw-t{width:100%;border-collapse:collapse;font-size:17px}
.pcb-proof-awards .paw-t td{padding:14px 12px;vertical-align:top}
.pcb-proof-awards .paw-t td:first-child{width:16.6%;padding-left:0}
.pcb-proof-awards .paw-t td:nth-child(2){width:33.3%}
.pcb-proof-awards .paw-t td:last-child{text-align:right;width:16.6%}
.pcb-proof-awards .paw-t tr:not(.paw-gap):nth-child(odd) td{background:var(--pcb-tone)}
.pcb-proof-awards .paw-gap td{height:28px;padding:0}
@media (max-width:640px){.pcb-proof-awards .paw-h{font-size:11vw}.pcb-proof-awards .paw-t,.pcb-proof-awards .paw-t tbody,.pcb-proof-awards .paw-t tr{display:block}.pcb-proof-awards .paw-t tr{display:grid;grid-template-columns:1fr 1fr;padding:10px 12px}.pcb-proof-awards .paw-t td{display:block;padding:0!important;width:auto!important;text-align:left!important;background:none!important}.pcb-proof-awards .paw-t tr:not(.paw-gap):nth-child(odd){background:var(--pcb-tone)}.pcb-proof-awards .paw-t td:first-child{grid-column:1/-1;font-size:22px}.pcb-proof-awards .paw-t td:first-child:empty{display:none}.pcb-proof-awards .paw-t td:nth-child(2){grid-column:1/-1}.pcb-proof-awards .paw-t td:nth-child(n+3){color:var(--pcb-soft)}}
`
  ),

  b(
    'proof-guest-list',
    'proof',
    'Nomes impressos num cartão',
    'proof-printed-guest-list',
    `
<div class="pgl-card"><h2 class="pcb-d">Com a confiança de</h2><img class="pcb-ph" src="{{img:foto 16:9}}" alt=""><p>${NAMES.join(' · ').replace(/ · /g, '&nbsp;·&nbsp; ')}</p></div>`,
    `
.pcb-proof-guest-list{background:var(--pcb-accent);height:min(90svh,820px);padding-top:80px}
.pcb-proof-guest-list .pgl-card{width:56vw;aspect-ratio:5/7;margin:0 auto;padding:56px;background:var(--pcb-bg);color:var(--pcb-ink);rotate:-1.5deg;text-align:center}
.pcb-proof-guest-list h2{font-size:28px;margin-bottom:32px}
.pcb-proof-guest-list img{aspect-ratio:16/9;height:auto;margin-bottom:32px}
.pcb-proof-guest-list p{font-size:clamp(18px,1.5vw,22px);line-height:1.7}
@media (max-width:640px){.pcb-proof-guest-list{height:auto;max-height:720px;padding-top:48px}.pcb-proof-guest-list .pgl-card{width:92%;padding:28px;rotate:-1deg}.pcb-proof-guest-list h2{font-size:22px}.pcb-proof-guest-list p{font-size:17px}}
`
  ),
];

export const CTA3 = [
  b(
    'cta-giant-word',
    'cta',
    'A palavra gigante é o botão',
    'cta-giant-word-is-the-button',
    `
<a class="cgw-band" href="#comecar"><span class="cgw-say">Leva três minutos e você<br>já sai usando.</span><span class="cgw-arrow">${ARROW}</span><span class="cgw-word pcb-d">Comece</span></a>`,
    `
.pcb-cta-giant-word{padding:0}
.pcb-cta-giant-word .cgw-band{position:relative;display:flex;flex-direction:column;justify-content:space-between;height:60svh;min-height:380px;padding:20px clamp(20px,4vw,48px) 24px;background:var(--pcb-accent);color:var(--pcb-accent-ink);text-decoration:none}
.pcb-cta-giant-word .cgw-band:hover,.pcb-cta-giant-word .cgw-band:focus-visible{background:var(--pcb-accent-ink);color:var(--pcb-accent);outline:none}
.pcb-cta-giant-word .cgw-say{font-size:20px;max-width:30ch}
.pcb-cta-giant-word .cgw-arrow{position:absolute;top:20px;right:clamp(20px,4vw,48px)}
.pcb-cta-giant-word .cgw-word{font-size:clamp(96px,26vw,440px);line-height:.78;letter-spacing:-.06em;font-weight:900;white-space:nowrap}
@media (max-width:640px){.pcb-cta-giant-word .cgw-band{height:46svh;min-height:300px}.pcb-cta-giant-word .cgw-say{font-size:17px}.pcb-cta-giant-word .cgw-arrow svg{width:32px;height:32px}}
`
  ),

  b(
    'cta-object',
    'cta',
    'O produto volta para fechar',
    'cta-object-returns',
    `
<img class="pcb-ph cob-obj" src="{{img:produto de outro ângulo}}" alt="">
<div class="cob-copy"><h2 class="pcb-d">Leve para casa</h2><p>Uma frase final sobre o que a pessoa recebe e quando.</p><p class="cob-fact pcb-d">R$ 249 · frete grátis</p><a class="pcb-btn" href="#comecar">{{cta}}</a></div>`,
    `
.pcb-cta-object{min-height:90svh;display:grid;grid-template-columns:9fr 3fr;align-items:center;background:var(--pcb-tone)}
.pcb-cta-object .cob-obj{position:absolute;left:-8%;bottom:-18%;width:78%;height:auto;aspect-ratio:4/3;mix-blend-mode:multiply}
.pcb-cta-object .cob-copy{grid-column:2;position:relative;display:grid;gap:16px;justify-items:start}
.pcb-cta-object h2{font-size:clamp(28px,2.6vw,40px);line-height:1.05}
.pcb-cta-object .cob-copy p{font-size:17px}
.pcb-cta-object .cob-fact{font-size:22px!important}
.pcb-cta-object .pcb-btn{border-radius:0}
@media (max-width:760px){.pcb-cta-object{display:block;padding-top:64px;min-height:0;height:auto}.pcb-cta-object .cob-copy{margin-bottom:24px}.pcb-cta-object h2{font-size:28px}.pcb-cta-object .pcb-btn{width:100%}.pcb-cta-object .cob-obj{position:relative;left:0;bottom:0;width:130%;height:55svh;margin-bottom:-12svh}}
`
  ),

  b(
    'cta-strip',
    'cta',
    'Três fotos e uma faixa com convite',
    'cta-photo-strip-then-field',
    `
<div class="cps-strip"><img class="pcb-ph" src="{{img:foto 1}}" alt=""><img class="pcb-ph" src="{{img:foto 2}}" alt=""><img class="pcb-ph" src="{{img:foto 3}}" alt=""></div>
<div class="cps-band"><div class="cps-copy"><p class="cps-st pcb-d">Quer conversar sobre o seu projeto? <a href="#contato">Manda uma mensagem</a> e a gente responde no mesmo dia.</p><p class="cps-sm">Seg a sex, 9h às 18h<br>contato@exemplo.com</p></div><img class="pcb-ph cps-face" src="{{img:quem responde}}" alt=""></div>`,
    `
.pcb-cta-strip{padding:0}
.pcb-cta-strip .cps-strip{display:grid;grid-template-columns:repeat(3,1fr);height:40svh}
.pcb-cta-strip .cps-band{position:relative;min-height:44svh;padding:48px clamp(20px,4vw,48px);background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-cta-strip .cps-copy{max-width:58%}
.pcb-cta-strip .cps-st{font-size:clamp(22px,2.2vw,30px);line-height:1.2}
.pcb-cta-strip .cps-st a{text-decoration:underline;text-decoration-thickness:4px;text-underline-offset:6px}
.pcb-cta-strip .cps-sm{margin-top:32px;font-size:16px}
.pcb-cta-strip .cps-face{position:absolute;right:40px;bottom:40px;width:150px;height:auto;aspect-ratio:4/5}
@media (max-width:640px){.pcb-cta-strip .cps-strip{height:auto;grid-template-columns:1fr 1fr}.pcb-cta-strip .cps-strip img:first-child{grid-column:1/-1;aspect-ratio:4/3}.pcb-cta-strip .cps-strip img{aspect-ratio:1}.pcb-cta-strip .cps-copy{max-width:none}.pcb-cta-strip .cps-st{font-size:22px}.pcb-cta-strip .cps-band{padding-bottom:160px}.pcb-cta-strip .cps-face{width:96px;right:20px;bottom:20px}}
`
  ),

  b(
    'cta-card',
    'cta',
    'Convite impresso num cartão inclinado',
    'cta-reply-card',
    `
<p class="crc-p">Um parágrafo curto que lembra por que vale a pena dar o próximo passo agora.</p>
<div class="crc-card"><h2 class="pcb-d">Reserve sua vaga</h2><p>Uma ou duas linhas sobre o que acontece depois do clique.</p><a class="crc-bar" href="#comecar">{{cta}}</a></div>`,
    `
.pcb-cta-card{min-height:80svh;display:grid;grid-template-columns:4fr 1fr 7fr;align-items:end;background:var(--pcb-ink);color:var(--pcb-bg);padding-top:96px}
.pcb-cta-card .crc-p{font-size:clamp(20px,1.7vw,24px);max-width:24ch;margin-bottom:64px;opacity:.85}
.pcb-cta-card .crc-card{grid-column:3;width:min(44vw,640px);aspect-ratio:7/5;margin-bottom:-60px;padding:48px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;background:var(--pcb-bg);color:var(--pcb-ink);rotate:2deg}
.pcb-cta-card .crc-card h2{font-size:32px;line-height:1.1}
.pcb-cta-card .crc-card p{font-size:17px;max-width:34ch}
.pcb-cta-card .crc-bar{display:flex;align-items:center;justify-content:center;width:100%;height:56px;margin-top:12px;background:var(--pcb-ink);color:var(--pcb-bg);font-weight:600;text-decoration:none}
@media (max-width:760px){.pcb-cta-card{display:block;min-height:0;padding-top:64px}.pcb-cta-card .crc-p{font-size:20px;margin-bottom:40px}.pcb-cta-card .crc-card{width:90%;margin:0 auto -40px;aspect-ratio:auto;padding:32px 24px 56px;rotate:1deg}.pcb-cta-card .crc-card h2{font-size:24px}.pcb-cta-card .crc-card p{font-size:16px}.pcb-cta-card .crc-bar{height:52px}}
`
  ),

  b(
    'cta-tiles',
    'cta',
    'Faixa de blocos com o convite no meio',
    'cta-action-tile-row',
    `
<div class="cat-row">
  <div class="cat-t cat-side"><img class="pcb-ph" src="{{img:foto}}" alt=""></div>
  <div class="cat-t cat-main"><h2 class="pcb-d">Receba as novidades</h2><p>Uma mensagem por mês, com o que importa. Sem spam.</p><form class="cat-f" action="mailto:contato@exemplo.com" method="post" enctype="text/plain"><input type="email" name="email" placeholder="seu@email.com" aria-label="Seu e-mail" required><button type="submit">{{cta}}</button></form></div>
  <div class="cat-t cat-side cat-color"></div>
</div>`,
    `
.pcb-cta-tiles{padding:clamp(64px,10vh,120px) 0}
.pcb-cta-tiles .cat-row{display:grid;grid-template-columns:2fr 8fr 2fr;gap:12px;margin-inline:-24px}
.pcb-cta-tiles .cat-t{height:360px;border-radius:var(--pcb-radius);overflow:hidden}
.pcb-cta-tiles .cat-color{background:var(--pcb-tone2)}
.pcb-cta-tiles .cat-main{display:flex;flex-direction:column;justify-content:center;gap:12px;padding:40px;background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-cta-tiles h2{font-size:clamp(28px,2.8vw,40px);line-height:1.05}
.pcb-cta-tiles .cat-main p{font-size:17px}
.pcb-cta-tiles .cat-f{display:flex;width:min(100%,420px);margin-top:12px;padding:5px;background:var(--pcb-bg);border-radius:var(--pcb-btn-radius)}
.pcb-cta-tiles .cat-f input{flex:1;min-width:0;border:0;background:transparent;padding:0 14px;font:inherit;font-size:16px;color:var(--pcb-ink)}
.pcb-cta-tiles .cat-f input:focus{outline:none}
.pcb-cta-tiles .cat-f:focus-within{outline:2px solid var(--pcb-ink);outline-offset:2px}
.pcb-cta-tiles .cat-f button{border:0;min-height:44px;padding:0 18px;border-radius:var(--pcb-btn-radius);background:var(--pcb-ink);color:var(--pcb-bg);font:inherit;font-weight:600;font-size:15px;cursor:pointer}
@media (max-width:760px){.pcb-cta-tiles .cat-row{grid-template-columns:1fr 1fr;margin:0;gap:8px}.pcb-cta-tiles .cat-main{grid-column:1/-1;order:-1;height:auto;min-height:300px;padding:28px}.pcb-cta-tiles .cat-side{height:120px}.pcb-cta-tiles h2{font-size:28px}.pcb-cta-tiles .cat-f{flex-direction:column;border-radius:var(--pcb-radius);gap:6px}.pcb-cta-tiles .cat-f input{min-height:44px}}
`
  ),

  b(
    'cta-first-step',
    'cta',
    'Primeira tela do produto já aberta',
    'cta-first-step-already-open',
    `
<div class="cfs-copy"><h2 class="pcb-d">Comece<br>agora</h2><p>Depois do botão, você cria a senha e já entra no painel.</p></div>
<form class="cfs-dlg" data-ui action="#comecar">
  <p class="cfs-t">Dê um nome ao seu espaço</p>
  <label class="cfs-l">Nome<input type="text" value="Padaria do Bairro" aria-label="Nome do espaço"></label>
  <div class="cfs-seg" role="radiogroup" aria-label="Tipo"><label><input type="radio" name="cfs-{{uid}}" checked><span>Só eu</span></label><label><input type="radio" name="cfs-{{uid}}"><span>Com equipe</span></label></div>
  <button class="cfs-go" type="submit">{{cta}}</button>
</form>`,
    `
.pcb-cta-first-step{min-height:90svh;display:grid;grid-template-columns:5fr 1fr 5fr 1fr;align-items:center;background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-cta-first-step .cfs-copy{align-self:end;padding-bottom:40px}
.pcb-cta-first-step h2{font-size:clamp(56px,7vw,112px);line-height:.92;letter-spacing:-.04em}
.pcb-cta-first-step .cfs-copy p{margin-top:16px;font-size:17px;max-width:34ch}
.pcb-cta-first-step .cfs-dlg{grid-column:3;width:min(100%,440px);display:grid;gap:16px;padding:24px;border-radius:14px;background:#fff;color:#1a1a1a;box-shadow:0 24px 60px rgba(0,0,0,.25),0 2px 6px rgba(0,0,0,.12);font-family:system-ui,-apple-system,sans-serif}
.pcb-cta-first-step .cfs-t{font-size:18px;font-weight:600}
.pcb-cta-first-step .cfs-l{display:grid;gap:6px;font-size:13px;color:#555}
.pcb-cta-first-step .cfs-l input{height:44px;padding:0 12px;border:1px solid #d6d6d6;border-radius:8px;font:inherit;font-size:16px;color:#1a1a1a}
.pcb-cta-first-step .cfs-l input:focus{outline:2px solid var(--pcb-accent);outline-offset:1px;border-color:transparent}
.pcb-cta-first-step .cfs-seg{display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:9px;background:#f0f0f0}
.pcb-cta-first-step .cfs-seg label{position:relative;display:grid;place-items:center;min-height:38px;border-radius:7px;font-size:14px;cursor:pointer}
.pcb-cta-first-step .cfs-seg input{${SR}}
.pcb-cta-first-step .cfs-seg label:has(input:checked){background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.14);font-weight:600}
.pcb-cta-first-step .cfs-go{height:48px;border:0;border-radius:8px;background:#1a1a1a;color:#fff;font:inherit;font-size:15px;font-weight:600;cursor:pointer}
@media (max-width:760px){.pcb-cta-first-step{display:flex;flex-direction:column;align-items:stretch;gap:40px;padding-block:48px}.pcb-cta-first-step .cfs-copy{padding:0}.pcb-cta-first-step h2{font-size:13vw}.pcb-cta-first-step .cfs-copy p{font-size:16px}.pcb-cta-first-step .cfs-dlg{width:100%}.pcb-cta-first-step .cfs-go{height:52px}}
`
  ),

  b(
    'cta-choice',
    'cta',
    'Uma pergunta e duas respostas',
    'cta-question-at-both-edges',
    `
<h2 class="cqb-q pcb-d"><span>Vem conhecer</span><span>ou prefere conversar?</span></h2>
<div class="cqb-mid"><div class="cqb-row"><a class="cqb-b" href="#agendar">Agendar visita</a><span class="pcb-soft">ou</span><a class="cqb-b" href="#contato">Mandar mensagem</a></div><p class="pcb-soft">As duas opções têm resposta no mesmo dia.</p></div>`,
    `
.pcb-cta-choice{height:100svh;min-height:600px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;background:#121212;color:#f2f0ec;--pcb-soft:#9a978f;padding-block:32px 24px}
.pcb-cta-choice .cqb-q{display:contents}
.pcb-cta-choice .cqb-q span{display:block;width:min(100%,86vw);font-size:clamp(56px,8.4vw,150px);line-height:1;letter-spacing:-.04em;font-weight:700}
.pcb-cta-choice .cqb-mid{display:grid;gap:16px;justify-items:center}
.pcb-cta-choice .cqb-row{display:flex;align-items:center;gap:40px}
.pcb-cta-choice .cqb-row span{font-size:18px}
.pcb-cta-choice .cqb-b{display:flex;align-items:center;justify-content:center;width:200px;height:56px;background:var(--pcb-accent);color:var(--pcb-accent-ink);font-size:18px;font-weight:500;text-decoration:none}
.pcb-cta-choice .cqb-mid p{font-size:16px}
@media (max-width:760px){.pcb-cta-choice .cqb-q span{width:100%;font-size:14vw}.pcb-cta-choice .cqb-row{flex-direction:column;gap:12px;width:72vw}.pcb-cta-choice .cqb-b{width:100%}}
`
  ),
];

export const FOOTERS3 = [
  b(
    'foot-sliced',
    'footer',
    'Marca cortada no topo, contatos embaixo',
    'footer-wordmark-first-places-below',
    `
<footer class="fsl-in">
  <div class="fsl-mark pcb-d" aria-hidden="true" style="--n:{{brandLen}}">{{brand}}</div>
  <div class="fsl-row">
    <div class="fsl-places"><a href="mailto:contato@exemplo.com">contato@exemplo.com</a><a href="tel:+5511900000000">(11) 90000-0000</a><a href="#">Sua cidade, UF</a></div>
    <div class="fsl-cols"><ul><li><a href="#como-funciona">Como funciona</a></li><li><a href="#precos">Preços</a></li><li><a href="#perguntas">Dúvidas</a></li></ul><ul><li><a href="#">Instagram</a></li><li><a href="#">WhatsApp</a></li><li><a href="#">LinkedIn</a></li></ul><ul><li><a href="#privacidade">Privacidade</a></li><li><a href="#termos">Termos</a></li></ul></div>
  </div>
  <div class="fsl-legal"><span>© {{year}} {{brand}}</span><a href="#">Voltar ao topo ↑</a></div>
</footer>`,
    `
.pcb-foot-sliced{background:var(--pcb-ink);color:var(--pcb-bg)}
.pcb-foot-sliced a{text-decoration:none}
.pcb-foot-sliced .fsl-in{min-height:90svh;display:flex;flex-direction:column}
.pcb-foot-sliced .fsl-mark{font-size:calc((100vw - 2 * clamp(20px,4vw,48px)) / (var(--n) * .6));line-height:.8;letter-spacing:-.05em;font-weight:900;white-space:nowrap;margin-top:-.16em}
.pcb-foot-sliced .fsl-row{display:grid;grid-template-columns:5fr 1fr 6fr;margin-top:72px}
.pcb-foot-sliced .fsl-places{display:grid;gap:6px;align-content:start;font-size:clamp(24px,2.4vw,36px);line-height:1.15;color:var(--pcb-accent)}
.pcb-foot-sliced .fsl-cols{grid-column:3;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;font-size:15px;line-height:1.8}
.pcb-foot-sliced .fsl-legal{margin-top:auto;padding:96px 0 24px;display:flex;justify-content:space-between;font-size:13px;opacity:.7}
@media (max-width:760px){.pcb-foot-sliced .fsl-in{min-height:0}.pcb-foot-sliced .fsl-row{grid-template-columns:1fr;gap:40px;margin-top:48px}.pcb-foot-sliced .fsl-places{font-size:26px}.pcb-foot-sliced .fsl-cols{grid-column:1;grid-template-columns:1fr 1fr}.pcb-foot-sliced .fsl-legal{padding-top:64px;font-size:12px}}
`
  ),

  b(
    'foot-photo',
    'footer',
    'Marca sobre a última foto',
    'footer-wordmark-on-last-photograph',
    `
<img class="pcb-ph fph2-bg" src="{{img:última foto}}" alt="">
<footer class="fph2-in">
  <div class="fph2-top"><nav><a href="#como-funciona">Como funciona</a><a href="#precos">Preços</a><a href="#perguntas">Dúvidas</a><a href="#">Instagram</a></nav><address>Rua Exemplo, 123<br>Sua cidade, UF<br><a href="mailto:contato@exemplo.com">contato@exemplo.com</a></address></div>
  <div class="fph2-bot"><div class="fph2-mark pcb-d" style="--n:{{brandLen}}">{{brand}}</div><p>© {{year}} {{brand}} · <a href="#privacidade">Privacidade</a></p></div>
</footer>`,
    `
.pcb-foot-photo{color:#f4f1ea;padding:0}
.pcb-foot-photo a{text-decoration:none}
.pcb-foot-photo .fph2-bg{position:absolute;inset:0;filter:brightness(.62)}
.pcb-foot-photo .fph2-in{position:relative;min-height:100svh;display:flex;flex-direction:column;justify-content:space-between;padding:32px clamp(20px,4vw,48px) 24px}
.pcb-foot-photo .fph2-top{display:flex;justify-content:space-between;gap:24px;font-size:16px}
.pcb-foot-photo nav{display:grid;gap:2px}
.pcb-foot-photo address{font-style:normal;text-align:right}
.pcb-foot-photo .fph2-mark{font-size:min(20vw,calc((100vw - 2 * clamp(20px,4vw,48px)) / (var(--n) * .6)));line-height:.82;letter-spacing:-.05em;font-weight:800;white-space:nowrap;margin-bottom:24px}
.pcb-foot-photo .fph2-bot p{font-size:13px;opacity:.8}
@media (max-width:640px){.pcb-foot-photo .fph2-in{min-height:88svh}.pcb-foot-photo .fph2-top{flex-direction:column}.pcb-foot-photo address{text-align:left}.pcb-foot-photo .fph2-bot p{font-size:12px}}
`
  ),

  b(
    'foot-blocks',
    'footer',
    'Marca montada com blocos coloridos',
    'footer-mark-built-from-shapes',
    `
<footer class="fbk-in">
  <div class="fbk-mark pcb-d" aria-label="{{brand}}">{{brandChars}}</div>
  <div class="fbk-row"><div class="fbk-cols"><ul><li><a href="#como-funciona">Como funciona</a></li><li><a href="#precos">Preços</a></li></ul><ul><li><a href="#perguntas">Dúvidas</a></li><li><a href="#contato">Contato</a></li></ul><ul><li><a href="#">Instagram</a></li><li><a href="#">WhatsApp</a></li></ul><ul><li><a href="#privacidade">Privacidade</a></li><li><a href="#termos">Termos</a></li></ul></div><address>Rua Exemplo, 123, Sua cidade<br><a href="mailto:contato@exemplo.com">contato@exemplo.com</a></address></div>
  <div class="fbk-last"><span>© {{year}} {{brand}}</span><a class="pcb-btn" href="#comecar">{{cta}}</a></div>
</footer>`,
    `
.pcb-foot-blocks{background:var(--pcb-tone);padding-block:64px 24px}
.pcb-foot-blocks a{text-decoration:none}
.pcb-foot-blocks .fbk-mark{display:flex;align-items:flex-end;gap:4px;height:34svh;min-height:200px}
.pcb-foot-blocks .fbk-mark span{flex:1;display:flex;align-items:flex-end;justify-content:center;height:80%;padding-bottom:.08em;font-size:clamp(40px,8vw,140px);line-height:1;font-weight:800;text-transform:uppercase;background:var(--pcb-accent);color:var(--pcb-accent-ink);border-radius:min(var(--pcb-radius),6px) min(var(--pcb-radius),6px) 0 0}
.pcb-foot-blocks .fbk-mark span:nth-child(3n+2){height:100%;background:var(--pcb-ink);color:var(--pcb-bg)}
.pcb-foot-blocks .fbk-mark span:nth-child(3n){height:62%;background:var(--pcb-deep);color:#fff}
.pcb-foot-blocks .fbk-mark span:nth-child(4n){height:90%}
.pcb-foot-blocks .fbk-mark i{flex:.4}
.pcb-foot-blocks .fbk-row{display:grid;grid-template-columns:8fr 4fr;gap:24px;margin-top:56px}
.pcb-foot-blocks .fbk-cols{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;font-size:15px;line-height:1.8}
.pcb-foot-blocks address{font-style:normal;font-size:15px;line-height:1.8}
.pcb-foot-blocks .fbk-last{display:flex;justify-content:space-between;align-items:center;margin-top:48px;font-size:13px}
.pcb-foot-blocks .pcb-btn{min-height:38px;padding:0 16px;font-size:14px}
@media (max-width:760px){.pcb-foot-blocks .fbk-mark{height:22svh;min-height:140px;flex-wrap:wrap}.pcb-foot-blocks .fbk-mark span{font-size:9vw}.pcb-foot-blocks .fbk-row{grid-template-columns:1fr}.pcb-foot-blocks .fbk-cols{grid-template-columns:1fr 1fr}}
`
  ),

  b(
    'foot-tiles',
    'footer',
    'Rodapé em quadro de blocos',
    'footer-row-of-tiles',
    `
<footer class="ftl-grid">
  <div class="ftl-t ftl-say"><p>Uma frase sobre quem vocês são e o que fazem.</p><small>© {{year}} {{brand}} · <a href="#privacidade">Privacidade</a></small></div>
  <nav class="ftl-t ftl-nav"><a href="#como-funciona">Como funciona</a><a href="#precos">Preços</a><a href="#perguntas">Dúvidas</a><a href="#">Instagram</a></nav>
  <div class="ftl-t ftl-city"><p>Sua cidade, UF</p><p class="pcb-soft">Seg a sex<br>9h às 18h</p></div>
  <div class="ftl-t ftl-mail"><a href="mailto:contato@exemplo.com">contato@exemplo.com</a></div>
  <div class="ftl-t ftl-mark pcb-d">{{brand}}</div>
  <a class="ftl-t ftl-go" href="#comecar"><span class="pcb-d">Vamos conversar</span>${ARROW}</a>
</footer>`,
    `
.pcb-foot-tiles{padding:10px}
.pcb-foot-tiles a{text-decoration:none}
.pcb-foot-tiles .ftl-grid{display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:220px 320px;gap:8px}
.pcb-foot-tiles .ftl-t{padding:24px;border-radius:var(--pcb-radius);background:var(--pcb-tone);overflow:hidden}
.pcb-foot-tiles .ftl-say{grid-column:1/5;display:flex;flex-direction:column;justify-content:space-between}
.pcb-foot-tiles .ftl-say p{font-size:24px;line-height:1.2;max-width:22ch}
.pcb-foot-tiles .ftl-say small{font-size:12px}
.pcb-foot-tiles .ftl-nav{grid-column:5/8;display:grid;align-content:start;gap:4px;font-size:16px}
.pcb-foot-tiles .ftl-city{grid-column:8/10;font-size:16px;display:grid;align-content:start;gap:8px}
.pcb-foot-tiles .ftl-mail{grid-column:10/13;display:flex;align-items:flex-end;font-size:20px;word-break:break-word}
.pcb-foot-tiles .ftl-mark{grid-column:1/9;display:grid;place-items:center;background:var(--pcb-ink);color:var(--pcb-bg);font-size:9vw;font-weight:800;letter-spacing:-.04em;white-space:nowrap}
.pcb-foot-tiles .ftl-go{grid-column:9/13;position:relative;background:var(--pcb-accent);color:var(--pcb-accent-ink);font-size:28px;line-height:1.1}
.pcb-foot-tiles .ftl-go svg{position:absolute;right:24px;bottom:24px;transition:transform .2s}
.pcb-foot-tiles .ftl-go:hover svg{transform:translate(4px,-4px)}
@media (max-width:760px){.pcb-foot-tiles{padding:6px}.pcb-foot-tiles .ftl-grid{grid-template-columns:1fr 1fr;grid-template-rows:none;gap:6px}.pcb-foot-tiles .ftl-t{grid-column:auto;padding:20px}.pcb-foot-tiles .ftl-mark{grid-column:1/-1;order:-2;height:160px;font-size:14vw}.pcb-foot-tiles .ftl-go{grid-column:1/-1;order:-1;height:160px}.pcb-foot-tiles .ftl-mail{font-size:16px}.pcb-foot-tiles .ftl-say{order:2}.pcb-foot-tiles .ftl-say p{font-size:19px}}
`
  ),

  b(
    'foot-menu',
    'footer',
    'Foto de um lado, menu grande do outro',
    'footer-photograph-and-large-menu',
    `
<footer class="fmu-grid">
  <img class="pcb-ph fmu-ph" src="{{img:detalhe do assunto}}" alt="">
  <div class="fmu-side">
    <strong class="fmu-mark pcb-d">{{brand}}</strong>
    <nav class="fmu-nav pcb-d"><a href="#">Início</a><a href="#como-funciona">Como funciona</a><a href="#precos">Preços</a><a href="#perguntas">Dúvidas</a><a href="#contato">Contato</a></nav>
    <div class="fmu-info"><p>contato@exemplo.com<br>(11) 90000-0000</p><p>Instagram<br>WhatsApp</p></div>
    <small>© {{year}} {{brand}} · Todos os direitos reservados</small>
  </div>
</footer>`,
    `
.pcb-foot-menu{padding:0}
.pcb-foot-menu a{text-decoration:none}
.pcb-foot-menu .fmu-grid{display:grid;grid-template-columns:1fr 1fr;min-height:100svh}
.pcb-foot-menu .fmu-ph{height:100%;border-radius:0}
.pcb-foot-menu .fmu-side{display:flex;flex-direction:column;padding:80px clamp(20px,4vw,48px) 24px 16.6%}
.pcb-foot-menu .fmu-mark{font-size:16px}
.pcb-foot-menu .fmu-nav{display:grid;gap:28px;margin-top:40px;font-size:clamp(26px,2.6vw,40px);font-weight:700;line-height:1}
.pcb-foot-menu .fmu-nav a{transition:transform .25s,color .25s}
.pcb-foot-menu .fmu-nav:hover a{color:var(--pcb-soft)}
.pcb-foot-menu .fmu-nav a:hover{color:var(--pcb-ink);transform:translateX(12px)}
.pcb-foot-menu .fmu-info{display:flex;gap:48px;margin-top:64px;font-size:15px}
.pcb-foot-menu small{margin-top:auto;padding-top:48px;font-size:12px;color:var(--pcb-soft)}
@media (max-width:760px){.pcb-foot-menu .fmu-grid{grid-template-columns:1fr;min-height:0}.pcb-foot-menu .fmu-ph{height:50svh}.pcb-foot-menu .fmu-side{padding:40px 20px 24px}.pcb-foot-menu .fmu-nav{font-size:8vw;gap:20px}.pcb-foot-menu .fmu-info{flex-direction:column;gap:16px}}
`
  ),
];
