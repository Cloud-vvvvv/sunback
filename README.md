# ☀ SUNBACK

**THE SUN IS ON YOUR BACK. THE WORLD ONLY WAKES WHERE YOU CARRY IT.**

![The keeper carrying the sun, spring in a ring, winter beyond](screenshots/shot1.jpg)

*Shot 1: one ring of spring around you — green, lit, alive. One step beyond it: deep winter.*

**Play: open `game/index.html` in desktop Chrome — offline, no install, WASD + mouse.**
Wake all **12 valley beacons** before your sun burns down. Standing still scorches the
ground, so camping one valley cannot win: the route across the vale is the game.

## The mechanism

Every vertex in the world carries two colours — frozen and thawed — and the shader
mixes them by distance from the sun on your back. Pines green up as you pass, the lake
melts under your feet, deer only move inside the thaw, lanterns light, houses warm.
Leave, and winter closes behind you. Your spring is exactly as wide as your sun:
collect **72 sun shards** and mount the **sun-cart** (F) to widen it, sprint (Shift),
glide on warm air (hold Space), and deliver **96 dawn contracts** between landmarks
for more shards. Wake a beacon (E) to refuel the sun itself.

## The world

- **12 hand-named valleys**, each with a dawn beacon: Firstlight Hollow, Pinefall Reach,
  Glassmere Shore, Emberwick, Thawmarket, Lowbell Fields, Stonecrown, Windharp Rise,
  Mothlight Grove, Amberford, Frostgate Pass, The Last Hearth
- **36 hand-named landmarks** — towers, arches, statues, mills, shrines, bridges
- **96 dawn contracts** (generated from hand-written templates): carry a jar of dawn,
  ember honey, bees in a warm box… from landmark to landmark
- A road ring through all 12 valleys, a frozen lake, a mountain rim, ~420 pines,
  ~110 houses, 96 lanterns, 26 deer that wake only near you
- **Story mode** (sun burns down — win/lose) + **Free Roam** (no timer)
- Minimap with live route, thaw ring, beacons and contract target; full HUD:
  sun meter, scorch meter, valleys, shards, contracts, nearest beacon distance
- Procedural WebAudio chimes, deterministic world (same vale every run), zero assets,
  zero network requests, true WebGL 3D

## Controls

WASD move · mouse drag look · Shift sprint · Space jump/glide ·
E wake beacon / take & deliver contracts · F sun-cart · M route

Built for the make.fun open world bounty. `node main.ts` writes the dossier.

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Cloud-vvvvv/sunback/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Cloud-vvvvv/sunback/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
