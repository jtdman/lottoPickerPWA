import React from 'react';
import { Box } from '@mui/material';

interface LogoProps {
  width?: number;
  height?: number;
  mobile?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ width = 260, height = 52, mobile = false }) => {
  const viewBox = mobile ? "0 0 200 40" : "0 0 260 52";
  const fontSize = mobile ? 18 : 20;
  const subFontSize = mobile ? 10 : 11;
  
  return (
    <Box sx={{ display: 'inline-block' }}>
      <svg 
        width={width} 
        height={height} 
        viewBox={viewBox} 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradient for main text */}
          <linearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1976d2" />
            <stop offset="50%" stopColor="#42a5f5" />
            <stop offset="100%" stopColor="#1565c0" />
          </linearGradient>
          
          {/* Shadow gradient */}
          <linearGradient id="shadowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#333" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#666" stopOpacity="0.3" />
          </linearGradient>
          
          {/* Subtle accent gradient */}
          <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6b35" />
            <stop offset="100%" stopColor="#f7931e" />
          </linearGradient>
        </defs>
        
        {/* Drop shadow layer */}
        <g transform="translate(2, 2)">
          <text 
            x="0" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="url(#shadowGradient)"
          >
            Better
          </text>
          <text 
            x="70" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="url(#shadowGradient)"
          >
            Lotto
          </text>
          <text 
            x="120" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="url(#shadowGradient)"
          >
            Pick
          </text>
          <text 
            x="20" 
            y="38" 
            fontFamily="Arial, sans-serif" 
            fontSize={subFontSize} 
            fill="url(#shadowGradient)"
          >
            Cryptographically Secure Random Numbers
          </text>
        </g>
        
        {/* Main text layer */}
        <g>
          <text 
            x="0" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="url(#mainGradient)"
            stroke="#1565c0" 
            strokeWidth="0.5"
          >
            Better
          </text>
          <text 
            x="70" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="url(#accentGradient)"
            stroke="#f7931e" 
            strokeWidth="0.5"
          >
            Lotto
          </text>
          <text 
            x="120" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="url(#mainGradient)"
            stroke="#1565c0" 
            strokeWidth="0.5"
          >
            Pick
          </text>
          <text 
            x="20" 
            y="38" 
            fontFamily="Arial, sans-serif" 
            fontSize={subFontSize} 
            fill="#666"
          >
            Cryptographically Secure Random Numbers
          </text>
        </g>
        
        {/* Highlight layer for 3D effect */}
        <g transform="translate(-1, -1)" opacity="0.3">
          <text 
            x="0" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="#ffffff"
          >
            Better
          </text>
          <text 
            x="70" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="#ffffff"
          >
            Lotto
          </text>
          <text 
            x="120" 
            y="24" 
            fontFamily="Arial, sans-serif" 
            fontSize={fontSize} 
            fontWeight="bold" 
            fill="#ffffff"
          >
            Pick
          </text>
        </g>
        
        {/* Optional subtle geometric accent */}
        <g opacity="0.1">
          <rect x="165" y="8" width="2" height="16" fill="url(#accentGradient)" rx="1" />
          <rect x="170" y="12" width="2" height="8" fill="url(#mainGradient)" rx="1" />
          <rect x="175" y="10" width="2" height="12" fill="url(#accentGradient)" rx="1" />
        </g>
      </svg>
    </Box>
  );
};