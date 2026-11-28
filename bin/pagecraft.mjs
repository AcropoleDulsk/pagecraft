#!/usr/bin/env node
// PageCraft CLI: the only thing the terminal agent (Claude Code / Codex) touches.
//   pagecraft open <file.html|dir> [--engine claude|codex|terminal] [--no-browser]
//   pagecraft wait [--timeout 540]                  block (0 tokens) until the browser asks for something
//   pagecraft reply <id> [file.html]                send replacement HTML back (stdin if no file)
//   pagecraft status | stop
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PAGECRAFT_PORT || 4174);
const BASE = `http://127.0.0.1:${PORT}`;
const SELF = `node "${fileURLToPath(import.meta.url)}"`;

const [cmd, ...rest] = process.argv.slice(2);
const flags = {};
const args = [];
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (a.startsWith('--')) {
    const key = a.slice(2);
    const next = rest[i + 1];
    if (next !== undefined && !next.startsWith('--')) {
      flags[key] = next;
      i++;
    } else flags[key] = true;
  } else args.push(a);
}

async function api(method, p, body, timeoutMs = 4000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(BASE + p, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  } finally {
    clearTimeout(t);
  }
}

async function alive() {
  try {
    await api('GET', '/api/agent/status', null, 700);
    return true;
  } catch {
    return false;
  }
}

function openBrowser(url) {
  const platform = process.platform;
  const [bin, binArgs] =
    platform === 'darwin' ? ['open', [url]] : platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : ['xdg-open', [url]];
  try {
    spawn(bin, binArgs, { stdio: 'ignore', detached: true }).unref();
  } catch {}
}

const STARTER = (title) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
:root{--bg:#fafaf9;--ink:#1c1917;--accent:#2563eb;--font:system-ui,-apple-system,"Segoe UI",sans-serif}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font)}
.pc-building{min-height:100vh;display:grid;place-items:center;font-size:15px;opacity:.6}
</style>
</head>
<body>
<section class="pc-building">Construindo a página…</section>
</body>
</html>
`;

async function cmdOpen() {
  const target = path.resolve(args[0] || process.cwd());
  let dir = target;
  let file = '';
  if (/\.html?$/i.test(target)) {
    dir = path.dirname(target);
    file = path.basename(target);
    if (!fs.existsSync(target)) {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(target, STARTER(file.replace(/\.html?$/i, '')), 'utf8');
      console.log(`criado: ${target} (esqueleto — escreva por cima, o navegador recarrega sozinho)`);
    }
  } else if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(path.join(ROOT, 'dist', 'index.html'))) {
    console.error(`dist/ não existe. Rode uma vez: cd "${ROOT}" && npm install && npm run build`);
    process.exit(1);
  }

  if (!(await alive())) {
    const logFile = path.join(os.tmpdir(), 'pagecraft-server.log');
    const out = fs.openSync(logFile, 'a');
    spawn(process.execPath, [path.join(ROOT, 'server', 'index.mjs')], {
      cwd: ROOT,
      env: { ...process.env, PORT: String(PORT), PAGECRAFT_DIR: dir },
      stdio: ['ignore', out, out],
      detached: true,
    }).unref();
    let ok = false;
    for (let i = 0; i < 40 && !ok; i++) {
      await new Promise((r) => setTimeout(r, 150));
      ok = await alive();
    }
    if (!ok) {
      console.error(`Servidor não subiu. Log: ${logFile}`);
      process.exit(1);
    }
  }

  await api('POST', '/api/workspace', { workspaceDir: dir });
  let status = null;
  if (flags.engine || flags.quality) {
    status = await api('POST', '/api/agent/config', {
      engine: flags.engine === true ? undefined : flags.engine,
      quality: flags.quality === true ? undefined : flags.quality,
    });
  } else status = await api('GET', '/api/agent/status');
  const url = `${BASE}/${file ? `?file=${encodeURIComponent(file)}` : ''}`;
  if (!flags['no-browser']) openBrowser(url);
  console.log(`PageCraft aberto: ${url}`);
  console.log(`pasta: ${dir}`);
  if (status.engine === 'terminal') {
    console.log(`IA: terminal. Próximo passo: rode \`${SELF} wait\` (fica parado sem gastar tokens até o usuário pedir algo).`);
  } else {
    console.log(`IA: ${status.engine} (${status.quality}) — cada pedido do navegador roda num processo novo, só com o brief do elemento.`);
    console.log('Nada a fazer no terminal. Encerre o seu turno.');
  }
}

async function cmdWait() {
  const budgetSec = Number(flags.timeout || 540);
  const deadline = Date.now() + budgetSec * 1000;
  if (!(await alive())) {
    console.log('OFFLINE: servidor do PageCraft não está rodando. Rode `${SELF} open <arquivo.html>` primeiro.');
    process.exit(1);
  }
  while (Date.now() < deadline) {
    const left = Math.ceil((deadline - Date.now()) / 1000);
    const chunk = Math.max(1, Math.min(230, left));
    let ev;
    try {
      ev = await api('GET', `/api/agent/next?timeout=${chunk}`, null, (chunk + 15) * 1000);
    } catch (err) {
      if (!(await alive())) {
        console.log('OFFLINE: o servidor do PageCraft foi fechado. Fim da sessão.');
        process.exit(1);
      }
      continue;
    }
    if (!ev || ev.type === 'timeout') continue;

    if (ev.type === 'done') {
      console.log(`DONE: o usuário clicou em "Pronto" — ${ev.file || 'página'} já está salva no disco.`);
      console.log('Não leia o arquivo. Só confirme em uma linha e encerre.');
      return;
    }
    if (ev.type === 'swap') {
      console.log(`SWAP ${ev.id} (~${ev.elemTokens} tokens)\n`);
      console.log(ev.markdown);
      console.log(`\n---\nResponda SÓ com o HTML novo deste elemento:\n  ${SELF} reply ${ev.id} <<'PCEOF'\n  <div>…</div>\n  PCEOF\nDepois rode \`${SELF} wait\` de novo.`);
      return;
    }
    if (ev.type === 'brief') {
      console.log(`BRIEF ${ev.id} (~${ev.elemTokens} tokens)\n`);
      console.log(ev.markdown);
      console.log(
        `\n---\nEdite o arquivo direto, só nos trechos citados (use busca por seletor/texto; não leia a página toda). O navegador recarrega sozinho.\nAo terminar: ${SELF} reply ${ev.id} --note "o que mudou"  ·  depois \`${SELF} wait\` de novo.`
      );
      return;
    }
  }
  console.log('WAITING: nada pedido ainda. Rode `${SELF} wait` de novo para continuar ouvindo.');
}

async function readStdin() {
  if (process.stdin.isTTY) return '';
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  return Buffer.concat(chunks).toString('utf8');
}

async function cmdReply() {
  const id = args[0];
  if (!id) {
    console.error('uso: pagecraft reply <id> [arquivo.html]   (ou HTML via stdin)');
    process.exit(1);
  }
  const html = args[1] ? fs.readFileSync(path.resolve(args[1]), 'utf8') : flags.note ? '' : await readStdin();
  const data = await api('POST', '/api/agent/reply', { id, html, note: flags.note || '' });
  console.log(
    data.delivered
      ? `enviado ${id} — o usuário está vendo a prévia (Aceitar / Descartar). Rode \`${SELF} wait\`.`
      : `enviado ${id}, mas nenhum navegador está aberto no editor.`
  );
}

async function cmdStatus() {
  if (!(await alive())) return console.log('offline');
  const s = await api('GET', '/api/agent/status');
  console.log(`online ${BASE} · pasta: ${s.workspaceDir} · fila: ${s.queued}`);
}

async function cmdStop() {
  if (!(await alive())) return console.log('já estava offline');
  await api('POST', '/api/shutdown').catch(() => {});
  console.log('servidor encerrado');
}

const commands = { open: cmdOpen, wait: cmdWait, reply: cmdReply, status: cmdStatus, stop: cmdStop };
const fn = commands[cmd];
if (!fn) {
  console.log(`pagecraft <comando>
  open <arquivo.html|pasta> [--engine claude|codex|terminal] [--quality fast|good|max] [--no-browser]
  wait [--timeout 540]                       espera (0 tokens) o usuário pedir algo
  reply <id> [arquivo.html] [--note "..."]   devolve o HTML (ou stdin)
  status | stop`);
  process.exit(cmd ? 1 : 0);
}
fn().catch((err) => {
  console.error('erro:', err.message);
  process.exit(1);
});
