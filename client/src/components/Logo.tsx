import React from 'react';
import { Box } from '@mui/material';

interface LogoProps {
  width?: number;
  height?: number;
  mobile?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ width, height, mobile = false }) => {
  return (
    <Box sx={{ 
      display: 'inline-flex',
      alignItems: 'center',
      gap: 1.5,
      padding: '10px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '12px',
      transition: 'transform 0.3s ease',
      width: width || 'auto',
      height: height || 'auto',
      '&:hover': {
        transform: 'translateY(-2px)'
      }
    }}>
      {/* Logo Icon with Multi-balls */}
      <Box sx={{ 
        width: '45px',
        height: '45px',
        position: 'relative'
      }}>
        {/* Ball 1 - Red */}
        <Box sx={{
          position: 'absolute',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #ff6b6b, #ff5252)',
          boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
          top: 0,
          left: 0,
          zIndex: 3,
          animation: 'float1 4s ease-in-out infinite',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '20%',
            left: '25%',
            width: '30%',
            height: '30%',
            background: 'rgba(255,255,255,0.7)',
            borderRadius: '50%',
            filter: 'blur(3px)'
          },
          '@keyframes float1': {
            '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
            '50%': { transform: 'translateY(-3px) rotate(5deg)' }
          }
        }} />
        
        {/* Ball 2 - Teal */}
        <Box sx={{
          position: 'absolute',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #4ecdc4, #44a3aa)',
          boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
          top: '8px',
          right: 0,
          zIndex: 2,
          animation: 'float2 4s ease-in-out infinite 0.5s',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '20%',
            left: '25%',
            width: '30%',
            height: '30%',
            background: 'rgba(255,255,255,0.7)',
            borderRadius: '50%',
            filter: 'blur(3px)'
          },
          '@keyframes float2': {
            '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
            '50%': { transform: 'translateY(-2px) rotate(-5deg)' }
          }
        }} />
        
        {/* Ball 3 - Yellow */}
        <Box sx={{
          position: 'absolute',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #ffe66d, #ffd93d)',
          boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
          bottom: 0,
          left: '8px',
          zIndex: 1,
          animation: 'float3 4s ease-in-out infinite 1s',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '20%',
            left: '25%',
            width: '30%',
            height: '30%',
            background: 'rgba(255,255,255,0.7)',
            borderRadius: '50%',
            filter: 'blur(3px)'
          },
          '@keyframes float3': {
            '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
            '50%': { transform: 'translateY(-2px) rotate(3deg)' }
          }
        }} />
      </Box>
      
      {/* Logo Text */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column',
        gap: '2px'
      }}>
        <Box sx={{
          fontSize: mobile ? '18px' : '24px',
          fontWeight: 700,
          color: 'white',
          letterSpacing: '-0.5px',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        }}>
          Better Lotto Pick
        </Box>
        {!mobile && (
          <Box sx={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.9)',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          }}>
            Your Lucky Numbers
          </Box>
        )}
      </Box>
    </Box>
  );
};