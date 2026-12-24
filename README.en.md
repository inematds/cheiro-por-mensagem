# Smell by Message

[![Smell by Message: You send a message, someone opens a jar, and someone else guesses the scent](guia/assets/banner-en.jpg)](https://inematds.github.io/cheiro-por-mensagem/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Video in Portuguese: https://youtube.com/shorts/lf1RJEsVHDE

## What it is

Scientists built a necklace that releases scents when it gets a command over the internet. It’s still a prototype, but you can try the idea at home today.

Smell by Message is a free browser game for families, friends, or classrooms. You pick a scent and send a message. Someone opens the right jar, and someone else closes their eyes and guesses the scent. The game counts how many you got right and compares that with what you’d get by guessing. All you need is five jars with food in them and a phone.

## 📖 User guide

- **Play now:** https://inematds.github.io/cheiro-por-mensagem/jogo/?lang=en
- **Full guide in plain language:** https://inematds.github.io/cheiro-por-mensagem/guia/en/
- **Build from scratch:** [PLAYBOOK.md](PLAYBOOK.md) (in Portuguese)

## How to adapt it without coding

Open Claude Code or Codex in a folder of your own and paste this:

```text
Read the repository at https://github.com/inematds/cheiro-por-mensagem, including the README, jogo/cheiro.js, and the tests. Explain in plain language what the game does and which parts are simulated. Wait for my approval before installing or changing anything. Then ask me who the game is for (family, party, or class), how many people will play, what foods I have at home, and whether anyone has allergies. Use my answers to suggest what to put in the five jars, plan a 20-minute activity, and make a sheet for recording results. If I ask you to change the game, download the repository into a folder of my own, make only the changes I asked for, run the tests, and show me the results.
```

## What it doesn’t do

- Only the command travels over the internet. The scent is already in the jar, just as it’s already in the necklace’s capsules.
- The game uses jars in place of the researchers’ necklace and its sensors. The “See how it works” tab uses made-up numbers to show how scent recognition works.
- The game doesn’t measure your health or sense of smell. If you’ve lost your sense of smell, see a doctor.

Use only food in the jars. Ask about allergies first. Keep cleaning products, medicine, and strong fragrances out of the jars.

## Based on

Researchers at The Ohio State University and Zhejiang Lab tested five food scents with a system called Scentronic. People identified a single scent correctly about 73% of the time and two scents together about 71% of the time. INEMA was not involved in the study. Both sources are in English. [University announcement, November 4, 2026](https://news.osu.edu/new-tech-passes-the-smell-test/) and [Science Advances article](https://www.science.org/doi/10.1126/sciadv.aee9266).

## How much it costs

The guide, the kit, and the game are free, with no usage fees. You only pay for the food in the jars, and you need a phone with internet access. AI is optional: it's only for adapting the game, using the plan you already have. Check the price on the official website.

- **🧠 AI:** Optional. It reads the kit, puts together a plan with the foods you have, and changes the game if you ask. It uses your plan's limit.
- **⚙️ Software, no AI:** The game runs in your browser: it creates the request, draws the jars at random, counts how many you got right, and runs the simulation. It doesn't use AI.

## What’s in the kit

This kit helps you play a game where you send a scent message using five jars of food and compare your score with what you'd expect from guessing. Here’s what you get:

**The game**

- **[Send a scent message](jogo/index.html)**: creates a message with a link for the person who opens the jars. The link carries only the instruction and the names of the jars. The scent stays in the jar.
- **[Recipient screen](jogo/index.html)**: shows which jar to open, records the guess, and prepares a reply you can copy and send back.
- **[10-round scorecard](jogo/index.html)**: picks jars at random, counts correct guesses, shows which scents you mixed up, and gives you the odds of getting your score or better just by guessing.
- **[See how it works](jogo/index.html)**: shows you step by step what an electronic nose does, using made-up numbers to illustrate how it works. It uses no real sensors.

**What's included**

- **[Playbook (in Portuguese)](PLAYBOOK.md)**: walks you through building the game from scratch and includes a ready-to-use prompt you can paste into your AI assistant.
- **[Game logic](jogo/cheiro.js)**: keeps the random jar selection, odds calculations, link handling, and simulation in a file separate from the interface so you can adapt the game.
- **[Game text in three languages](ferramentas)**: stores the game's text in Portuguese, English, and Spanish. A Python script puts it all together after you make edits.
- **[Automated tests](tests/cheiro.test.js)**: checks the link, random jar selection, odds calculations, scorecard, and language support. The tests require Node.js, which is free.

---

## Technical setup

You can play without installing anything. To run or change the game on your computer:

```bash
git clone https://github.com/inematds/cheiro-por-mensagem.git
cd cheiro-por-mensagem
python3 -m http.server 8000      # open http://localhost:8000/jogo/?lang=en
node --test tests/*.test.js      # 12 tests, under 1 second
```

You need a browser. The tests require Node 20 or later and were tested with Node 24 on December 22, 2026. The game has no dependencies and uses no AI or APIs.

The copy button works on `https` or `localhost`. On other addresses, the game asks you to copy the text by hand.

### URL options

| Part | What it does |
|---|---|
| `?lang=pt`, `en`, or `es` | Sets the language |
| `?ver=placar` or `?ver=dentro` | Opens that tab directly |
| `#solte=3&potes=…` | Gives the jar to open and all five jar names. The browser keeps everything after `#` out of requests to the page’s server. |

### How it works under the hood

- **Luck or a good nose** — With five jars, a random guess has a 1-in-5 chance of being right each round. The game uses the binomial distribution to calculate the odds. Random guesses get 5 or more right out of 10 about 3.3% of the time. When the odds are below 5%, the game says that score is rare for someone who is just guessing.
- **Simulation** — Eight virtual sensors use a made-up pattern for each scent, plus some random noise. The game picks the closest of the five patterns. In 20,000 simulated readings per level on December 22, 2026, it got 100% right in clean air, 87% with other scents present, and 49% with many scents mixed together. These results come from the simulation.

### Files

`PLAYBOOK.md` and the code comments are in Portuguese.

| File | What it contains |
|---|---|
| `jogo/index.html` | The game screen |
| `jogo/cheiro.js` | The game logic for browsers and Node |
| `jogo/textos.js` | Generated text in all three languages |
| `ferramentas/` | Text for each language and the script that combines it |
| `tests/cheiro.test.js` | 12 tests covering the simulation, links, names, random selection, chance calculations, scorecard, and languages |
| `PLAYBOOK.md` | How to build the game from scratch |
| `guia/` | The GitHub Pages guide in Portuguese, English (`en/`), and Spanish (`es/`) |

## The process from start to finish

🧠 You · ⚙️ The program · 🤖 `claude -p` (unused in this kit)

| # | Step | Command or location | Who |
|---|---|---|---|
| 1 | Agree on the five scents; the jars stay at the home of the person smelling | Kitchen | 🧠 |
| 2 | Pick a scent and generate the message | “Send a scent message” tab | 🧠 ⚙️ |
| 3 | Send the message to the person who opens the jars | Messaging app | 🧠 |
| 4 | Show which jar to open and record the guess | Link in the message | ⚙️ |
| 5 | Send the result back | “Copy the result to send back” | 🧠 |
| 6 | Track the results over 10 rounds | “10-round scorecard” tab | 🧠 ⚙️ |
| 7 | Update the game text (maintenance) | `python3 ferramentas/monta_textos.py` | ⚙️ |
| 8 | Run the tests (maintenance) | `node --test tests/*.test.js` | ⚙️ |
| 9 | Publish (maintenance) | `git push` → GitHub Pages (Actions) | ⚙️ |

## Three ways to use this project

- **Roadmap (understand it)** — [User guide](https://inematds.github.io/cheiro-por-mensagem/guia/en/)
- **Playbook (build it from scratch)** — [PLAYBOOK.md](PLAYBOOK.md) (in Portuguese)
- **Kit (use it)** — This repository.