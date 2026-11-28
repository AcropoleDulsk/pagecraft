#!/usr/bin/env node
// Installs the /pagecraft skill for Claude Code and Codex, pointing at this checkout.
//   node scripts/install-skill.mjs            → ~/.claude/skills/pagecraft + ~/.codex/skills/pagecraft + ~/.codex/prompts/pagecraft.md
//   node scripts/install-skill.mjs --claude   → only Claude Code
//   node scripts/install-skill.mjs --codex    → only Codex
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN = path.join(ROOT, 'bin', 'pagecraft.mjs');
const template = fs.readFileSync(path.join(ROOT, 'skill', 'SKILL.md'), 'utf8');
const rendered = template.replaceAll('{{PAGECRAFT_BIN}}', BIN).replaceAll('{{PAGECRAFT_ROOT}}', ROOT);

const only = process.argv.slice(2);
const want = (k) => only.length === 0 || only.includes(`--${k}`);
const home = os.homedir();
const written = [];

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, 'utf8');
  written.push(file);
}

if (want('claude')) write(path.join(home, '.claude', 'skills', 'pagecraft', 'SKILL.md'), rendered);
if (want('codex')) {
  write(path.join(home, '.codex', 'skills', 'pagecraft', 'SKILL.md'), rendered);
  // Custom prompt fallback for Codex builds without skills: /prompts:pagecraft
  const body = rendered.replace(/^---[\s\S]*?---\n/, '');
  write(
    path.join(home, '.codex', 'prompts', 'pagecraft.md'),
    `---\ndescription: Abrir o editor visual PageCraft no navegador (edição sem tokens)\nargument-hint: [arquivo.html]\n---\n${body}\nPedido do usuário: $ARGUMENTS\n`
  );
}

try {
  fs.chmodSync(BIN, 0o755);
} catch {}
console.log('PageCraft instalado:\n' + written.map((f) => '  ' + f).join('\n'));
console.log('\nUse: Claude Code → /pagecraft   ·   Codex → $pagecraft ou /prompts:pagecraft');
