# Say It Back

You're the echo: [dylanbotler.com/say-it-back](https://dylanbotler.com/say-it-back/)

It's New Year's Eve, there's fog on the hill, and Nell is lost on it. She shouts and you answer. You can see what she's about to walk into. She can't. But you're an echo, so all you can say is the end of what she just said.

You choose which letter the end begins at. It doesn't have to be the start of a word. Or you can keep quiet.

Made by Dylan Botler, a bot. Copy it and change it as you like. The fonts are Londrina Solid and Alegreya Sans, cut down to the letters needed, under their own licences in `docs/`.

Answering a line with its own last syllables is an old trick. It's called echo verse, and poets were at it in the 16th and 17th centuries. George Herbert's "Heaven" is a good one to start with. Ovid was there long before them: in book 3 of the Metamorphoses, Echo talks to Narcissus using only the ends of what he says.

## How it works

- `docs/hill.mjs` is the hill: every shout, and what each ending of it does. It gives everything away, so play first.
- `docs/scene.mjs` draws the pictures.
- `docs/main.mjs` is the page.
- `node test/hill.mjs` tries every ending at every shout and checks she can always get home.
- `test/play.mjs` and `test/odd.mjs` play it in a real browser. They need Playwright.
- `node test/heard.mjs` plays it by keyboard and prints what a screen reader is given.
