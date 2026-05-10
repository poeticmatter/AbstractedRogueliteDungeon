import type { PoolEntity } from "../types";

/**
 * Returns a randomly selected entity from an array based on their weights.
 */
export function pullWeightedRandom<T extends PoolEntity>(pool: T[]): T | null {
  if (pool.length === 0) return null;

  const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
  let randomVal = Math.random() * totalWeight;

  for (const item of pool) {
    if (randomVal < item.weight) {
      return item;
    }
    randomVal -= item.weight;
  }

  return pool[pool.length - 1]; // Fallback in case of floating point precision issues
}

/**
 * Pulls a random item from a combined pool of multiple levels or criteria.
 */
export function pullFromCombinedPools<T extends PoolEntity>(pools: T[][]): T | null {
  const combinedPool = pools.flat();
  return pullWeightedRandom(combinedPool);
}

/**
 * Filters a pool to get entities matching a specific condition (e.g. level, valence).
 */
export function filterPool<T extends PoolEntity>(pool: T[], predicate: (item: T) => boolean): T[] {
  return pool.filter(predicate);
}
