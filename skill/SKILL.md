---
name: pagecraft
description: Abre um editor visual (estilo Elementor) de landing page no navegador para o usuário editar quase tudo de graça, sem gastar tokens. Quando o usuário clica em "Pedir para a IA" num elemento, o servidor chama um processo de IA novo e mínimo que vê só aquele elemento e o DNA de design da página (~1–3k tokens por pedido), sem passar por esta conversa. Use quando o usuário digitar /pagecraft, pedir para editar, ajustar ou ver ao vivo uma landing page/HTML, ou depois de construir uma página para ela ser revisada no navegador.
---

# PageCraft

Editor visual no navegador. O usuário edita textos, cores, fontes, efeitos, seções e imagens
**sozinho, sem tokens**. Os pedidos de IA feitos no navegador rodam num processo separado e
enxuto (`claude -p` / `codex exec`) que vê só o elemento, **nunca esta conversa**. Por isso,
depois de abrir o editor, você não precisa ficar esperando.

```
PC="node {{PAGECRAFT_BIN}}"
```

## Regra de ouro: não gaste tokens à toa

- **Nunca leia a página inteira** só para "conferir". O usuário confere no navegador.
- Depois de abrir o editor, encerre o turno com uma linha. Não fique esperando nem observando.

## Editar uma página existente

```
$PC open caminho/da/pagina.html --engine <claude|codex>
```

Use `--engine claude` se você é o Claude Code e `--engine codex` se você é o Codex.
Responda em uma linha: "Abri no navegador. Edite à vontade; para pedir algo à IA, selecione o
elemento e clique em Pedir para a IA. Quando terminar, clique em Salvar."

## Construir uma página do zero (o usuário assiste ao vivo)

1. `$PC open caminho/nova.html --engine <claude|codex>` cria um esqueleto e abre o navegador.
2. **Escreva primeiro o DNA de design** em `<pasta da página>/.pagecraft/design.md`, com no máximo 15 linhas:
   público, tom, direção visual, paleta (com as variáveis `:root`), fontes, raio, sombras,
   estilo de ícone e o que evitar. Todo pedido "Pedir para a IA" leva esse arquivo junto,
   então as trocas futuras não destoam.
3. Escreva a página nesse arquivo **por seções** (Write/Edit sucessivos). O navegador recarrega
   a cada gravação. Use variáveis CSS em `:root` para cores e fontes, porque o editor e a IA as leem.
4. Ao terminar, avise em uma linha e encerre. Os ajustes finos o usuário faz no editor.

## Problemas

- **O navegador não abre a página / a IA não responde:** o servidor precisa rodar fora do sandbox
  do agente, porque ele chama `claude`/`codex` e precisa ser alcançável pelo navegador. Rode o `open`
  sem sandbox, ou peça ao usuário para rodar `! node {{PAGECRAFT_BIN}} open <arquivo>`.
- **`dist/` não existe:** `cd "{{PAGECRAFT_ROOT}}" && npm install && npm run build`.
- `$PC status` mostra se está online · `$PC stop` encerra (só se o usuário pedir).

## Modo terminal (alternativa, raramente necessário)

Com `--engine terminal`, os pedidos vão para você em vez de um processo separado. Isso custa mais,
porque cada pedido carrega esta conversa inteira. Só use se o usuário pedir. Nesse modo:
- `$PC wait` bloqueia sem gastar tokens. No Claude Code, rode com `run_in_background: true`.
- `SWAP <id>`: gere só o HTML do elemento e responda com `$PC reply <id> <<'PCEOF' … PCEOF`.
  Para dar opções, separe as variações com `<!--pc-variant Nome-->`.
- `BRIEF <id>`: edite só os trechos citados e depois rode `$PC reply <id> --note "o que mudou"`.
- `WAITING`: rode `wait` de novo · `DONE` / `OFFLINE`: confirme em uma linha e pare.
