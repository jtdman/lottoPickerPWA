// Shared types between client and server

export interface LotteryGame {
  id: string;
  name: string;
  mainNumbers: {
    count: number;
    max: number;
  };
  bonusNumbers: {
    count: number;
    max: number;
  };
}

export interface LotteryPick {
  id: string;
  mainNumbers: number[];
  bonusNumbers: number[];
  gameId: string;
  timestamp: Date;
}

export interface LotteryRequest {
  gameId: string;
  quantity: number;
}

export interface LotteryResponse {
  picks: LotteryPick[];
  gameInfo: LotteryGame;
  generationTime: number;
  requestId: string;
}

export interface ApiError {
  error: string;
  message: string;
  code: number;
}

// Supported lottery games configuration
export const LOTTERY_GAMES: Record<string, LotteryGame> = {
  powerball: {
    id: 'powerball',
    name: 'Powerball',
    mainNumbers: { count: 5, max: 69 },
    bonusNumbers: { count: 1, max: 26 }
  },
  megamillions: {
    id: 'megamillions', 
    name: 'Mega Millions',
    mainNumbers: { count: 5, max: 70 },
    bonusNumbers: { count: 1, max: 25 }
  },
  tncash: {
    id: 'tncash',
    name: 'Tennessee Cash', 
    mainNumbers: { count: 5, max: 35 },
    bonusNumbers: { count: 1, max: 5 }
  },
  cash4life: {
    id: 'cash4life',
    name: 'Cash4Life',
    mainNumbers: { count: 5, max: 60 },
    bonusNumbers: { count: 1, max: 4 }
  },
  lottoamerica: {
    id: 'lottoamerica',
    name: 'Lotto America',
    mainNumbers: { count: 5, max: 52 },
    bonusNumbers: { count: 1, max: 10 }
  }
};

// API endpoint constants
export const API_ENDPOINTS = {
  GENERATE_PICKS: '/api/lottery/generate',
  GAMES: '/api/lottery/games',
  HEALTH: '/api/health'
} as const;