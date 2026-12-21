# Game Night

A quiz-night presenter for a projector: rounds with A/B/C/D questions, answer grids, a world-map pin round, estimates with a timer, top-10 lists, picture rounds, price guessing and penalties, plus a team scoreboard.

**Live:** https://toni-pehar.github.io/kviz-vecer/

## Structure

```
index.html            landing page: list of all game nights
engine/               shared by every night
  app.js              presenter logic: navigation, scoreboard, timer
  style.css           presenter styles
  pocetna.css         landing page styles
  grafike.js          SVG drawings, flags, team colours
  mapa.js             world map outline (generated data)
nights/
  1/                  Game Night #1
    index.html        page (links to ../../engine/)
    pitanja.js        night name, rounds, questions, answers
    img/              question images
    answers/          odgovori.md: all answers in one file (generated)
tools/odgovori.js     generates answers/ from pitanja.js
```

## Adding a new night

1. Copy `nights/1` to `nights/2`.
2. In `nights/2/pitanja.js`, set `naziv: "Game Night #2"` and replace the rounds and questions.
3. Replace the images in `nights/2/img/`.
4. In the root `index.html`, copy the `<a class="night">` card and point it to `nights/2/index.html`.

5. Generate the answer sheets (see below).

Each night keeps its own saved scores and image overrides in the browser, based on its name.

## Answer sheets

`nights/N/answers/` has `odgovori.md`: every round's answers in one file, with a clickable round list at the top, handy on a phone during the quiz. It is generated from `pitanja.js`, so regenerate it after changing questions:

```
node tools/odgovori.js 1
```

## Running locally

Open `index.html` in a browser. No build step or server needed.

## Controls

← → navigate · Space reveal · T scoreboard · F fullscreen · Esc menu

## Round types

abcd, grid, mapa, procjena, top10, slika, cijena, penal, pointless, emoji, godina (year wheel), pjesma (song clips), info.
Every type, its fields and how it plays are described in [.claude/skills/game-night-runde/SKILL.md](.claude/skills/game-night-runde/SKILL.md).

Song clips go in `nights/N/audio/`, which is git-ignored: they stay on the presenting laptop only.
