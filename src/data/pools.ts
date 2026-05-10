import type { Card, Item, Potion } from "../types";

// Items by level
export const ITEM_POOL_L1: Item[] = [
  { id: "item_sword", name: "Rusty Sword", level: 1, weight: 100, isPassive: true, description: "+1 to Attack rolls." },
  { id: "item_shield", name: "Wooden Shield", level: 1, weight: 100, isPassive: true, description: "Block 1 damage." },
  { id: "item_boots", name: "Leather Boots", level: 1, weight: 50, isPassive: true, description: "Run away from 1 Event." },
];

export const ITEM_POOL_L2: Item[] = [
  { id: "item_steel_sword", name: "Steel Sword", level: 2, weight: 80, isPassive: true, description: "+2 to Attack rolls." },
  { id: "item_amulet", name: "Amulet of Health", level: 2, weight: 20, isPassive: true, description: "Max Conviction +2." },
];

export const ALL_ITEM_POOLS = [ITEM_POOL_L1, ITEM_POOL_L2];

// Potions by level
export const POTION_POOL_L1: Potion[] = [
  { id: "pot_heal_minor", name: "Minor Healing Potion", level: 1, weight: 100, valence: "Positive", description: "Restore 2 Conviction.", isIdentified: false, iconId: "red_flask" },
  { id: "pot_poison_minor", name: "Minor Poison", level: 1, weight: 30, valence: "Negative", description: "Lose 1 Conviction.", isIdentified: false, iconId: "green_flask" },
  { id: "pot_str_minor", name: "Minor Strength", level: 1, weight: 60, valence: "Positive", description: "Next roll gets +1.", isIdentified: false, iconId: "blue_flask" },
];

export const POTION_POOL_L2: Potion[] = [
  { id: "pot_heal_major", name: "Major Healing Potion", level: 2, weight: 50, valence: "Positive", description: "Restore 5 Conviction.", isIdentified: false, iconId: "large_red_flask" },
];

export const ALL_POTION_POOLS = [POTION_POOL_L1, POTION_POOL_L2];

// Cards by level
export const CARD_POOL_L1: Card[] = [
  { id: "card_goblin", name: "Goblin Raider", level: 1, weight: 100, type: "Enemy", description: "Roll 3+ or lose 1 Conviction." },
  { id: "card_skeleton", name: "Skeleton Guard", level: 1, weight: 80, type: "Enemy", description: "Roll 4+ or lose 2 Conviction." },
  { id: "card_chest", name: "Wooden Chest", level: 1, weight: 40, type: "Chest", description: "Gain 1 Level 1 Item." },
  { id: "card_trap", name: "Spike Trap", level: 1, weight: 60, type: "Event", description: "Roll 3+ or lose 1 Conviction." },
  { id: "card_fountain", name: "Healing Fountain", level: 1, weight: 20, type: "Event", description: "Gain 1 Level 1 Positive Potion." },
];

// Boss Cards
export const BOSS_POOL_L1: Card[] = [
  { id: "boss_orc", name: "Orc Chieftain", level: 1, weight: 10, type: "Boss", description: "Roll 5+ to defeat. Deals 3 damage." },
  { id: "boss_necromancer", name: "Necromancer", level: 1, weight: 10, type: "Boss", description: "Roll 5+ to defeat. Summons a skeleton on 1-2." },
];
