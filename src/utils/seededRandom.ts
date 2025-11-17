/**
 * Seeded Pseudo-Random Number Generator
 * Uses a Linear Congruential Generator (LCG) algorithm
 * Same seed + same sequence of calls = same results
 */

export class SeededRandom {
  private seed: number;

  constructor(seed: string | number) {
    // Convert string seed to number using a hash function
    if (typeof seed === 'string') {
      this.seed = this.hashString(seed);
    } else {
      this.seed = seed;
    }
  }

  /**
   * Hash a string to a number
   * Simple but effective hash function
   */
  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    // Ensure positive number
    return Math.abs(hash) || 1;
  }

  /**
   * Generate next random number between 0 and 1
   * Uses Linear Congruential Generator: seed = (a * seed + c) % m
   */
  next(): number {
    // LCG parameters (same as used in many implementations)
    const a = 1664525;
    const c = 1013904223;
    const m = Math.pow(2, 32);
    
    this.seed = (a * this.seed + c) % m;
    return this.seed / m;
  }

  /**
   * Generate random integer between min (inclusive) and max (exclusive)
   */
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min)) + min;
  }

  /**
   * Pick a random element from an array
   */
  pick<T>(array: T[]): T {
    if (array.length === 0) {
      throw new Error('Cannot pick from empty array');
    }
    const index = this.nextInt(0, array.length);
    return array[index];
  }

  /**
   * Shuffle an array (Fisher-Yates algorithm with seeded random)
   */
  shuffle<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = this.nextInt(0, i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

/**
 * Create a seeded random generator from a seed string/number
 */
export const createSeededRandom = (seed: string | number): SeededRandom => {
  return new SeededRandom(seed);
};

