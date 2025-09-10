import React from 'react';
import { Box, Typography } from '@mui/material';

interface TickerItem {
  name: string;
  nextDraw: string;
  jackpot: string;
  bgColor: string;
  textColor: string;
}

const TICKER_DATA: TickerItem[] = [
  {
    name: 'Mega Millions',
    nextDraw: 'Friday Jackpot',
    jackpot: '$381 Million',
    bgColor: '#4a90e2',
    textColor: '#ffffff'
  },
  {
    name: 'Powerball',
    nextDraw: 'Wednesday Jackpot',
    jackpot: '$33 Million',
    bgColor: '#d32f2f',
    textColor: '#ffffff'
  },
  {
    name: 'Cash4Life',
    nextDraw: 'Daily Drawing',
    jackpot: '$1,000/Day',
    bgColor: '#388e3c',
    textColor: '#ffffff'
  },
  {
    name: 'Lotto America',
    nextDraw: 'Wednesday Drawing',
    jackpot: '$2.8 Million',
    bgColor: '#f57c00',
    textColor: '#ffffff'
  },
  {
    name: 'Lucky for Life',
    nextDraw: 'Monday Drawing',
    jackpot: '$1,000/Day',
    bgColor: '#7b1fa2',
    textColor: '#ffffff'
  }
];

export const LotteryTicker: React.FC = () => {
  return (
    <Box sx={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderBottom: '1px solid rgba(255,255,255,0.2)',
      overflow: 'hidden',
      py: 1,
      position: 'fixed',
      top: { xs: 48, sm: 56 },
      left: 0,
      right: 0,
      zIndex: 1000
    }}>
      <Box sx={{ 
        display: 'flex',
        gap: 3,
        overflowX: 'auto',
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none',
        px: 2,
        alignItems: 'center'
      }}>
        {TICKER_DATA.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              flexShrink: 0,
              py: 0.5
            }}
          >
            <Typography 
              variant="body2" 
              sx={{ 
                fontWeight: '600',
                fontSize: '0.8rem',
                color: '#ffffff',
                whiteSpace: 'nowrap'
              }}
            >
              {item.name}:
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                fontWeight: 'bold',
                fontSize: '0.8rem',
                color: '#ffe66d',
                whiteSpace: 'nowrap'
              }}
            >
              {item.jackpot}
            </Typography>
            <Typography 
              variant="caption" 
              sx={{ 
                fontSize: '0.7rem',
                color: 'rgba(255,255,255,0.8)',
                whiteSpace: 'nowrap'
              }}
            >
              ({item.nextDraw})
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};