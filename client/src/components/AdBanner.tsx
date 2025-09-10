import React, { useEffect } from 'react';
import { Box, Paper, Typography } from '@mui/material';

interface AdBannerProps {
  slot: string;
  width?: number | string;
  height?: number | string;
  responsive?: boolean;
  format?: 'auto' | 'rectangle' | 'vertical' | 'horizontal';
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slot,
  width = '100%',
  height = 200,
  responsive = true,
  format = 'auto'
}) => {
  const publisherId = import.meta.env.VITE_ADSENSE_PUBLISHER_ID;
  
  useEffect(() => {
    if (publisherId && window.adsbygoogle) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.error('AdSense error:', err);
      }
    }
  }, [publisherId]);

  // Show placeholder if no publisher ID is set (development mode)
  if (!publisherId) {
    return (
      <Paper 
        sx={{ 
          p: 2, 
          textAlign: 'center', 
          border: '2px solid #1976d2',
          bgcolor: '#e3f2fd',
          width,
          height: typeof height === 'number' ? `${height}px` : height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Box>
          <Typography variant="body2" color="primary.main" sx={{ mb: 1, fontWeight: 'bold' }}>
            📢 Ad Space Ready
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {slot} ({width} × {height})
          </Typography>
          <Typography variant="caption" color="primary.main" sx={{ mt: 1, display: 'block' }}>
            Add your AdSense Publisher ID to show ads
          </Typography>
        </Box>
      </Paper>
    );
  }

  // Render actual AdSense ad
  return (
    <Box sx={{ width, height: typeof height === 'number' ? `${height}px` : height }}>
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          width: '100%',
          height: '100%'
        }}
        data-ad-client={publisherId}
        data-ad-slot={slot}
        data-ad-format={responsive ? 'auto' : format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </Box>
  );
};