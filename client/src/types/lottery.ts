export interface LotteryGame {
  id: string;
  name: string;
  pick5Max: number;
  pick1Max: number;
}

export interface LotteryPick {
  main: number[];
  powerball: number;
}

export interface GenerationStep {
  pickIndex: number;
  step: number;
  message: string;
}

export const LOTTERY_GAMES: LotteryGame[] = [
  { id: 'powerball', name: 'Powerball', pick5Max: 69, pick1Max: 26 },
  { id: 'megamillions', name: 'MegaMillions', pick5Max: 70, pick1Max: 24 },
  { id: 'tncash', name: 'Tennessee Cash', pick5Max: 35, pick1Max: 5 },
  { id: 'cash4life', name: 'Cash4Life', pick5Max: 60, pick1Max: 4 },
  { id: 'lottoamerica', name: 'Lotto America', pick5Max: 52, pick1Max: 10 },
  { id: 'tnjackpot', name: 'Daily Tennessee Jackpot', pick5Max: 38, pick1Max: 0 },
];

export const QUANTITY_OPTIONS = [5, 10, 15, 20, 50, 2000];

// Re-export for compatibility
export type { LotteryPick as LotteryPickType };
export type { LotteryGame as LotteryGameType };