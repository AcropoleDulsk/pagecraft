# Testes no navegador (Chrome headless via CDP)

O Chrome conectado ao Claude (extensão) roda em OUTRA máquina (Windows) e não alcança
`127.0.0.1` deste Mac. Por isso os testes usam o Chrome local em modo headless, dirigido
por estes scripts (sem baixar nada). O usuário usa **Safari**: só dá para ver o que acontece
lá pelo diagnóstico em `pagecraft/data/client.log` (ou `GET /api/client-log`).

## Como rodar

O servidor precisa rodar **fora do sandbox** (no Claude Code: `dangerouslyDisableSandbox`),
porque o navegador e o worker de IA precisam alcançá-lo. Sempre teste numa CÓPIA da página,
nunca no arquivo real do usuário (os testes salvam).

```bash
cd pagecraft
T=$PWD/tests/e2e; mkdir -p /tmp/pc && cp $T/fixture.html /tmp/pc/fixture.html
node bin/pagecraft.mjs stop; node bin/pagecraft.mjs open /tmp/pc/fixture.html --no-browser
cd tests/e2e
node e2e.mjs    'http://127.0.0.1:4174/?file=fixture.html' /tmp/pc/fixture.html   # Fase 1 (20 itens)
node phase2.mjs 'http://127.0.0.1:4174/?file=fixture.html' /tmp/pc/fixture.html   # Fase 2 (24)
node phase3.mjs 'http://127.0.0.1:4174/?file=fixture.html' /tmp/pc/fixture.html   # Fase 3 movimento (17)
node ver.mjs    'http://127.0.0.1:4174/?file=fixture.html' /tmp/pc/fixture.html   # Ver/Recarregar/visitante (7)
# na landing real (cópia): cp ../../../index.html /tmp/pc/landing.html e abra a pasta /tmp/pc
node lib.mjs    'http://127.0.0.1:4174/?file=landing.html' /tmp/pc/landing.html   # biblioteca (prints lib-*.png)
node swap.mjs   'http://127.0.0.1:4174/?file=landing.html' /tmp/pc/landing.html   # trocar/visualizar/galeria (14)
node themes.mjs 'http://127.0.0.1:4174/?file=landing.html'                     # paletas e fontes (10)
# Tirar slop: cp sloppy.html /tmp/pc/ (página cheia de vícios de propósito; reinicie o servidor se o arquivo for novo)
node slop.mjs   'http://127.0.0.1:4174/?file=sloppy.html' /tmp/pc/sloppy.html     # acha/corrige/desfaz/salva (7)
# Efeitos: os 36 de uma vez numa página só; liga, rola, mexe o mouse, desliga e confere byte a byte
node fxlab.mjs  "file://$PWD/fxlab.html"                                         # motor de efeitos (4)
node fxui.mjs   'http://127.0.0.1:4174/?file=landing.html' /tmp/pc/landing.html   # aba Efeitos (14)
node canva.mjs  'http://127.0.0.1:4174/?file=fixture.html' /tmp/pc/fixture.html   # jeito Canva: retângulo, ⇧-clique, cadeado, grupo, alinhar, ⌘C/⌘V, efeito (22)
# Minha galeria: salva, cola em OUTRA página (CSS diferente), aplica estilo, importa arquivo com armadilhas (16).
# Guarda e devolve data/library.json sozinho. Precisa da pasta com fixture.html + fixture2.html + evil.pagecraft.json (ver o script).
node gallery.mjs 'http://127.0.0.1:4174/?file=fixture.html' /tmp/pc/fixture2.html 'http://127.0.0.1:4174/?file=fixture2.html' /tmp/pc/evil.pagecraft.json
node snap.mjs   'http://127.0.0.1:4174/?file=fixture.html'                       # snap: vizinhos, espaço igual, distâncias, ⌥ (8)
node icons.mjs  'http://127.0.0.1:4174/?file=fixture.html'                       # ícones: busca PT, inserir, trocar, ⌘Z (13)
node palco.mjs  'http://127.0.0.1:4174/?file=fixture.html' /tmp/pc/fixture.html   # estados/escuro, sol/lua, 6 efeitos de palco, volta byte a byte (26)
node ux.mjs     'http://127.0.0.1:4174/?file=fixture.html'   # cadeado em cascata, Editar/Ver, pedágio, atualização (20; suba o servidor com PAGECRAFT_REPO=nodejs/node para ver o aviso)
node cards.mjs  'http://127.0.0.1:4174/?file=landing.html'                         # clique no fundo de cada card
# Vídeo no scroll: sobe um vídeo de verdade (precisa do ffmpeg), espera converter, Ver rola o vídeo, salva limpo (10)
node scrollvideo.mjs 'http://127.0.0.1:4174/?file=fixture.html' /tmp/pc/fixture.html ~/algum-video.mp4
```

Recopie o `fixture.html` antes de cada script (os testes salvam nele). Apague `chrome-prof/`
entre rodadas se quiser estado limpo (localStorage das seções abertas). Os prints `.png`
ficam nesta pasta. Depois, volte o servidor para a página do usuário:
`node bin/pagecraft.mjs open /Users/matheus/Desktop/page/index.html --engine claude --no-browser`.
