import React from 'react';
import { Box } from '@mui/material';

interface IconGeneratorProps {
  size?: number;
}

export const IconGenerator: React.FC<IconGeneratorProps> = ({ size = 200 }) => {
  return (
    <Box sx={{ 
      width: size,
      height: size,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Shimmer effect */}
      <Box sx={{
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
        animation: 'shimmer 3s linear infinite',
        '@keyframes shimmer': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        }
      }} />
      
      {/* Content */}
      <Box sx={{ 
        position: 'relative',
        width: size * 0.8,
        height: size * 0.8,
        zIndex: 1
      }}>
        {/* Ball B (red) */}
        <Box sx={{
          position: 'absolute',
          width: size * 0.375,
          height: size * 0.375,
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #ff6b6b, #ff5252)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          top: size * 0.025,
          left: size * 0.21,
          zIndex: 3,
          animation: 'thumbFloat1 3s ease-in-out infinite',
          '@keyframes thumbFloat1': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-5px)' }
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '15%',
            left: '20%',
            width: '35%',
            height: '35%',
            background: 'rgba(255,255,255,0.8)',
            borderRadius: '50%',
            filter: 'blur(4px)'
          }
        }}>
          <Box sx={{
            fontSize: size * 0.2,
            fontWeight: 900,
            color: 'white',
            zIndex: 1,
            textShadow: '0 3px 6px rgba(0,0,0,0.4)',
            position: 'relative'
          }}>
            B
          </Box>
        </Box>

        {/* Ball L (teal) */}
        <Box sx={{
          position: 'absolute',
          width: size * 0.375,
          height: size * 0.375,
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #4ecdc4, #44a3aa)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          top: size * 0.25,
          right: size * 0.05,
          zIndex: 2,
          animation: 'thumbFloat2 3s ease-in-out infinite 0.5s',
          '@keyframes thumbFloat2': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-3px)' }
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '15%',
            left: '20%',
            width: '35%',
            height: '35%',
            background: 'rgba(255,255,255,0.8)',
            borderRadius: '50%',
            filter: 'blur(4px)'
          }
        }}>
          <Box sx={{
            fontSize: size * 0.2,
            fontWeight: 900,
            color: 'white',
            zIndex: 1,
            textShadow: '0 3px 6px rgba(0,0,0,0.4)',
            position: 'relative'
          }}>
            L
          </Box>
        </Box>

        {/* Ball P (yellow) */}
        <Box sx={{
          position: 'absolute',
          width: size * 0.375,
          height: size * 0.375,
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #ffe66d, #ffd93d)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bottom: size * 0.025,
          left: size * 0.05,
          zIndex: 1,
          animation: 'thumbFloat3 3s ease-in-out infinite 1s',
          '@keyframes thumbFloat3': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-4px)' }
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '15%',
            left: '20%',
            width: '35%',
            height: '35%',
            background: 'rgba(255,255,255,0.8)',
            borderRadius: '50%',
            filter: 'blur(4px)'
          }
        }}>
          <Box sx={{
            fontSize: size * 0.2,
            fontWeight: 900,
            color: 'white',
            zIndex: 1,
            textShadow: '0 3px 6px rgba(0,0,0,0.4)',
            position: 'relative'
          }}>
            P
          </Box>
        </Box>
      </Box>
    </Box>
  );
};