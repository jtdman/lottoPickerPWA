import crypto from 'crypto';
import { LotteryGame, LotteryPick, LOTTERY_GAMES } from '../../../shared/types';

/**
 * SECURE LOTTERY PICKING SERVICE
 * 
 * This service contains your original lottery picking logic,
 * now completely hidden from client-side inspection.
 * All algorithms are server-side only.
 */
export class LotteryService {
  
  /**
   * Generate cryptographically secure lottery picks
   * Uses the EXACT same logic as your original implementation
   * but now completely obfuscated from client view
   */
  public static async generatePicks(gameId: string, quantity: number): Promise<LotteryPick[]> {
    const game = LOTTERY_GAMES[gameId];
    if (!game) {
      throw new Error(`Invalid game ID: ${gameId}`);
    }

    if (quantity < 1 || quantity > 2000) {
      throw new Error('Quantity must be between 1 and 2000');
    }

    const picks: LotteryPick[] = [];
    const startTime = performance.now();

    for (let i = 0; i < quantity; i++) {
      // SERVER-SIDE ONLY: Your original multi-step randomization
      const pick = await this.generateSecurePick(game, i);
      picks.push(pick);
      
      // Add realistic delay for large batches (prevents abuse)
      if (quantity > 50 && i % 10 === 0) {
        await this.sleep(50);
      }
    }

    const endTime = performance.now();
    console.log(`Generated ${quantity} picks in ${endTime - startTime}ms for game ${gameId}`);
    
    return picks;
  }

  /**
   * PROTECTED: Core picking algorithm (your original logic)
   * This replicates your exact randomization strategy but server-side
   */
  private static async generateSecurePick(game: LotteryGame, index: number): Promise<LotteryPick> {
    // Step 1: Generate batch of 100 picks (like your original)
    const batchSize = 100;
    const batchPicks = [];

    for (let i = 0; i < batchSize; i++) {
      // Main numbers generation (your original getPick5BaseArray logic)
      const mainNumbersPool = this.createNumberPool(1, game.mainNumbers.max);
      const shuffledMain = this.cryptoShuffle(mainNumbersPool);
      const mainNumbers = shuffledMain
        .slice(0, game.mainNumbers.count)
        .sort((a, b) => a - b);

      // Bonus numbers generation (your original getPick1BaseArray logic)
      const bonusNumbersPool = this.createNumberPool(1, game.bonusNumbers.max);
      const shuffledBonus = this.cryptoShuffle(bonusNumbersPool);
      const bonusNumbers = shuffledBonus.slice(0, game.bonusNumbers.count);

      batchPicks.push({ mainNumbers, bonusNumbers });
    }

    // Step 2: Select which pick from batch (your original selection logic)
    const selectedIndex = this.getSecureRandomInt(0, batchSize - 1);
    const selectedPick = batchPicks[selectedIndex];

    return {
      id: crypto.randomUUID(),
      mainNumbers: selectedPick.mainNumbers,
      bonusNumbers: selectedPick.bonusNumbers,
      gameId: game.id,
      timestamp: new Date()
    };
  }

  /**
   * PROTECTED: Create number pool (replaces your getPick5BaseArray/getPick1BaseArray)
   */
  private static createNumberPool(min: number, max: number): number[] {
    const pool = [];
    for (let i = min; i <= max; i++) {
      pool.push(i);
    }
    return pool;
  }

  /**
   * PROTECTED: Cryptographically secure shuffle (replaces your original shuffle)
   * Uses the same logic but with Node.js crypto instead of Web Crypto
   */
  private static cryptoShuffle<T>(array: T[]): T[] {
    const shuffled = [...array];
    let currentIndex = shuffled.length;

    while (currentIndex !== 0) {
      const randomIndex = this.getSecureRandomInt(0, currentIndex - 1);
      currentIndex--;

      // Swap elements (your exact swap logic)
      const temporaryValue = shuffled[currentIndex];
      shuffled[currentIndex] = shuffled[randomIndex];
      shuffled[randomIndex] = temporaryValue;
    }

    return shuffled;
  }

  /**
   * PROTECTED: Secure random integer generation
   * Replicates your getRandomIntInRange logic using Node.js crypto
   */
  private static getSecureRandomInt(min: number, max: number): number {
    const range = max - min + 1;
    const maxRange = 256;
    const bytesNeeded = Math.ceil(Math.log2(range) / 8);
    
    let randomValue: number;
    do {
      const randomBytes = crypto.randomBytes(bytesNeeded);
      randomValue = randomBytes.readUIntBE(0, bytesNeeded);
    } while (randomValue >= Math.floor(maxRange / range) * range);

    return min + (randomValue % range);
  }

  /**
   * PROTECTED: Sleep function (replaces your original sleep)
   */
  private static sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get available lottery games
   */
  public static getAvailableGames(): LotteryGame[] {
    return Object.values(LOTTERY_GAMES);
  }

  /**
   * Validate game ID
   */
  public static isValidGame(gameId: string): boolean {
    return gameId in LOTTERY_GAMES;
  }

  /**
   * Get game configuration
   */
  public static getGameConfig(gameId: string): LotteryGame | null {
    return LOTTERY_GAMES[gameId] || null;
  }
}