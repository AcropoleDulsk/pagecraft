// Section library: shared types, base CSS and the template filler.
// Blocks are adapted from the MIT-licensed taste-skill section blueprints
// (github.com/Leonxlnx/taste-skill, library/heroes.json + sections.json).
//
// A block is plain HTML + CSS scoped under `.pcb-<id>`. Colours, fonts and radii come from
// CSS variables that the canvas fills from the page it is inserted into, so the block
// takes the page's look instead of bringing its own.

export type BlockCat =
  | 'header' | 'hero' | 'intro' | 'about' | 'features' | 'showcase' | 'how' | 'stats' | 'work' | 'gallery' | 'list'
  | 'testimonial' | 'proof' | 'pricing' | 'faq' | 'contact' | 'cta' | 'footer';

export interface BlockDef {
  id: string;
  cat: BlockCat;
  name: string;
  /** taste-skill blueprint it was built from */
  from: string;
  html: string;
  css: string;
}

export const BLOCK_CATS: { id: BlockCat; label: string }[] = [
  { id: 'header', label: 'Cabeçalho' },
  { id: 'hero', label: 'Hero (topo)' },
  { id: 'intro', label: 'Apresentação' },
  { id: 'about', label: 'Sobre' },
  { id: 'features', label: 'Recursos' },
  { id: 'showcase', label: 'Vitrine' },
  { id: 'how', label: 'Como funciona' },
  { id: 'stats', label: 'Números' },
  { id: 'work', label: 'Trabalhos' },
  { id: 'gallery', label: 'Galeria' },
  { id: 'list', label: 'Listas e agenda' },
  { id: 'testimonial', label: 'Depoimentos' },
  { id: 'proof', label: 'Logos / prova' },
  { id: 'pricing', label: 'Preços' },
  { id: 'faq', label: 'Perguntas' },
  { id: 'contact', label: 'Contato' },
  { id: 'cta', label: 'Chamada final' },
  { id: 'footer', label: 'Rodapé' },
];

/** Variables every block reads. The canvas sets them on the inserted <section>. */
export interface BlockLook {
  bg: string;
  ink: string;
  accent: string;
  accentInk: string;
  display: string;
  body: string;
  radius: string; // cards / tiles
  btnRadius: string;
}

export interface BlockFill {
  brand: string;
  cta: string;
  year: string;
  hasNav: boolean;
}

// font names come with double quotes ("Plus Jakarta Sans"), which would end the style="" attribute
const q = (v: string) => v.replace(/"/g, "'");
export const lookVars = (l0: BlockLook) => {
  const l = Object.fromEntries(Object.entries(l0).map(([k, v]) => [k, q(String(v))])) as unknown as BlockLook;
  return `--pcb-bg:${l.bg};--pcb-ink:${l.ink};--pcb-accent:${l.accent};--pcb-accent-ink:${l.accentInk};--pcb-display:${l.display};--pcb-body:${l.body};--pcb-radius:${l.radius};--pcb-btn-radius:${l.btnRadius}`;
};

/** Base styles shared by every block (included in each inserted section, so it is self-contained). */
export const BASE_CSS = `
.pcb{--pcb-soft:color-mix(in srgb,var(--pcb-ink) 58%,var(--pcb-bg));--pcb-tone:color-mix(in srgb,var(--pcb-ink) 6%,var(--pcb-bg));--pcb-tone2:color-mix(in srgb,var(--pcb-ink) 12%,var(--pcb-bg));--pcb-deep:color-mix(in srgb,var(--pcb-accent) 55%,#000);--pcb-accent-soft:color-mix(in srgb,var(--pcb-accent) 18%,var(--pcb-bg));
  position:relative;box-sizing:border-box;background:var(--pcb-bg);color:var(--pcb-ink);font-family:var(--pcb-body);font-size:17px;line-height:1.5;overflow:hidden;padding:0 clamp(20px,4vw,48px)}
.pcb *,.pcb *::before,.pcb *::after{box-sizing:border-box}
.pcb h1,.pcb h2,.pcb h3,.pcb p,.pcb ul,.pcb ol,.pcb dl,.pcb dd,.pcb blockquote,.pcb figure{margin:0}
.pcb ul,.pcb ol{padding:0;list-style:none}
.pcb a{color:inherit}
.pcb .pcb-d{font-family:var(--pcb-display)}
.pcb .pcb-soft{color:var(--pcb-soft)}
.pcb .pcb-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 24px;border-radius:var(--pcb-btn-radius);background:var(--pcb-accent);color:var(--pcb-accent-ink);font-weight:600;font-size:16px;text-decoration:none;white-space:nowrap;transition:transform .2s cubic-bezier(.22,1,.36,1),filter .2s}
.pcb .pcb-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}
.pcb .pcb-btn:focus-visible,.pcb a:focus-visible,.pcb summary:focus-visible{outline:2px solid var(--pcb-accent);outline-offset:3px}
.pcb .pcb-link{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
.pcb .pcb-top{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:24px 0;font-size:15px}
.pcb.pcb-nonav .pcb-top{display:none}
.pcb .pcb-top nav{display:flex;gap:24px;align-items:center}
:where(.pcb) img.pcb-ph{display:block;width:100%;height:100%;object-fit:cover;background:var(--pcb-tone2)}
@media (prefers-reduced-motion:reduce){.pcb *{transition:none!important;animation:none!important}}
`;

const PH_SVG = (label: string) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9d6d0"/><stop offset="1" stop-color="#b9b4ac"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><g fill="none" stroke="#8f8a82" stroke-width="6" stroke-linejoin="round" opacity=".7"><rect x="520" y="330" width="160" height="128" rx="14"/><path d="m520 430 44-44 36 36 24-24 56 56"/></g><text x="600" y="510" text-anchor="middle" font-family="system-ui,sans-serif" font-size="26" fill="#6f6a63">${label}</text></svg>`
  );

/** Fill {{brand}}, {{cta}}, {{year}} and {{img:Rótulo}} placeholders. */
export function fillBlock(html: string, f: BlockFill): string {
  const [b1, b2] = splitBrand(f.brand);
  return html
    .replace(/\{\{brand1\}\}/g, escapeHtml(b1))
    .replace(/\{\{brand2\}\}/g, escapeHtml(b2))
    .replace(/\{\{brandLen\}\}/g, String(Math.max(4, f.brand.length)))
    .replace(/\{\{brandChars\}\}/g, () => Array.from(f.brand.trim() || 'Marca').map((c) => (c === ' ' ? '<i></i>' : `<span>${escapeHtml(c)}</span>`)).join(''))
    .replace(/\{\{brand\}\}/g, escapeHtml(f.brand))
    .replace(/\{\{cta\}\}/g, escapeHtml(f.cta))
    .replace(/\{\{year\}\}/g, f.year)
    .replace(/\{\{uid\}\}/g, Math.random().toString(36).slice(2, 8))
    .replace(/\{\{img:([^}]+)\}\}/g, (_, label) => PH_SVG(`Troque esta foto · ${label}`));
}

/** "Casa Norte" → ["Casa", "Norte"]; "Planejamento" → ["Planeja-", "mento"] */
function splitBrand(name: string): [string, string] {
  const words = name.trim().split(/\s+/);
  if (words.length > 1) {
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
  }
  const w = words[0] || 'Sua marca';
  if (w.length < 6) return [w, ''];
  // cut near the middle, after a vowel and before a consonant (a syllable edge in Portuguese)
  const mid = Math.ceil(w.length / 2);
  const vowel = (c: string) => /[aeiouáéíóúâêôãõà]/i.test(c);
  let cut = mid;
  for (const d of [0, -1, 1, -2, 2, -3, 3]) {
    const i = mid + d;
    if (i > 1 && i < w.length - 1 && vowel(w[i - 1]) && !vowel(w[i])) {
      cut = i;
      break;
    }
  }
  return [w.slice(0, cut) + '-', w.slice(cut)];
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string);
}

export const b = (id: string, cat: BlockCat, name: string, from: string, html: string, css: string): BlockDef => ({
  id,
  cat,
  name,
  from,
  html: html.trim(),
  css: css.trim(),
});
