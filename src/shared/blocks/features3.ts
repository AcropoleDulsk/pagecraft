import { b } from './base';

// Third batch: the remaining 15 feature blueprints (taste-skill, MIT). No scripts: selection and
// toggles use :hover/:focus/:has, scroll effects use CSS scroll timelines with a static fallback.

const SR = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
const IMG = (label: string, cls = '') => `<img class="pcb-ph${cls ? ' ' + cls : ''}" src="{{img:${label}}}" alt="">`;
const FEATS = ['Agenda', 'Pagamentos', 'Relatórios', 'Lembretes', 'Clientes', 'Estoque'];

export const FEATURES3 = [
  b(
    'feat-pinned',
    'features',
    'Título parado, recursos passando ao lado',
    'features-pinned-heading-passing-rows',
    `
<div class="fpn2-grid">
  <h2 class="fpn2-h pcb-d">O que vem no pacote</h2>
  <div class="fpn2-list">
    ${[0, 1, 2, 3]
      .map(
        (i) => `<div class="fpn2-b"><h3>${FEATS[i]}</h3><div class="fpn2-row">${IMG('foto ' + (i + 1))}<ul><li>Um detalhe concreto</li><li>Outro detalhe útil</li><li>Mais um benefício</li><li>E o último ponto</li></ul></div></div>`
      )
      .join('')}
  </div>
</div>`,
    `
.pcb-feat-pinned{overflow:clip;background:var(--pcb-accent);color:var(--pcb-accent-ink);padding-block:clamp(80px,14vh,140px)}
.pcb-feat-pinned .fpn2-grid{display:grid;grid-template-columns:5fr 1fr 6fr;align-items:start}
.pcb-feat-pinned .fpn2-h{position:sticky;top:32px;font-size:clamp(56px,6.6vw,104px);line-height:.92;letter-spacing:-.04em;font-weight:900}
.pcb-feat-pinned .fpn2-list{grid-column:3;display:grid;gap:120px}
.pcb-feat-pinned h3{font-size:28px;margin-bottom:20px}
.pcb-feat-pinned .fpn2-row{display:flex;gap:28px;align-items:flex-start}
.pcb-feat-pinned .fpn2-b:nth-child(even) .fpn2-row{flex-direction:row-reverse;justify-content:flex-end}
.pcb-feat-pinned .fpn2-row img{width:200px;height:auto;aspect-ratio:3/4;flex:none;border-radius:0}
.pcb-feat-pinned ul{display:grid;gap:14px;font-size:18px}
@media (max-width:760px){.pcb-feat-pinned .fpn2-grid{display:block}.pcb-feat-pinned .fpn2-h{z-index:2;top:0;margin:0 calc(-1 * clamp(20px,4vw,48px)) 40px;padding:12px clamp(20px,4vw,48px);background:var(--pcb-accent);font-size:9vw}.pcb-feat-pinned .fpn2-list{gap:72px}.pcb-feat-pinned .fpn2-row,.pcb-feat-pinned .fpn2-b:nth-child(even) .fpn2-row{flex-direction:column}.pcb-feat-pinned .fpn2-row img{width:100%;aspect-ratio:4/3}.pcb-feat-pinned ul{font-size:17px}}
`
  ),

  b(
    'feat-scene',
    'features',
    'Uma cena parada, frases que acendem ao rolar',
    'features-one-scene-stepping-statements',
    `
<div class="fsc-wrap">
  <div class="fsc-stage">
    ${IMG('cena calma, céu livre em cima', 'fsc-bg')}
    <ol class="fsc-say">
      <li><h2>Feito para o seu dia</h2></li><li>Começa em três minutos</li><li>Funciona no celular</li><li>Avisa antes de vencer</li><li>Suporte de gente de verdade</li>
    </ol>
    <div class="fsc-pics">${[1, 2, 3, 4, 5].map((i) => `<span style="--i:${i - 1}">${IMG('detalhe ' + i, 'fsc-a')}${IMG('outro detalhe ' + i, 'fsc-b')}</span>`).join('')}</div>
  </div>
</div>`,
    `
.pcb-feat-scene{padding:0;overflow:clip;color:#fff}
.pcb-feat-scene .fsc-wrap{height:400svh;view-timeline:--fsc block}
.pcb-feat-scene .fsc-stage{position:sticky;top:0;height:100svh;overflow:hidden}
.pcb-feat-scene .fsc-bg{position:absolute;inset:0}
.pcb-feat-scene .fsc-stage::before{content:"";position:absolute;inset:0 0 auto;height:40%;z-index:1;background:linear-gradient(rgba(0,0,0,.55),transparent)}
.pcb-feat-scene .fsc-say{position:absolute;z-index:2;top:48px;left:50%;translate:-50% 0;display:grid;gap:10px;text-align:center;font-size:19px}
.pcb-feat-scene .fsc-say h2{font:inherit}
.pcb-feat-scene .fsc-say li{opacity:.45}
.pcb-feat-scene .fsc-say li:first-child{opacity:1}
.pcb-feat-scene .fsc-pics span{position:absolute;inset:0;z-index:1;opacity:0}
.pcb-feat-scene .fsc-pics span:first-child{opacity:1}
.pcb-feat-scene .fsc-pics img{position:absolute;height:auto}
.pcb-feat-scene .fsc-a{left:12%;top:calc(34% + var(--i) * 3%);width:200px;aspect-ratio:4/5}
.pcb-feat-scene .fsc-b{right:12%;top:calc(52% - var(--i) * 3%);width:240px;aspect-ratio:3/2}
@supports (animation-timeline:view()){
  .pcb-feat-scene .fsc-say li,.pcb-feat-scene .fsc-pics span{animation:linear both;animation-timeline:--fsc}
  .pcb-feat-scene .fsc-say li{animation-name:pcb-fsc-lit}
  .pcb-feat-scene .fsc-pics span{animation-name:pcb-fsc-pic}
  ${[0, 1, 2, 3, 4].map((i) => `.pcb-feat-scene .fsc-say li:nth-child(${i + 1}),.pcb-feat-scene .fsc-pics span:nth-child(${i + 1}){animation-range:contain ${i * 20}% contain ${(i + 1) * 20}%}`).join('\n  ')}
}
@keyframes pcb-fsc-lit{0%,100%{opacity:.45}15%,85%{opacity:1}}
@keyframes pcb-fsc-pic{0%,100%{opacity:0;transform:translateY(24px)}20%,80%{opacity:1;transform:none}}
@media (max-width:640px){.pcb-feat-scene .fsc-stage::before{inset:auto 0 0;height:45%;background:linear-gradient(transparent,rgba(0,0,0,.6))}.pcb-feat-scene .fsc-say{top:auto;bottom:40px;left:20px;translate:none;text-align:left;font-size:17px}.pcb-feat-scene .fsc-b{display:none}.pcb-feat-scene .fsc-a{left:auto;right:16px;top:16px;width:44vw}}
@media (prefers-reduced-motion:reduce){.pcb-feat-scene .fsc-wrap{height:auto}.pcb-feat-scene .fsc-say li{opacity:1}}
`
  ),

  b(
    'feat-fragments',
    'features',
    'Células com pedaços da tela do produto',
    'features-staggered-fragment-cells',
    `
<h2 class="ffg-h pcb-d">Tudo à mão</h2>
<div class="ffg-grid">
  <div class="ffg-c"><div class="ffg-t"><h3>Agenda do dia</h3><p>Veja quem vem, a que horas e o que precisa preparar, numa lista só.</p></div><div class="ffg-ui ffg-list" data-ui><p><b>09:00</b>Ana Souza<i>Confirmado</i></p><p><b>10:30</b>Bruno Lima<i>Novo</i></p><p><b>14:00</b>Carla Dias<i>Confirmado</i></p><p><b>16:15</b>Davi Rocha<i>Aguardando</i></p></div></div>
  <div class="ffg-c"><div class="ffg-ui ffg-toggle" data-ui><p>Lembrete por WhatsApp<i class="on"></i></p><p>Lembrete por e-mail<i></i></p><p>Avisar 1 dia antes<i class="on"></i></p></div><div class="ffg-t"><h3>Lembretes automáticos</h3><p>Ligue o que quiser. O sistema avisa o cliente sozinho, sem você digitar nada.</p></div></div>
  <div class="ffg-c"><div class="ffg-t"><h3>Pagamento na hora</h3><p>Pix, cartão ou boleto. O dinheiro cai e a agenda já marca como pago.</p></div><div class="ffg-ui ffg-pay" data-ui><span>Total</span><strong>R$ 180,00</strong><button type="button">Pagar com Pix</button></div></div>
  <div class="ffg-c"><div class="ffg-ui ffg-chart" data-ui><i style="height:40%"></i><i style="height:62%"></i><i style="height:48%"></i><i style="height:80%"></i><i style="height:70%"></i><i style="height:94%"></i></div><div class="ffg-t"><h3>Relatório do mês</h3><p>Quanto entrou, quanto saiu e quem mais voltou, num gráfico que dá para entender.</p></div></div>
  <div class="ffg-c"><div class="ffg-t"><h3>Etiquetas por cor</h3><p>Organize clientes do seu jeito e filtre em um clique.</p></div><div class="ffg-ui ffg-tags" data-ui><span>VIP</span><span>Novo</span><span>Indicação</span><span>Retorno</span></div></div>
  <div class="ffg-c"><div class="ffg-ui ffg-search" data-ui><span>Buscar cliente…</span><p>Ana Souza</p><p>Ana Lúcia Prado</p></div><div class="ffg-t"><h3>Busca rápida</h3><p>Ache qualquer cliente ou conversa digitando duas letras.</p></div></div>
</div>`,
    `
.pcb-feat-fragments{padding-block:clamp(80px,14vh,150px)}
.pcb-feat-fragments .ffg-h{font-size:clamp(32px,3vw,40px);margin-bottom:56px}
.pcb-feat-fragments .ffg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.pcb-feat-fragments .ffg-c{height:440px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;background:var(--pcb-tone);border-radius:min(var(--pcb-radius),12px)}
.pcb-feat-fragments .ffg-t{padding:24px}
.pcb-feat-fragments .ffg-t h3{font-size:17px;font-weight:500;margin-bottom:6px}
.pcb-feat-fragments .ffg-t p{font-size:15px;color:var(--pcb-soft);max-width:34ch}
.pcb-feat-fragments .ffg-ui{font-family:system-ui,-apple-system,sans-serif;font-size:14px;background:#fff;color:#1a1a1a;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.pcb-feat-fragments .ffg-list{margin-left:24px;border-radius:10px 0 0 0;padding:6px 0}
.pcb-feat-fragments .ffg-list p{display:grid;grid-template-columns:56px 1fr auto;align-items:center;padding:12px 16px;border-top:1px solid #eee}
.pcb-feat-fragments .ffg-list p:first-child{border-top:0}
.pcb-feat-fragments .ffg-list i{font-style:normal;font-size:12px;padding:3px 8px;border-radius:99px;background:#eef6ee;color:#2d6a35}
.pcb-feat-fragments .ffg-toggle{margin-right:24px;border-radius:0 0 10px 0;padding:8px 0;width:85%}
.pcb-feat-fragments .ffg-toggle p{display:flex;justify-content:space-between;align-items:center;padding:12px 18px}
.pcb-feat-fragments .ffg-toggle i{width:40px;height:24px;border-radius:99px;background:#d8d8d8;position:relative}
.pcb-feat-fragments .ffg-toggle i::after{content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}
.pcb-feat-fragments .ffg-toggle i.on{background:var(--pcb-accent)}
.pcb-feat-fragments .ffg-toggle i.on::after{left:19px}
.pcb-feat-fragments .ffg-pay{align-self:center;width:240px;margin-bottom:-24px;padding:24px;border-radius:12px 12px 0 0;display:grid;gap:6px}
.pcb-feat-fragments .ffg-pay span{font-size:12px;color:#777}
.pcb-feat-fragments .ffg-pay strong{font-size:28px}
.pcb-feat-fragments .ffg-pay button{margin-top:10px;height:42px;border:0;border-radius:8px;background:#1a1a1a;color:#fff;font:inherit;font-weight:600}
.pcb-feat-fragments .ffg-chart{display:flex;align-items:flex-end;gap:10px;height:200px;margin-right:-10px;padding:20px 30px 0 20px;border-radius:0 0 0 10px}
.pcb-feat-fragments .ffg-chart i{flex:1;background:var(--pcb-accent);border-radius:4px 4px 0 0;opacity:.85}
.pcb-feat-fragments .ffg-chart i:last-child{opacity:1}
.pcb-feat-fragments .ffg-tags{display:flex;flex-wrap:wrap;gap:8px;padding:20px;margin-left:24px;border-radius:10px 0 0 0;width:110%}
.pcb-feat-fragments .ffg-tags span{padding:6px 12px;border-radius:99px;font-size:13px;background:#f1efe9}
.pcb-feat-fragments .ffg-tags span:first-child{background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-feat-fragments .ffg-search{margin:0 0 0 24px;border-radius:0 0 0 10px;padding:12px}
.pcb-feat-fragments .ffg-search span{display:block;padding:10px 12px;border:1px solid #ddd;border-radius:8px;color:#999}
.pcb-feat-fragments .ffg-search p{padding:10px 12px}
.pcb-feat-fragments .ffg-search p:first-of-type{background:#f4f2ee;border-radius:6px;margin-top:6px}
@media (max-width:760px){.pcb-feat-fragments .ffg-grid{grid-template-columns:1fr;gap:6px}.pcb-feat-fragments .ffg-c{height:auto;gap:8px}.pcb-feat-fragments .ffg-c>.ffg-ui{order:2}.pcb-feat-fragments .ffg-c:nth-child(odd)>.ffg-ui{margin:0 0 0 24px;border-radius:10px 0 0 0}.pcb-feat-fragments .ffg-c:nth-child(even)>.ffg-ui{margin:0 24px 0 0;border-radius:0 10px 0 0}.pcb-feat-fragments .ffg-pay{margin-bottom:0!important}}
`
  ),

  b(
    'feat-small-proof',
    'features',
    'Prova pequena ao lado do texto',
    'features-small-proof-beside-text',
    `
<div class="fsp-col">
  <h2 class="pcb-d">Os detalhes que importam</h2>
  <div class="fsp-m"><div class="fsp-p" data-ui><span class="fsp-chip">Pago · R$ 180,00</span></div><div class="fsp-t"><h3>Recibo automático</h3><p>Quando o cliente paga, o recibo sai sozinho.</p><p>Você não digita nada e ele recebe na hora.</p></div></div>
  <div class="fsp-m"><div class="fsp-p fsp-ph">${IMG('detalhe de perto')}</div><div class="fsp-t"><h3>Atendimento de perto</h3><p>Uma frase sobre esse diferencial.</p><p>Outra frase, com um detalhe concreto.</p></div></div>
  <div class="fsp-m"><div class="fsp-p" data-ui><span class="fsp-keys"><kbd>⌘</kbd><kbd>K</kbd></span><span class="pcb-soft">Buscar em tudo</span></div><div class="fsp-t"><h3>Atalho para tudo</h3><p>Duas teclas e você acha qualquer coisa.</p><p>Funciona em qualquer tela.</p></div></div>
  <div class="fsp-m"><div class="fsp-p fsp-tall" data-ui><span class="fsp-bar" style="--w:92%">Janeiro</span><span class="fsp-bar" style="--w:64%">Fevereiro</span><span class="fsp-bar" style="--w:78%">Março</span></div><div class="fsp-t"><h3>Números claros</h3><p>Barras simples, sem planilha.</p><p>Você bate o olho e entende o mês.</p></div></div>
</div>`,
    `
.pcb-feat-small-proof{padding-block:clamp(80px,14vh,150px)}
.pcb-feat-small-proof .fsp-col{margin-left:22%;max-width:640px}
.pcb-feat-small-proof h2{font-size:clamp(24px,2vw,28px);margin-bottom:64px}
.pcb-feat-small-proof .fsp-m{display:flex;gap:20px;align-items:flex-start}
.pcb-feat-small-proof .fsp-m+.fsp-m{margin-top:104px}
.pcb-feat-small-proof .fsp-p{width:360px;flex:none;min-height:120px;display:grid;place-items:center;gap:8px;padding:20px;border-radius:8px;background:var(--pcb-tone);overflow:hidden;font-family:system-ui,-apple-system,sans-serif;font-size:14px}
.pcb-feat-small-proof .fsp-ph{height:180px;padding:0}
.pcb-feat-small-proof .fsp-tall{min-height:200px;place-items:stretch;align-content:center}
.pcb-feat-small-proof .fsp-chip{padding:8px 14px;border-radius:99px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1);font-weight:600}
.pcb-feat-small-proof .fsp-chip::before{content:"●";color:#2e8b57;margin-right:8px}
.pcb-feat-small-proof .fsp-keys{display:flex;gap:6px}
.pcb-feat-small-proof kbd{display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:#fff;box-shadow:0 2px 0 #ccc;font:inherit;font-size:18px}
.pcb-feat-small-proof .fsp-bar{display:block;width:var(--w);padding:6px 10px;border-radius:4px;background:var(--pcb-accent);color:var(--pcb-accent-ink);font-size:13px}
.pcb-feat-small-proof .fsp-t{width:250px}
.pcb-feat-small-proof .fsp-t h3{font-size:18px;font-weight:500;margin-bottom:8px}
.pcb-feat-small-proof .fsp-t p{font-size:15px;color:var(--pcb-soft)}
.pcb-feat-small-proof .fsp-t p+p{margin-top:8px}
@media (max-width:900px){.pcb-feat-small-proof .fsp-col{margin-left:0}.pcb-feat-small-proof .fsp-m{flex-direction:column;gap:16px}.pcb-feat-small-proof .fsp-m+.fsp-m{margin-top:64px}.pcb-feat-small-proof .fsp-p{width:100%}.pcb-feat-small-proof .fsp-t{width:auto}.pcb-feat-small-proof .fsp-t h3{font-size:17px}}
`
  ),

  b(
    'feat-name-columns',
    'features',
    'Recursos em colunas de nomes',
    'features-one-size-name-columns',
    `
<h2 class="fnc-h pcb-d">Tudo incluso</h2>
<div class="fnc-grid">
  ${[
    ['Atendimento', ['Agenda online', 'Lembretes', 'Fila de espera', 'Confirmação', 'Remarcação', 'Histórico'], 'Tudo que acontece antes e depois de cada visita.'],
    ['Financeiro', ['Pix e cartão', 'Recibos', 'Comissões', 'Fluxo de caixa', 'Metas', 'Exportar'], 'O dinheiro organizado sem planilha.'],
    ['Equipe', ['Permissões', 'Escalas', 'Mensagens', 'Tarefas', 'Relatórios', 'Treinamento'], 'Cada pessoa vê só o que precisa.'],
  ]
    .map(
      ([g, items, sum]) =>
        `<div class="fnc-col"><p class="fnc-g">${g}</p><ul>${(items as string[]).map((t) => `<li tabindex="0">${t}<span>Uma linha que explica ${String(t).toLowerCase()}.</span></li>`).join('')}</ul><p class="fnc-sum">${sum}</p></div>`
    )
    .join('')}
</div>`,
    `
.pcb-feat-name-columns{padding-block:20vh}
.pcb-feat-name-columns .fnc-h{font-size:clamp(22px,2vw,28px);margin-bottom:96px}
.pcb-feat-name-columns .fnc-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr)}
.pcb-feat-name-columns .fnc-col{font-size:17px;line-height:1.25}
.pcb-feat-name-columns .fnc-g{margin-bottom:1.25em}
.pcb-feat-name-columns li{color:var(--pcb-soft);cursor:default;outline:none}
.pcb-feat-name-columns li span{position:absolute;left:75%;top:0;width:25%;opacity:0;pointer-events:none;color:var(--pcb-ink)}
.pcb-feat-name-columns li:hover,.pcb-feat-name-columns li:focus{color:var(--pcb-ink)}
.pcb-feat-name-columns li:hover span,.pcb-feat-name-columns li:focus span{opacity:1}
.pcb-feat-name-columns .fnc-sum{display:none}
@media (max-width:760px){.pcb-feat-name-columns .fnc-h{font-size:24px;margin-bottom:48px}.pcb-feat-name-columns .fnc-grid{grid-template-columns:1fr;gap:40px}.pcb-feat-name-columns .fnc-col{font-size:18px;line-height:1.4}.pcb-feat-name-columns li span{display:none}.pcb-feat-name-columns .fnc-sum{display:block;margin-top:12px;color:var(--pcb-soft)}}
`
  ),

  b(
    'feat-specimens',
    'features',
    'Objetos sobre blocos coloridos',
    'features-specimens-on-colour-tiles',
    `
<div class="fsm-grid">
  <div class="fsm-copy"><h2 class="pcb-d">Cada peça tem um porquê</h2><p>Uma frase de até 30 caracteres por linha sobre o conjunto.</p></div>
  <div class="fsm-tiles">
    ${['Peça um', 'Peça dois', 'Peça três', 'Peça quatro', 'Peça cinco']
      .map((n, i) => `<figure class="fsm-f${i === 1 ? ' fsm-wide' : ''}"><div class="fsm-t">${IMG('objeto em fundo branco')}</div><figcaption><b>${n}</b><span>Um fato real sobre ela</span></figcaption></figure>`)
      .join('')}
  </div>
</div>`,
    `
.pcb-feat-specimens{padding-block:clamp(80px,14vh,150px)}
.pcb-feat-specimens .fsm-grid{display:grid;grid-template-columns:3fr 9fr;gap:24px;align-items:start}
.pcb-feat-specimens .fsm-copy h2{font-size:clamp(32px,3.4vw,52px);line-height:1;letter-spacing:-.02em}
.pcb-feat-specimens .fsm-copy p{margin-top:16px;max-width:30ch;font-size:17px}
.pcb-feat-specimens .fsm-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.pcb-feat-specimens .fsm-wide{grid-column:span 2}
.pcb-feat-specimens .fsm-t{aspect-ratio:4/5;display:grid;place-items:center;background:var(--pcb-accent-soft)}
.pcb-feat-specimens .fsm-wide .fsm-t{aspect-ratio:8/5}
.pcb-feat-specimens .fsm-f:nth-child(3n+2) .fsm-t{background:var(--pcb-tone2)}
.pcb-feat-specimens .fsm-f:nth-child(3n) .fsm-t{background:color-mix(in srgb,var(--pcb-accent) 40%,var(--pcb-bg))}
.pcb-feat-specimens .fsm-f{min-width:0;margin:0}
.pcb-feat-specimens .fsm-t img{width:56%;height:auto;aspect-ratio:1;mix-blend-mode:multiply}
.pcb-feat-specimens .fsm-wide .fsm-t img{width:28%}
.pcb-feat-specimens figcaption{display:grid;margin-top:10px}
.pcb-feat-specimens figcaption b{font-size:20px;font-weight:500}
.pcb-feat-specimens figcaption span{font-size:16px;color:var(--pcb-soft)}
@media (max-width:760px){.pcb-feat-specimens .fsm-grid{grid-template-columns:1fr}.pcb-feat-specimens .fsm-tiles{grid-template-columns:1fr 1fr;gap:8px}.pcb-feat-specimens .fsm-wide{order:-1}.pcb-feat-specimens figcaption b{font-size:17px}.pcb-feat-specimens figcaption span{font-size:15px}}
`
  ),

  b(
    'feat-fields',
    'features',
    'Benefícios em campos de cor inteiros',
    'features-statements-on-colour-fields',
    `
${['Pronto em minutos', 'Sem letra miúda', 'Gente de verdade', 'Seu jeito']
  .map((t, i) => `<div class="ffd-f"><p class="ffd-p">Três linhas que explicam este benefício em linguagem simples, sem jargão nenhum.</p>${i === 0 ? `<h2 class="ffd-t pcb-d">${t}</h2>` : `<h3 class="ffd-t pcb-d">${t}</h3>`}</div>`)
  .join('')}`,
    `
.pcb-feat-fields{padding:0}
.pcb-feat-fields .ffd-f{position:relative;height:76svh;min-height:480px;padding:28px}
.pcb-feat-fields .ffd-f:nth-child(1){background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-feat-fields .ffd-f:nth-child(2){background:var(--pcb-ink);color:var(--pcb-bg)}
.pcb-feat-fields .ffd-f:nth-child(3){background:var(--pcb-tone2)}
.pcb-feat-fields .ffd-f:nth-child(4){background:var(--pcb-deep);color:#fff}
.pcb-feat-fields .ffd-p{position:absolute;top:56px;left:58%;max-width:30ch;font-size:18px}
.pcb-feat-fields .ffd-t{position:absolute;left:28px;bottom:28px;max-width:9em;font-size:clamp(56px,9vw,150px);line-height:.9;letter-spacing:-.04em;font-weight:800}
.pcb-feat-fields .ffd-f:nth-child(even) .ffd-p{left:8.3%}
.pcb-feat-fields .ffd-f:nth-child(even) .ffd-t{left:auto;right:28px;text-align:right}
@media (max-width:640px){.pcb-feat-fields .ffd-f{height:64svh;min-height:400px}.pcb-feat-fields .ffd-p,.pcb-feat-fields .ffd-f:nth-child(even) .ffd-p{left:20px;top:28px;max-width:80%;font-size:16px}.pcb-feat-fields .ffd-f:nth-child(even) .ffd-p{left:auto;right:20px;text-align:right}.pcb-feat-fields .ffd-t,.pcb-feat-fields .ffd-f:nth-child(even) .ffd-t{left:20px;right:auto;text-align:left;font-size:13vw}}
`
  ),

  b(
    'feat-picture-words',
    'features',
    'Parágrafo com fotinhas no meio das palavras',
    'features-paragraph-with-picture-words',
    `
<h2 style="${SR}">O que você ganha</h2>
<p class="fpw-p pcb-d">Sua agenda ${IMG('agenda', 'fpw-s')} se organiza sozinha. Os clientes recebem lembretes ${IMG('celular', 'fpw-s')} sem você digitar nada. O pagamento ${IMG('maquininha', 'fpw-s')} cai na hora, e no fim do mês o relatório ${IMG('gráfico', 'fpw-s')} mostra o que deu certo.</p>
<div class="fpw-foot"><p>Uma frase de apoio que fecha a ideia e leva para o próximo passo.</p><a class="pcb-btn" href="#comecar">{{cta}}</a></div>`,
    `
.pcb-feat-picture-words{padding-block:clamp(96px,16vh,160px)}
.pcb-feat-picture-words .fpw-p{max-width:92%;font-size:clamp(30px,3.6vw,60px);line-height:1.18;font-weight:500;letter-spacing:-.02em}
.pcb-feat-picture-words .fpw-s{display:inline-block;width:1.9em;height:1em;vertical-align:-.12em;border-radius:.18em}
.pcb-feat-picture-words .fpw-foot{margin:72px 0 0 50%;display:grid;gap:20px;justify-items:start}
.pcb-feat-picture-words .fpw-foot p{font-size:18px;max-width:36ch}
@media (max-width:640px){.pcb-feat-picture-words .fpw-p{max-width:none;font-size:7vw;line-height:1.22}.pcb-feat-picture-words .fpw-s{width:1.5em}.pcb-feat-picture-words .fpw-foot{margin-left:0}}
`
  ),

  b(
    'feat-shape-points',
    'features',
    'Foto em forma grande e muitos pontos pequenos',
    'features-shape-marked-small-points',
    `
<div class="fsh2-grid">
  <div class="fsh2-shape">${IMG('foto principal')}</div>
  <div class="fsh2-right">
    <h2 class="pcb-d">E mais um monte de coisa</h2>
    <ul class="fsh2-pts">${['Backup diário', 'Modo escuro', 'Vários idiomas', 'Acesso offline', 'Exportar PDF', 'Assinatura digital', 'Notas internas', 'Arquivos anexos', 'Histórico completo']
      .map((t) => `<li><b><i></i>${t}</b><span>Duas linhas curtas explicando este ponto para quem nunca usou.</span></li>`)
      .join('')}</ul>
  </div>
</div>`,
    `
.pcb-feat-shape-points{padding-block:clamp(80px,12vh,120px)}
.pcb-feat-shape-points .fsh2-grid{display:grid;grid-template-columns:5fr 1fr 6fr;align-items:center}
.pcb-feat-shape-points .fsh2-shape{height:78svh;margin-left:calc(-12% - clamp(20px,4vw,48px));border-radius:999px 999px 0 0;overflow:hidden}
.pcb-feat-shape-points .fsh2-right{grid-column:3}
.pcb-feat-shape-points h2{font-size:clamp(32px,3.2vw,48px);line-height:1;letter-spacing:-.02em;margin-bottom:56px}
.pcb-feat-shape-points .fsh2-pts{display:grid;grid-template-columns:repeat(3,1fr);gap:44px 40px}
.pcb-feat-shape-points .fsh2-pts b{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:500}
.pcb-feat-shape-points .fsh2-pts i{width:.7em;height:.7em;border-radius:99px 99px 0 0;background:var(--pcb-accent);flex:none}
.pcb-feat-shape-points .fsh2-pts li:nth-child(3n+2) i{background:var(--pcb-ink)}
.pcb-feat-shape-points .fsh2-pts li:nth-child(3n) i{background:var(--pcb-deep)}
.pcb-feat-shape-points .fsh2-pts span{display:block;margin-top:6px;font-size:15px;color:var(--pcb-soft)}
@media (max-width:760px){.pcb-feat-shape-points .fsh2-grid{grid-template-columns:1fr;gap:40px}.pcb-feat-shape-points .fsh2-right{grid-column:1}.pcb-feat-shape-points .fsh2-shape{width:82vw;height:60svh}.pcb-feat-shape-points h2{font-size:30px;margin-bottom:32px}.pcb-feat-shape-points .fsh2-pts{grid-template-columns:1fr;gap:28px;padding-left:1.2em}.pcb-feat-shape-points .fsh2-pts b{margin-left:-1.2em}}
`
  ),

  b(
    'feat-commands',
    'features',
    'Recursos como menu de comandos gigante',
    'features-giant-command-list',
    `
<div class="fcm-ui" data-ui>
  <label class="fcm-in"><h2 style="${SR}">Buscar um recurso</h2><input type="search" placeholder="Buscar um recurso" aria-label="Buscar um recurso"></label>
  <ul class="fcm-rows">
    ${[
      ['Nova agenda', 'N'],
      ['Cobrar cliente', 'P'],
      ['Enviar lembrete', 'L'],
      ['Ver relatório', 'R'],
      ['Convidar equipe', 'E'],
      ['Exportar dados', 'X'],
    ]
      .map(([t, k]) => `<li tabindex="0"><span class="pcb-d">${t}</span><kbd>⌘</kbd><kbd>${k}</kbd><small>Uma frase sobre o que este recurso faz por você.</small></li>`)
      .join('')}
  </ul>
</div>`,
    `
.pcb-feat-commands{padding-block:clamp(80px,14vh,150px)}
.pcb-feat-commands .fcm-in input{width:83%;height:1.9em;padding:0 .5em;border:0;border-radius:min(var(--pcb-radius),10px);background:var(--pcb-tone);color:var(--pcb-ink);font:inherit;font-size:clamp(28px,3vw,44px)}
.pcb-feat-commands .fcm-in input::placeholder{color:var(--pcb-soft)}
.pcb-feat-commands .fcm-rows{margin-top:24px}
.pcb-feat-commands li{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:8px;padding:0 .25em;font-size:clamp(36px,4.6vw,76px);line-height:1.1;cursor:default;outline:none}
.pcb-feat-commands li span{font-weight:600;letter-spacing:-.02em}
.pcb-feat-commands kbd{display:grid;place-items:center;width:1em;height:1em;border-radius:.14em;background:var(--pcb-tone2);font:inherit;font-size:.5em}
.pcb-feat-commands li small{grid-column:1/-1;display:none;padding:0 0 .6em;font-size:17px;line-height:1.4}
.pcb-feat-commands li:hover,.pcb-feat-commands li:focus,.pcb-feat-commands .fcm-rows:not(:hover):not(:focus-within) li:first-child{background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-feat-commands li:hover small,.pcb-feat-commands li:focus small,.pcb-feat-commands .fcm-rows:not(:hover):not(:focus-within) li:first-child small{display:block}
.pcb-feat-commands li:hover kbd,.pcb-feat-commands li:focus kbd,.pcb-feat-commands .fcm-rows:not(:hover):not(:focus-within) li:first-child kbd{background:color-mix(in srgb,var(--pcb-accent-ink) 22%,transparent)}
@media (max-width:640px){.pcb-feat-commands .fcm-in input{width:100%;height:56px;font-size:20px}.pcb-feat-commands li{font-size:8.5vw;grid-template-columns:1fr}.pcb-feat-commands kbd{display:none}}
`
  ),

  b(
    'feat-switches',
    'features',
    'Frases com chave liga-desliga',
    'features-sentences-with-switches',
    `
${[
  ['Avisar o cliente um dia antes', 'Faltas caem em média 40%.', true],
  ['Cobrar no Pix na hora', 'O dinheiro cai em segundos.', false],
  ['Mandar recibo sozinho', 'Zero minutos digitando recibo.', true],
  ['Lembrar quem sumiu há 60 dias', 'Em média 1 em 5 volta.', false],
]
  .map(
    ([t, c, on], i) =>
      `<label class="fsw-b"><span class="fsw-t">${i === 0 ? `<h2 class="pcb-d">${t}</h2>` : `<span class="pcb-d">${t}</span>`}<small>${c}</small></span><input type="checkbox" role="switch"${on ? ' checked' : ''}><i data-ui></i></label>`
  )
  .join('')}`,
    `
.pcb-feat-switches{padding:0}
.pcb-feat-switches .fsw-b{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:20vh;padding:20px clamp(20px,4vw,48px);cursor:pointer;transition:background .25s}
.pcb-feat-switches .fsw-t{display:grid;gap:6px}
.pcb-feat-switches .fsw-t h2,.pcb-feat-switches .fsw-t>span{font-size:clamp(28px,3.6vw,60px);line-height:1.05;letter-spacing:-.02em;font-weight:500;color:var(--pcb-soft);transition:color .25s}
.pcb-feat-switches small{display:none;font-size:17px}
.pcb-feat-switches input{${SR}}
.pcb-feat-switches i{position:relative;flex:none;width:2em;height:1.1em;border-radius:99px;background:var(--pcb-tone2);font-size:clamp(28px,3.6vw,60px);transition:background .25s}
.pcb-feat-switches i::after{content:"";position:absolute;left:.1em;top:.1em;width:.9em;height:.9em;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:left .25s}
.pcb-feat-switches .fsw-b:has(input:checked) i{background:var(--pcb-ink)}
.pcb-feat-switches .fsw-b:has(input:checked) i::after{left:1em}
.pcb-feat-switches .fsw-b:has(input:focus-visible) i{outline:3px solid var(--pcb-ink);outline-offset:3px}
.pcb-feat-switches .fsw-b:has(input:checked) .fsw-t>*:first-child{color:inherit}
.pcb-feat-switches .fsw-b:has(input:checked) small{display:block}
.pcb-feat-switches .fsw-b:nth-child(1):has(input:checked){background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-feat-switches .fsw-b:nth-child(2):has(input:checked){background:var(--pcb-tone2)}
.pcb-feat-switches .fsw-b:nth-child(3):has(input:checked){background:var(--pcb-accent-soft)}
.pcb-feat-switches .fsw-b:nth-child(4):has(input:checked){background:var(--pcb-deep);color:#fff}
@media (max-width:640px){.pcb-feat-switches .fsw-b{min-height:132px}.pcb-feat-switches .fsw-t{max-width:76%}.pcb-feat-switches .fsw-t h2,.pcb-feat-switches .fsw-t>span{font-size:6.4vw}.pcb-feat-switches i{font-size:28px}.pcb-feat-switches small{font-size:15px}}
`
  ),

  b(
    'feat-panel-notes',
    'features',
    'Painel do produto com notas nas margens',
    'features-panel-with-margin-notes',
    `
<div class="fpm-wrap">
  <h2 class="fpm-h pcb-d">Cada botão explicado</h2>
  <div class="fpm-panel" data-ui>
    <div class="fpm-c fpm-c1"><b>Novo agendamento</b><span>Cliente</span><p class="fpm-f">Ana Souza</p></div>
    <div class="fpm-c fpm-c2"><span>Serviço</span><p class="fpm-f">Corte + escova · 1h</p></div>
    <div class="fpm-c fpm-c3"><span>Data e hora</span><div class="fpm-days"><i>Seg</i><i class="on">Ter</i><i>Qua</i><i>Qui</i></div><div class="fpm-days"><i>09:00</i><i class="on">10:30</i><i>14:00</i></div></div>
    <div class="fpm-c fpm-c4"><span>Lembrete</span><p class="fpm-sw">WhatsApp 1 dia antes <i></i></p></div>
    <div class="fpm-c fpm-c5"><span>Pagamento</span><p class="fpm-f">Pix na hora · R$ 120</p></div>
    <div class="fpm-c fpm-c6"><button type="button">Confirmar</button></div>
  </div>
  ${[
    ['Cliente', 'Comece a digitar e o nome aparece. Cadastro novo em um toque.', 'l', 12],
    ['Data e hora', 'Só aparecem horários livres. Nada de marcar duas pessoas juntas.', 'l', 40],
    ['Pagamento', 'Escolha cobrar antes ou na hora. O recibo sai sozinho.', 'l', 70],
    ['Serviço', 'Cada serviço já sabe quanto tempo leva e quanto custa.', 'r', 24],
    ['Lembrete', 'O cliente recebe aviso no WhatsApp. Você não faz nada.', 'r', 56],
    ['Confirmar', 'Um clique e pronto: agenda, lembrete e cobrança feitos.', 'r', 86],
  ]
    .map(([t, d, s, y], i) => `<p class="fpm-n fpm-n${s} fpm-k${i + 1}" style="top:${y}%" tabindex="0"><b>${t}</b><span>${d}</span></p>`)
    .join('')}
</div>`,
    `
.pcb-feat-panel-notes{padding-block:clamp(80px,14vh,150px)}
.pcb-feat-panel-notes .fpm-wrap{position:relative;display:grid;grid-template-columns:4fr 4fr 4fr;align-items:start}
.pcb-feat-panel-notes .fpm-h{grid-column:1;grid-row:1;text-align:right;padding-right:32px;font-size:clamp(28px,2.6vw,40px);line-height:1.05}
.pcb-feat-panel-notes .fpm-panel{grid-column:2;grid-row:1;justify-self:center;width:380px;min-height:680px;display:flex;flex-direction:column;gap:22px;padding:24px;border-radius:14px;background:#fff;color:#1a1a1a;box-shadow:0 1px 3px rgba(0,0,0,.1),0 16px 40px rgba(0,0,0,.08);font-family:system-ui,-apple-system,sans-serif;font-size:14px}
.pcb-feat-panel-notes .fpm-c{display:grid;gap:8px;transition:opacity .2s}
.pcb-feat-panel-notes .fpm-c>b{font-size:18px;margin-bottom:8px}
.pcb-feat-panel-notes .fpm-c>span{font-size:12px;color:#777}
.pcb-feat-panel-notes .fpm-f{padding:10px 12px;border:1px solid #ddd;border-radius:8px}
.pcb-feat-panel-notes .fpm-days{display:flex;gap:6px}
.pcb-feat-panel-notes .fpm-days i{flex:1;padding:8px 0;text-align:center;border-radius:8px;background:#f2f1ee;font-style:normal}
.pcb-feat-panel-notes .fpm-days i.on{background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-feat-panel-notes .fpm-sw{display:flex;justify-content:space-between;align-items:center}
.pcb-feat-panel-notes .fpm-sw i{width:40px;height:24px;border-radius:99px;background:#1a1a1a;position:relative}
.pcb-feat-panel-notes .fpm-sw i::after{content:"";position:absolute;right:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff}
.pcb-feat-panel-notes .fpm-c6{margin-top:auto}
.pcb-feat-panel-notes .fpm-c6 button{width:100%;height:46px;border:0;border-radius:8px;background:#1a1a1a;color:#fff;font:inherit;font-weight:600}
.pcb-feat-panel-notes .fpm-n{position:absolute;width:24ch;display:grid;gap:4px;outline:none;cursor:default}
.pcb-feat-panel-notes .fpm-nl{right:calc(66.6% + 32px);text-align:right}
.pcb-feat-panel-notes .fpm-nr{left:calc(66.6% + 32px)}
.pcb-feat-panel-notes .fpm-n b{font-size:18px;font-weight:500}
.pcb-feat-panel-notes .fpm-n span{font-size:15px;color:var(--pcb-soft)}
.pcb-feat-panel-notes .fpm-n:hover b,.pcb-feat-panel-notes .fpm-n:focus b{color:var(--pcb-accent)}
${[
  [1, 1],
  [2, 3],
  [3, 5],
  [4, 2],
  [5, 4],
  [6, 6],
]
  .map(([n, c]) => `.pcb-feat-panel-notes .fpm-wrap:has(.fpm-k${n}:is(:hover,:focus)) .fpm-c:not(.fpm-c${c}){opacity:.3}`)
  .join('\n')}
@media (max-width:900px){.pcb-feat-panel-notes .fpm-wrap{display:flex;flex-direction:column;gap:24px}.pcb-feat-panel-notes .fpm-h{text-align:left;padding:0;font-size:26px}.pcb-feat-panel-notes .fpm-panel{width:min(100%,380px);min-height:0}.pcb-feat-panel-notes .fpm-n{position:static;width:auto;text-align:left!important}.pcb-feat-panel-notes .fpm-n b{font-size:17px}}
`
  ),

  b(
    'feat-configure',
    'features',
    'Resultado fixo que muda com os controles',
    'features-fixed-output-controls-in-text',
    `
<div class="fcf-grid">
  <div class="fcf-stage"><div class="fcf-card" data-ui><p class="fcf-tag">Lembrete</p><p class="fcf-msg">Oi, Ana! Seu horário é <b class="fcf-when"><span>amanhã</span><span>hoje</span></b> às 10:30.</p><p class="fcf-pay">Valor: R$ 120 · <u>Pagar com Pix</u></p><p class="fcf-sig">— {{brand}}</p></div></div>
  <div class="fcf-col">
    <h2 class="pcb-d">Monte o seu lembrete</h2>
    <div class="fcf-b"><p class="fcf-s pcb-d">Escolha quando avisar.</p><p>Um dia antes funciona melhor para consultas; no mesmo dia, para serviços rápidos.</p><div class="fcf-seg" role="radiogroup" aria-label="Quando avisar"><label><input type="radio" name="fcfw-{{uid}}" checked><span>1 dia antes</span></label><label><input type="radio" name="fcfw-{{uid}}"><span>No dia</span></label></div></div>
    <div class="fcf-b"><p class="fcf-s pcb-d">Mande o link de pagamento junto.</p><p>Quem paga antes quase nunca falta. O link vai no mesmo recado.</p><label class="fcf-sw"><input type="checkbox" checked role="switch"><i></i><span>Incluir pagamento</span></label></div>
    <div class="fcf-b"><p class="fcf-s pcb-d">Escolha a cor da sua marca.</p><p>O recado sai com a sua cara, não com a nossa.</p><div class="fcf-seg fcf-col3" role="radiogroup" aria-label="Cor"><label><input type="radio" name="fcfc-{{uid}}" checked><span>Destaque</span></label><label><input type="radio" name="fcfc-{{uid}}"><span>Escuro</span></label><label><input type="radio" name="fcfc-{{uid}}"><span>Claro</span></label></div></div>
  </div>
</div>`,
    `
.pcb-feat-configure{overflow:clip;padding:0}
.pcb-feat-configure .fcf-grid{display:grid;grid-template-columns:6fr 1fr 5fr}
.pcb-feat-configure .fcf-stage{position:sticky;top:0;height:100svh;display:grid;place-items:center;background:var(--pcb-tone)}
.pcb-feat-configure .fcf-card{width:min(420px,90%);padding:24px;border-radius:16px;background:var(--pcb-accent);color:var(--pcb-accent-ink);font-family:system-ui,-apple-system,sans-serif;display:grid;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,.15);transition:background .25s,color .25s}
.pcb-feat-configure .fcf-tag{font-size:12px;opacity:.75;text-transform:uppercase;letter-spacing:.08em}
.pcb-feat-configure .fcf-msg{font-size:20px;line-height:1.35}
.pcb-feat-configure .fcf-when span+span{display:none}
.pcb-feat-configure .fcf-pay{font-size:15px}
.pcb-feat-configure .fcf-sig{font-size:14px;opacity:.75}
.pcb-feat-configure .fcf-col{grid-column:3;padding:72px clamp(20px,4vw,48px) 30vh 0;max-width:44ch;box-sizing:content-box}
.pcb-feat-configure h2{font-size:clamp(34px,3vw,44px);line-height:1.05}
.pcb-feat-configure .fcf-b{margin-top:40vh;display:grid;gap:14px}
.pcb-feat-configure .fcf-b:first-of-type{margin-top:20vh}
.pcb-feat-configure .fcf-s{font-size:clamp(24px,2.2vw,32px);line-height:1.15}
.pcb-feat-configure .fcf-b>p:not(.fcf-s){font-size:17px;color:var(--pcb-soft)}
.pcb-feat-configure .fcf-seg{display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:10px;background:var(--pcb-tone2);font-size:15px}
.pcb-feat-configure .fcf-col3{grid-template-columns:repeat(3,1fr)}
.pcb-feat-configure .fcf-seg label{display:grid;place-items:center;min-height:44px;border-radius:8px;cursor:pointer}
.pcb-feat-configure input{${SR}}
.pcb-feat-configure .fcf-seg label:has(input:checked){background:var(--pcb-bg);box-shadow:0 1px 3px rgba(0,0,0,.12);font-weight:600}
.pcb-feat-configure label:has(input:focus-visible){outline:2px solid var(--pcb-accent);outline-offset:2px}
.pcb-feat-configure .fcf-sw{display:flex;align-items:center;gap:12px;min-height:44px;cursor:pointer;font-size:16px}
.pcb-feat-configure .fcf-sw i{position:relative;width:44px;height:26px;border-radius:99px;background:var(--pcb-tone2);transition:background .2s}
.pcb-feat-configure .fcf-sw i::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:left .2s}
.pcb-feat-configure .fcf-sw:has(input:checked) i{background:var(--pcb-ink)}
.pcb-feat-configure .fcf-sw:has(input:checked) i::after{left:21px}
.pcb-feat-configure .fcf-grid:has(.fcf-b:nth-of-type(1) label:nth-child(2) input:checked) .fcf-when span:first-child{display:none}
.pcb-feat-configure .fcf-grid:has(.fcf-b:nth-of-type(1) label:nth-child(2) input:checked) .fcf-when span+span{display:inline}
.pcb-feat-configure .fcf-grid:has(.fcf-sw input:not(:checked)) .fcf-pay{display:none}
.pcb-feat-configure .fcf-grid:has(.fcf-col3 label:nth-child(2) input:checked) .fcf-card{background:#1a1a1a;color:#fff}
.pcb-feat-configure .fcf-grid:has(.fcf-col3 label:nth-child(3) input:checked) .fcf-card{background:#fff;color:#1a1a1a}
@media (max-width:760px){.pcb-feat-configure .fcf-grid{display:block}.pcb-feat-configure .fcf-stage{z-index:2;height:42svh}.pcb-feat-configure .fcf-card{transform:scale(.85)}.pcb-feat-configure .fcf-col{padding:40px 20px 15vh;max-width:none}.pcb-feat-configure .fcf-b,.pcb-feat-configure .fcf-b:first-of-type{margin-top:72px}.pcb-feat-configure .fcf-s{font-size:22px}.pcb-feat-configure .fcf-b>p:not(.fcf-s){font-size:16px}}
`
  ),

  b(
    'feat-closeups',
    'features',
    'Detalhes ampliados num quadro',
    'features-close-ups-on-a-board',
    `
<div class="fcu-board">
  <div class="fcu-t fcu-h"><h2 class="pcb-d">De perto, cada detalhe</h2></div>
  <div class="fcu-t fcu-a"><div class="fcu-el" data-ui style="font-size:340%"><i class="fcu-sw"></i></div><p><b>Lembretes</b><span>Liga e esquece.</span></p></div>
  <div class="fcu-t fcu-b"><div class="fcu-el" data-ui style="font-size:300%"><kbd>⌘</kbd><kbd>K</kbd></div><p><b>Atalhos</b><span>Tudo a duas teclas.</span></p></div>
  <div class="fcu-t fcu-c"><div class="fcu-el" data-ui style="font-size:360%"><span class="fcu-st">Pago</span></div><p><b>Status claro</b><span>Bate o olho e sabe.</span></p></div>
  <div class="fcu-t fcu-d"><div class="fcu-el" data-ui style="font-size:400%"><strong>98%</strong></div><p><b>Presença</b><span>Faltas lá embaixo.</span></p></div>
  <div class="fcu-t fcu-e"><div class="fcu-el" data-ui style="font-size:320%"><span class="fcu-track"><i></i></span></div><p><b>Ajuste fino</b><span>Do seu jeito.</span></p></div>
  <div class="fcu-t fcu-f"><div class="fcu-el" data-ui style="font-size:300%"><span class="fcu-av"><i>AS</i><i>BL</i><i>CD</i></span></div><p><b>Equipe junta</b><span>Todo mundo vê.</span></p></div>
  <div class="fcu-t fcu-g"><div class="fcu-el" data-ui style="font-size:300%"><span class="fcu-st fcu-st2">Novo</span></div><p><b>Etiquetas</b><span>Organize por cor.</span></p></div>
</div>`,
    `
.pcb-feat-closeups{padding:10px}
.pcb-feat-closeups .fcu-board{display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:104px;gap:8px}
.pcb-feat-closeups .fcu-t{position:relative;overflow:hidden;border-radius:var(--pcb-radius);background:var(--pcb-tone)}
.pcb-feat-closeups .fcu-t>p{position:absolute;left:20px;bottom:20px;display:grid;z-index:1}
.pcb-feat-closeups .fcu-t>p b{font-size:18px;font-weight:500}
.pcb-feat-closeups .fcu-t>p span{font-size:15px;opacity:.75}
.pcb-feat-closeups .fcu-el{position:absolute;right:-.3em;top:-.2em;display:flex;gap:.2em;font-family:system-ui,-apple-system,sans-serif;line-height:1}
.pcb-feat-closeups .fcu-h{grid-column:span 6;grid-row:span 2;padding:24px;background:var(--pcb-bg)}
.pcb-feat-closeups .fcu-h h2{font-size:clamp(36px,4vw,60px);line-height:1;letter-spacing:-.03em;max-width:12ch}
.pcb-feat-closeups .fcu-a{grid-column:span 6;grid-row:span 4;background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-feat-closeups .fcu-b{grid-column:span 3;grid-row:span 2}
.pcb-feat-closeups .fcu-c{grid-column:span 3;grid-row:span 4;background:var(--pcb-ink);color:var(--pcb-bg)}
.pcb-feat-closeups .fcu-d{grid-column:span 3;grid-row:span 4;background:var(--pcb-tone2)}
.pcb-feat-closeups .fcu-e{grid-column:span 6;grid-row:span 2;background:var(--pcb-accent-soft)}
.pcb-feat-closeups .fcu-f{grid-column:span 3;grid-row:span 2;background:var(--pcb-deep);color:#fff}
.pcb-feat-closeups .fcu-g{grid-column:span 9;grid-row:span 2}
.pcb-feat-closeups .fcu-sw{display:block;width:2em;height:1.1em;border-radius:99px;background:var(--pcb-ink);position:relative}
.pcb-feat-closeups .fcu-sw::after{content:"";position:absolute;right:.1em;top:.1em;width:.9em;height:.9em;border-radius:50%;background:#fff}
.pcb-feat-closeups kbd{display:grid;place-items:center;width:1.2em;height:1.2em;border-radius:.2em;background:#fff;color:#1a1a1a;box-shadow:0 .06em 0 #bbb;font:inherit;font-size:.8em}
.pcb-feat-closeups .fcu-st{padding:.15em .45em;border-radius:.3em;background:#2e8b57;color:#fff;font-weight:600;font-size:.6em}
.pcb-feat-closeups .fcu-st2{background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-feat-closeups .fcu-d strong{font-weight:700;letter-spacing:-.04em}
.pcb-feat-closeups .fcu-track{display:block;width:4em;height:.16em;margin-top:.6em;border-radius:99px;background:color-mix(in srgb,currentColor 25%,transparent);position:relative}
.pcb-feat-closeups .fcu-track i{position:absolute;left:55%;top:50%;width:.5em;height:.5em;translate:-50% -50%;border-radius:50%;background:var(--pcb-ink)}
.pcb-feat-closeups .fcu-av{display:flex}
.pcb-feat-closeups .fcu-av i{display:grid;place-items:center;width:1.2em;height:1.2em;margin-left:-.3em;border-radius:50%;border:.06em solid var(--pcb-deep);background:#f4f1ea;color:#1a1a1a;font-style:normal;font-size:.5em;font-weight:600}
@media (max-width:760px){.pcb-feat-closeups{padding:6px}.pcb-feat-closeups .fcu-board{grid-template-columns:1fr 1fr;grid-auto-rows:28vw;gap:6px}.pcb-feat-closeups .fcu-t{grid-column:span 1!important;grid-row:span 2!important}.pcb-feat-closeups .fcu-h,.pcb-feat-closeups .fcu-a,.pcb-feat-closeups .fcu-g{grid-column:1/-1!important}.pcb-feat-closeups .fcu-a{grid-row:span 3!important}.pcb-feat-closeups .fcu-h h2{font-size:9vw}.pcb-feat-closeups .fcu-t>p b{font-size:16px}.pcb-feat-closeups .fcu-t>p span{font-size:14px}}
`
  ),

  b(
    'feat-fan',
    'features',
    'Quatro cartas abertas em leque',
    'features-four-cards-dealt-into-a-fan',
    `
<div class="ffn-wrap">
  <div class="ffn-stage">
    <div class="ffn-copy"><h2 class="pcb-d">Nossas quatro regras</h2><p>Uma frase sobre por que essas regras existem.</p></div>
    <div class="ffn-row">${['Clareza', 'Prazo', 'Cuidado', 'Verdade']
      .map((t, i) => `<article class="ffn-c" style="--i:${i}"><h3 class="pcb-d">${t}</h3>${IMG('imagem ' + (i + 1))}<p>Uma frase sobre esta regra e o que ela muda para o cliente.</p></article>`)
      .join('')}</div>
  </div>
</div>`,
    `
.pcb-feat-fan{padding:0;overflow:clip;background:#121212;color:#f2f0ec}
.pcb-feat-fan .ffn-wrap{height:300svh;view-timeline:--ffn block}
.pcb-feat-fan .ffn-stage{position:sticky;top:0;height:100svh;overflow:hidden}
.pcb-feat-fan .ffn-copy{position:absolute;top:32px;left:32px;max-width:40ch}
.pcb-feat-fan .ffn-copy h2{font-size:clamp(40px,4vw,60px);line-height:1;letter-spacing:-.03em}
.pcb-feat-fan .ffn-copy p{margin-top:12px;font-size:17px;opacity:.8}
.pcb-feat-fan .ffn-row{position:absolute;left:50%;top:56%;width:1090px;height:400px;translate:-50% -50%}
.pcb-feat-fan .ffn-c{position:absolute;top:0;left:calc(var(--i) * 250px);width:340px;height:400px;padding:28px;border-radius:20px;display:flex;flex-direction:column;gap:16px;rotate:calc((var(--i) - 1.5) * 2.4deg)}
.pcb-feat-fan .ffn-c>*{max-width:240px}
.pcb-feat-fan .ffn-c:nth-child(1){background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-feat-fan .ffn-c:nth-child(2){background:#f4f1ea;color:#1a1a1a}
.pcb-feat-fan .ffn-c:nth-child(3){background:var(--pcb-deep);color:#fff}
.pcb-feat-fan .ffn-c:nth-child(4){background:color-mix(in srgb,var(--pcb-accent) 35%,#fff);color:#1a1a1a}
.pcb-feat-fan .ffn-c h3{font-size:32px;line-height:1;text-transform:uppercase;font-weight:900}
.pcb-feat-fan .ffn-c img{width:60%;height:auto;aspect-ratio:1;border-radius:12px}
.pcb-feat-fan .ffn-c p{margin-top:auto;font-size:16px}
@supports (animation-timeline:view()){
  .pcb-feat-fan .ffn-c:not(:first-child){animation:pcb-ffn linear both;animation-timeline:--ffn}
  .pcb-feat-fan .ffn-c:nth-child(2){animation-range:contain 10% contain 35%}
  .pcb-feat-fan .ffn-c:nth-child(3){animation-range:contain 35% contain 60%}
  .pcb-feat-fan .ffn-c:nth-child(4){animation-range:contain 60% contain 85%}
}
@keyframes pcb-ffn{from{transform:translateY(110vh) rotate(8deg)}to{transform:none}}
@media (max-width:1100px){.pcb-feat-fan .ffn-wrap{height:auto}.pcb-feat-fan .ffn-stage{position:static;height:auto;padding:48px 0}.pcb-feat-fan .ffn-copy{position:static;padding:0 20px 32px}.pcb-feat-fan .ffn-row{position:static;translate:none;width:auto;height:auto;display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 20px}.pcb-feat-fan .ffn-c{position:relative;left:auto;flex:none;width:82%;rotate:none;scroll-snap-align:start;animation:none!important}}
@media (prefers-reduced-motion:reduce){.pcb-feat-fan .ffn-wrap{height:auto}.pcb-feat-fan .ffn-stage{position:relative}}
`
  ),
];
