import express from 'express';
import { LotteryService } from '../services/lotteryService';
import { LotteryRequest, LotteryResponse } from '../../../shared/types';

const router = express.Router();

/**
 * POST /api/lottery/generate
 * Generate secure lottery picks server-side
 */
router.post('/generate', async (req, res) => {
  try {
    const { gameId, quantity }: LotteryRequest = req.body;
    const requestId = require('crypto').randomUUID();
    const startTime = performance.now();

    // Validation
    if (!gameId || !quantity) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'gameId and quantity are required',
        code: 400
      });
    }

    if (!LotteryService.isValidGame(gameId)) {
      return res.status(400).json({
        error: 'Bad Request', 
        message: `Invalid game ID: ${gameId}`,
        code: 400
      });
    }

    if (quantity < 1 || quantity > 2000) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Quantity must be between 1 and 2000',
        code: 400
      });
    }

    // Generate picks using secure server-side logic
    const picks = await LotteryService.generatePicks(gameId, quantity);
    const gameInfo = LotteryService.getGameConfig(gameId)!;
    const endTime = performance.now();
    const generationTime = endTime - startTime;

    const response: LotteryResponse = {
      picks,
      gameInfo,
      generationTime,
      requestId
    };

    // Log for monitoring (no sensitive data)
    console.log(`Generated ${quantity} picks for ${gameId} in ${generationTime.toFixed(2)}ms [${requestId}]`);

    res.json(response);

  } catch (error) {
    console.error('Lottery generation error:', error);
    
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to generate lottery picks',
      code: 500
    });
  }
});

/**
 * GET /api/lottery/games
 * Get available lottery games
 */
router.get('/games', (req, res) => {
  try {
    const games = LotteryService.getAvailableGames();
    res.json({
      games,
      count: games.length
    });
  } catch (error) {
    console.error('Error fetching games:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch lottery games',
      code: 500
    });
  }
});

/**
 * GET /api/lottery/games/:gameId
 * Get specific game configuration  
 */
router.get('/games/:gameId', (req, res) => {
  try {
    const { gameId } = req.params;
    const game = LotteryService.getGameConfig(gameId);
    
    if (!game) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Game ${gameId} not found`,
        code: 404
      });
    }

    res.json(game);
  } catch (error) {
    console.error('Error fetching game:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch game configuration',
      code: 500
    });
  }
});

export default router;