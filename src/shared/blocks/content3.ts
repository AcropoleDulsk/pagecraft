import { b } from './base';

// Third batch of content: the rest of how-it-works, stats, testimonials and about (taste-skill, MIT).
// No scripts: choices use radios + :has(); scroll steps use CSS scroll timelines with a static fallback.

const SR = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
const IMG = (label: string, cls = '') => `<img class="pcb-ph${cls ? ' ' + cls : ''}" src="{{img:${label}}}" alt="">`;
const STEP3 = (sel: string, tl: string) =>
  `${sel}{animation:linear both;animation-timeline:${tl}}\n` + [0, 1, 2].map((i) => `${sel}:nth-of-type(${i + 1}){animation-range:contain ${Math.round(i * 33.3)}% contain ${Math.round((i + 1) * 33.3)}%}`).join('\n');

export const HOW3 = [
  b(
    'how-diagonal',
    'how',
    'Fotos descendo em diagonal',
    'how-it-works-photographs-down-a-diagonal',
    `
<div class="hdg-grid">
  <h2 class="hdg-h pcb-d">Do primeiro dia ao resultado</h2>
  <div class="hdg-s hdg-1">${IMG('etapa 1, retrato')}<p><b>No primeiro dia,</b> a gente conversa e entende o que você precisa. Uma frase sobre o que a pessoa leva desse encontro.</p></div>
  <div class="hdg-s hdg-2">${IMG('etapa 2, quadrada')}<p><b>Uma semana depois,</b> você recebe a primeira versão e pede os ajustes que quiser.</p></div>
  <div class="hdg-s hdg-3"><p><b>No fim,</b> está tudo pronto e funcionando. Uma frase sobre o que muda dali para frente.</p>${IMG('etapa 3, paisagem')}</div>
</div>`,
    `
.pcb-how-diagonal{padding-block:clamp(80px,14vh,150px)}
.pcb-how-diagonal .hdg-grid{position:relative;display:grid;grid-template-columns:repeat(12,1fr);column-gap:20px}
.pcb-how-diagonal .hdg-h{grid-column:8/13;grid-row:1;font-size:clamp(36px,4vw,64px);line-height:1.05;font-weight:300;letter-spacing:-.02em}
.pcb-how-diagonal .hdg-s{display:grid;gap:20px;align-items:start}
.pcb-how-diagonal .hdg-s img{height:auto;border-radius:0}
.pcb-how-diagonal .hdg-s p{font-size:17px;max-width:36ch}
.pcb-how-diagonal .hdg-1{grid-column:1/7;grid-row:1/3;grid-template-columns:4fr 3fr}
.pcb-how-diagonal .hdg-1 img{aspect-ratio:3/4}
.pcb-how-diagonal .hdg-2{grid-column:6/13;grid-row:3;margin-top:-30%;grid-template-columns:3fr 4fr}
.pcb-how-diagonal .hdg-2 img{aspect-ratio:1}
.pcb-how-diagonal .hdg-3{grid-column:3/13;grid-row:4;margin-top:180px;grid-template-columns:3fr 5fr}
.pcb-how-diagonal .hdg-3 p{justify-self:end;text-align:right}
.pcb-how-diagonal .hdg-3 img{aspect-ratio:16/10}
@media (max-width:760px){.pcb-how-diagonal .hdg-grid{display:flex;flex-direction:column;gap:56px}.pcb-how-diagonal .hdg-h{font-size:30px}.pcb-how-diagonal .hdg-s{grid-template-columns:1fr!important;margin:0!important;gap:12px}.pcb-how-diagonal .hdg-2{width:62%;align-self:flex-end}.pcb-how-diagonal .hdg-3{width:78%}.pcb-how-diagonal .hdg-3 p{order:2;justify-self:start;text-align:left}.pcb-how-diagonal .hdg-s p{font-size:16px}}
`
  ),

  b(
    'how-drag-row',
    'how',
    'Momentos numa fileira que arrasta',
    'how-it-works-drag-row-of-moments',
    `
<div class="hdr-top"><h2 class="pcb-d">Nossa história</h2><div class="hdr-btns"><a href="#hdr-{{uid}}-1" aria-label="Voltar">←</a><a href="#hdr-{{uid}}-6" aria-label="Avançar">→</a></div></div>
<div class="hdr-prog"><i></i></div>
<div class="hdr-row">
  ${['A primeira ideia', 'Dois anos depois', 'A primeira loja', 'A equipe cresce', 'Mudança de casa', 'Hoje']
    .map((t, i) => `<article class="hdr-c" id="hdr-{{uid}}-${i + 1}" style="--gap:${[90, 130, 80, 140, 100, 120][i]}px"><h3>${t}</h3><p>Três linhas sobre este momento, o que aconteceu e por que ele importa para quem lê.</p>${IMG('momento ' + (i + 1))}</article>`)
    .join('')}
</div>`,
    `
.pcb-how-drag-row{padding-block:clamp(80px,14vh,140px)}
.pcb-how-drag-row .hdr-top{display:flex;justify-content:space-between;align-items:center;gap:24px}
.pcb-how-drag-row h2{font-size:clamp(28px,2.6vw,36px)}
.pcb-how-drag-row .hdr-btns{display:flex;gap:8px}
.pcb-how-drag-row .hdr-btns a{display:grid;place-items:center;width:48px;height:48px;background:var(--pcb-ink);color:var(--pcb-bg);text-decoration:none;font-size:20px}
.pcb-how-drag-row .hdr-prog{height:6px;margin:24px 0 40px;background:var(--pcb-tone2);overflow:hidden}
.pcb-how-drag-row .hdr-prog i{display:block;height:100%;width:22%;background:var(--pcb-ink)}
.pcb-how-drag-row .hdr-row{display:flex;gap:32px;overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:calc(-1 * clamp(20px,4vw,48px));padding-inline:clamp(20px,4vw,48px);scroll-timeline:--hdr inline;scrollbar-width:none}
.pcb-how-drag-row .hdr-row::-webkit-scrollbar{display:none}
@supports (animation-timeline:scroll()){.pcb-how-drag-row{timeline-scope:--hdr}.pcb-how-drag-row .hdr-prog i{animation:pcb-hdr linear both;animation-timeline:--hdr}}
@keyframes pcb-hdr{from{width:22%}to{width:100%}}
.pcb-how-drag-row .hdr-c{flex:none;width:280px;scroll-snap-align:start;display:flex;flex-direction:column}
.pcb-how-drag-row .hdr-c h3{font-size:18px;font-weight:700}
.pcb-how-drag-row .hdr-c p{margin-top:8px;font-size:15px;color:var(--pcb-soft)}
.pcb-how-drag-row .hdr-c img{margin-top:var(--gap);aspect-ratio:4/5;height:auto}
@media (max-width:640px){.pcb-how-drag-row .hdr-btns{display:none}.pcb-how-drag-row .hdr-row{gap:16px}.pcb-how-drag-row .hdr-c{width:72vw}.pcb-how-drag-row .hdr-c img{margin-top:calc(var(--gap) / 2.5)}}
`
  ),

  b(
    'how-pinned-ui',
    'how',
    'Tela do produto parada que muda a cada passo',
    'how-it-works-pinned-fragment-changing-state',
    `
<div class="hpu-grid">
  <div class="hpu-left">
    <h2 class="pcb-d">Em três passos</h2>
    <div class="hpu-s"><p class="pcb-d">Primeiro, cole o link do seu site.</p><small>Uma linha de apoio para este passo.</small></div>
    <div class="hpu-s"><p class="pcb-d">Depois, escolha as partes que quer.</p><small>Uma linha de apoio para este passo.</small></div>
    <div class="hpu-s"><p class="pcb-d">Então, compartilhe quando estiver pronto.</p><small>Uma linha de apoio para este passo.</small></div>
  </div>
  <div class="hpu-stage"><div class="hpu-ui" data-ui>
    <div class="hpu-st hpu-st1"><b>Novo projeto</b><span class="hpu-in">Cole o link aqui…</span><button type="button" disabled>Continuar</button></div>
    <div class="hpu-st hpu-st2"><b>Escolha as partes</b><p class="on"><i></i>Página inicial</p><p class="on"><i></i>Preços</p><p><i></i>Blog</p><p><i></i>Contato</p><button type="button">Continuar</button></div>
    <div class="hpu-st hpu-st3"><b>Pronto!</b><p class="hpu-ok">✓ Link criado</p><span class="hpu-in">seusite.com/p/abc123</span><button type="button">Copiar link</button></div>
  </div></div>
</div>`,
    `
.pcb-how-pinned-ui{overflow:clip;padding-block:clamp(64px,10vh,120px);timeline-scope:--hpu1,--hpu2,--hpu3}
.pcb-how-pinned-ui .hpu-grid{display:grid;grid-template-columns:5fr 1fr 6fr;align-items:start}
.pcb-how-pinned-ui h2{font-size:clamp(24px,2vw,28px);margin-bottom:24px}
.pcb-how-pinned-ui .hpu-s{min-height:80vh;display:flex;flex-direction:column;justify-content:center;gap:10px}
.pcb-how-pinned-ui .hpu-s:nth-of-type(1){view-timeline:--hpu1 block}
.pcb-how-pinned-ui .hpu-s:nth-of-type(2){view-timeline:--hpu2 block}
.pcb-how-pinned-ui .hpu-s:nth-of-type(3){view-timeline:--hpu3 block}
.pcb-how-pinned-ui .hpu-s p{font-size:clamp(26px,2.4vw,32px);line-height:1.15}
.pcb-how-pinned-ui .hpu-s small{font-size:16px;color:var(--pcb-soft)}
.pcb-how-pinned-ui .hpu-stage{grid-column:3;position:sticky;top:14vh;aspect-ratio:1;max-width:520px;display:grid;place-items:center;background:var(--pcb-accent-soft);border-radius:var(--pcb-radius)}
.pcb-how-pinned-ui .hpu-ui{display:grid;width:320px;font-family:system-ui,-apple-system,sans-serif;font-size:14px}
.pcb-how-pinned-ui .hpu-st{grid-area:1/1;display:grid;gap:10px;padding:20px;border-radius:12px;background:#fff;color:#1a1a1a;box-shadow:0 12px 32px rgba(0,0,0,.12)}
.pcb-how-pinned-ui .hpu-st b{font-size:16px}
.pcb-how-pinned-ui .hpu-in{padding:10px 12px;border:1px solid #ddd;border-radius:8px;color:#777}
.pcb-how-pinned-ui .hpu-st p{display:flex;align-items:center;gap:10px;padding:6px 0}
.pcb-how-pinned-ui .hpu-st p i{width:16px;height:16px;border-radius:4px;border:1.5px solid #bbb}
.pcb-how-pinned-ui .hpu-st p.on i{background:var(--pcb-accent);border-color:var(--pcb-accent)}
.pcb-how-pinned-ui .hpu-ok{color:#2e8b57;font-weight:600}
.pcb-how-pinned-ui .hpu-st button{height:40px;border:0;border-radius:8px;background:#1a1a1a;color:#fff;font:inherit;font-weight:600}
.pcb-how-pinned-ui .hpu-st button:disabled{opacity:.35}
.pcb-how-pinned-ui .hpu-st2,.pcb-how-pinned-ui .hpu-st3{opacity:0}
@supports (animation-timeline:view()){
  .pcb-how-pinned-ui .hpu-s{animation:pcb-hpu-dim linear both;animation-range:cover 25% cover 75%}
  .pcb-how-pinned-ui .hpu-s:nth-of-type(1){animation-timeline:--hpu1}.pcb-how-pinned-ui .hpu-s:nth-of-type(2){animation-timeline:--hpu2}.pcb-how-pinned-ui .hpu-s:nth-of-type(3){animation-timeline:--hpu3}
  .pcb-how-pinned-ui .hpu-st2{animation:pcb-hpu-in linear both;animation-timeline:--hpu2;animation-range:entry 60% entry 100%}
  .pcb-how-pinned-ui .hpu-st3{animation:pcb-hpu-in linear both;animation-timeline:--hpu3;animation-range:entry 60% entry 100%}
}
@keyframes pcb-hpu-dim{0%,100%{opacity:.3}20%,80%{opacity:1}}
@keyframes pcb-hpu-in{from{opacity:0}to{opacity:1}}
@media (max-width:760px){.pcb-how-pinned-ui .hpu-grid{display:flex;flex-direction:column-reverse}.pcb-how-pinned-ui .hpu-stage{z-index:2;top:0;width:100%;max-width:none;aspect-ratio:auto;height:46svh;overflow:hidden}.pcb-how-pinned-ui .hpu-s{min-height:60svh}.pcb-how-pinned-ui .hpu-s p{font-size:22px}}
`
  ),

  b(
    'how-grow',
    'how',
    'Etapas em blocos que crescem',
    'how-it-works-tiles-that-grow',
    `
<div class="hgr-row">
  <h2 class="hgr-h pcb-d">Da matéria-prima ao pronto</h2>
  ${['Escolhido', 'Preparado', 'Entregue'].map((t, i) => `<div class="hgr-s"><div class="hgr-t">${IMG('etapa ' + (i + 1) + ' em fundo branco')}</div><h3>${t}</h3><p>Duas linhas sobre o que acontece nesta etapa.</p></div>`).join('')}
</div>`,
    `
.pcb-how-grow{padding-block:clamp(80px,14vh,150px)}
.pcb-how-grow .hgr-row{position:relative;display:grid;grid-template-columns:3fr 4fr 5fr;gap:10px;align-items:end}
.pcb-how-grow .hgr-h{position:absolute;top:0;left:0;width:58%;font-size:clamp(36px,3.6vw,52px);line-height:1.05;letter-spacing:-.02em}
.pcb-how-grow .hgr-t{position:relative;border-radius:var(--pcb-radius);overflow:hidden}
.pcb-how-grow .hgr-s:nth-of-type(1) .hgr-t{height:30vh;background:var(--pcb-tone2)}
.pcb-how-grow .hgr-s:nth-of-type(2) .hgr-t{height:44vh;background:var(--pcb-accent-soft)}
.pcb-how-grow .hgr-s:nth-of-type(3) .hgr-t{height:60vh;background:color-mix(in srgb,var(--pcb-accent) 45%,var(--pcb-bg))}
.pcb-how-grow .hgr-t img{position:absolute;left:50%;top:50%;translate:-50% -50%;width:auto;height:70%;aspect-ratio:1;mix-blend-mode:multiply}
.pcb-how-grow .hgr-s h3{margin-top:14px;font-size:20px;font-weight:500}
.pcb-how-grow .hgr-s p{font-size:16px;color:var(--pcb-soft);min-height:3em}
@media (max-width:760px){.pcb-how-grow .hgr-row{grid-template-columns:1fr;gap:28px}.pcb-how-grow .hgr-h{position:static;width:auto;font-size:30px}.pcb-how-grow .hgr-s:nth-of-type(1) .hgr-t{height:34vw}.pcb-how-grow .hgr-s:nth-of-type(2) .hgr-t{height:46vw}.pcb-how-grow .hgr-s:nth-of-type(3) .hgr-t{height:62vw}.pcb-how-grow .hgr-s h3{font-size:18px}}
`
  ),

  b(
    'how-run-in',
    'how',
    'Coluna de leitura com provas pequenas',
    'how-it-works-run-in-column',
    `
<div class="hri-col">
  <h2 class="pcb-d">Como é trabalhar com a gente?</h2>
  <p><b>Para começar,</b> você conta o que precisa numa conversa de meia hora. Sem formulário enorme, sem jargão.</p>
  <div class="hri-ev">${IMG('foto 16:9 da conversa', 'hri-wide')}</div>
  <p><b>Em um dia,</b> chega uma proposta com prazo e preço fechados. Você aprova só se fizer sentido.</p>
  <div class="hri-ev hri-three">${IMG('detalhe 1')}${IMG('detalhe 2')}${IMG('detalhe 3')}</div>
  <p><b>Depois disso,</b> a gente faz e mostra cada etapa. Você acompanha tudo pelo celular.</p>
  <div class="hri-ev">${IMG('foto 16:9 da entrega', 'hri-wide')}</div>
  <p><b>A partir daí,</b> o suporte continua. Qualquer dúvida, uma mensagem resolve.</p>
</div>`,
    `
.pcb-how-run-in{padding-block:clamp(96px,16vh,160px)}
.pcb-how-run-in .hri-col{width:min(100%,580px);margin-left:30%}
.pcb-how-run-in h2{font-size:clamp(24px,2.4vw,32px);line-height:1.15;margin-bottom:48px}
.pcb-how-run-in p{font-size:18px;line-height:1.6;color:var(--pcb-soft)}
.pcb-how-run-in p b{color:var(--pcb-ink)}
.pcb-how-run-in .hri-ev{margin:20px 0 72px}
.pcb-how-run-in .hri-wide{aspect-ratio:16/9;height:auto}
.pcb-how-run-in .hri-three{display:flex;gap:8px}
.pcb-how-run-in .hri-three img{flex:1;height:96px}
@media (max-width:760px){.pcb-how-run-in .hri-col{margin-left:0}.pcb-how-run-in h2{font-size:24px}.pcb-how-run-in p{font-size:17px}.pcb-how-run-in .hri-ev{margin-bottom:56px}.pcb-how-run-in .hri-three{overflow-x:auto}.pcb-how-run-in .hri-three img{flex:none;width:132px;height:88px}}
`
  ),

  b(
    'how-many-one',
    'how',
    'Muitos viram um: diagrama de quadradinhos',
    'how-it-works-many-into-one',
    `
<div class="hmo-copy"><h2 class="pcb-d">Da bagunça<br>à ordem</h2><p>Um parágrafo curto sobre como você pega muita coisa solta e entrega algo organizado.</p></div>
<svg class="hmo-svg" viewBox="0 0 900 200" role="img" aria-label="Quadrados espalhados se juntam numa faixa e saem em fileiras organizadas">
  ${(() => {
    let s = '';
    let seed = 7;
    const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 48; i++) s += `<rect x="${(r() * 260).toFixed(0)}" y="${(10 + r() * 170).toFixed(0)}" width="12" height="12" class="${i % 2 ? 'a' : 'b'}"/>`;
    for (let c = 0; c < 16; c++) for (let row = 0; row < 3; row++) s += `<rect x="${310 + c * 17}" y="${78 + row * 15}" width="12" height="12" class="c"/>`;
    for (let c = 0; c < 8; c++) for (let row = 0; row < 6; row++) s += `<rect x="${640 + c * 32}" y="${14 + row * 32}" width="12" height="12" class="d"/>`;
    return s;
  })()}
</svg>
<div class="hmo-cols"><div><b>Juntar</b><p>Duas linhas sobre reunir tudo que estava espalhado.</p></div><div><b>Reduzir</b><p>Duas linhas sobre tirar o que sobra.</p></div><div><b>Entregar</b><p>Duas linhas sobre o resultado organizado.</p></div></div>`,
    `
.pcb-how-many-one{padding-block:clamp(80px,14vh,150px)}
.pcb-how-many-one .hmo-copy{max-width:33%}
.pcb-how-many-one h2{font-size:clamp(36px,4vw,60px);line-height:1;letter-spacing:-.03em}
.pcb-how-many-one .hmo-copy p{margin-top:16px;font-size:17px}
.pcb-how-many-one .hmo-svg{display:block;width:100%;height:auto;margin:48px 0 32px}
.pcb-how-many-one .hmo-svg .a{fill:var(--pcb-tone2)}
.pcb-how-many-one .hmo-svg .b{fill:color-mix(in srgb,var(--pcb-ink) 22%,var(--pcb-bg))}
.pcb-how-many-one .hmo-svg .c{fill:var(--pcb-ink)}
.pcb-how-many-one .hmo-svg .d{fill:var(--pcb-accent)}
.pcb-how-many-one .hmo-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.pcb-how-many-one .hmo-cols b{font-size:20px}
.pcb-how-many-one .hmo-cols p{font-size:16px;color:var(--pcb-soft);max-width:30ch}
@media (max-width:640px){.pcb-how-many-one .hmo-copy{max-width:none}.pcb-how-many-one .hmo-cols{grid-template-columns:1fr}}
`
  ),

  b(
    'how-verbs',
    'how',
    'Um verbo gigante por etapa',
    'how-it-works-one-verb-at-a-time',
    `
${['Medir', 'Cortar', 'Montar', 'Entregar']
  .map((v, i) => `<div class="hvb-p">${IMG('etapa ' + (i + 1))}<div class="hvb-w"><h2 class="pcb-d">${v}</h2></div><p class="hvb-s">Uma frase sobre o que acontece nesta etapa.</p></div>`)
  .join('')}`,
    `
.pcb-how-verbs{padding:0;overflow:clip}
.pcb-how-verbs .hvb-p{position:relative;height:100svh}
.pcb-how-verbs .hvb-p>img{position:absolute;inset:0}
.pcb-how-verbs .hvb-w{position:sticky;top:50%;z-index:1;transform:translateY(-50%);text-align:center;mix-blend-mode:difference;color:#fff;pointer-events:none}
.pcb-how-verbs h2{font-size:clamp(96px,17vw,300px);line-height:1;letter-spacing:-.05em;font-weight:900}
.pcb-how-verbs .hvb-s{position:absolute;left:0;bottom:0;z-index:1;max-width:min(520px,90%);padding:32px clamp(20px,4vw,48px);font-size:18px;color:#fff;background:linear-gradient(45deg,rgba(0,0,0,.55),transparent)}
@media (max-width:640px){.pcb-how-verbs h2{font-size:24vw}.pcb-how-verbs .hvb-s{max-width:none;width:100%;padding:24px 16px;font-size:16px}}
`
  ),

  b(
    'how-card-fields',
    'how',
    'O mesmo cartão em quatro campos',
    'how-it-works-one-card-four-fields',
    `
${[
  ['Primeiro, o pedido chega aqui.', '', 'Novo', '', ''],
  ['Depois, alguém assume.', 'Ana · até sexta', 'Em andamento', '', ''],
  ['Então, vai sendo feito.', 'Ana · até sexta', 'Em andamento', '2 de 4 feitos', ''],
  ['Por fim, fecha com o resultado.', 'Ana · entregue quinta', 'Concluído', '4 de 4 feitos', 'R$ 1.240'],
]
  .map(
    ([clause, owner, st, check, total], i) =>
      `<div class="hcf-f">${i === 0 ? '<h2 class="hcf-h pcb-d">Um pedido, do início ao fim</h2>' : ''}<div class="hcf-card" data-ui><p class="hcf-st hcf-st${i}">${st}</p><b>Site da padaria</b>${owner ? `<span>${owner}</span>` : '<span class="hcf-empty">Sem responsável</span>'}${check ? `<span class="hcf-chk">${check}</span>` : ''}${total ? `<strong>${total}</strong>` : ''}</div><p class="hcf-c pcb-d">${clause}</p></div>`
  )
  .join('')}`,
    `
.pcb-how-card-fields{padding:0;display:grid;grid-template-columns:repeat(4,1fr)}
.pcb-how-card-fields .hcf-f{position:relative;height:84svh;min-height:520px;padding:28px}
.pcb-how-card-fields .hcf-f:nth-child(1){background:var(--pcb-tone)}
.pcb-how-card-fields .hcf-f:nth-child(2){background:var(--pcb-accent-soft)}
.pcb-how-card-fields .hcf-f:nth-child(3){background:var(--pcb-accent);color:var(--pcb-accent-ink)}
.pcb-how-card-fields .hcf-f:nth-child(4){background:var(--pcb-ink);color:var(--pcb-bg)}
.pcb-how-card-fields .hcf-h,.pcb-how-card-fields .hcf-c{font-size:clamp(20px,2vw,32px);line-height:1.1}
.pcb-how-card-fields .hcf-h{font-weight:900;max-width:12ch}
.pcb-how-card-fields .hcf-c{position:absolute;left:28px;right:28px;bottom:28px}
.pcb-how-card-fields .hcf-card{position:absolute;top:38%;left:50%;translate:-50% 0;width:min(260px,88%);display:grid;gap:6px;padding:16px;border-radius:10px;background:#fff;color:#1a1a1a;font-family:system-ui,-apple-system,sans-serif;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.14);transition:transform .15s}
.pcb-how-card-fields .hcf-f:hover .hcf-card{transform:translateY(-6px)}
.pcb-how-card-fields .hcf-card b{font-size:15px}
.pcb-how-card-fields .hcf-card span{color:#666}
.pcb-how-card-fields .hcf-empty{font-style:italic}
.pcb-how-card-fields .hcf-chk::before{content:"☑ "}
.pcb-how-card-fields .hcf-card strong{font-size:22px}
.pcb-how-card-fields .hcf-st{justify-self:start;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:600;background:#eef0ff;color:#3a46a0}
.pcb-how-card-fields .hcf-st1,.pcb-how-card-fields .hcf-st2{background:#fff4e0;color:#8a5a00}
.pcb-how-card-fields .hcf-st3{background:#e6f4ea;color:#21613a}
@media (max-width:760px){.pcb-how-card-fields{grid-template-columns:1fr}.pcb-how-card-fields .hcf-f{height:auto;min-height:64svh;display:flex;flex-direction:column;gap:32px;padding:20px}.pcb-how-card-fields .hcf-h{font-size:24px}.pcb-how-card-fields .hcf-c{position:static;order:-1;font-size:24px}.pcb-how-card-fields .hcf-h{order:-2}.pcb-how-card-fields .hcf-card{position:static;translate:none}}
`
  ),

  b(
    'how-stages-pick',
    'how',
    'Escolha a etapa e a tela muda',
    'how-it-works-drag-through-the-stages',
    `
<div class="hsp-split">
  <div class="hsp-l"><h2 class="pcb-d"><span>Primeiro, você faz o pedido.</span><span>Depois, a gente separa.</span><span>Então, sai para entrega.</span><span>Pronto, chegou.</span></h2></div>
  <div class="hsp-r"><div class="hsp-ui" data-ui><b>Pedido #1042</b><ol class="hsp-track"><li>Recebido</li><li>Separando</li><li>A caminho</li><li>Entregue</li></ol><p class="hsp-eta"><span>Previsão: 40 min</span><span>Previsão: 30 min</span><span>Previsão: 12 min</span><span>Entregue às 19:42</span></p></div></div>
  <div class="hsp-bar" role="radiogroup" aria-label="Etapa">
    ${['Pedido', 'Separação', 'Entrega', 'Chegada'].map((t, i) => `<label><input type="radio" name="hsp-{{uid}}"${i === 0 ? ' checked' : ''}><span>${t}</span></label>`).join('')}
  </div>
</div>`,
    `
.pcb-how-stages-pick{padding:0}
.pcb-how-stages-pick .hsp-split{position:relative;display:grid;grid-template-columns:1fr 1fr;min-height:88svh}
.pcb-how-stages-pick .hsp-l{padding:48px clamp(20px,4vw,48px) 140px;background:var(--pcb-tone)}
.pcb-how-stages-pick .hsp-r{display:grid;place-items:center;padding-bottom:100px;background:var(--pcb-accent-soft)}
.pcb-how-stages-pick h2{display:grid;font-size:clamp(36px,4.6vw,76px);line-height:1;letter-spacing:-.03em;max-width:11ch}
.pcb-how-stages-pick h2 span{grid-area:1/1;opacity:0;transition:opacity .2s}
.pcb-how-stages-pick .hsp-ui{width:min(440px,90%);padding:20px;border-radius:14px;background:#fff;color:#1a1a1a;box-shadow:0 12px 32px rgba(0,0,0,.12);font-family:system-ui,-apple-system,sans-serif;font-size:14px;display:grid;gap:16px}
.pcb-how-stages-pick .hsp-ui>b{font-size:16px}
.pcb-how-stages-pick .hsp-track{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font-size:12px;color:#999}
.pcb-how-stages-pick .hsp-track li{padding-top:10px;border-top:4px solid #e5e5e5;transition:border-color .2s,color .2s}
.pcb-how-stages-pick .hsp-eta{display:grid;font-size:18px;font-weight:600}
.pcb-how-stages-pick .hsp-eta span{grid-area:1/1;opacity:0;transition:opacity .2s}
.pcb-how-stages-pick .hsp-bar{position:absolute;left:28px;right:28px;bottom:28px;display:grid;grid-template-columns:repeat(4,1fr);border-top:8px solid var(--pcb-tone2)}
.pcb-how-stages-pick .hsp-bar label{position:relative;padding-top:20px;font-size:16px;color:var(--pcb-soft);cursor:pointer}
.pcb-how-stages-pick .hsp-bar label::before{content:"";position:absolute;left:0;top:-20px;width:32px;height:32px;background:var(--pcb-tone2)}
.pcb-how-stages-pick .hsp-bar input{${SR}}
.pcb-how-stages-pick .hsp-bar label:has(input:focus-visible)::before{outline:2px solid var(--pcb-ink);outline-offset:2px}
${[1, 2, 3, 4]
  .map(
    (n) => `.pcb-how-stages-pick .hsp-split:has(label:nth-child(${n}) input:checked) h2 span:nth-child(${n}),.pcb-how-stages-pick .hsp-split:has(label:nth-child(${n}) input:checked) .hsp-eta span:nth-child(${n}){opacity:1}
.pcb-how-stages-pick .hsp-split:has(label:nth-child(${n}) input:checked) .hsp-track li:nth-child(-n+${n}){border-color:var(--pcb-accent);color:#1a1a1a}
.pcb-how-stages-pick .hsp-split:has(label:nth-child(${n}) input:checked) .hsp-bar label:nth-child(-n+${n})::before{background:var(--pcb-ink)}
.pcb-how-stages-pick .hsp-split:has(label:nth-child(${n}) input:checked) .hsp-bar label:nth-child(${n}){color:var(--pcb-ink)}
.pcb-how-stages-pick .hsp-split:has(label:nth-child(${n}) input:checked) .hsp-bar label:nth-child(${n})::before{background:var(--pcb-accent)}`
  )
  .join('\n')}
@media (max-width:760px){.pcb-how-stages-pick .hsp-split{display:flex;flex-direction:column;min-height:0}.pcb-how-stages-pick .hsp-r{order:1;height:46svh;padding:0}.pcb-how-stages-pick .hsp-bar{order:2;position:static;margin:28px 20px 0;grid-template-columns:1fr 1fr;row-gap:20px}.pcb-how-stages-pick .hsp-bar label{font-size:15px}.pcb-how-stages-pick .hsp-bar label::before{width:40px;height:40px;top:-24px}.pcb-how-stages-pick .hsp-l{order:3;padding:32px 20px 48px}.pcb-how-stages-pick h2{font-size:9vw}}
`
  ),
];

export const STATS3 = [
  b(
    'stats-ledger',
    'stats',
    'Números alinhados na vírgula',
    'stats-column-aligned-on-the-decimal',
    `
<div class="sld-grid">
  <h2 class="pcb-d"><span class="pcb-soft">O que os números</span><span>dizem de nós</span></h2>
  <dl class="sld-rows">
    ${[
      ['4', ',9', 'nota média em 1.240 avaliações'],
      ['96', '', 'por cento dos clientes renovam'],
      ['12', ',5', 'mil pedidos entregues em 2025'],
      ['2', ',3', 'horas de resposta, em média'],
      ['18', '', 'cidades atendidas'],
    ]
      .map(([w, d, c]) => `<div class="sld-r"><dt class="pcb-d"><span>${w}</span><span>${d}</span></dt><dd>${c}</dd></div>`)
      .join('')}
  </dl>
</div>`,
    `
.pcb-stats-ledger{padding-block:clamp(80px,14vh,150px)}
.pcb-stats-ledger .sld-grid{display:grid;grid-template-columns:5fr 1fr 6fr;align-items:center}
.pcb-stats-ledger h2{display:grid;font-size:clamp(32px,3.2vw,52px);line-height:1.05;letter-spacing:-.02em}
.pcb-stats-ledger .sld-rows{grid-column:3;display:grid;gap:20px}
.pcb-stats-ledger .sld-r{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:24px}
.pcb-stats-ledger dt{display:grid;grid-template-columns:1.6em 1.2em;font-size:clamp(64px,7vw,112px);line-height:1;font-weight:700;font-variant-numeric:tabular-nums lining-nums;letter-spacing:-.03em}
.pcb-stats-ledger dt span:first-child{text-align:right}
.pcb-stats-ledger dd{margin:0;font-size:16px;max-width:22ch}
@media (max-width:760px){.pcb-stats-ledger .sld-grid{grid-template-columns:1fr;gap:40px}.pcb-stats-ledger h2{font-size:28px}.pcb-stats-ledger .sld-rows{grid-column:1;gap:28px}.pcb-stats-ledger .sld-r{grid-template-columns:1fr;gap:4px}.pcb-stats-ledger dt{font-size:15vw;grid-template-columns:52vw 1fr}.pcb-stats-ledger dd{font-size:15px}}
`
  ),

  b(
    'stats-receipt',
    'stats',
    'Total gigante e o recibo ao lado',
    'stats-total-and-its-receipt',
    `
<div class="srt-grid">
  <div class="srt-l"><h2 class="pcb-d">Quanto você economiza</h2><p>Soma de um mês típico de um cliente com 120 atendimentos.</p><div class="srt-total"><p class="pcb-d">R$ 1.430</p><span>por mês, em média</span></div></div>
  <div class="srt-slip">
    <h3>Tempo</h3><p><span>Agenda feita sozinha</span><i></i><span>R$ 320</span></p><p><span>Lembretes automáticos</span><i></i><span>R$ 180</span></p><p><span>Recibos sem digitar</span><i></i><span>R$ 90</span></p>
    <h3>Dinheiro</h3><p><span>Menos faltas</span><i></i><span>R$ 540</span></p><p><span>Cobrança no Pix</span><i></i><span>R$ 120</span></p><p><span>Clientes que voltam</span><i></i><span>R$ 180</span></p>
    <p class="srt-sum"><span>Total</span><span>R$ 1.430</span></p>
  </div>
</div>`,
    `
.pcb-stats-receipt{background:var(--pcb-accent);color:var(--pcb-accent-ink);padding-block:clamp(72px,12vh,120px)}
.pcb-stats-receipt .srt-grid{display:grid;grid-template-columns:6fr 1fr 4fr 1fr;align-items:stretch}
.pcb-stats-receipt .srt-l{display:flex;flex-direction:column}
.pcb-stats-receipt h2{font-size:clamp(32px,3vw,44px);line-height:1.05}
.pcb-stats-receipt .srt-l>p{margin-top:12px;font-size:16px;max-width:36ch}
.pcb-stats-receipt .srt-total{margin-top:auto;padding-top:64px}
.pcb-stats-receipt .srt-total p{font-size:clamp(88px,13vw,220px);line-height:.8;letter-spacing:-.05em;font-weight:800;white-space:nowrap}
.pcb-stats-receipt .srt-total span{display:block;margin-top:16px;font-size:17px}
.pcb-stats-receipt .srt-slip{grid-column:3;max-width:440px;padding:28px 28px 52px;background:var(--pcb-bg);color:var(--pcb-ink);font-size:15px;font-variant-numeric:tabular-nums;clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),95% 100%,90% calc(100% - 10px),85% 100%,80% calc(100% - 10px),75% 100%,70% calc(100% - 10px),65% 100%,60% calc(100% - 10px),55% 100%,50% calc(100% - 10px),45% 100%,40% calc(100% - 10px),35% 100%,30% calc(100% - 10px),25% 100%,20% calc(100% - 10px),15% 100%,10% calc(100% - 10px),5% 100%,0 calc(100% - 10px))}
.pcb-stats-receipt h3{font-size:15px;margin:24px 0 8px}
.pcb-stats-receipt h3:first-child{margin-top:0}
.pcb-stats-receipt .srt-slip p{display:flex;align-items:baseline;gap:8px;padding:4px 0}
.pcb-stats-receipt .srt-slip p i{flex:1;min-width:16px;height:4px;background:radial-gradient(circle,currentColor 1.6px,transparent 2px) 0 0/10px 4px repeat-x;opacity:.45}
.pcb-stats-receipt .srt-sum{justify-content:space-between;margin:24px -28px 0;padding:0 28px!important;min-height:44px;align-items:center!important;background:var(--pcb-ink);color:var(--pcb-bg);font-weight:600}
@media (max-width:760px){.pcb-stats-receipt .srt-grid{grid-template-columns:1fr;gap:40px}.pcb-stats-receipt .srt-total p{font-size:20vw}.pcb-stats-receipt .srt-slip{grid-column:1;max-width:none}}
`
  ),

  b(
    'stats-photo-figure',
    'stats',
    'Número na borda da foto',
    'stats-figure-on-the-photographs-edge',
    `
<div class="spf-ph">${IMG('foto do lugar')}<h2 class="spf-h pcb-d">Lá no alto</h2><p class="spf-fig pcb-d">1.840 m</p><p class="spf-s">de altitude: o café cresce devagar e fica mais doce.</p></div>
<div class="spf-more"><p><b class="pcb-d">17°C</b><span>de média o ano todo</span></p><p><b class="pcb-d">3 anos</b><span>até a primeira colheita</span></p></div>`,
    `
.pcb-stats-photo-figure{padding:0 0 40px}
.pcb-stats-photo-figure .spf-ph{position:relative;height:88svh;color:#f4f1ea}
.pcb-stats-photo-figure .spf-ph img{position:absolute;inset:0}
.pcb-stats-photo-figure .spf-ph::after{content:"";position:absolute;inset:auto 0 0;height:35%;background:linear-gradient(transparent,rgba(0,0,0,.6))}
.pcb-stats-photo-figure .spf-h{position:absolute;z-index:1;top:24px;left:24px;font-size:clamp(20px,1.6vw,24px)}
.pcb-stats-photo-figure .spf-fig{position:absolute;z-index:1;left:24px;bottom:-.08em;white-space:nowrap;font-size:clamp(120px,17vw,280px);line-height:.8;letter-spacing:-.05em;font-weight:800}
.pcb-stats-photo-figure .spf-s{position:absolute;z-index:1;right:24px;bottom:28px;max-width:26ch;text-align:right;font-size:18px}
.pcb-stats-photo-figure .spf-more{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:40px clamp(20px,4vw,48px) 0}
.pcb-stats-photo-figure .spf-more p{display:flex;align-items:baseline;gap:14px}
.pcb-stats-photo-figure .spf-more b{font-size:40px;letter-spacing:-.02em}
.pcb-stats-photo-figure .spf-more span{font-size:16px;color:var(--pcb-soft)}
@media (max-width:640px){.pcb-stats-photo-figure .spf-ph{height:80svh}.pcb-stats-photo-figure .spf-fig{font-size:22vw}.pcb-stats-photo-figure .spf-s{left:24px;right:24px;bottom:calc(22vw * .8 + 16px);text-align:left;font-size:16px}.pcb-stats-photo-figure .spf-more{grid-template-columns:1fr}.pcb-stats-photo-figure .spf-more p{flex-direction:column;gap:0}.pcb-stats-photo-figure .spf-more b{font-size:32px}}
`
  ),

  b(
    'stats-quiet',
    'stats',
    'Números ditos baixinho',
    'stats-quiet-figure-lines',
    `
<div class="sqt-grid">
  <div class="sqt-col"><h2 class="pcb-d">Em poucas linhas</h2>
    <dl>${[
      ['2019', 'O ano em que abrimos a primeira porta, numa sala de 20 metros.'],
      ['1.240', 'Clientes atendidos desde então, a maioria por indicação.'],
      ['96%', 'Renovam no segundo ano. É o número que mais nos orgulha.'],
      ['2h', 'Tempo médio para a primeira resposta no suporte.'],
    ]
      .map(([f, s]) => `<div><dt class="pcb-d">${f}</dt><dd>${s}</dd></div>`)
      .join('')}</dl>
  </div>
  ${IMG('foto quadrada', 'sqt-ph')}
</div>`,
    `
.pcb-stats-quiet{padding-block:18vh}
.pcb-stats-quiet .sqt-grid{display:grid;grid-template-columns:1fr 6fr 1fr 3fr 1fr;align-items:start}
.pcb-stats-quiet .sqt-col{grid-column:2}
.pcb-stats-quiet h2{font-size:clamp(22px,2vw,28px);margin:0 0 56px 156px}
.pcb-stats-quiet dl{display:grid;gap:28px}
.pcb-stats-quiet dl div{display:grid;grid-template-columns:132px 1fr;gap:24px;align-items:baseline}
.pcb-stats-quiet dt{text-align:right;font-size:clamp(26px,2.2vw,32px);font-weight:500;font-variant-numeric:tabular-nums}
.pcb-stats-quiet dd{margin:0;font-size:17px;color:var(--pcb-soft);max-width:40ch}
.pcb-stats-quiet .sqt-ph{grid-column:4;margin-top:136px;aspect-ratio:1;height:auto}
@media (max-width:760px){.pcb-stats-quiet .sqt-grid{display:block}.pcb-stats-quiet h2{font-size:22px;margin-left:112px}.pcb-stats-quiet dl div{grid-template-columns:88px 1fr}.pcb-stats-quiet dt{font-size:24px}.pcb-stats-quiet dd{font-size:16px}.pcb-stats-quiet .sqt-ph{width:56%;margin:48px 0 0 auto}}
`
  ),

  b(
    'stats-calculator',
    'stats',
    'O número muda com a resposta da pessoa',
    'stats-figure-set-by-a-slider',
    `
<div class="scl-top"><h2 class="pcb-d">Quantos atendimentos por mês?</h2>
  <div class="scl-ctl" data-ui role="radiogroup" aria-label="Atendimentos por mês">${[40, 80, 120, 200].map((n, i) => `<label><input type="radio" name="scl-{{uid}}"${i === 2 ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div>
</div>
<div class="scl-bot"><p class="scl-fig pcb-d"><span>8h</span><span>16h</span><span>24h</span><span>40h</span><small>por mês</small></p><p class="scl-how">Conta: 12 minutos economizados por atendimento (lembrete, recibo e cobrança), vezes o número de atendimentos.</p></div>`,
    `
.pcb-stats-calculator{min-height:88svh;display:flex;flex-direction:column;justify-content:space-between;background:var(--pcb-tone);padding-block:64px 48px}
.pcb-stats-calculator h2{font-size:clamp(26px,3vw,44px);line-height:1.1;max-width:20ch}
.pcb-stats-calculator .scl-ctl{margin-top:28px;width:min(100%,400px);display:grid;grid-template-columns:repeat(4,1fr);padding:4px;border-radius:12px;background:var(--pcb-bg);font-family:system-ui,-apple-system,sans-serif;font-size:16px;box-shadow:inset 0 0 0 1px var(--pcb-tone2)}
.pcb-stats-calculator .scl-ctl label{display:grid;place-items:center;min-height:44px;border-radius:9px;cursor:pointer;font-variant-numeric:tabular-nums}
.pcb-stats-calculator .scl-ctl input{${SR}}
.pcb-stats-calculator .scl-ctl label:has(input:checked){background:var(--pcb-ink);color:var(--pcb-bg);font-weight:600}
.pcb-stats-calculator .scl-ctl label:has(input:focus-visible){outline:2px solid var(--pcb-accent);outline-offset:2px}
.pcb-stats-calculator .scl-bot{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;padding-top:12vh}
.pcb-stats-calculator .scl-fig{display:grid;grid-template-columns:auto auto;align-items:baseline;font-size:clamp(120px,19vw,320px);line-height:.8;letter-spacing:-.05em;font-weight:800;font-variant-numeric:tabular-nums}
.pcb-stats-calculator .scl-fig span{grid-area:1/1;opacity:0;transition:opacity .15s}
.pcb-stats-calculator .scl-fig small{grid-area:1/2;font-size:.22em;letter-spacing:0;margin-left:.3em;font-weight:500}
${[1, 2, 3, 4].map((n) => `.pcb-stats-calculator:has(.scl-ctl label:nth-child(${n}) input:checked) .scl-fig span:nth-child(${n}){opacity:1}`).join('\n')}
.pcb-stats-calculator .scl-how{max-width:30ch;font-size:17px;color:var(--pcb-soft)}
@media (max-width:640px){.pcb-stats-calculator{min-height:84svh}.pcb-stats-calculator h2{font-size:26px}.pcb-stats-calculator .scl-ctl{width:100%}.pcb-stats-calculator .scl-bot{flex-direction:column;align-items:flex-start}.pcb-stats-calculator .scl-fig{font-size:30vw;grid-template-columns:auto}.pcb-stats-calculator .scl-fig small{grid-area:2/1;font-size:20px;margin:8px 0 0}.pcb-stats-calculator .scl-how{font-size:15px}}
`
  ),

  b(
    'stats-bars',
    'stats',
    'Gráfico de barras em pé na borda',
    'stats-bars-standing-on-the-edge',
    `
<div class="sbr-head"><p class="sbr-fig pcb-d">+312%</p><h2 class="pcb-d">de pedidos em um ano</h2></div>
<div class="sbr-chart" data-ui>
  ${[18, 22, 20, 27, 31, 30, 38, 44, 49, 55, 61, 74]
    .map((v, i) => {
      const m = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][i];
      const lab = [0, 6, 11].includes(i);
      return `<div class="sbr-b${i === 11 ? ' on' : ''}${lab ? ' lab' : ''}" tabindex="0" style="--h:${((v / 74) * 58).toFixed(1)}vh;--p:${Math.round((v / 74) * 100)}%"><span>${v * 10} · ${m}</span></div>`;
    })
    .join('')}
</div>`,
    `
.pcb-stats-bars{position:relative;height:90svh;min-height:560px;padding:0;background:var(--pcb-tone)}
.pcb-stats-bars .sbr-head{position:absolute;top:48px;left:clamp(20px,4vw,48px)}
.pcb-stats-bars .sbr-fig{font-size:clamp(88px,10vw,168px);line-height:.85;letter-spacing:-.05em;font-weight:800}
.pcb-stats-bars h2{margin-top:12px;font-size:28px}
.pcb-stats-bars .sbr-chart{position:absolute;inset:auto 0 0;display:grid;grid-template-columns:repeat(12,1fr);gap:8px;align-items:end}
.pcb-stats-bars .sbr-b{position:relative;height:var(--h);background:color-mix(in srgb,var(--pcb-ink) 22%,var(--pcb-tone));outline:none}
.pcb-stats-bars .sbr-b.on{background:var(--pcb-accent)}
.pcb-stats-bars .sbr-b span{position:absolute;left:0;bottom:calc(100% + 8px);white-space:nowrap;font-size:clamp(16px,1.6vw,24px);font-variant-numeric:tabular-nums;opacity:0;transition:opacity .15s}
.pcb-stats-bars .sbr-b.lab span,.pcb-stats-bars .sbr-b:hover span,.pcb-stats-bars .sbr-b:focus span{opacity:1}
@media (max-width:640px){.pcb-stats-bars{height:auto;min-height:0;padding:40px 0 0}.pcb-stats-bars .sbr-head{position:static;padding:0 20px 32px}.pcb-stats-bars .sbr-fig{font-size:26vw}.pcb-stats-bars h2{font-size:22px}.pcb-stats-bars .sbr-chart{position:static;grid-template-columns:1fr;gap:6px}.pcb-stats-bars .sbr-b{height:28px;width:var(--p)}.pcb-stats-bars .sbr-b:nth-child(-n+4){display:none}.pcb-stats-bars .sbr-b span{left:auto;right:8px;bottom:50%;translate:0 50%;font-size:15px}}
`
  ),
];

export const TESTIMONIALS3 = [
  b(
    'testi-lead-corners',
    'testimonial',
    'Um depoimento grande e dois nos cantos',
    'testimonial-lead-quote-corner-quotes',
    `
<div class="tlc-grid">
  <blockquote class="tlc-lead pcb-d">“Cole aqui o depoimento mais forte, com as palavras do próprio cliente.”</blockquote>
  <span></span>
  <figure class="tlc-q"><blockquote>“Outro depoimento, curto e concreto, sobre um detalhe que fez diferença.”</blockquote><figcaption><b>Nome da Pessoa</b><span>Cargo, cidade</span></figcaption></figure>
  <figure class="tlc-q tlc-r"><blockquote>“Mais um depoimento curto, de preferência com um número.”</blockquote><figcaption><b>Nome da Pessoa</b><span>Cargo, cidade</span></figcaption></figure>
</div>`,
    `
.pcb-testi-lead-corners{background:#121212;color:#f2f0ec;--pcb-soft:#9a978f}
.pcb-testi-lead-corners .tlc-grid{min-height:100svh;display:grid;grid-template-columns:3fr 6fr 3fr;grid-template-rows:auto 1fr auto;padding:14vh 0 32px}
.pcb-testi-lead-corners .tlc-lead{grid-column:1/-1;justify-self:center;max-width:60vw;text-align:center;font-size:clamp(32px,4vw,64px);line-height:1.1;font-weight:300;letter-spacing:-.02em}
.pcb-testi-lead-corners .tlc-grid>span{grid-row:2}
.pcb-testi-lead-corners .tlc-q{grid-row:3;margin:0;font-size:16px;line-height:1.5}
.pcb-testi-lead-corners .tlc-r{grid-column:3}
.pcb-testi-lead-corners figcaption{display:grid;margin-top:12px;color:var(--pcb-soft)}
.pcb-testi-lead-corners figcaption b{font-weight:500}
@media (max-width:760px){.pcb-testi-lead-corners .tlc-grid{display:flex;flex-direction:column;padding:64px 0 48px}.pcb-testi-lead-corners .tlc-lead{max-width:none;text-align:left;font-size:8vw;margin-bottom:96px}.pcb-testi-lead-corners .tlc-q+.tlc-q{margin:40px 0 0 25%}}
`
  ),

  b(
    'testi-gutter',
    'testimonial',
    'Retrato no meio, depoimentos nas margens',
    'testimonial-gutter-quotes-pinned',
    `
<div class="tgt-wrap">
  <div class="tgt-stage">
    <h2 class="tgt-h pcb-d">Quem usa</h2>
    ${[
      ['r', 18, 'retrato 1'],
      ['l', 44, 'retrato 2'],
      ['r', 66, 'retrato 3'],
    ]
      .map(([s, y, ph]) => `<div class="tgt-step">${IMG(String(ph), 'tgt-ph')}<figure class="tgt-q tgt-${s}" style="top:${y}%"><blockquote>“Um depoimento curto e forte, nas palavras do cliente.”</blockquote><figcaption>Nome da Pessoa, cidade</figcaption></figure></div>`)
      .join('')}
  </div>
</div>`,
    `
.pcb-testi-gutter{padding:0;overflow:clip}
.pcb-testi-gutter .tgt-wrap{height:340svh;view-timeline:--tgt block}
.pcb-testi-gutter .tgt-stage{position:sticky;top:0;height:100svh;overflow:hidden}
.pcb-testi-gutter .tgt-h{position:relative;z-index:2;text-align:center;font-size:clamp(64px,11vw,190px);line-height:.9;letter-spacing:-.05em;font-weight:800;padding-top:16px}
.pcb-testi-gutter .tgt-step{position:absolute;inset:0;opacity:0}
.pcb-testi-gutter .tgt-step:first-of-type{opacity:1}
.pcb-testi-gutter .tgt-step:nth-of-type(1){background:var(--pcb-bg)}
.pcb-testi-gutter .tgt-step:nth-of-type(2){background:var(--pcb-accent-soft)}
.pcb-testi-gutter .tgt-step:nth-of-type(3){background:var(--pcb-tone2)}
.pcb-testi-gutter .tgt-ph{position:absolute;left:50%;top:56%;translate:-50% -50%;width:30vw;height:auto;aspect-ratio:4/5}
.pcb-testi-gutter .tgt-q{position:absolute;width:280px;margin:0}
.pcb-testi-gutter .tgt-r{right:clamp(20px,4vw,48px)}
.pcb-testi-gutter .tgt-l{left:clamp(20px,4vw,48px)}
.pcb-testi-gutter blockquote{font-size:22px;line-height:1.2;font-weight:700}
.pcb-testi-gutter figcaption{margin-top:10px;font-size:15px;color:var(--pcb-soft)}
@supports (animation-timeline:view()){
${STEP3('.pcb-testi-gutter .tgt-step', '--tgt')}
.pcb-testi-gutter .tgt-step{animation-name:pcb-tgt}
.pcb-testi-gutter .tgt-step:nth-of-type(1){animation-name:pcb-tgt-first}
}
@keyframes pcb-tgt{0%{opacity:0}15%,100%{opacity:1}}
@keyframes pcb-tgt-first{0%,100%{opacity:1}}
@media (max-width:760px){.pcb-testi-gutter .tgt-wrap{height:auto}.pcb-testi-gutter .tgt-stage{position:static;height:auto;padding-bottom:48px}.pcb-testi-gutter .tgt-h{font-size:16vw;margin-bottom:32px}.pcb-testi-gutter .tgt-step{position:static;opacity:1!important;animation:none!important;display:flex;flex-direction:column;background:none!important;padding:0 20px}.pcb-testi-gutter .tgt-step+.tgt-step{margin-top:72px}.pcb-testi-gutter .tgt-step:nth-of-type(even){align-items:flex-end}.pcb-testi-gutter .tgt-ph{position:static;translate:none;width:72%}.pcb-testi-gutter .tgt-q{position:static;width:72%;margin-top:16px}.pcb-testi-gutter blockquote{font-size:20px}}
`
  ),

  b(
    'testi-portrait-offset',
    'testimonial',
    'Retrato alto e depoimento deslocado',
    'testimonial-portrait-offset-quote',
    `
<div class="tpo-grid">
  ${IMG('retrato 3:4', 'tpo-ph')}
  <figure class="tpo-q"><blockquote class="pcb-d">“Cole aqui um depoimento real, de quatro a seis linhas. Fale do antes, do depois e de um detalhe que só quem usou sabe.”</blockquote><figcaption><b>Nome da Pessoa</b><span>Cargo, empresa</span></figcaption>${IMG('o lugar de que ela fala', 'tpo-sm')}</figure>
</div>`,
    `
.pcb-testi-portrait-offset{padding-block:clamp(80px,14vh,150px)}
.pcb-testi-portrait-offset .tpo-grid{display:grid;grid-template-columns:repeat(12,1fr);column-gap:20px;align-items:start}
.pcb-testi-portrait-offset .tpo-ph{grid-column:2/6;height:70svh;aspect-ratio:3/4;width:100%;border-radius:0}
.pcb-testi-portrait-offset .tpo-q{grid-column:7/13;margin:120px 0 0}
.pcb-testi-portrait-offset blockquote{font-size:clamp(26px,2.6vw,40px);line-height:1.2;max-width:26ch;font-weight:400}
.pcb-testi-portrait-offset figcaption{display:grid;margin-top:32px;font-size:16px}
.pcb-testi-portrait-offset figcaption span{color:var(--pcb-soft)}
.pcb-testi-portrait-offset .tpo-sm{width:33%;margin:96px 0 0 50%;aspect-ratio:1;height:auto}
@media (max-width:760px){.pcb-testi-portrait-offset .tpo-grid{display:block}.pcb-testi-portrait-offset .tpo-ph{width:72%;height:auto}.pcb-testi-portrait-offset .tpo-q{margin-top:32px}.pcb-testi-portrait-offset blockquote{font-size:24px}.pcb-testi-portrait-offset .tpo-sm{width:44%;margin:48px 0 0 auto}}
`
  ),

  b(
    'testi-spread',
    'testimonial',
    'Palavras espalhadas de ponta a ponta',
    'testimonial-words-spread-wide',
    `
<figure class="tsw-f"><blockquote class="pcb-d"><p><span>“Mudou</span><span>o meu</span><span>negócio</span></p><p><span>em</span><span>três meses.”</span></p></blockquote><figcaption><span>Nome da Pessoa</span><span>Cargo</span><span>Empresa</span></figcaption></figure>`,
    `
.pcb-testi-spread{background:var(--pcb-accent);color:var(--pcb-accent-ink);padding-block:140px}
.pcb-testi-spread .tsw-f{margin:0}
.pcb-testi-spread blockquote{display:grid;gap:.6em;font-size:9vw;line-height:1;letter-spacing:-.04em;font-weight:700}
.pcb-testi-spread blockquote p,.pcb-testi-spread figcaption{display:flex;justify-content:space-between;gap:.3em}
.pcb-testi-spread figcaption{margin-top:64px;font-size:18px}
@media (max-width:640px){.pcb-testi-spread{padding-block:96px}.pcb-testi-spread blockquote{font-size:13vw}.pcb-testi-spread blockquote p{flex-wrap:wrap}.pcb-testi-spread figcaption{flex-direction:column;font-size:15px}.pcb-testi-spread figcaption span:nth-child(2){align-self:center}.pcb-testi-spread figcaption span:nth-child(3){align-self:flex-end}}
`
  ),

  b(
    'testi-bands',
    'testimonial',
    'Depoimentos com fotos em faixa',
    'testimonial-shallow-portrait-bands',
    `
<div class="tbd-grid">
  <h2>Quem fala</h2>
  ${['4', '3', '3']
    .map((w, i) => `<figure class="tbd-f" style="--w:${w}">${IMG('rosto em faixa ' + (i + 1))}<figcaption><b>Nome da Pessoa</b> <span>Cargo, cidade</span></figcaption><blockquote>“Um depoimento curto em três a cinco linhas, no mesmo tamanho de tudo, com um detalhe concreto.”</blockquote></figure>`)
    .join('')}
</div>`,
    `
.pcb-testi-bands{padding-block:clamp(80px,14vh,140px);font-size:15px}
.pcb-testi-bands .tbd-grid{display:grid;grid-template-columns:2fr 4fr 3fr 3fr;gap:8px;align-items:start}
.pcb-testi-bands h2{font-size:15px;font-weight:400;color:var(--pcb-soft)}
.pcb-testi-bands .tbd-f{margin:0}
.pcb-testi-bands .tbd-f img{height:110px;border-radius:0}
.pcb-testi-bands figcaption{margin-top:10px}
.pcb-testi-bands figcaption b{font-weight:400}
.pcb-testi-bands figcaption span,.pcb-testi-bands blockquote{color:var(--pcb-soft)}
.pcb-testi-bands blockquote{margin-top:6px;max-width:44ch}
@media (max-width:760px){.pcb-testi-bands .tbd-grid{grid-template-columns:1fr;gap:40px}.pcb-testi-bands h2{color:var(--pcb-ink);margin-bottom:-16px}.pcb-testi-bands .tbd-f img{height:84px}}
`
  ),

  b(
    'testi-comment',
    'testimonial',
    'Depoimento como comentário do app',
    'testimonial-quote-as-comment-thread',
    `
<div class="tcm-col" data-ui>
  <article class="tcm-c tcm-big"><header><i>AS</i><b>Ana Souza</b><span>Padaria do Bairro · 12 mar</span></header><p>Cole aqui o depoimento principal, do jeito que o cliente escreveria num comentário.</p><footer><em>✓ Resolvido</em><span>❤ 24</span></footer></article>
  <div class="tcm-replies">
    <article class="tcm-c"><header><i>BL</i><b>Bruno Lima</b><span>Studio Norte · 14 mar</span></header><p>Uma resposta curta concordando, com um detalhe a mais.</p><footer><span>❤ 8</span></footer></article>
    <article class="tcm-c"><header><i>CD</i><b>Carla Dias</b><span>Clínica Mar · 15 mar</span></header><p>Outra resposta curta, de preferência com um número.</p><footer><span>❤ 5</span></footer></article>
  </div>
</div>`,
    `
.pcb-testi-comment{padding-block:clamp(80px,14vh,150px)}
.pcb-testi-comment .tcm-col{margin-left:8.3%;max-width:66%;font-family:system-ui,-apple-system,sans-serif}
.pcb-testi-comment .tcm-c{font-size:15px;line-height:1.45}
.pcb-testi-comment .tcm-big{font-size:clamp(28px,3vw,46px);line-height:1.2}
.pcb-testi-comment .tcm-c header{display:flex;align-items:center;gap:.5em;font-size:max(.5em,14px)}
.pcb-testi-comment .tcm-c:not(.tcm-big) header{font-size:14px}
.pcb-testi-comment .tcm-c header i{display:grid;place-items:center;width:2.6em;height:2.6em;border-radius:50%;background:var(--pcb-accent);color:var(--pcb-accent-ink);font-style:normal;font-weight:700}
.pcb-testi-comment .tcm-c header b{font-weight:600}
.pcb-testi-comment .tcm-c header span{color:var(--pcb-soft)}
.pcb-testi-comment .tcm-c p{margin:.35em 0 0 calc(2.6em * .5 + .5em * .5 + 1.3em)}
.pcb-testi-comment .tcm-big p{margin-left:1.6em}
.pcb-testi-comment .tcm-c footer{display:flex;gap:16px;margin:12px 0 0 1.6em;font-size:14px;color:var(--pcb-soft)}
.pcb-testi-comment .tcm-c:not(.tcm-big) p,.pcb-testi-comment .tcm-c:not(.tcm-big) footer{margin-left:44px}
.pcb-testi-comment .tcm-c footer em{font-style:normal;color:#2e8b57}
.pcb-testi-comment .tcm-replies{display:grid;gap:32px;margin:40px 0 0 1.6em;margin-left:calc(clamp(28px,3vw,46px) * 1.6);max-width:440px}
@media (max-width:640px){.pcb-testi-comment .tcm-col{margin:0;max-width:none}.pcb-testi-comment .tcm-big{font-size:7vw}.pcb-testi-comment .tcm-replies{margin-left:28px;gap:24px}}
`
  ),
];

export const ABOUT3 = [
  b(
    'about-drop-portrait',
    'about',
    'Retrato encaixado no parágrafo',
    'about-portrait-drop-cap',
    `
<div class="adp-grid">
  <ul class="adp-facts"><li>Sua cidade, UF</li><li>Desde 2019</li><li>contato@exemplo.com</li></ul>
  <div class="adp-text">
    <p class="adp-p">${IMG('retrato quadrado', 'adp-ph')}<b>Seu Nome</b> cuida da {{brand}} desde o primeiro dia. Conte aqui, em 50 a 80 palavras, quem é você, o que faz, para quem faz e por que faz desse jeito. Cite <a href="#">um cliente</a>, <a href="#">um lugar</a> ou <a href="#">um projeto</a> de verdade: nome próprio convence mais que adjetivo.</p>
    <p class="adp-p adp-2">Um segundo parágrafo, mais curto, sobre o que você faz fora do trabalho ou o que aprendeu no caminho.</p>
  </div>
</div>`,
    `
.pcb-about-drop-portrait{padding-block:140px}
.pcb-about-drop-portrait .adp-grid{display:grid;grid-template-columns:2fr 10fr;gap:24px;align-items:start}
.pcb-about-drop-portrait .adp-facts{display:grid;gap:6px;font-size:14px;color:var(--pcb-soft);padding-top:6px}
.pcb-about-drop-portrait .adp-p{font-size:clamp(22px,2.5vw,38px);line-height:1.2;color:var(--pcb-soft)}
.pcb-about-drop-portrait .adp-p b{color:var(--pcb-ink);font-weight:inherit}
.pcb-about-drop-portrait .adp-p a{color:var(--pcb-ink);text-underline-offset:.15em;text-decoration-thickness:1px}
.pcb-about-drop-portrait .adp-ph{float:left;width:3.6em;height:3.6em;margin:.12em .5em 0 0;border-radius:0}
.pcb-about-drop-portrait .adp-2{margin-top:1.2em;clear:both}
@media (max-width:760px){.pcb-about-drop-portrait{padding-block:96px}.pcb-about-drop-portrait .adp-grid{display:flex;flex-direction:column-reverse}.pcb-about-drop-portrait .adp-p{font-size:22px;line-height:1.25}.pcb-about-drop-portrait .adp-ph{width:110px;height:110px}.pcb-about-drop-portrait .adp-facts{display:flex;gap:16px;flex-wrap:wrap;font-size:13px}}
`
  ),

  b(
    'about-team',
    'about',
    'Equipe em blocos coloridos',
    'about-team-colour-tiles',
    `
<h2 class="atm-h pcb-d">Quem faz</h2>
<div class="atm-grid">${['Ana Souza|Fundadora', 'Bruno Lima|Atendimento', 'Carla Dias|Projetos', 'Davi Rocha|Financeiro', 'Elisa Prado|Design', 'Fábio Reis|Suporte', 'Gabi Nunes|Vendas']
  .map((p, i) => {
    const [n, r] = p.split('|');
    return `<figure class="atm-f"><div class="atm-t">${IMG('foto ' + (i + 1))}</div><figcaption><b>${n}</b><span>${r}</span></figcaption></figure>`;
  })
  .join('')}</div>`,
    `
.pcb-about-team{padding-block:clamp(80px,14vh,140px)}
.pcb-about-team .atm-h{font-size:clamp(26px,2.6vw,36px);margin-bottom:40px}
.pcb-about-team .atm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:36px 12px}
.pcb-about-team .atm-f{margin:0}
.pcb-about-team .atm-t{aspect-ratio:4/5;background:var(--pcb-accent);border-radius:min(var(--pcb-radius),6px);overflow:hidden}
.pcb-about-team .atm-f:nth-child(4n+2) .atm-t{background:var(--pcb-tone2)}
.pcb-about-team .atm-f:nth-child(4n+3) .atm-t{background:var(--pcb-deep)}
.pcb-about-team .atm-f:nth-child(4n) .atm-t{background:var(--pcb-accent-soft)}
.pcb-about-team .atm-t img{filter:grayscale(1) contrast(1.15);mix-blend-mode:multiply}
.pcb-about-team figcaption{display:grid;margin-top:10px}
.pcb-about-team figcaption b{font-size:15px;font-weight:500}
.pcb-about-team figcaption span{font-size:13px;color:var(--pcb-soft)}
@media (max-width:640px){.pcb-about-team .atm-h{font-size:24px}.pcb-about-team .atm-grid{grid-template-columns:1fr 1fr;gap:28px 8px}.pcb-about-team figcaption b{font-size:14px}}
`
  ),

  b(
    'about-highlights',
    'about',
    'História com palavras marcadas',
    'about-highlighted-columns',
    `
<p class="ahl-p"><b>A {{brand}}</b> começou em <mark class="m1">2019</mark>, numa sala pequena em <mark class="m2">Sua Cidade</mark>, com uma ideia simples: resolver bem uma coisa só. Conte aqui a sua história em 110 a 160 palavras. Fale de quem começou, do primeiro cliente, como <mark class="m3">a Empresa Exemplo</mark>, e do que aprendeu no caminho. Diga o que vocês fazem melhor que ninguém, por exemplo <mark class="m1">atendimento em até duas horas</mark>, e para quem fazem. Cite números de verdade: <mark class="m2">1.240 clientes</mark>, <mark class="m3">18 cidades</mark>, uma equipe de doze pessoas. Explique por que escolheram trabalhar desse jeito e o que não fazem de jeito nenhum. Termine com um convite direto, sem rodeio, do jeito que vocês falariam com alguém no balcão. <a class="ahl-go" href="#contato">Vamos conversar? Escreve pra gente.</a></p>`,
    `
.pcb-about-highlights{padding-block:120px;padding-inline:24px}
.pcb-about-highlights .ahl-p{columns:2;column-gap:32px;font-size:clamp(22px,2.1vw,32px);line-height:1.18;color:var(--pcb-soft);text-align:justify;-webkit-hyphens:auto;hyphens:auto}
.pcb-about-highlights .ahl-p b{color:var(--pcb-ink);font-weight:inherit}
.pcb-about-highlights mark,.pcb-about-highlights .ahl-go{color:var(--pcb-ink);padding:0 .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.pcb-about-highlights .m1{background:var(--pcb-accent-soft)}
.pcb-about-highlights .m2{background:var(--pcb-tone2)}
.pcb-about-highlights .m3{background:color-mix(in srgb,var(--pcb-accent) 32%,var(--pcb-bg))}
.pcb-about-highlights .ahl-go{background:var(--pcb-accent);color:var(--pcb-accent-ink);text-decoration:none}
@media (max-width:640px){.pcb-about-highlights{padding:96px 18px}.pcb-about-highlights .ahl-p{columns:1;font-size:20px;line-height:1.25;text-align:left}.pcb-about-highlights .ahl-go{display:block;margin-top:24px;padding:12px}}
`
  ),

  b(
    'about-pinned-team',
    'about',
    'Título parado, retratos passando',
    'about-pinned-title-portraits',
    `
<div class="apt-wrap">
  <div class="apt-pin"><h2 class="pcb-d">Nossa gente</h2></div>
  <div class="apt-list">${['Ana Souza|Fundadora', 'Bruno Lima|Atendimento', 'Carla Dias|Projetos', 'Davi Rocha|Financeiro']
    .map((p, i) => {
      const [n, r] = p.split('|');
      return `<figure class="apt-f">${IMG('retrato ' + (i + 1))}<figcaption><b>${n}</b><span>${r}</span><p>Uma frase de até 30 palavras sobre esta pessoa e o que ela faz por quem chega.</p></figcaption></figure>`;
    })
    .join('')}</div>
</div>`,
    `
.pcb-about-pinned-team{padding:0;overflow:clip}
.pcb-about-pinned-team .apt-wrap{position:relative}
.pcb-about-pinned-team .apt-pin{position:sticky;top:0;z-index:2;height:100svh;display:grid;place-items:center;pointer-events:none;mix-blend-mode:difference;color:#fff;margin-bottom:-100svh}
.pcb-about-pinned-team .apt-pin h2{font-size:clamp(88px,12vw,180px);line-height:.85;letter-spacing:-.05em;font-weight:800;text-align:center}
.pcb-about-pinned-team .apt-list{display:grid;gap:60svh;padding:60svh clamp(20px,4vw,48px) 40svh}
.pcb-about-pinned-team .apt-f{margin:0;width:28vw}
.pcb-about-pinned-team .apt-f:nth-child(odd){margin-left:8.3%}
.pcb-about-pinned-team .apt-f:nth-child(even){justify-self:end;margin-right:8.3%}
.pcb-about-pinned-team .apt-f img{aspect-ratio:4/5;height:auto;border-radius:0}
.pcb-about-pinned-team figcaption{display:grid;margin-top:12px}
.pcb-about-pinned-team figcaption b{font-size:18px;font-weight:500}
.pcb-about-pinned-team figcaption span{font-size:14px;color:var(--pcb-soft)}
.pcb-about-pinned-team figcaption p{margin-top:8px;max-width:280px;font-size:15px}
@media (max-width:640px){.pcb-about-pinned-team .apt-pin{height:auto;place-items:start center;padding-top:16px;margin-bottom:0}.pcb-about-pinned-team .apt-pin h2{font-size:17vw}.pcb-about-pinned-team .apt-list{gap:48px;padding:40px 20px 64px}.pcb-about-pinned-team .apt-f{width:72%;margin:0!important}}
`
  ),

  b(
    'about-place',
    'about',
    'Foto do lugar, mapa e fatos',
    'about-photo-tile-facts',
    `
<h2 class="apl-h pcb-d">Onde a gente está</h2>
<p class="apl-lead">Três linhas sobre o lugar: como é chegar, o que tem por perto e por que escolheram ficar ali.</p>
<div class="apl-row">
  <div class="apl-ph">${IMG('foto do lugar 16:10')}<p class="apl-note">Um parágrafo curto, de até 35 palavras, sobre um detalhe do lugar que quem visita sempre comenta.</p></div>
  <div class="apl-side"><div class="apl-map"><svg viewBox="0 0 200 140" aria-label="Mapa da região" role="img"><path d="M30 40 70 18l52 10 44-8 18 40-20 44-58 18-60-6-30-34z"/><circle cx="112" cy="70" r="7"/></svg></div>
  <dl class="apl-facts"><div><dt>Altitude</dt><dd>760 m</dd></div><div><dt>Do centro</dt><dd>12 km</dd></div><div><dt>Melhor época</dt><dd>Abril a junho</dd></div><div><dt>Horário local</dt><dd>GMT-3</dd></div></dl></div>
</div>`,
    `
.pcb-about-place{padding-block:clamp(80px,14vh,140px)}
.pcb-about-place .apl-h{font-size:clamp(40px,4vw,60px);line-height:1;letter-spacing:-.02em}
.pcb-about-place .apl-lead{margin-top:24px;max-width:50%;font-size:clamp(18px,1.5vw,22px)}
.pcb-about-place .apl-row{display:grid;grid-template-columns:8fr 4fr;gap:16px;margin-top:72px;align-items:start}
.pcb-about-place .apl-ph{position:relative;aspect-ratio:16/10;overflow:hidden;border-radius:min(var(--pcb-radius),10px)}
.pcb-about-place .apl-note{position:absolute;top:0;right:0;width:320px;padding:20px;background:var(--pcb-bg);font-size:16px}
.pcb-about-place .apl-map{height:calc((100vw - 2 * clamp(20px,4vw,48px)) * 8 / 12 * 10 / 16 * .6);display:grid;place-items:center;background:var(--pcb-accent-soft);border-radius:min(var(--pcb-radius),10px)}
.pcb-about-place .apl-map svg{width:80%;height:80%}
.pcb-about-place .apl-map path{fill:var(--pcb-bg)}
.pcb-about-place .apl-map circle{fill:var(--pcb-accent)}
.pcb-about-place .apl-facts{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px;font-size:14px}
.pcb-about-place dt{color:var(--pcb-soft)}
.pcb-about-place dd{margin:0}
@media (max-width:760px){.pcb-about-place .apl-h{font-size:9vw}.pcb-about-place .apl-lead{max-width:none;font-size:18px}.pcb-about-place .apl-row{grid-template-columns:1fr;margin-top:40px}.pcb-about-place .apl-ph{aspect-ratio:auto;overflow:visible}.pcb-about-place .apl-ph img{aspect-ratio:4/3;height:auto}.pcb-about-place .apl-note{position:static;width:auto;padding:16px 0 0}.pcb-about-place .apl-map{height:auto;aspect-ratio:3/2}}
`
  ),

  b(
    'about-shaped',
    'about',
    'Painel escuro com foto recortada em forma',
    'about-shaped-portrait-panel',
    `
<div class="ash-panel">
  <h2 class="ash-h pcb-d">Feito à mão,<br>com calma</h2>
  <div class="ash-shape">${IMG('foto da pessoa ou da oficina')}</div>
  <div class="ash-text"><div><h3>Como começou</h3><p>Quatro linhas sobre o começo, com um detalhe real que ninguém mais poderia contar.</p></div><div><h3>Como fazemos</h3><p>Quatro linhas sobre o jeito de trabalhar, o que é feito à mão e o que nunca muda.</p></div><a class="pcb-btn" href="#contato">{{cta}}</a></div>
</div>`,
    `
.pcb-about-shaped{padding:20px}
.pcb-about-shaped .ash-panel{position:relative;min-height:110svh;overflow:hidden;border-radius:12px;background:#1d1b19;color:#f2ede4}
.pcb-about-shaped .ash-h{position:absolute;top:56px;left:56px;font-size:clamp(40px,4.4vw,64px);line-height:1.02;letter-spacing:-.03em}
.pcb-about-shaped .ash-shape{position:absolute;left:56px;bottom:-8vw;width:38vw;aspect-ratio:1;overflow:hidden;border-radius:50% 50% 0 0/40% 40% 0 0}
.pcb-about-shaped .ash-text{position:absolute;top:56px;left:63%;width:300px;display:grid;gap:64px;justify-items:start}
.pcb-about-shaped .ash-text h3{font-size:22px;margin-bottom:10px}
.pcb-about-shaped .ash-text p{font-size:15px;opacity:.8}
@media (max-width:760px){.pcb-about-shaped{padding:10px}.pcb-about-shaped .ash-panel{min-height:0;display:flex;flex-direction:column;gap:40px;padding:40px 24px 0}.pcb-about-shaped .ash-h{position:static;font-size:8.5vw}.pcb-about-shaped .ash-text{position:static;width:auto;gap:32px}.pcb-about-shaped .ash-shape{order:3;position:relative;left:auto;bottom:auto;width:86vw;align-self:center;margin-bottom:-21vw}}
`
  ),
];
