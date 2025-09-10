import React from 'react';
import { Box, Typography, Chip, CircularProgress } from '@mui/material';

interface NumberDisplayProps {
  pickLetter: string;
  numbers: number[];
  powerball: number;
  step: string;
  isComplete: boolean;
}

export const NumberDisplay: React.FC<NumberDisplayProps> = ({
  pickLetter,
  numbers,
  powerball,
  step,
  isComplete
}) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2.5 }}>
      <Box sx={{ minWidth: 300, mr: 2.5 }}>
        {isComplete ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body1" sx={{ mr: 1, fontWeight: 'bold' }}>
              {pickLetter}
            </Typography>
            {numbers.map((num, index) => (
              <Chip 
                key={index}
                label={num}
                variant="outlined"
                sx={{ 
                  borderRadius: '50%',
                  width: 45,
                  height: 45,
                  fontSize: '14px',
                  fontWeight: 'bold',
                  '& .MuiChip-label': {
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }
                }}
              />
            ))}
            {powerball > 0 && (
              <Chip 
                label={powerball}
                sx={{ 
                  borderRadius: '50%',
                  width: 45,
                  height: 45,
                  fontSize: '14px',
                  fontWeight: 'bold',
                  bgcolor: 'red',
                  color: 'white',
                  '& .MuiChip-label': {
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  },
                  '&:hover': {
                    bgcolor: 'darkred'
                  }
                }}
              />
            )}
          </Box>
        ) : null}
      </Box>
      
      <Box sx={{ display: 'flex', alignItems: 'center', color: '#666', fontSize: 14 }}>
        {!isComplete && (
          <CircularProgress size={20} sx={{ mr: 1 }} />
        )}
        <Typography variant="body2" sx={{ color: '#666' }}>
          {step}
        </Typography>
      </Box>
    </Box>
  );
};