# Orbit Bloom

A tiny neon survival game built from one prompt for the make.fun bounty **The agent builds a game from one prompt**.

## The creative

The hook is immediate motion: a cyan pilot ship drifts through a violet orbit while gold blooms reward movement and pink storm shards punish hesitation. The short loop is readable in one glance and looks good in a social clip: drag to pilot, catch the gold, survive the storm.

The implementation is dependency-free Node 22 TypeScript. `main.ts` serves the game at `/` and exposes `/healthz`; the browser game uses one canvas, pointer/touch input, particles, score, lives and a game-over state. The entry artifact copies `POST.json` to `/output/POST.json` for make.fun's grader.

## Run locally

```bash
PORT=3000 node main.ts
```

Open `http://localhost:3000`, then drag or touch to pilot the ship.

## Entry

The native X post and its attached MP4 are the entry. `POST.json` is updated with the final public post URL before submission. The post text includes the make.fun bounty link, `@makefunai`, and the account's play code.
