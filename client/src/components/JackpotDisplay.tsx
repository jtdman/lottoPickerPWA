import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { LOTTERY_GAMES } from '../types/lottery';

interface JackpotInfo {
  gameId: string;
  jackpot: string;
  nextDraw: string;
}

const MOCK_JACKPOTS: JackpotInfo[] = [
  { gameId: 'powerball', jackpot: '$875M', nextDraw: 'Wed' },
  { gameId: 'megamillions', jackpot: '$435M', nextDraw: 'Fri' },
  { gameId: 'tncash', jackpot: '$125K', nextDraw: 'Today' },
  { gameId: 'cash4life', jackpot: '$1K/Day', nextDraw: 'Today' },
];

export const JackpotDisplay: React.FC = () => {
  const jackpots = MOCK_JACKPOTS;

  console.log('JackpotDisplay rendering with jackpots:', jackpots);
  
  return (
    <Box sx={{ 
      bgcolor: '#f5f5f5', 
      py: 2, 
      borderBottom: '1px solid #ddd',
      overflow: 'hidden',
      minHeight: 80
    }}>
      <Box sx={{ 
        display: 'flex', 
        gap: 2, 
        px: 2,
        overflowX: 'auto',
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none'
      }}>
        {jackpots.map((jackpot) => {
          const game = LOTTERY_GAMES.find(g => g.id === jackpot.gameId);
          if (!game) return null;
          
          return (
            <Paper
              key={jackpot.gameId}
              sx={{
                minWidth: 140,
                p: 1.5,
                textAlign: 'center',
                bgcolor: 'white',
                boxShadow: 2,
                borderRadius: 2,
                flexShrink: 0,
                border: '1px solid #ddd'
              }}
            >
              <Typography 
                variant="caption" 
                component="div" 
                sx={{ 
                  fontWeight: 'bold', 
                  color: 'primary.main',
                  fontSize: '0.75rem',
                  lineHeight: 1.2
                }}
              >
                {game.name}
              </Typography>
              <Typography 
                variant="h6" 
                component="div" 
                sx={{ 
                  fontWeight: 'bold', 
                  color: 'text.primary',
                  fontSize: '1.1rem',
                  lineHeight: 1.2,
                  my: 0.5
                }}
              >
                {jackpot.jackpot}
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: 'text.secondary',
                  fontSize: '0.7rem'
                }}
              >
                Draw: {jackpot.nextDraw}
              </Typography>
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
};