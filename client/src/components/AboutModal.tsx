import React from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  Typography, 
  Box,
  IconButton
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ open, onClose }) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      scroll="paper"
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        About Better Lotto Pick
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      
      <DialogContent dividers>
        <Box sx={{ py: 2 }}>
          <Typography variant="h6" gutterBottom>
            What Makes Us Better?
          </Typography>
          <Typography paragraph>
            Better Lotto Pick uses advanced cryptographically secure randomization to generate lottery numbers, making it superior to standard "quick pick" systems used by most lottery terminals.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            The Problem with Standard Quick Picks
          </Typography>
          <Typography paragraph>
            Most lottery quick pick systems use simple random number generators that can suffer from modulo bias - a mathematical flaw that makes certain numbers appear more frequently than others.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Our Solution: Rejection Sampling
          </Typography>
          <Typography paragraph>
            We use rejection sampling with cryptographically secure random number generation:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>
              <strong>Secure Random Generation:</strong> Cryptographic-grade randomness
            </Typography>
            <Typography component="li" paragraph>
              <strong>Bias Elimination:</strong> Rejection sampling ensures truly equal probability
            </Typography>
            <Typography component="li" paragraph>
              <strong>Multiple Passes:</strong> We generate 100 combinations and randomly select one
            </Typography>
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Supported Games
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li">Powerball</Typography>
            <Typography component="li">Mega Millions</Typography>
            <Typography component="li">Tennessee Cash</Typography>
            <Typography component="li">Cash4Life</Typography>
            <Typography component="li">Lotto America</Typography>
            <Typography component="li">Daily Tennessee Jackpot</Typography>
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Important Disclaimer
          </Typography>
          <Typography paragraph>
            While our method provides truly random number generation, lottery games are games of chance. No system can predict or guarantee winning numbers. We provide mathematically superior randomization, but all outcomes remain unpredictable.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Responsible Gaming
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li">Only play with money you can afford to lose</Typography>
            <Typography component="li">Lottery games are entertainment, not investments</Typography>
            <Typography component="li">Set limits and stick to them</Typography>
            <Typography component="li">If gambling becomes a problem, seek help</Typography>
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Got It!
        </Button>
      </DialogActions>
    </Dialog>
  );
};