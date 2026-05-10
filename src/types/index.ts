export type GameEntityId = string;

export interface PoolEntity {
  id: GameEntityId;
  name: string;
  level: number;
  weight: number;
}

export interface Card extends PoolEntity {
  type: "Enemy" | "Boss" | "Chest" | "Event";
  description: string;
}

export interface Item extends PoolEntity {
  isPassive: boolean;
  description: string;
}

export interface Potion extends PoolEntity {
  valence: "Positive" | "Negative" | "Neutral";
  description: string;
  isIdentified: boolean;
  iconId: string; // Used to identify identical potion types across runs
}

export interface GameState {
  conviction: number;
  diceCount: number;
  mainDeck: Card[];
  inventory: Item[];
  potions: Potion[];
  bossesDefeated: number;
}
