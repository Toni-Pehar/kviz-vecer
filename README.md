# Kviz večer

A quiz-night presenter for a projector: rounds with A/B/C/D questions, answer grids, a world-map pin round, estimates with a timer, top-10 lists, picture rounds, price guessing and penalties, plus a team scoreboard.

**Live:** https://toni-pehar.github.io/kviz-vecer/

## Structure

```
index.html        page structure
css/style.css     all styles
js/pitanja.js     quiz content: rounds, questions, answers (edit this for a new quiz)
js/grafike.js     SVG drawings, flags, team colours
js/mapa.js        world map outline (generated data)
js/app.js         presenter logic: navigation, scoreboard, timer
img/              question images
```

## Running locally

Open `index.html` in a browser. No build step or server needed.

## Controls

← → navigate · Space reveal · T scoreboard · F fullscreen · Esc menu

Scores are saved in the browser's `localStorage`.
