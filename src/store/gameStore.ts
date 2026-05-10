import { create } from "zustand";
import type { Card, GameState } from "../types";
import { CARD_POOL_L1, BOSS_POOL_L1, ALL_ITEM_POOLS, ALL_POTION_POOLS, POTION_POOL_L1, ITEM_POOL_L1 } from "../data/pools";
import { pullWeightedRandom, pullFromCombinedPools, filterPool } from "../utils/pool";

interface GameActions {
  initializeGame: () => void;
  drawNextCard: () => void;
  spendConviction: (amount: number) => void;
  rollDice: () => number;
  pullRandomItem: (level?: number) => void;
  pullRandomPotion: (level?: number, valence?: "Positive" | "Negative" | "Neutral") => void;
}

type GameStore = GameState & GameActions;

const INITIAL_STATE: GameState = {
  conviction: 10,
  diceCount: 1,
  mainDeck: [],
  inventory: [],
  potions: [],
  bossesDefeated: 0,
};

export const useGameStore = create<GameStore>((set) => ({
  ...INITIAL_STATE,

  initializeGame: () => {
    // Deck: 9 random Level 1 cards + 1 Boss at the bottom
    const newDeck: Card[] = [];
    for (let i = 0; i < 9; i++) {
      const card = pullWeightedRandom(CARD_POOL_L1);
      if (card) newDeck.push({ ...card, id: `${card.id}_${i}` }); // ensure unique IDs in deck
    }

    const boss = pullWeightedRandom(BOSS_POOL_L1);
    if (boss) newDeck.push({ ...boss, id: `${boss.id}_boss` });

    set({
      ...INITIAL_STATE,
      mainDeck: newDeck,
    });
  },

  drawNextCard: () => {
    set((state) => {
      const deck = [...state.mainDeck];
      deck.shift(); // remove top card
      return { mainDeck: deck };
    });
  },

  spendConviction: (amount) => {
    set((state) => ({
      conviction: Math.max(0, state.conviction - amount),
    }));
  },

  rollDice: () => {
    // Standard 1d6
    return Math.floor(Math.random() * 6) + 1;
  },

  pullRandomItem: (level) => {
    const item = level
      ? pullWeightedRandom(ALL_ITEM_POOLS[level - 1] || ITEM_POOL_L1)
      : pullFromCombinedPools(ALL_ITEM_POOLS);

    if (item) {
      set((state) => ({
        inventory: [...state.inventory, { ...item, id: `${item.id}_${Date.now()}` }],
      }));
    }
  },

  pullRandomPotion: (level, valence) => {
    let pool = level ? (ALL_POTION_POOLS[level - 1] || POTION_POOL_L1) : ALL_POTION_POOLS.flat();

    if (valence) {
      pool = filterPool(pool, (p) => p.valence === valence);
    }

    const potion = pullWeightedRandom(pool);

    if (potion) {
      set((state) => ({
        potions: [...state.potions, { ...potion, id: `${potion.id}_${Date.now()}` }],
      }));
    }
  },
}));
