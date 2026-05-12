# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start Vite dev server (http://localhost:5173)
npm run build    # Type-check (tsc -b) + production build
npm run lint     # ESLint check
npm run preview  # Preview production build
```

No test framework is currently installed.

## Architecture

This is a card-based roguelite dungeon prototype. The player draws cards from a procedurally-generated deck and resolves encounters while managing their "conviction" (health).

### State Management

All game state lives in a single Zustand store at `src/store/gameStore.ts`. The store exposes typed actions (`GameActions`) alongside state (`GameState`). Components consume it via `useGameStore()`. There is no server state or async — everything is synchronous and in-memory.

Key state:
- `mainDeck: Card[]` — ordered deck; drawing removes the top card
- `conviction: number` — the player's health resource
- `inventory: Item[]` / `potions: Potion[]` — collected rewards

### Weighted Pool System

The core randomization mechanic. Every randomizable entity (`Card`, `Item`, `Potion`) extends `PoolEntity`, which requires a `weight: number` property.

- **`src/utils/pool.ts`** — `pullWeightedRandom<T>()` scans cumulative weights to select an item by probability. `filterPool()` and `pullFromCombinedPools()` build on this.
- **`src/data/pools.ts`** — all entity definitions organized by type and level (`ITEM_POOL_L1`, `CARD_POOL_L1`, `BOSS_POOL_L1`, etc.). Combined exports (`ALL_ITEM_POOLS`, etc.) flatten levels for cross-level pulls.

When adding new entities, define them in `pools.ts` and include them in the relevant combined pool export. The store actions (`pullRandomItem`, `pullRandomPotion`) accept an optional `level` parameter that maps to the right pool.

### Entity Types

Defined in `src/types/index.ts`:

- **`Card`** — has a `type` field: `Enemy`, `Boss`, `Chest`, or `Event`. The deck is initialized with 9 random L1 cards + 1 boss via `initializeGame()`.
- **`Item`** — has `isPassive` flag.
- **`Potion`** — has `valence` (`Positive` | `Negative` | `Neutral`), `isIdentified` flag, and `iconId` for sprite lookup.

### UI Structure

`src/App.tsx` owns the two-column layout. The left column is gameplay (conviction display, card draw, action panel); the right column is inventory + debug pool-pulling buttons. Components in `src/components/` are presentational and receive props from the store.

Tailwind utility classes only — no CSS modules or styled-components.
