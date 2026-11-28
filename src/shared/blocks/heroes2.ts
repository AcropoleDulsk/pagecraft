import { b } from './base';

// Second batch of heroes (taste-skill blueprints, MIT).

export const HEROES2 = [
  b(
    'hero-name-under-photo',
    'hero',
    'Nome gigante embaixo da foto',
    'name-under-photograph',
    `
<div class="hnu-photo"><img class="pcb-ph" src="{{img:foto principal}}" alt=""><nav class="hnu-nav"><a href="#como-funciona">Como funciona</a><a href="#precos">Preços</a><a href="#perguntas">Dúvidas</a><a href="#contato">Contato</a></nav></div>
<div class="hnu-band">
  <div class="hnu-row"><p>Uma frase de apoio que diz para quem é e o que muda na vida da pessoa.</p><a class="pcb-btn" href="#comecar">{{cta}}</a></div>
  <h1 class="hnu-name pcb-d" style="--n:{{brandLen}}">{{brand}}</h1>
</div>`,
    `
.pcb-hero-name-under-photo{min-height:100svh;display:grid;grid-template-rows:58svh 1fr;padding:0}
.pcb-hero-name-under-photo .hnu-photo{position:relative}
.pcb-hero-name-under-photo .hnu-nav{position:absolute;top:0;right:0;display:flex;gap:24px;padding:24px;font-size:15px;color:#fff;background:linear-gradient(rgba(0,0,0,.28),transparent)}
.pcb-hero-name-under-photo .hnu-nav a{text-decoration:none}
.pcb-hero-name-under-photo .hnu-band{display:flex;flex-direction:column;justify-content:space-between;padding:24px 24px 0}
.pcb-hero-name-under-photo .hnu-row{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;font-size:17px}
.pcb-hero-name-under-photo .hnu-row p{max-width:40ch}
.pcb-hero-name-under-photo .hnu-row .pcb-btn{border-radius:0;min-height:42px;padding:0 18px;font-size:15px}
.pcb-hero-name-under-photo .hnu-name{font-size:min(300px,calc((100vw - 48px) / (var(--n) * .6)));line-height:.85;letter-spacing:-.05em;font-weight:800;white-space:nowrap;padding-bottom:.06em}
@media (max-width:640px){.pcb-hero-name-under-photo{grid-template-rows:50svh 1fr}.pcb-hero-name-under-photo .hnu-nav a:not(:first-child){display:none}.pcb-hero-name-under-photo .hnu-row{flex-direction:column;font-size:16px}.pcb-hero-name-under-photo .hnu-name{white-space:normal;font-size:min(21vw,calc((100vw - 48px) / (var(--n) * .6)))}}
`
  ),

  b(
    'hero-film-title',
    'hero',
    'Foto inteira, título no rodapé dela',
    'film-title-on-bottom-edge',
    `
<img class="pcb-ph hft-bg" src="{{img:foto da tela toda}}" alt="">
<header class="pcb-top hft-top"><strong class="pcb-d">{{brand}}</strong><nav><a href="#como-funciona">Como funciona</a><a href="#precos">Preços</a><a href="#perguntas">Dúvidas</a><a href="#contato">Contato</a></nav></header>
<div class="hft-low">
  <div class="hft-row"><p>Uma frase de apoio,<br>em duas linhas curtas.</p><a class="pcb-btn" href="#comecar">{{cta}}</a></div>
  <h1 class="hft-name pcb-d" style="--n:{{brandLen}}">{{brand}}</h1>
</div>`,
    `
.pcb-hero-film-title{min-height:100svh;display:flex;flex-direction:column;color:#fff;padding:0 32px}
.pcb-hero-film-title .hft-bg{position:absolute;inset:0}
.pcb-hero-film-title::after{content:"";position:absolute;inset:auto 0 0;height:42%;background:linear-gradient(transparent,rgba(0,0,0,.55))}
.pcb-hero-film-title .hft-top,.pcb-hero-film-title .hft-low{position:relative;z-index:1}
.pcb-hero-film-title .hft-top a{text-decoration:none}
.pcb-hero-film-title .hft-low{margin-top:auto;padding-bottom:20px}
.pcb-hero-film-title .hft-row{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;font-size:16px}
.pcb-hero-film-title .hft-row .pcb-btn{background:#f4f1ea;color:#161616;border-radius:0;min-height:42px;font-size:15px}
.pcb-hero-film-title .hft-name{text-align:center;text-transform:uppercase;font-size:min(290px,calc((100vw - 64px) / (var(--n) * .66)));line-height:.86;letter-spacing:-.02em;font-weight:800;white-space:nowrap}
@media (max-width:640px){.pcb-hero-film-title{padding:0 16px}.pcb-hero-film-title .hft-top nav a{display:none}.pcb-hero-film-title .hft-row{flex-direction:column;align-items:flex-start;font-size:15px}.pcb-hero-film-title .hft-name{white-space:normal;font-size:min(22vw,calc((100vw - 32px) / (var(--n) * .66)))}}
`
  ),

  b(
    'hero-board',
    'hero',
    'Quadro de blocos dois por dois',
    'two-by-two-board',
    `
<div class="hbd-board">
  <div class="hbd-t hbd-logo pcb-d">{{brand1}}</div>
  <nav class="hbd-t hbd-nav"><a href="#como-funciona">Como funciona</a><a href="#precos">Preços</a><a href="#perguntas">Dúvidas</a><a href="#contato">Contato</a></nav>
  <a class="hbd-t hbd-act" href="#comecar">{{cta}}</a>
  <div class="hbd-t hbd-name"><h1 class="pcb-d">{{brand}}</h1></div>
  <div class="hbd-t hbd-ph1"><img class="pcb-ph" src="{{img:foto 1}}" alt=""></div>
  <div class="hbd-t hbd-ph2"><img class="pcb-ph" src="{{img:foto 2}}" alt=""></div>
  <div class="hbd-t hbd-dark"><p>Uma frase que diz o que você faz e para quem.</p></div>
  <div class="hbd-t hbd-acc"><p>Uma segunda frase, curta, com a sua maior prova.</p></div>
</div>`,
    `
.pcb-hero-board{padding:8px}
.pcb-hero-board .hbd-board{min-height:calc(100svh - 16px);display:grid;grid-template-columns:60px 1fr auto 1fr 1fr;grid-template-rows:60px 1fr 1fr;gap:8px}
.pcb-hero-board .hbd-t{border-radius:min(var(--pcb-radius),8px);overflow:hidden;background:var(--pcb-tone)}
.pcb-hero-board .hbd-logo{display:grid;place-items:center;background:var(--pcb-ink);color:var(--pcb-bg);font-weight:800;font-size:13px;overflow:hidden;text-overflow:ellipsis}
.pcb-hero-board .hbd-nav{grid-column:2/4;display:flex;align-items:center;gap:24px;padding:0 20px 0 calc(50% - 30px);font-size:15px}
.pcb-hero-board .hbd-nav a{text-decoration:none;white-space:nowrap}
.pcb-hero-board .hbd-act{grid-column:4/6;display:flex;align-items:center;justify-content:flex-end;padding:0 20px;background:var(--pcb-ink);color:var(--pcb-bg);font-weight:600;text-decoration:none}
.pcb-hero-board .hbd-name{grid-column:1/4;display:flex;align-items:flex-end;padding:24px;background:var(--pcb-bg)}
.pcb-hero-board .hbd-name h1{font-size:clamp(64px,12.5vw,190px);line-height:.85;letter-spacing:-.05em;font-weight:500;word-break:break-word}
.pcb-hero-board .hbd-ph1{grid-column:4/6}
.pcb-hero-board .hbd-ph2{grid-column:1/4}
.pcb-hero-board .hbd-ph1 img,.pcb-hero-board .hbd-ph2 img{filter:grayscale(1)}
.pcb-hero-board .hbd-dark,.pcb-hero-board .hbd-acc{padding:24px;font-size:24px;line-height:1.2}
.pcb-hero-board .hbd-dark{grid-column:4;background:var(--pcb-ink);color:var(--pcb-bg)}
.pcb-hero-board .hbd-acc{grid-column:5;background:var(--pcb-accent);color:var(--pcb-accent-ink)}
@media (max-width:760px){.pcb-hero-board{padding:6px}.pcb-hero-board .hbd-board{grid-template-columns:60px 1fr 1fr;grid-template-rows:60px 30svh auto auto;gap:6px;min-height:0}.pcb-hero-board .hbd-nav{display:none}.pcb-hero-board .hbd-act{grid-column:2/4}.pcb-hero-board .hbd-name{grid-column:1/-1}.pcb-hero-board .hbd-name h1{font-size:22vw}.pcb-hero-board .hbd-ph1{grid-column:1/-1;aspect-ratio:4/3}.pcb-hero-board .hbd-ph2{display:none}.pcb-hero-board .hbd-dark{grid-column:1/3;aspect-ratio:1;font-size:19px}.pcb-hero-board .hbd-acc{grid-column:3;aspect-ratio:1;font-size:19px}}
`
  ),

  b(
    'hero-two-cards',
    'hero',
    'Foto inteira com dois cartões no canto',
    'view-with-two-cards-in-the-corner',
    `
<img class="pcb-ph htc-bg" src="{{img:foto, assunto à direita}}" alt="">
<header class="pcb-top htc-top"><strong class="pcb-d">{{brand}}</strong><nav><a href="#menu">Menu</a><a class="pcb-btn" href="#comecar">{{cta}}</a></nav></header>
<div class="htc-copy"><h1 class="pcb-d">Diga o resultado<br>em duas linhas</h1><p>Uma frase de apoio que explica o que a pessoa ganha.</p></div>
<p class="htc-pin"><i></i>Um detalhe real sobre a foto</p>
<div class="htc-cards">
  <a class="htc-card" href="#novidade"><img class="pcb-ph" src="{{img:novidade}}" alt=""><span>Novidade<b>→</b></span></a>
  <a class="htc-card" href="#destaque"><img class="pcb-ph" src="{{img:destaque}}" alt=""><span>Destaque<b>→</b></span></a>
</div>`,
    `
.pcb-hero-two-cards{min-height:100svh;color:#fff;padding:0 32px}
.pcb-hero-two-cards .htc-bg{position:absolute;inset:0}
.pcb-hero-two-cards::before{content:"";position:absolute;inset:0 50% 0 0;background:linear-gradient(90deg,rgba(0,0,0,.45),transparent)}
.pcb-hero-two-cards>*:not(.htc-bg){position:relative;z-index:1}
.pcb-hero-two-cards .htc-top a{text-decoration:none}
.pcb-hero-two-cards .htc-top .pcb-btn{border-radius:0}
.pcb-hero-two-cards .htc-copy{position:absolute;left:32px;top:50%;translate:0 -50%;max-width:min(560px,44%)}
.pcb-hero-two-cards .htc-copy h1{font-size:clamp(36px,3.9vw,60px);line-height:1.08;font-weight:700;letter-spacing:-.02em}
.pcb-hero-two-cards .htc-copy p{margin-top:20px;font-size:18px;max-width:40ch}
.pcb-hero-two-cards .htc-pin{position:absolute;right:30%;top:36%;display:flex;align-items:center;gap:10px;font-size:16px}
.pcb-hero-two-cards .htc-pin i{width:8px;height:8px;border-radius:50%;background:#fff}
.pcb-hero-two-cards .htc-cards{position:absolute;right:32px;bottom:32px;display:flex;gap:16px}
.pcb-hero-two-cards .htc-card{width:210px;display:block;text-decoration:none;background:#f4f1ea;color:#161616}
.pcb-hero-two-cards .htc-card img{aspect-ratio:3/2;height:auto}
.pcb-hero-two-cards .htc-card span{display:flex;justify-content:space-between;align-items:center;height:40px;padding:0 12px;font-size:16px}
@media (max-width:640px){.pcb-hero-two-cards{padding:0 16px}.pcb-hero-two-cards::before{inset:0}.pcb-hero-two-cards .htc-top nav a:first-child{display:none}.pcb-hero-two-cards .htc-copy{left:16px;right:16px;top:44%;max-width:none}.pcb-hero-two-cards .htc-copy h1{font-size:9vw}.pcb-hero-two-cards .htc-copy p{font-size:16px}.pcb-hero-two-cards .htc-pin{display:none}.pcb-hero-two-cards .htc-cards{left:16px;right:16px;bottom:16px}.pcb-hero-two-cards .htc-card{flex:1;width:auto}}
`
  ),

  b(
    'hero-narrow-wide',
    'hero',
    'Coluna estreita e título pesado',
    'narrow-talk-wide-headline',
    `
<div class="hnw-grid">
  <div class="hnw-left"><strong class="pcb-d">{{brand}}</strong><div class="hnw-talk"><p>Uma frase de apoio que diz para quem é e o que muda.</p><a class="pcb-btn" href="#comecar">{{cta}}</a></div></div>
  <div class="hnw-right">
    <nav><a href="#como-funciona">Como funciona</a><a href="#precos">Preços</a><a href="#perguntas">Dúvidas</a><a href="#contato">Contato</a></nav>
    <h1 class="pcb-d">Feito<br>sob medida</h1>
    <div class="hnw-pic"><div class="hnw-fact"><b class="pcb-d">1.240</b><span>clientes atendidos desde 2019</span></div><img class="pcb-ph" src="{{img:foto larga}}" alt=""></div>
  </div>
</div>`,
    `
.pcb-hero-narrow-wide{background:var(--pcb-tone);padding:0 32px;height:100svh;min-height:640px}
.pcb-hero-narrow-wide .hnw-grid{display:grid;grid-template-columns:calc(34% - 32px) 1fr;height:100%}
.pcb-hero-narrow-wide .hnw-left{padding-top:24px;padding-right:32px}
.pcb-hero-narrow-wide .hnw-left strong{font-size:18px}
.pcb-hero-narrow-wide .hnw-talk{margin-top:calc(30svh - 48px);display:grid;gap:24px;justify-items:start}
.pcb-hero-narrow-wide .hnw-talk p{font-size:22px;line-height:1.35;max-width:24ch}
.pcb-hero-narrow-wide .hnw-talk .pcb-btn{border-radius:0;background:var(--pcb-ink);color:var(--pcb-bg)}
.pcb-hero-narrow-wide .hnw-right{display:flex;flex-direction:column;min-width:0}
.pcb-hero-narrow-wide nav{display:flex;gap:24px;padding-top:24px;font-size:15px}
.pcb-hero-narrow-wide nav a{text-decoration:none}
.pcb-hero-narrow-wide h1{margin-top:6svh;font-size:clamp(64px,9.8vw,150px);line-height:.82;letter-spacing:-.04em;font-weight:900}
.pcb-hero-narrow-wide .hnw-pic{position:absolute;top:68svh;right:32px;left:34%;height:60svh}
.pcb-hero-narrow-wide .hnw-pic img{border-radius:0}
.pcb-hero-narrow-wide .hnw-fact{position:absolute;z-index:1;top:-56px;left:0;width:260px;padding:20px;background:var(--pcb-accent);color:var(--pcb-accent-ink);display:grid;gap:4px}
.pcb-hero-narrow-wide .hnw-fact b{font-size:40px;line-height:1}
.pcb-hero-narrow-wide .hnw-fact span{font-size:15px}
@media (max-width:760px){.pcb-hero-narrow-wide{height:auto;min-height:0;padding:0 20px}.pcb-hero-narrow-wide .hnw-grid{display:flex;flex-direction:column}.pcb-hero-narrow-wide .hnw-left{display:contents}.pcb-hero-narrow-wide .hnw-left strong{order:0;padding-top:20px}.pcb-hero-narrow-wide .hnw-right{display:contents}.pcb-hero-narrow-wide nav{display:none}.pcb-hero-narrow-wide h1{order:1;margin-top:40px;font-size:15vw;line-height:.85}.pcb-hero-narrow-wide .hnw-talk{order:2;margin-top:24px}.pcb-hero-narrow-wide .hnw-talk p{font-size:18px}.pcb-hero-narrow-wide .hnw-talk .pcb-btn{width:100%}.pcb-hero-narrow-wide .hnw-pic{order:3;position:relative;inset:auto;height:auto;aspect-ratio:4/3;margin:72px -20px 0}.pcb-hero-narrow-wide .hnw-fact{width:60%;top:-40px;left:20px}}
`
  ),
];
