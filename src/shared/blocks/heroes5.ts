import { b } from './base';

// Third batch of heroes (taste-skill blueprints, MIT), part 3.

const SR = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
const IMG = (label: string, cls = '', style = '') => `<img class="pcb-ph${cls ? ' ' + cls : ''}" src="{{img:${label}}}" alt=""${style ? ` style="${style}"` : ''}>`;
const LINKS = (n = 3) => ['Como funciona', 'Preços', 'Dúvidas', 'Contato', 'Blog'].slice(0, n).map((l, i) => `<a href="#${['como-funciona', 'precos', 'perguntas', 'contato', 'blog'][i]}">${l}</a>`).join('');

export const HEROES5 = [
  b(
    'hero-stepped-title',
    'hero',
    'Título em degrau com duas fotos',
    'stepped-title-two-photos',
    `
<header class="hst2-top"><a href="#sobre">Sobre</a><strong class="pcb-d">{{brand}}</strong><a href="#comecar">{{cta}}</a></header>
${IMG('paisagem pequena', 'hst2-land')}
<h1 class="hst2-h"><span>Casa</span><span>de praia</span></h1>
${IMG('foto 4:5', 'hst2-tall')}
<p class="hst2-sub">Uma frase de apoio de até 36 caracteres por linha sobre o lugar.</p>`,
    `
.pcb-hero-stepped-title{height:100svh;min-height:640px;padding:0 6vw;overflow:hidden;background:#f3f1ec}
.pcb-hero-stepped-title .hst2-top{display:flex;justify-content:space-between;padding:24px 0;font-size:15px}
.pcb-hero-stepped-title .hst2-top a{text-decoration:none}
.pcb-hero-stepped-title .hst2-land{position:absolute;right:6vw;top:10%;width:22vw;aspect-ratio:16/10;height:auto;border-radius:0}
.pcb-hero-stepped-title .hst2-h{position:absolute;left:calc(6vw + 7.3vw);right:6vw;top:calc(44% - .8em);font-family:Georgia,'Times New Roman',serif;font-weight:300;font-size:clamp(64px,8.3vw,128px);line-height:1}
.pcb-hero-stepped-title .hst2-h span{display:block}
.pcb-hero-stepped-title .hst2-h span+span{padding-left:29vw}
.pcb-hero-stepped-title .hst2-tall{position:absolute;left:calc(6vw + 7.3vw);top:calc(44% + 24px);width:29vw;aspect-ratio:4/5;height:auto;border-radius:0}
.pcb-hero-stepped-title .hst2-sub{position:absolute;left:calc(6vw + 36.5vw);top:calc(44% + 1.4 * clamp(64px,8.3vw,128px));max-width:36ch;font-size:20px;color:var(--pcb-soft)}
@media (max-width:640px){.pcb-hero-stepped-title{padding:0 20px}.pcb-hero-stepped-title .hst2-land{right:20px;top:72px;width:46%}.pcb-hero-stepped-title .hst2-h{left:20px;right:20px;top:calc(72px + 46vw * .62 + 24px);font-size:15vw}.pcb-hero-stepped-title .hst2-h span+span{padding-left:22vw}.pcb-hero-stepped-title .hst2-tall{left:20px;top:auto;bottom:-20%;width:72%}.pcb-hero-stepped-title .hst2-sub{display:none}}
`
  ),

  b(
    'hero-three-prints',
    'hero',
    'Três fotos penduradas num varal',
    'three-prints-one-line',
    `
<header class="htp-top"><strong class="pcb-d">{{brand}}</strong><nav>${LINKS(3)}</nav><a href="#comecar">{{cta}}</a></header>
<div class="htp-rail">
  <div class="htp-a">${IMG('foto quadrada')}<h1>Fotografia de<br>casas e pessoas</h1><p>Uma frase de apoio de até 30 caracteres por linha.</p></div>
  <figure class="htp-b">${IMG('retrato 3:4')}<figcaption>Casa em Sua cidade, 2025</figcaption></figure>
  <figure class="htp-c">${IMG('paisagem 16:10')}<figcaption>Varanda, fim de tarde</figcaption></figure>
</div>`,
    `
.pcb-hero-three-prints{min-height:100svh;padding:0 5vw;overflow:hidden}
.pcb-hero-three-prints .htp-top{display:grid;grid-template-columns:1fr auto 1fr;padding:24px 0;font-size:15px}
.pcb-hero-three-prints .htp-top nav{display:flex;gap:24px}
.pcb-hero-three-prints .htp-top a{text-decoration:none}
.pcb-hero-three-prints .htp-top>a{justify-self:end}
.pcb-hero-three-prints .htp-rail{display:grid;grid-template-columns:2fr 1fr 4fr 1fr 4fr;align-items:start;margin-top:calc(18svh - 72px)}
.pcb-hero-three-prints img{height:auto;border-radius:0}
.pcb-hero-three-prints .htp-a img{aspect-ratio:1}
.pcb-hero-three-prints .htp-a h1{margin-top:24px;font-weight:300;font-size:clamp(28px,2.8vw,44px);line-height:1.1}
.pcb-hero-three-prints .htp-a p{margin-top:12px;max-width:30ch;font-size:16px;color:var(--pcb-soft)}
.pcb-hero-three-prints figure{margin:0}
.pcb-hero-three-prints .htp-b{grid-column:3}.pcb-hero-three-prints .htp-b img{aspect-ratio:3/4}
.pcb-hero-three-prints .htp-c{grid-column:5;margin-right:-12vw}.pcb-hero-three-prints .htp-c img{aspect-ratio:16/10}
.pcb-hero-three-prints figcaption{margin-top:8px;font-size:14px}
@media (max-width:640px){.pcb-hero-three-prints{padding:0 20px}.pcb-hero-three-prints .htp-top{grid-template-columns:1fr auto}.pcb-hero-three-prints .htp-top nav{display:none}.pcb-hero-three-prints .htp-rail{display:grid;grid-template-columns:1fr 1fr;margin-top:24px;gap:0}.pcb-hero-three-prints .htp-b{grid-column:1/-1;grid-row:1;width:72%}.pcb-hero-three-prints .htp-a{grid-column:1/-1;grid-row:2;display:grid;grid-template-columns:1fr 38%;gap:12px;margin-top:24px}.pcb-hero-three-prints .htp-a img{grid-column:2;grid-row:1/3;position:relative}.pcb-hero-three-prints .htp-a h1{grid-row:1;align-self:end;font-size:8vw}.pcb-hero-three-prints .htp-a p{grid-column:1}.pcb-hero-three-prints .htp-c{grid-column:1/-1;margin:32px -20px 0}}
`
  ),

  b(
    'hero-two-prints-dark',
    'hero',
    'Duas fotos acesas no escuro',
    'two-prints-in-darkness',
    `
<header class="hpd-top"><nav><strong class="pcb-d">{{brand}}</strong>${LINKS(3)}</nav><a class="hpd-btn" href="#comecar">{{cta}}</a></header>
${IMG('retrato 4:5 escuro', 'hpd-big')}${IMG('quadrada escura', 'hpd-small')}
<h1 class="hpd-h">Objetos que contam<br>uma história</h1>
<p class="hpd-sub">Uma frase de apoio de até 24 caracteres por linha.</p>`,
    `
.pcb-hero-two-prints-dark{height:100svh;min-height:640px;padding:0 30px;background:#121416;color:#e9e6df}
.pcb-hero-two-prints-dark .hpd-top{display:flex;justify-content:space-between;align-items:center;padding:30px 0;font-size:15px}
.pcb-hero-two-prints-dark .hpd-top nav{display:flex;gap:24px;align-items:baseline}
.pcb-hero-two-prints-dark .hpd-top a{text-decoration:none}
.pcb-hero-two-prints-dark .hpd-btn{display:flex;align-items:center;height:40px;padding:0 18px;background:#e9e6df;color:#121416!important;font-weight:600}
.pcb-hero-two-prints-dark .hpd-big{position:absolute;left:41.6%;top:14%;width:34vw;max-height:76svh;aspect-ratio:4/5;height:auto;border-radius:0}
.pcb-hero-two-prints-dark .hpd-small{position:absolute;left:8.3%;top:52%;width:12vw;aspect-ratio:1;height:auto;filter:brightness(.7);border-radius:0}
.pcb-hero-two-prints-dark .hpd-h{position:absolute;left:30px;bottom:30px;font-size:clamp(26px,2.5vw,40px);line-height:1.15;font-weight:400}
.pcb-hero-two-prints-dark .hpd-sub{position:absolute;right:30px;bottom:34px;max-width:24ch;font-size:16px;color:#8f8c86}
@media (max-width:640px){.pcb-hero-two-prints-dark{padding:0 20px}.pcb-hero-two-prints-dark .hpd-top nav a{display:none}.pcb-hero-two-prints-dark .hpd-big{left:auto;right:20px;top:12%;width:78%}.pcb-hero-two-prints-dark .hpd-small{left:20px;top:calc(12% + 78vw * 1.25 - 24px - 30vw);width:30%}.pcb-hero-two-prints-dark .hpd-h{left:20px;bottom:84px;font-size:6.4vw}.pcb-hero-two-prints-dark .hpd-sub{left:20px;right:auto;bottom:24px;font-size:15px}}
`
  ),

  b(
    'hero-void-axis',
    'hero',
    'Vazio em cima, frase no eixo embaixo',
    'void-then-statement-on-axis',
    `
<header class="hva-top"><strong class="pcb-d">{{brand}}</strong><nav>${LINKS(2)}</nav><a href="#comecar">{{cta}}</a></header>
<p class="hva-sub">Uma frase de apoio de até 32 caracteres por linha, ao lado do título.</p>
<h1 class="hva-h pcb-d">Projetos com<br>tempo e cuidado</h1>`,
    `
.pcb-hero-void-axis{height:100svh;min-height:600px;padding:0 48px}
.pcb-hero-void-axis .hva-top{position:relative;display:grid;grid-template-columns:42% 1fr auto;padding-top:44px;font-size:15px}
.pcb-hero-void-axis .hva-top nav{display:flex;gap:24px}
.pcb-hero-void-axis .hva-top a{text-decoration:none}
.pcb-hero-void-axis .hva-h{position:absolute;left:42%;right:48px;bottom:72px;font-size:clamp(48px,6.6vw,104px);line-height:.95;letter-spacing:-.04em;font-weight:500}
.pcb-hero-void-axis .hva-sub{position:absolute;left:48px;bottom:76px;max-width:32ch;font-size:18px;color:var(--pcb-soft)}
@media (max-width:640px){.pcb-hero-void-axis{padding:0 20px}.pcb-hero-void-axis .hva-top{grid-template-columns:1fr auto;padding-top:24px}.pcb-hero-void-axis .hva-top nav{display:none}.pcb-hero-void-axis .hva-h{left:20px;right:20px;bottom:calc(28px + 140px);font-size:12.5vw}.pcb-hero-void-axis .hva-sub{left:20px;right:20px;bottom:28px;font-size:17px}}
`
  ),

  b(
    'hero-two-ink',
    'hero',
    'Campo de cor e frase em duas tintas',
    'colour-field-two-ink-statement',
    `
<strong class="hti-mark">{{brand}}</strong><a class="hti-act" href="#comecar">{{cta}}</a>
<h1 class="hti-h pcb-d"><span>Bem-vindo</span><span>de volta</span></h1>
<p class="hti-sub">Uma frase de apoio no canto, sobre o que muda para quem chega.</p>`,
    `
.pcb-hero-two-ink{height:100svh;min-height:600px;padding:0;background:var(--pcb-accent)}
.pcb-hero-two-ink .hti-mark,.pcb-hero-two-ink .hti-act{position:absolute;top:3%;font-size:15px}
.pcb-hero-two-ink .hti-mark{left:3%;color:color-mix(in srgb,var(--pcb-accent) 25%,#fff)}
.pcb-hero-two-ink .hti-act{right:3%;color:var(--pcb-deep);text-underline-offset:4px}
.pcb-hero-two-ink .hti-h{position:absolute;left:3%;top:15%;display:grid;font-size:clamp(90px,14vw,220px);line-height:.82;letter-spacing:-.03em;font-weight:900}
.pcb-hero-two-ink .hti-h span:first-child{color:color-mix(in srgb,var(--pcb-accent) 25%,#fff)}
.pcb-hero-two-ink .hti-h span:last-child{color:color-mix(in srgb,var(--pcb-accent) 30%,#000)}
.pcb-hero-two-ink .hti-sub{position:absolute;right:3%;bottom:4%;width:24vw;text-align:right;font-size:17px;color:color-mix(in srgb,var(--pcb-accent) 25%,#fff)}
@media (max-width:640px){.pcb-hero-two-ink .hti-mark,.pcb-hero-two-ink .hti-act{font-size:14px;top:16px}.pcb-hero-two-ink .hti-mark{left:16px}.pcb-hero-two-ink .hti-act{right:16px}.pcb-hero-two-ink .hti-h{left:16px;top:16%;font-size:21vw}.pcb-hero-two-ink .hti-sub{left:16px;right:auto;bottom:24px;width:80%;text-align:left;font-size:16px}}
`
  ),

  b(
    'hero-one-word',
    'hero',
    'Uma palavra tão grande que a tela corta',
    'one-word-cropped',
    `
<header class="how2-top"><strong class="pcb-d">{{brand}}</strong><nav>${LINKS(3)}</nav></header>
<div class="how2-copy"><p>Uma frase de apoio de até 34 caracteres por linha, logo no começo.</p><a class="pcb-btn" href="#comecar">{{cta}}</a></div>
<h1 class="how2-w pcb-d">Forma</h1>`,
    `
.pcb-hero-one-word{height:100svh;min-height:600px;padding:0 28px;overflow:hidden}
.pcb-hero-one-word .how2-top{display:flex;justify-content:space-between;padding-top:28px;font-size:16px}
.pcb-hero-one-word .how2-top nav{display:flex;gap:24px;font-size:15px}
.pcb-hero-one-word .how2-top a{text-decoration:none}
.pcb-hero-one-word .how2-copy{margin-top:72px;display:grid;gap:20px;justify-items:start}
.pcb-hero-one-word .how2-copy p{max-width:34ch;font-size:clamp(20px,1.7vw,26px)}
.pcb-hero-one-word .how2-copy .pcb-btn{border-radius:0}
.pcb-hero-one-word .how2-w{position:absolute;left:-8vw;bottom:calc(-.2em);font-size:clamp(300px,46vw,760px);line-height:.8;white-space:nowrap;font-weight:900;letter-spacing:-.05em;text-transform:uppercase;color:var(--pcb-accent)}
@media (max-width:640px){.pcb-hero-one-word{padding:0 20px}.pcb-hero-one-word .how2-top nav{display:none}.pcb-hero-one-word .how2-copy{width:45%;margin-top:40px}.pcb-hero-one-word .how2-copy p{font-size:17px}.pcb-hero-one-word .how2-w{left:auto;right:-12vw;top:-10svh;bottom:-10svh;writing-mode:vertical-rl;font-size:62vw}}
`
  ),

  b(
    'hero-window',
    'hero',
    'Janela pequena que abre até as bordas',
    'window-opens-to-the-edges',
    `
<div class="hwn-wrap"><div class="hwn-stage">
  <div class="hwn-pic">${IMG('foto de tela cheia')}</div>
  <header class="hwn-top"><strong class="pcb-d">{{brand}}</strong><nav>${LINKS(3)}</nav></header>
  <h1 class="hwn-h pcb-d">Uma casa<br>no mato</h1>
  <div class="hwn-r"><p>Uma frase de apoio de até 26 caracteres por linha.</p><a class="pcb-btn" href="#comecar">{{cta}}</a></div>
</div></div>`,
    `
.pcb-hero-window{padding:0;overflow:clip}
.pcb-hero-window .hwn-wrap{height:200svh;view-timeline:--hwn block}
.pcb-hero-window .hwn-stage{position:sticky;top:0;height:100svh;overflow:hidden}
.pcb-hero-window .hwn-pic{position:absolute;inset:0;clip-path:inset(14% 32% 14% 32%)}
.pcb-hero-window .hwn-pic img{border-radius:0}
.pcb-hero-window .hwn-top{position:relative;z-index:1;display:flex;justify-content:space-between;padding:28px 32px;font-size:15px}
.pcb-hero-window .hwn-top nav{display:flex;gap:24px}
.pcb-hero-window .hwn-top a{text-decoration:none}
.pcb-hero-window .hwn-h{position:absolute;z-index:1;left:32px;bottom:14%;font-size:clamp(40px,4.4vw,64px);line-height:.95;letter-spacing:-.02em}
.pcb-hero-window .hwn-r{position:absolute;z-index:1;right:32px;bottom:14%;width:22vw;display:grid;gap:16px;justify-items:start;font-size:18px}
.pcb-hero-window .hwn-r .pcb-btn{border-radius:0}
@supports (animation-timeline:view()){
  .pcb-hero-window .hwn-pic{animation:pcb-hwn linear both;animation-timeline:--hwn;animation-range:contain 0% contain 66%}
  .pcb-hero-window :is(.hwn-h,.hwn-r){animation:pcb-hwn-t linear both;animation-timeline:--hwn;animation-range:contain 0% contain 30%}
}
@supports not (animation-timeline:view()){.pcb-hero-window .hwn-wrap{height:100svh}.pcb-hero-window .hwn-pic{clip-path:none}.pcb-hero-window .hwn-stage{color:#fff}.pcb-hero-window .hwn-h,.pcb-hero-window .hwn-r{text-shadow:0 2px 20px rgba(0,0,0,.4)}}
@keyframes pcb-hwn{to{clip-path:inset(0 0 0 0)}}
@keyframes pcb-hwn-t{to{opacity:0;transform:translateY(-40px)}}
@media (prefers-reduced-motion:reduce){.pcb-hero-window .hwn-wrap{height:100svh}.pcb-hero-window .hwn-pic{clip-path:none;animation:none}}
@media (max-width:640px){.pcb-hero-window .hwn-pic{clip-path:inset(30% 11% 25% 11%)}.pcb-hero-window .hwn-top{padding:20px}.pcb-hero-window .hwn-top nav{display:none}.pcb-hero-window .hwn-h{left:20px;top:72px;bottom:auto;font-size:10vw}.pcb-hero-window .hwn-r{left:20px;right:20px;bottom:24px;width:auto;font-size:16px}.pcb-hero-window .hwn-r .pcb-btn{width:100%}}
`
  ),

  b(
    'hero-ring',
    'hero',
    'Anel de fotos em volta do título',
    'ring-of-frames-around-the-headline',
    `
<header class="hrg-top"><strong class="pcb-d">{{brand}}</strong><nav>${LINKS(3)}</nav></header>
<div class="hrg-ring">${Array.from({ length: 20 }, (_, i) => {
      const a = (i / 20) * Math.PI * 2 - Math.PI / 2;
      const x = 50 + 39 * Math.cos(a);
      const y = 50 + 34 * Math.sin(a);
      const w = Math.round(100 + 50 * ((Math.sin(a) + 1) / 2));
      const rot = Math.max(-30, Math.min(30, (Math.cos(a) * -25)));
      return `<a href="#" class="hrg-f" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${w}px;rotate:${rot.toFixed(0)}deg"><img class="pcb-ph" src="{{img:projeto ${i + 1}}}" alt="" style="aspect-ratio:${i % 2 ? '3/4' : '4/3'}"><span>Projeto ${i + 1}, ${2025 - (i % 5)}</span></a>`;
    }).join('')}</div>
<div class="hrg-core"><h1 class="pcb-d">Vinte anos<br>de projetos</h1><p class="hrg-sub">Uma frase de apoio de até 40 caracteres por linha.</p><a class="hrg-btn" href="#comecar">{{cta}}</a></div>`,
    `
.pcb-hero-ring{height:100svh;min-height:680px;padding:0;overflow:hidden;background:#111;color:#f0ece5}
.pcb-hero-ring .hrg-top{position:relative;z-index:2;display:flex;justify-content:space-between;padding:32px;font-size:15px}
.pcb-hero-ring .hrg-top nav{display:flex;gap:24px}
.pcb-hero-ring .hrg-top a{text-decoration:none}
.pcb-hero-ring .hrg-ring{position:absolute;inset:0}
.pcb-hero-ring .hrg-f{position:absolute;translate:-50% -50%;transition:opacity .2s,filter .2s}
.pcb-hero-ring .hrg-f img{height:auto;border-radius:0}
.pcb-hero-ring .hrg-f span{${SR}}
.pcb-hero-ring .hrg-ring:has(.hrg-f:is(:hover,:focus-visible)) .hrg-f:not(:hover):not(:focus-visible){opacity:.45}
.pcb-hero-ring .hrg-core{position:absolute;left:50%;top:50%;translate:-50% -50%;width:min(600px,80vw);display:grid;justify-items:center;gap:24px;text-align:center}
.pcb-hero-ring h1{font-size:clamp(44px,5.4vw,80px);line-height:.95}
.pcb-hero-ring .hrg-sub{max-width:40ch;font-size:18px}
.pcb-hero-ring .hrg-btn{display:flex;align-items:center;height:48px;padding:0 24px;background:#f0ece5;color:#111;font-weight:600;text-decoration:none}
@media (max-width:640px){.pcb-hero-ring .hrg-top nav{display:none}.pcb-hero-ring .hrg-top{padding:20px}.pcb-hero-ring .hrg-ring{inset:0 -16vw}.pcb-hero-ring .hrg-f{width:72px!important}.pcb-hero-ring .hrg-f:nth-child(odd){display:none}.pcb-hero-ring h1{font-size:10.5vw}.pcb-hero-ring .hrg-sub{font-size:16px}.pcb-hero-ring .hrg-btn{width:100%;justify-content:center}}
`
  ),

  b(
    'hero-midline-rail',
    'hero',
    'Foto inteira com a barra no meio',
    'navigation-on-the-midline',
    `
<div class="hmr-ph">${IMG('foto de tela cheia, assunto cortado no meio')}</div>
<div class="hmr-rail"><h1 class="pcb-d">{{brand}}, estúdio de som</h1><p>Uma frase de apoio de até 44 caracteres por linha.</p><nav>${LINKS(2)}<a class="hmr-btn" href="#comecar">{{cta}}</a></nav></div>
<div class="hmr-ph hmr-2">${IMG('detalhe do mesmo assunto')}</div>`,
    `
.pcb-hero-midline-rail{padding:0;overflow:clip;color:#f4f1ea}
.pcb-hero-midline-rail .hmr-ph img{border-radius:0}
.pcb-hero-midline-rail .hmr-ph:first-child{height:calc(50svh - 32px)}
.pcb-hero-midline-rail .hmr-ph:first-child img{object-position:center 30%}
.pcb-hero-midline-rail .hmr-2{height:100svh}
.pcb-hero-midline-rail .hmr-rail{position:sticky;top:0;z-index:2;display:grid;grid-template-columns:5fr 4fr 3fr;align-items:center;gap:16px;height:64px;padding:0 24px;background:rgba(0,0,0,.35)}
.pcb-hero-midline-rail .hmr-rail h1{font-size:clamp(22px,2.6vw,40px);font-weight:500;white-space:nowrap}
.pcb-hero-midline-rail .hmr-rail p{font-size:18px;max-width:44ch}
.pcb-hero-midline-rail .hmr-rail nav{display:flex;justify-content:flex-end;align-items:center;gap:20px;font-size:15px}
.pcb-hero-midline-rail .hmr-rail a{text-decoration:none}
.pcb-hero-midline-rail .hmr-btn{display:flex;align-items:center;height:36px;padding:0 14px;background:#f4f1ea;color:#1a1a1a!important;font-weight:600}
@media (max-width:760px){.pcb-hero-midline-rail .hmr-rail{grid-template-columns:1fr auto;height:auto;min-height:56px;padding:8px 20px}.pcb-hero-midline-rail .hmr-rail h1{font-size:22px;white-space:normal}.pcb-hero-midline-rail .hmr-rail p,.pcb-hero-midline-rail .hmr-rail nav a:not(.hmr-btn){display:none}}
`
  ),

  b(
    'hero-sky-horizon',
    'hero',
    'Título no céu, frase no horizonte',
    'title-in-the-sky-line-on-the-horizon',
    `
${IMG('foto larga com céu aberto em cima', 'hsk2-bg')}
<header class="hsk2-top"><strong class="pcb-d">{{brand}}</strong><nav>${LINKS(3)}</nav><a class="hsk2-btn" href="#comecar">{{cta}}</a></header>
<h1 class="hsk2-h pcb-d"><span>Hotel</span><span>na beira do lago</span></h1>
<p class="hsk2-line"><span>Quartos com vista,</span><span>café na varanda.</span></p>`,
    `
.pcb-hero-sky-horizon{height:100svh;min-height:600px;padding:0;color:#24333c}
.pcb-hero-sky-horizon .hsk2-bg{position:absolute;inset:0;border-radius:0}
.pcb-hero-sky-horizon .hsk2-top{position:relative;display:grid;grid-template-columns:8fr 3fr 1fr;align-items:center;padding:32px;font-size:15px}
.pcb-hero-sky-horizon .hsk2-top nav{display:flex;gap:20px}
.pcb-hero-sky-horizon .hsk2-top a{text-decoration:none}
.pcb-hero-sky-horizon .hsk2-btn{justify-self:end;display:flex;align-items:center;height:40px;padding:0 16px;background:#fbf9f4;color:#24333c;font-weight:600}
.pcb-hero-sky-horizon .hsk2-h{position:absolute;left:0;right:0;top:112px;display:grid;justify-items:center;font-size:clamp(56px,7.2vw,112px);line-height:.9;letter-spacing:-.03em}
.pcb-hero-sky-horizon .hsk2-line{position:absolute;left:0;right:0;top:calc(52% - 22px);display:grid;grid-template-columns:5fr 2fr 5fr;font-size:22px}
.pcb-hero-sky-horizon .hsk2-line span:first-child{text-align:right}
.pcb-hero-sky-horizon .hsk2-line span:last-child{grid-column:3}
@media (max-width:640px){.pcb-hero-sky-horizon .hsk2-top{grid-template-columns:1fr auto;padding:20px}.pcb-hero-sky-horizon .hsk2-top nav{display:none}.pcb-hero-sky-horizon .hsk2-btn{position:absolute;left:20px;right:20px;bottom:24px;justify-content:center;height:52px}.pcb-hero-sky-horizon .hsk2-h{top:96px;font-size:11vw;text-align:center}.pcb-hero-sky-horizon .hsk2-line{top:calc(96px + 22vw + 16px);display:grid;grid-template-columns:1fr;text-align:center;font-size:17px}.pcb-hero-sky-horizon .hsk2-line span{text-align:center!important;grid-column:1!important}}
`
  ),

  b(
    'hero-name-middle',
    'hero',
    'Nome atravessando o meio da tela',
    'name-across-the-middle',
    `
<div class="hnm-tl"><p>Uma frase de apoio em duas linhas sobre o que você faz e para quem.</p><a class="hnm-btn" href="#comecar">{{cta}}</a></div>
<nav class="hnm-tr">${LINKS(3)}</nav>
<h1 class="hnm-name pcb-d"><svg viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid meet" aria-label="{{brand}}" role="img"><text x="500" y="160" text-anchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs">{{brand}}</text></svg></h1>
<p class="hnm-bl">Design de interiores · Sua cidade</p>
<nav class="hnm-br"><a href="#">Instagram</a><a href="#">Pinterest</a></nav>
${IMG('primeira foto do trabalho', 'hnm-ph')}`,
    `
.pcb-hero-name-middle{height:100svh;min-height:600px;padding:0}
.pcb-hero-name-middle a{text-decoration:none}
.pcb-hero-name-middle .hnm-tl{position:absolute;top:18px;left:18px;max-width:36ch;display:grid;gap:16px;justify-items:start;font-size:18px}
.pcb-hero-name-middle .hnm-btn{display:flex;align-items:center;height:44px;padding:0 18px;background:var(--pcb-ink);color:var(--pcb-bg);font-weight:600;font-size:16px}
.pcb-hero-name-middle .hnm-tr{position:absolute;top:18px;right:18px;display:flex;gap:20px;font-size:15px}
.pcb-hero-name-middle .hnm-name{position:absolute;left:18px;right:18px;top:50%;translate:0 -50%}
.pcb-hero-name-middle .hnm-name svg{display:block;width:100%;height:auto;fill:currentColor;font-family:var(--pcb-display);font-weight:900;font-size:190px;letter-spacing:-6px}
.pcb-hero-name-middle .hnm-bl{position:absolute;left:18px;bottom:24px;font-size:16px}
.pcb-hero-name-middle .hnm-br{position:absolute;right:18px;bottom:24px;display:flex;gap:16px;font-size:15px}
.pcb-hero-name-middle .hnm-ph{display:none}
@media (max-width:640px){.pcb-hero-name-middle .hnm-tl{top:calc(22% + 28vw);left:16px;right:16px;font-size:17px}.pcb-hero-name-middle .hnm-btn{justify-self:stretch;justify-content:center}.pcb-hero-name-middle .hnm-tr{top:16px;right:16px}.pcb-hero-name-middle .hnm-tr a:not(:first-child){display:none}.pcb-hero-name-middle .hnm-name{left:16px;right:16px;top:22%;translate:none}.pcb-hero-name-middle .hnm-bl,.pcb-hero-name-middle .hnm-br{display:none}.pcb-hero-name-middle .hnm-ph{display:block;position:absolute;left:16px;right:16px;bottom:0;width:auto;height:38svh;border-radius:0}}
`
  ),

  b(
    'hero-moving-line',
    'hero',
    'Frase correndo por cima de uma foto quadrada',
    'square-over-a-moving-line',
    `
<header class="hml-top"><a href="#sobre">Sobre</a><strong class="pcb-d">{{brand}}</strong><a href="#contato">Contato</a></header>
<h1 style="${SR}">{{brand}}</h1>
<div class="hml-band" aria-hidden="true">${IMG('melhor detalhe', 'hml-sq')}<div class="hml-line pcb-d"><div class="hml-track">${Array.from({ length: 6 }, () => '<span>{{brand}}</span><i></i>').join('')}</div></div><div class="hml-line hml-in pcb-d"><div class="hml-track">${Array.from({ length: 6 }, () => '<span>{{brand}}</span><i></i>').join('')}</div></div></div>
<div class="hml-mid"><p>Uma frase de apoio em duas linhas, de até 36 caracteres cada.</p><small>Aberto de terça a domingo, 12h às 23h</small></div>
<footer class="hml-bot"><span>Rua Exemplo, 123 · Sua cidade</span><a class="hml-btn" href="#comecar">{{cta}}</a></footer>`,
    `
.pcb-hero-moving-line{height:100svh;min-height:680px;padding:0;overflow:hidden}
.pcb-hero-moving-line .hml-top{display:grid;grid-template-columns:1fr auto 1fr;padding:32px;font-size:15px}
.pcb-hero-moving-line .hml-top a{text-decoration:none}
.pcb-hero-moving-line .hml-top a:last-child{justify-self:end}
.pcb-hero-moving-line .hml-band{position:absolute;left:0;right:0;top:calc(360px - min(136px,9.5vw));height:min(272px,19vw)}
.pcb-hero-moving-line .hml-sq{position:absolute;left:50%;top:0;width:min(272px,19vw);height:100%;translate:-50% 0;border-radius:0}
.pcb-hero-moving-line .hml-line{position:absolute;inset:0;display:flex;align-items:center;overflow:hidden}
.pcb-hero-moving-line .hml-in{color:#fbfaf7;clip-path:inset(0 calc(50% - min(136px,9.5vw)))}
.pcb-hero-moving-line .hml-track{display:flex;align-items:center;flex:none;font-size:clamp(120px,15vw,230px);line-height:1;font-weight:500;letter-spacing:-.02em;white-space:nowrap;animation:pcb-hml 30s linear infinite}
.pcb-hero-moving-line .hml-track i{width:.24em;height:.24em;margin:0 .4em;border-radius:50%;background:currentColor}
@keyframes pcb-hml{to{transform:translateX(-50%)}}
.pcb-hero-moving-line .hml-mid{position:absolute;left:0;right:0;top:calc(360px + min(136px,9.5vw) + 150px);display:grid;justify-items:center;gap:24px;text-align:center}
.pcb-hero-moving-line .hml-mid p{max-width:36ch;font-size:22px}
.pcb-hero-moving-line .hml-mid small{font-size:17px}
.pcb-hero-moving-line .hml-bot{position:absolute;left:32px;right:32px;bottom:40px;display:flex;justify-content:space-between;align-items:center;font-size:16px}
.pcb-hero-moving-line .hml-btn{display:flex;align-items:center;height:48px;padding:0 22px;background:var(--pcb-ink);color:var(--pcb-bg);font-weight:600;text-decoration:none}
@media (max-width:640px){.pcb-hero-moving-line .hml-top{padding:20px}.pcb-hero-moving-line .hml-band{top:calc(26% - 23vw);height:46vw}.pcb-hero-moving-line .hml-sq{width:46vw}.pcb-hero-moving-line .hml-in{clip-path:inset(0 27vw)}.pcb-hero-moving-line .hml-track{font-size:34vw}.pcb-hero-moving-line .hml-mid{top:calc(26% + 23vw + 64px);padding:0 20px}.pcb-hero-moving-line .hml-mid p{font-size:18px}.pcb-hero-moving-line .hml-bot{left:20px;right:20px;bottom:20px;flex-direction:column;gap:12px}.pcb-hero-moving-line .hml-bot span{display:none}.pcb-hero-moving-line .hml-btn{width:100%;justify-content:center}}
`
  ),

  b(
    'hero-two-doors',
    'hero',
    'Duas portas para escolher',
    'two-doors-on-a-dark-wall',
    `
<header class="htd-top"><strong class="pcb-d">{{brand}}</strong><a href="#contato">Contato</a></header>
<h1 class="htd-h pcb-d">Duas exposições,<br>escolha por onde começar</h1>
<div class="htd-doors"><a href="#luz">${IMG('retrato 3:4 · porta 1')}<b>Luz</b><span>Fotografias de 1970 a 1990</span></a><a href="#sombra">${IMG('retrato 3:4 · porta 2')}<b>Sombra</b><span>Gravuras e desenhos</span></a></div>`,
    `
.pcb-hero-two-doors{height:100svh;min-height:680px;padding:0 32px;background:#111;color:#efebe4}
.pcb-hero-two-doors .htd-top{display:flex;justify-content:space-between;padding:32px 0;font-size:15px}
.pcb-hero-two-doors .htd-top a{text-decoration:none}
.pcb-hero-two-doors .htd-h{margin-top:24px;text-align:center;font-size:clamp(32px,3.4vw,52px);line-height:1.05}
.pcb-hero-two-doors .htd-doors{display:flex;justify-content:center;gap:80px;margin-top:56px}
.pcb-hero-two-doors .htd-doors a{width:280px;display:grid;gap:4px;text-decoration:none;transition:opacity .2s}
.pcb-hero-two-doors .htd-doors img{aspect-ratio:3/4;height:auto;border-radius:0;margin-bottom:12px}
.pcb-hero-two-doors .htd-doors b{font-size:22px;font-weight:500}
.pcb-hero-two-doors .htd-doors span{font-size:16px;color:#8f8b85}
.pcb-hero-two-doors .htd-doors:has(a:is(:hover,:focus-visible)) a:not(:hover):not(:focus-visible){opacity:.5}
@media (max-width:640px){.pcb-hero-two-doors{padding:0 16px}.pcb-hero-two-doors .htd-top{padding:20px 0}.pcb-hero-two-doors .htd-h{font-size:8vw;margin-top:24px}.pcb-hero-two-doors .htd-doors{gap:14px;margin-top:32px}.pcb-hero-two-doors .htd-doors a{width:168px}.pcb-hero-two-doors .htd-doors b{font-size:17px}.pcb-hero-two-doors .htd-doors span{font-size:14px}}
`
  ),

  b(
    'hero-top-bottom',
    'hero',
    'Título do topo até a borda de baixo',
    'title-from-top-to-bottom-edge',
    `
${IMG('foto com horizonte no meio', 'htb-bg')}
<div class="htb-grid">
  <div class="htb-r1"><h1 class="pcb-d"><span class="htb-l1">Terra</span></h1><nav><strong class="pcb-d">{{brand}}</strong>${LINKS(2)}</nav></div>
  <div class="htb-mid"><p>Uma frase de apoio de até 44 caracteres por linha, cruzando o horizonte.</p><a class="pcb-btn" href="#comecar">{{cta}}</a></div>
  <p class="htb-l2 pcb-d" aria-hidden="true">firme</p>
</div>`,
    `
.pcb-hero-top-bottom{height:100svh;min-height:640px;padding:0;color:#fbf9f4}
.pcb-hero-top-bottom .htb-bg{position:absolute;inset:0;border-radius:0}
.pcb-hero-top-bottom .htb-grid{position:relative;height:100%;display:grid;grid-template-rows:auto 1fr auto;padding:72px 32px 24px}
.pcb-hero-top-bottom .htb-r1{display:flex;justify-content:space-between;align-items:flex-start}
.pcb-hero-top-bottom h1,.pcb-hero-top-bottom .htb-l2{font-size:clamp(120px,13vw,200px);line-height:.85;font-weight:900;letter-spacing:-.04em;text-transform:uppercase}
.pcb-hero-top-bottom .htb-r1 nav{display:flex;gap:20px;margin-top:-40px;font-size:15px}
.pcb-hero-top-bottom .htb-r1 nav a{text-decoration:none}
.pcb-hero-top-bottom .htb-mid{align-self:center;margin-left:calc(30vw - 32px);max-width:44ch;display:grid;gap:16px;justify-items:start;font-size:18px}
.pcb-hero-top-bottom .htb-mid .pcb-btn{border-radius:0;font-size:18px}
.pcb-hero-top-bottom .htb-l2{padding-left:28vw}
@media (max-width:640px){.pcb-hero-top-bottom .htb-grid{padding:88px 16px 20px}.pcb-hero-top-bottom h1,.pcb-hero-top-bottom .htb-l2{font-size:19vw}.pcb-hero-top-bottom .htb-r1 nav{position:absolute;top:20px;right:16px;margin:0}.pcb-hero-top-bottom .htb-r1 nav a{display:none}.pcb-hero-top-bottom .htb-mid{margin-left:0;font-size:17px}.pcb-hero-top-bottom .htb-l2{padding-left:0;text-align:right}}
`
  ),

  b(
    'hero-arc',
    'hero',
    'Linha de produtos num arco',
    'line-up-on-an-arc',
    `
<header class="har-top"><div><h1 class="pcb-d">Sete sabores,<br>um de cada vez</h1><p>Uma frase de apoio sobre a linha de produtos.</p></div><a class="har-btn" href="#comecar">{{cta}}</a></header>
<div class="har-row">${['Limão', 'Maracujá', 'Uva', 'Morango', 'Laranja', 'Abacaxi', 'Hortelã']
      .map((n, i) => `<figure class="har-i">${IMG('sabor ' + n.toLowerCase() + ' recortado')}<figcaption><b class="pcb-d">${n}</b><span>${['Azedinho e leve', 'Doce e perfumado', 'Encorpado', 'Fresco e doce', 'Cítrico', 'Tropical', 'Refrescante'][i]}</span></figcaption></figure>`)
      .join('')}</div>`,
    `
.pcb-hero-arc{height:100svh;min-height:720px;padding:0;overflow:hidden;background:var(--pcb-deep);color:#fff}
.pcb-hero-arc .har-top{display:flex;justify-content:space-between;align-items:flex-start;padding:32px}
.pcb-hero-arc h1{font-size:clamp(32px,3.2vw,48px);line-height:1.05}
.pcb-hero-arc .har-top p{margin-top:12px;max-width:34ch;font-size:17px;opacity:.8}
.pcb-hero-arc .har-btn{display:flex;align-items:center;height:48px;padding:0 22px;background:#fff;color:#1a1a1a;font-weight:600;text-decoration:none}
.pcb-hero-arc .har-row{position:absolute;left:0;right:0;top:calc(50% - 225px);display:flex;align-items:flex-start;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 calc(50vw - 120px);scrollbar-width:none}
.pcb-hero-arc .har-row::-webkit-scrollbar{display:none}
.pcb-hero-arc .har-i{flex:none;width:240px;margin:0;scroll-snap-align:center;display:grid;justify-items:center;gap:12px;animation:pcb-har linear both;animation-timeline:view(inline)}
.pcb-hero-arc .har-i img{width:240px;height:450px;object-fit:contain;rotate:-6deg;background:transparent}
.pcb-hero-arc figcaption{display:grid;justify-items:center;text-align:center;opacity:0;animation:pcb-har-c linear both;animation-timeline:view(inline)}
.pcb-hero-arc figcaption b{font-size:clamp(28px,2.8vw,44px)}
.pcb-hero-arc figcaption span{font-size:17px}
@keyframes pcb-har{0%{transform:scale(.34) translateY(30px);filter:brightness(.25)}50%{transform:none;filter:none}100%{transform:scale(.34) translateY(30px);filter:brightness(.25)}}
@keyframes pcb-har-c{0%,40%{opacity:0}50%{opacity:1}60%,100%{opacity:0}}
@supports not (animation-timeline:view()){.pcb-hero-arc figcaption{opacity:1}}
@media (max-width:640px){.pcb-hero-arc .har-top{display:block;padding:20px}.pcb-hero-arc h1{font-size:8vw}.pcb-hero-arc .har-btn{position:absolute;left:20px;right:20px;bottom:20px;justify-content:center}.pcb-hero-arc .har-row{top:calc(46% - 25svh);padding:0 22.5vw;gap:0}.pcb-hero-arc .har-i{width:55vw}.pcb-hero-arc .har-i img{width:55vw;height:50svh}.pcb-hero-arc figcaption b{font-size:24px}.pcb-hero-arc figcaption span{font-size:16px}}
`
  ),
];
