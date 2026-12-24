# Olor por mensaje

[![Olor por mensaje: tú mandas el mensaje, alguien abre el frasco y la nariz adivina](guia/assets/banner-es.jpg)](https://inematds.github.io/cheiro-por-mensagem/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Video en portugués: https://youtube.com/shorts/lf1RJEsVHDE

## Qué es

Un equipo de científicos creó un collar que libera olores cuando recibe una instrucción por internet. Todavía es un prototipo, pero puedes probar la idea hoy en casa.

Olor por mensaje es un juego gratis que puedes jugar en el navegador con tu familia, tus amigos o tu clase. Tú eliges un olor y mandas la instrucción por mensaje. Alguien abre el frasco indicado y otra persona adivina el olor con los ojos cerrados.

El juego cuenta los aciertos y los compara con los que obtendrías al responder al azar. Solo necesitas cinco frascos con comida y un celular.

## 📖 Guía de uso

- **Jugar ahora:** https://inematds.github.io/cheiro-por-mensagem/jogo/?lang=es
- **Guía completa en lenguaje sencillo:** https://inematds.github.io/cheiro-por-mensagem/guia/es/
- **Construir desde cero:** [PLAYBOOK.md](PLAYBOOK.md) (en portugués)

## Para adaptar el juego sin programar

Abre Claude Code o Codex en una carpeta tuya y pega esto:

```text
Lee el repositorio https://github.com/inematds/cheiro-por-mensagem (el README, jogo/cheiro.js y las pruebas). Explícame con palabras sencillas qué hace el juego y qué partes son una simulación. No instales ni cambies nada hasta que te dé permiso. Después pregúntame para quién es el juego (familia, fiesta o clase), cuántas personas van a jugar, qué alimentos tengo en casa y si alguien tiene alguna alergia. Con mis respuestas, dime qué poner en los cinco frascos y prepara un plan de 20 minutos y una hoja para anotar los resultados. Si te pido que cambies el juego, descarga el repositorio en una carpeta mía, cambia solo lo que te pedí, ejecuta las pruebas y muéstrame el resultado.
```

## Qué no hace

- Por internet solo viaja la instrucción. El olor ya está en el frasco, igual que está en las cápsulas del collar.
- El juego recrea la idea del collar sin usar sensores reales. La pestaña «Ver por dentro» usa números inventados para mostrar cómo funciona una simulación.
- El juego no mide la salud ni el olfato. Si has dejado de percibir olores, consulta a un médico.

Para jugar, pon solo comida en los frascos y pregunta antes si alguien tiene alergias. Evita los productos de limpieza, los medicamentos y los perfumes fuertes.

## En qué se basa

La Universidad Estatal de Ohio y el Laboratorio de Zhejiang probaron cinco olores de comida con el sistema Scentronic. En el estudio hubo cerca de un 73 % de aciertos con un solo olor y un 71 % con dos olores juntos. El INEMA no participó en el estudio. Fuentes en inglés: [nota de la universidad, 04/11/2026](https://news.osu.edu/new-tech-passes-the-smell-test/) y [artículo en Science Advances](https://www.science.org/doi/10.1126/sciadv.aee9266).

## Cuánto cuesta

La guía, el kit y el juego son gratis, sin cobro por uso. Solo gastas en los alimentos de los frascos y necesitas un celular con internet. La IA es opcional: solo sirve para adaptar el juego, usando el plan que ya tienes. Consulta el precio en el sitio oficial.

- **🧠 IA:** Opcional. Lee el kit, arma un guion con los alimentos que tienes y cambia el juego si se lo pides. Gasta el límite de tu plan.
- **⚙️ Programa, sin IA:** El juego funciona en el navegador: crea la orden, sortea los frascos, cuenta los aciertos y hace la simulación. No gasta IA.

## Qué incluye el kit

Este kit te ayuda a jugar a enviar olores por mensaje con cinco frascos con alimentos y a comparar tus aciertos con los que esperarías de alguien que responde al azar. Para eso, recibes lo siguiente:

**El juego**

- **[Enviar una orden](jogo/index.html)**: crea un mensaje con un enlace para quien abre los frascos. El enlace solo lleva la orden y los nombres de los frascos, nunca el olor.
- **[Pantalla de quien recibe el enlace](jogo/index.html)**: muestra qué frasco abrir, registra la respuesta de quien huele y prepara un mensaje para que lo copies y se lo devuelvas a quien envió el enlace.
- **[Marcador de 10 rondas](jogo/index.html)**: elige los frascos al azar, cuenta los aciertos, muestra qué olores confundiste y calcula la probabilidad de lograr ese puntaje o uno mayor al responder al azar.
- **[Ver por dentro](jogo/index.html)**: simula una nariz electrónica paso a paso con números de ejemplo para explicar cómo funciona. No usa sensores reales.

**Qué más incluye**

- **[Playbook (en portugués)](PLAYBOOK.md)**: te enseña a construir el juego desde cero e incluye una instrucción lista para pegar en tu herramienta de IA.
- **[Reglas del juego en código](jogo/cheiro.js)**: reúne la selección al azar, el cálculo de probabilidades, el enlace y la simulación en un archivo separado de la interfaz para que puedas adaptar el juego.
- **[Textos en tres idiomas](ferramentas)**: guarda las frases del juego en portugués, inglés y español. Un programa en Python reúne todos los textos después de que los editas.
- **[Pruebas automáticas](tests/cheiro.test.js)**: verifica el enlace, la selección al azar, el cálculo de probabilidades, el marcador y los idiomas. Para ejecutarlas necesitas Node, un programa gratuito.

---

## Instalación técnica

Puedes jugar sin instalar nada. Si quieres ejecutar o modificar el juego en tu computadora, usa estos comandos:

```bash
git clone https://github.com/inematds/cheiro-por-mensagem.git
cd cheiro-por-mensagem
python3 -m http.server 8000      # abre http://localhost:8000/jogo/?lang=es
node --test tests/*.test.js      # 12 pruebas, menos de 1 segundo
```

Solo necesitas un navegador. Para ejecutar las pruebas, necesitas Node 20 o una versión más reciente. Se probó con Node 24 el 22/12/2026. El juego funciona sin dependencias, IA ni API.

El botón para copiar funciona en `https` o `localhost`. En otros casos, el juego te pide que copies el texto a mano.

### Opciones de la dirección

| Parte | Efecto |
|---|---|
| `?lang=pt`, `en` o `es` | Elige el idioma |
| `?ver=placar` o `?ver=dentro` | Abre directamente esa pestaña |
| `#solte=3&potes=…` | Indica qué frasco abrir e incluye los cinco nombres. Lo que va después del `#` queda en el navegador |

### Cómo funciona por dentro

- **Suerte u olfato:** con cinco frascos, tienes 1 posibilidad entre 5 de acertar al azar en cada ronda. El juego usa la distribución binomial para hacer la cuenta. Si respondes al azar, acertar 5 veces o más en 10 rondas ocurre el 3,3 % de las veces. Si la probabilidad es menor al 5 %, el juego dice «poco común si respondes al azar».
- **Simulación:** el juego simula 8 sensores. Cada olor tiene un patrón inventado y cada lectura incluye un error al azar. Para identificar el olor, el juego elige el más cercano de los cinco patrones. El 22/12/2026 se simularon 20.000 lecturas por nivel. Los aciertos fueron del 100 % con aire limpio, del 87 % con otros olores y del 49 % cuando los olores estaban muy mezclados. Estos números salieron de la simulación, sin usar una nariz electrónica.

### Archivos

`PLAYBOOK.md` y los comentarios del código están en portugués.

| Archivo | Qué contiene |
|---|---|
| `jogo/index.html` | La pantalla del juego |
| `jogo/cheiro.js` | La lógica del juego (navegador y Node) |
| `jogo/textos.js` | Los textos en los tres idiomas. Se genera automáticamente |
| `ferramentas/` | Los textos por idioma y el script que los junta |
| `tests/cheiro.test.js` | 12 pruebas que cubren la simulación, el enlace, los nombres, el sorteo, el cálculo de probabilidades, el marcador y los idiomas |
| `PLAYBOOK.md` | Las instrucciones para construir el juego desde cero |
| `guia/` | La guía (GitHub Pages) en portugués, `en/` y `es/` |

## El proceso, de principio a fin

Quién hace cada paso: 🧠 tú · ⚙️ el programa · 🤖 `claude -p` (este kit no lo usa).

| # | Paso | Comando o lugar | Quién |
|---|---|---|---|
| 1 | Acordar los cinco olores; los frascos están en casa de quien va a oler | Cocina | 🧠 |
| 2 | Elegir el olor y generar el mensaje | Pestaña «Enviar una orden» | 🧠 ⚙️ |
| 3 | Mandar el mensaje a quien abre los frascos | Aplicación de mensajería | 🧠 |
| 4 | Mostrar qué frasco abrir y anotar qué olor cree haber reconocido la persona | El enlace recibido | ⚙️ |
| 5 | Enviar el resultado de vuelta | «Copiar el resultado para quien envió la orden» | 🧠 |
| 6 | Medir los aciertos en 10 rondas | Pestaña «Marcador de 10 rondas» | 🧠 ⚙️ |
| 7 | (Mantenimiento) Cambiar los textos | `python3 ferramentas/monta_textos.py` | ⚙️ |
| 8 | (Mantenimiento) Ejecutar las pruebas | `node --test tests/*.test.js` | ⚙️ |
| 9 | (Mantenimiento) Publicar | `git push` → GitHub Pages (Actions) | ⚙️ |

## Tres formas de usar el proyecto

- **Roadmap (entender):** la guía — https://inematds.github.io/cheiro-por-mensagem/guia/es/
- **Playbook (construir desde cero):** [PLAYBOOK.md](PLAYBOOK.md)
- **Kit (usar):** este repositorio.