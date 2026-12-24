# Cheiro por mensagem

[![Cheiro por mensagem: você manda a mensagem, alguém abre o pote, o nariz adivinha](guia/assets/banner.jpg)](https://inematds.github.io/cheiro-por-mensagem/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Vídeo: https://youtube.com/shorts/lf1RJEsVHDE

## O que é

Cientistas criaram um colar que solta cheiro por ordem da internet. Ele ainda é um protótipo, mas a ideia dá para
testar hoje em casa. O Cheiro por mensagem é um jogo grátis, no navegador, para família, amigos ou uma turma: você
escolhe um cheiro e manda a ordem por mensagem, alguém abre o pote certo e outra pessoa, de olhos fechados, adivinha.
O jogo conta os acertos e compara com o que daria só no chute. Precisa de cinco potes com comida e um celular.

## 📖 Guia de uso

- **Jogar agora:** https://inematds.github.io/cheiro-por-mensagem/jogo/
- **Guia completo, sem nada técnico:** https://inematds.github.io/cheiro-por-mensagem/guia/
- **Construir do zero:** [PLAYBOOK.md](PLAYBOOK.md)

## Para adaptar sem programar

Abra o Claude Code ou o Codex numa pasta sua e cole:

```text
Leia o repositório https://github.com/inematds/cheiro-por-mensagem (o README, o jogo/cheiro.js e os testes). Me explique em linguagem simples o que o jogo faz e o que é só simulação. Não instale nem mude nada antes do meu sim. Depois me pergunte: para quem é o jogo (família, festa ou aula), quantas pessoas, quais comidas eu tenho em casa e se alguém tem alergia. Com as minhas respostas, monte os cinco potes, um roteiro de 20 minutos e uma folha para anotar os resultados. Se eu pedir para mudar o jogo, baixe o repositório numa pasta minha, mude só o que eu pedi, rode os testes e me mostre o resultado.
```

## O que ele não faz

- Não manda molécula nenhuma: viaja só a ordem. O cheiro já está no pote, como já está nas cápsulas do colar.
- Não é o colar dos pesquisadores nem usa sensor real. A aba "Ver por dentro" é uma simulação com números inventados para ensinar.
- Não mede saúde nem olfato. Quem parou de sentir cheiros deve procurar um médico.

Cuidados: só comida nos potes; pergunte antes sobre alergias; nada de produto de limpeza, remédio ou perfume forte.

## Baseado em

Estudo da Universidade Estadual de Ohio com o Laboratório Zhejiang (sistema Scentronic): cinco cheiros de comida, cerca
de 73% de acerto com um cheiro e 71% com dois juntos. Fontes, em inglês:
[nota da universidade, 04/11/2026](https://news.osu.edu/new-tech-passes-the-smell-test/) e
[artigo na Science Advances](https://www.science.org/doi/10.1126/sciadv.aee9266). O INEMA não participou do estudo.

## Quanto custa

O guia, o kit e o jogo são grátis, sem cobrança por uso. Você só gasta com a comida dos potes e precisa de um celular com internet. A IA é opcional: só para adaptar o jogo, usando o plano que você já tem. Confira o preço no site oficial.

- **🧠 IA:** Opcional. Lê o kit, monta um roteiro com as comidas que você tem e muda o jogo se você pedir. Gasta o limite do seu plano.
- **⚙️ Programa, sem IA:** O jogo roda no navegador: cria a ordem, sorteia os potes, conta os acertos e faz a simulação. Não gasta IA.

## O que vem no kit

Este kit serve para você brincar de mandar cheiro por mensagem com cinco potes de comida e comparar os acertos com o que se esperaria de alguém chutando. Para isso, você recebe:

**O jogo**

- **[Mandar uma ordem](jogo/index.html)**: cria uma mensagem com link para quem abre os potes. O link leva só a ordem e os nomes dos potes, nunca o cheiro.
- **[Tela de quem recebe](jogo/index.html)**: mostra qual pote abrir, anota o palpite e prepara a resposta para você copiar e devolver a quem mandou.
- **[Placar de 10 rodadas](jogo/index.html)**: sorteia os potes, conta os acertos, lista as trocas e mostra a chance de fazer esse placar ou mais só chutando.
- **[Ver por dentro](jogo/index.html)**: simula um nariz eletrônico passo a passo, com números inventados para ensinar. Não usa sensor de verdade.

**O que vem junto**

- **[Playbook](PLAYBOOK.md)**: ensina a construir o jogo do zero e traz um pedido pronto para colar na sua IA.
- **[Regras do jogo em código](jogo/cheiro.js)**: reúne o sorteio, a conta da sorte, o link e a simulação num arquivo separado da tela, para quem quer adaptar.
- **[Textos em três idiomas](ferramentas)**: guarda as frases do jogo em português, inglês e espanhol. Um programa em Python junta tudo depois que você edita.
- **[Testes automáticos](tests/cheiro.test.js)**: confere o link, o sorteio, a conta da sorte, o placar e os idiomas. Precisa do Node, um programa gratuito.

---

## Instalação técnica

Não precisa instalar para jogar. Para rodar ou mudar na sua máquina:

```bash
git clone https://github.com/inematds/cheiro-por-mensagem.git
cd cheiro-por-mensagem
python3 -m http.server 8000      # abra http://localhost:8000/jogo/
node --test tests/*.test.js      # 12 testes, menos de 1 segundo
```

Pré-requisitos: um navegador. Para os testes, Node 20 ou mais novo (testado com o 24, em 22/12/2026). Nenhuma
dependência, nenhuma IA e nenhuma API.

O botão de copiar só funciona em `https` ou `localhost`; fora disso, o jogo pede para copiar à mão.

### Opções do endereço

| Parte | Efeito |
|---|---|
| `?lang=pt`, `en` ou `es` | idioma |
| `?ver=placar` ou `?ver=dentro` | abre direto naquela aba |
| `#solte=3&potes=…` | uma ordem: o pote e os cinco nomes. O que vem depois do `#` não é enviado ao servidor da página |

### Como funciona por dentro

- **Sorte ou nariz:** com cinco potes, a chance por rodada é de 1 em 5. O jogo soma a binomial: 5 ou mais acertos em 10 só no chute acontece 3,3% das vezes. Abaixo de 5%, ele diz "raro para quem só chuta".
- **Simulação:** 8 sensores com um padrão inventado por cheiro, mais um erro sorteado. O reconhecimento é a menor distância até os cinco padrões. Em 20.000 leituras simuladas por nível (22/12/2026): ar limpo 100% certas, com outros cheiros 87%, muito misturado 49%. Esses números são da simulação, não de um nariz eletrônico.

### Arquivos

| Arquivo | O que é |
|---|---|
| `jogo/index.html` | a tela |
| `jogo/cheiro.js` | a lógica (navegador e Node) |
| `jogo/textos.js` | textos nos três idiomas, gerado |
| `ferramentas/` | textos por idioma e o script que os junta |
| `tests/cheiro.test.js` | 12 testes: simulação, link, nomes, sorteio, conta da sorte, placar e idiomas |
| `PLAYBOOK.md` | construir do zero |
| `guia/` | o guia (GitHub Pages) em PT, `en/` e `es/` |

## O processo, do início ao fim

Quem faz: 🧠 você · ⚙️ o programa · 🤖 `claude -p` (não usado neste kit).

| # | Passo | Comando ou lugar | Quem |
|---|---|---|---|
| 1 | Combinar os cinco cheiros; os potes ficam na casa de quem vai cheirar | cozinha | 🧠 |
| 2 | Escolher o cheiro e gerar a mensagem | aba "Mandar uma ordem" | 🧠 ⚙️ |
| 3 | Mandar a mensagem para quem abre os potes | aplicativo de mensagem | 🧠 |
| 4 | Mostrar qual pote abrir e registrar o palpite | o link recebido | ⚙️ |
| 5 | Devolver o resultado | "Copiar o resultado para quem mandou" | 🧠 |
| 6 | Medir com 10 rodadas | aba "Placar de 10 rodadas" | 🧠 ⚙️ |
| 7 | (manutenção) Mudar textos | `python3 ferramentas/monta_textos.py` | ⚙️ |
| 8 | (manutenção) Testar | `node --test tests/*.test.js` | ⚙️ |
| 9 | (manutenção) Publicar | `git push` → GitHub Pages (Actions) | ⚙️ |

## Três visões

- **Roadmap (entender):** o guia — https://inematds.github.io/cheiro-por-mensagem/guia/
- **Playbook (construir do zero):** [PLAYBOOK.md](PLAYBOOK.md)
- **Kit (usar):** este repositório.
