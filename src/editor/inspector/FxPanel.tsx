// "Efeitos" tab: professional effects for a section, a block or a text (src/fx/effects.ts).
// Pick one, it plays right away; tweak it; ⌘Z undoes. They run on the published page too.
import { useState } from 'react';
import { Play, Plus, Trash2 } from 'lucide-react';
import type { ElementInfo } from '../../shared/protocol';
import { defaultsOf, EFFECTS, type EffectCat, type EffectDef, type EffectUse, type Opts, type ParamDef } from '../../fx/effects';
import { ColorField, Row, Segmented, Select, Slider, type Swatch } from '../fields';

const CAT_LABEL: Record<EffectCat, string> = { palco: 'Palco', secao: 'Seção', bloco: 'Bloco', texto: 'Texto' };

/** Every effect can go on anything: the kind only decides which shelf opens first. */
function catsFor(info: ElementInfo): EffectCat[] {
  const first: EffectCat = info.kind === 'section' || info.kind === 'body' ? 'secao' : info.kind === 'text' ? 'texto' : 'bloco';
  return [first, ...(['palco', 'secao', 'bloco', 'texto'] as EffectCat[]).filter((c) => c !== first)];
}

function Param({ p, value, set, swatches }: { p: ParamDef; value: Opts[string] | undefined; set: (v: Opts[string]) => void; swatches: Swatch[] }) {
  const v = value ?? p.def;
  switch (p.type) {
    case 'range':
      return (
        <Row label={p.label}>
          <Slider value={Number(v)} min={p.min} max={p.max} step={p.step ?? 1} unit={p.unit ?? ''} onPreview={() => {}} onCommit={(n) => set(n)} />
        </Row>
      );
    case 'select':
      return (
        <Row label={p.label}>
          {p.options.length <= 3 ? (
            <Segmented value={String(v)} onChange={(x) => set(x)} options={p.options.map((o) => ({ value: o.v, label: o.label }))} />
          ) : (
            <Select value={String(v)} onChange={(x) => set(x)} options={p.options.map((o) => ({ value: o.v, label: o.label }))} />
          )}
        </Row>
      );
    case 'color':
      // empty = follows the page (its accent / text colour)
      return (
        <Row label={p.label}>
          <div className="fx-color">
            <Segmented
              value={v ? 'pick' : 'auto'}
              onChange={(x) => set(x === 'auto' ? '' : String(p.def || swatches[0]?.value || '#2563eb'))}
              options={[{ value: 'auto', label: 'Da página' }, { value: 'pick', label: 'Escolher' }]}
            />
            {v ? <ColorField value={String(v)} swatches={swatches} allowNone={false} onPreview={() => {}} onCommit={(c) => set(c)} /> : null}
          </div>
        </Row>
      );
    case 'text':
      return (
        <Row label={p.label} hint={p.hint}>
          <input className="input" defaultValue={String(v)} onBlur={(e) => e.target.value !== v && set(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()} />
        </Row>
      );
    case 'toggle':
      return (
        <Row label={p.label}>
          <Segmented value={v ? 'on' : 'off'} onChange={(x) => set(x === 'on')} options={[{ value: 'on', label: 'Sim' }, { value: 'off', label: 'Não' }]} />
        </Row>
      );
  }
}

export function FxPanel({
  info, setEffects, play, swatches,
}: { info: ElementInfo; setEffects: (e: EffectUse[]) => void; play: () => void; swatches: Swatch[] }) {
  const used = info.effects || [];
  const cats = catsFor(info);
  const [cat, setCat] = useState<EffectCat>(cats[0]);
  const list = EFFECTS.filter((d) => d.cat === cat && !used.some((u) => u.id === d.id));
  const save = (next: EffectUse[], test = true) => {
    setEffects(next);
    if (test && next.length) setTimeout(play, 120);
  };
  const add = (d: EffectDef) => save([...used, { id: d.id, o: defaultsOf(d) }]);

  return (
    <div className="fx-panel">
      <div className="motion-bar">
        <button className="btn btn-sm" disabled={!used.length} onClick={play} title="Toca os efeitos deste elemento por alguns segundos">
          <Play size={13} /> Testar
        </button>
        <span className="hint">Os efeitos que dependem de rolar ou do mouse aparecem por inteiro no <strong>Ver</strong>.</span>
      </div>

      {used.length > 0 && <div className="panel-title">Neste elemento</div>}
      {used.map((u, i) => {
        const d = EFFECTS.find((x) => x.id === u.id);
        if (!d) return null;
        const setOpt = (k: string, val: Opts[string]) => save(used.map((x, j) => (j === i ? { ...x, o: { ...x.o, [k]: val } } : x)));
        return (
          <div key={u.id} className="fx-used">
            <div className="fx-used-head">
              <b>{d.name}</b>
              <span className="fx-tag">{CAT_LABEL[d.cat]}</span>
              <button className="icon-btn" title="Tirar este efeito" onClick={() => save(used.filter((_, j) => j !== i), false)}>
                <Trash2 size={13} />
              </button>
            </div>
            {d.params.map((p) => (
              <Param key={p.k} p={p} value={u.o?.[p.k]} set={(val) => setOpt(p.k, val)} swatches={swatches} />
            ))}
          </div>
        );
      })}

      <div className="panel-title">Adicionar efeito</div>
      {cats.length > 1 && (
        <Segmented value={cat} onChange={(c) => setCat(c as EffectCat)} options={(['palco', 'secao', 'bloco', 'texto'] as EffectCat[]).map((c) => ({ value: c, label: CAT_LABEL[c] }))} />
      )}
      <div className="fx-list">
        {list.map((d) => (
          <button key={d.id} className="fx-card" onClick={() => add(d)} title="Adicionar e testar">
            <span className="fx-card-top">
              <b>{d.name}</b>
              <Plus size={14} />
            </span>
            <span className="fx-card-desc">{d.desc}</span>
          </button>
        ))}
        {!list.length && <p className="empty">Todos os efeitos deste tipo já estão neste elemento.</p>}
      </div>
    </div>
  );
}
