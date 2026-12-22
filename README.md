# NEON RIFT

A mobile-first 2D arena survival game built with Phaser 3, TypeScript and Vite.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Controls
- Desktop: WASD or arrow keys.
- Mobile: touch/drag on the lower-left area to move.
- Weapons fire automatically at the nearest enemy.

## Gameplay
- Endless enemy waves with increasing difficulty
- Automatic targeting and projectile combat
- XP, levels, credits and scaling upgrades
- Responsive canvas and touch input

## Architecture
- `src/scenes` — Phaser scenes and gameplay loop
- `src/systems` — progression and game rules
- `src/main.ts` — Phaser/Vite bootstrap
