export interface LotteryPick {
  main: number[];
  powerball: number;
}

export function getRandomIntInRange(min: number, max: number): number {
  const range = max - min + 1;
  const maxRange = 256;
  const byteArray = new Uint8Array(1);

  crypto.getRandomValues(byteArray);

  if (byteArray[0] >= Math.floor(maxRange / range) * range) {
    return getRandomIntInRange(min, max);
  }

  return min + (byteArray[0] % range);
}

export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  let currentIndex = result.length;

  while (currentIndex !== 0) {
    const randomIndex = getRandomIntInRange(0, currentIndex - 1);
    currentIndex -= 1;

    [result[currentIndex], result[randomIndex]] = [result[randomIndex], result[currentIndex]];
  }

  return result;
}

export function getPick5BaseArray(pick5Max: number): number[] {
  return Array.from({ length: pick5Max }, (_, i) => i + 1);
}

export function getPick1BaseArray(pick1Max: number): number[] {
  return Array.from({ length: pick1Max }, (_, i) => i + 1);
}

export function generateSinglePick(pick5Max: number, pick1Max: number): LotteryPick {
  const numbersArray = getPick5BaseArray(pick5Max);
  const shuffledNumbers = shuffle(numbersArray);
  const main = shuffledNumbers.slice(0, 5).sort((a, b) => a - b);
  
  let powerball = 0;
  if (pick1Max > 0) {
    const powerBallArray = getPick1BaseArray(pick1Max);
    const shuffledPowerBall = shuffle(powerBallArray);
    powerball = shuffledPowerBall[0];
  }
  
  return { main, powerball };
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}