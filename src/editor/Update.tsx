// Aviso de atualização (canto de cima, à direita): aparece quando o GitHub tem uma release mais nova
// que a instalada. Mostra as novidades, o link e os comandos para atualizar. "Depois" esconde essa versão.
import { useEffect, useRef, useState } from 'react';
import { ArrowUpCircle, Check, Copy, ExternalLink, X } from 'lucide-react';

interface UpdateInfo {
  local: string;
  latest: string | null;
  newer: boolean;
  root: string;
  repo: string;
  name?: string;
  notes?: string;
  url?: string;
  publishedAt?: string | null;
}
const KEY = 'pagecraft:update-hidden';

export function UpdateBadge() {
  const [u, setU] = useState<UpdateInfo | null>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hidden, setHidden] = useState(() => {
    try {
      return localStorage.getItem(KEY) || '';
    } catch {
      return '';
    }
  });
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    fetch('/api/update')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setU(d))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener('mousedown', off);
    return () => window.removeEventListener('mousedown', off);
  }, [open]);
  if (!u?.newer || !u.latest || hidden === u.latest) return null;
  const cmd = `cd "${u.root}"\ngit pull\nnpm install && npm run build\nnode bin/pagecraft.mjs stop`;
  const date = u.publishedAt ? new Date(u.publishedAt).toLocaleDateString('pt-BR') : '';
  return (
    <div className="upd" ref={ref}>
      <button className="upd-pill" onClick={() => setOpen((o) => !o)} title="Tem versão nova do PageCraft">
        <span className="upd-dot" aria-hidden />
        Atualização v{u.latest}
      </button>
      {open && (
        <div className="upd-pop" role="dialog" aria-label="Atualização do PageCraft">
          <div className="upd-head">
            <ArrowUpCircle size={16} />
            <div>
              <b>{u.name || `PageCraft v${u.latest}`}</b>
              <span>
                Você tem a v{u.local}
                {date ? ` · saiu em ${date}` : ''}
              </span>
            </div>
            <button className="icon-btn" onClick={() => setOpen(false)} title="Fechar">
              <X size={14} />
            </button>
          </div>
          {u.notes ? <div className="upd-notes">{u.notes}</div> : <p className="hint">Sem notas nesta versão.</p>}
          <p className="upd-t">Para atualizar, rode no terminal:</p>
          <pre className="upd-cmd">{cmd}</pre>
          <p className="hint">Depois abra de novo com /pagecraft (ou peça para o Claude/Codex atualizar para você).</p>
          <div className="upd-actions">
            <button
              className="btn btn-sm"
              onClick={() => {
                navigator.clipboard?.writeText(cmd).then(() => (setCopied(true), setTimeout(() => setCopied(false), 1600))).catch(() => {});
              }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copiado' : 'Copiar comandos'}
            </button>
            <a className="btn btn-sm" href={u.url || `https://github.com/${u.repo}/releases`} target="_blank" rel="noreferrer">
              <ExternalLink size={13} /> Ver no GitHub
            </a>
            <button
              className="btn btn-sm upd-later"
              onClick={() => {
                try {
                  localStorage.setItem(KEY, u.latest!);
                } catch {}
                setHidden(u.latest!);
                setOpen(false);
              }}
            >
              Depois
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
