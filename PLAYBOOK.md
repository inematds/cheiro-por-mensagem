# Playbook: construir o Cheiro por mensagem do zero

Da pasta vazia ao jogo no ar. Sem dependências: HTML, JavaScript puro e os testes que já vêm no Node.

## 1. Pastas

```text
cheiro-por-mensagem/
├── jogo/
│   ├── index.html      a tela (três abas + a tela "Chegou uma ordem")
│   ├── cheiro.js       a lógica, sem tela
│   └── textos.js       textos PT/EN/ES (gerado)
├── ferramentas/
│   ├── textos.pt.json  textos (um arquivo por idioma)
│   └── monta_textos.py junta os três em jogo/textos.js
└── tests/cheiro.test.js
```

## 2. A lógica (`jogo/cheiro.js`)

| Função | O que faz |
|---|---|
| `sentir(id, ruido, rng)` | devolve 8 leituras simuladas: o padrão do cheiro mais um erro sorteado |
| `reconhecer(leitura)` | compara com os cinco padrões e devolve o mais próximo |
| `ordem(id)` | o texto que viaja, por exemplo `{"solte":"cafe"}` |
| `montaLink` / `leLink` | põem a ordem e os nomes dos potes depois do `#` do link e leem de volta |
| `sorteio(n)` | n rodadas independentes entre cinco potes |
| `chanceNoChute(k, n)` | chance de acertar k ou mais em n, com 1 chance em 5 por rodada (binomial) |
| `placar(rodadas)` | acertos, chance, nível e trocas |

Decisões que importam:

- **A ordem vai depois do `#`.** O navegador não envia essa parte ao servidor da página.
- **Cada rodada é sorteada sozinha.** Se cada pote saísse exatamente 2 vezes, dava para acertar por eliminação e a conta da sorte ficaria errada.
- **Nível "nariz" só com chance abaixo de 5%** (5 acertos ou mais em 10).
- **Nomes digitados entram na tela por `textContent`**, nunca como HTML.

## 3. Pedido para construir com a IA

```text
Crie um jogo de navegador sem dependências em jogo/index.html, com a lógica separada em jogo/cheiro.js (funciona no navegador e no Node). Três partes: (1) escolher um de cinco potes e gerar uma mensagem com um link que leva a ordem depois do "#"; quem abre o link vê "Mostrar o pote" antes do nome; (2) placar de 10 rodadas sorteadas de forma independente, com a chance binomial de fazer aquele placar chutando entre cinco; (3) simulação de um nariz eletrônico com 8 sensores, dizendo que os números são inventados. Escreva os testes primeiro: link com acento, vírgula, & e #; link estragado; nomes repetidos; chance de 5 ou mais em 10 igual a 0,0328.
```

## 4. Testar

```bash
node --test tests/*.test.js     # esperado: pass 12, fail 0
python3 -m http.server 8000     # abra http://localhost:8000/jogo/
```

Na tela: mande uma ordem para você mesmo, abra o link em outra aba e confira o pote. Depois jogue as 10 rodadas.

## 5. Mudar textos e cheiros

Edite `ferramentas/textos.pt.json` (e `en`, `es`) e rode `python3 ferramentas/monta_textos.py`. Os padrões da simulação ficam em `PERFIS`, no `cheiro.js`.

## 6. Publicar

Repositório público no GitHub com Pages por Actions (`.github/workflows/pages.yml`). Cada `git push` na `main` publica o jogo e o guia. Não há agendamento.

## Diagrama

```text
quem manda ── escolhe o pote ──▶ link (#solte=3&potes=…) ──▶ quem abre os potes ──▶ quem cheira
     ▲                                                                                   │
     └────────────────────── mensagem com o resultado ◀──────────── palpite ◀────────────┘
```
