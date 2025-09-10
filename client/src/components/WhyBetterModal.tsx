import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  IconButton,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CloseIcon from '@mui/icons-material/Close';
import SecurityIcon from '@mui/icons-material/Security';
import BalanceIcon from '@mui/icons-material/Balance';
import ShuffleIcon from '@mui/icons-material/Shuffle';

interface WhyBetterModalProps {
  open: boolean;
  onClose: () => void;
}

export const WhyBetterModal: React.FC<WhyBetterModalProps> = ({ open, onClose }) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          Why Is This Better Than "Quick Pick"?
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Typography variant="body1" sx={{ mb: 3, fontSize: '1.1rem', lineHeight: 1.6 }}>
          Our lottery number generator uses <strong>military-grade randomness</strong> with <strong>redundant security layers</strong> that make it objectively superior to standard lottery machine "Quick Pick" systems.
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Chip 
            label="🔒 Military-Grade Security" 
            color="primary" 
            variant="outlined" 
            sx={{ mr: 1, mb: 1 }} 
          />
          <Chip 
            label="🎲 Double Randomization" 
            color="secondary" 
            variant="outlined" 
            sx={{ mr: 1, mb: 1 }} 
          />
          <Chip 
            label="⚡ No Hardware Failures" 
            color="success" 
            variant="outlined" 
            sx={{ mr: 1, mb: 1 }} 
          />
        </Box>

        <Accordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <SecurityIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Cryptographically Secure Randomness</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" sx={{ mb: 2 }}>
              <strong>Our System:</strong> Uses the same cryptographic randomness that secures HTTPS, banking, and military communications. Gets true randomness from your device's entropy pool (mouse movements, keyboard timings, hardware noise).
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              <strong>Standard Quick Pick:</strong> Uses Linear Congruential Generators (LCGs) - predictable mathematical formulas designed for speed, not security. If you know the seed, you can predict future numbers.
            </Typography>
            <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
              💡 <strong>Bottom line:</strong> True entropy vs. predictable math sequences.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <BalanceIcon sx={{ mr: 1, color: 'secondary.main' }} />
              <Typography variant="h6">No Hardware Dependencies</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" sx={{ mb: 2 }}>
              <strong>Our System:</strong> Pure software randomness from your device's operating system entropy pools. No physical components involved.
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              <strong>Standard Quick Pick:</strong> Physical lottery terminals with mechanical components that can have wear patterns, temperature-dependent behavior, timing vulnerabilities, and maintenance cycles that affect randomness.
            </Typography>
            <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
              ⚡ <strong>Result:</strong> No physical failure points that can degrade or be influenced by environmental factors.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <ShuffleIcon sx={{ mr: 1, color: 'success.main' }} />
              <Typography variant="h6">Double Randomization Layer</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" sx={{ mb: 2 }}>
              <strong>Our System:</strong> Generates 100 complete lottery picks, then uses independent cryptographic randomness to select 1 of the 100.
            </Typography>
            <Box sx={{ bgcolor: 'grey.100', p: 2, borderRadius: 1, mb: 2 }}>
              <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                1. Generate 100 complete lottery picks<br/>
                2. Use crypto randomness to select 1 of the 100<br/>
                3. Display the chosen numbers
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ mb: 2 }}>
              <strong>Standard Quick Pick:</strong> Single-layer randomness - generate 5 numbers + powerball, done.
            </Typography>
            <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
              🎲 <strong>Double security:</strong> Two independent random processes vs. one simple generation.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Box sx={{ mt: 3, p: 2, bgcolor: 'primary.light', borderRadius: 1 }}>
          <Typography variant="body2" sx={{ color: 'primary.contrastText', textAlign: 'center', fontWeight: 'bold' }}>
            🏆 Military-grade randomness with redundant layers and zero hardware failure points!
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="contained" size="large">
          Got it! Let's pick some numbers
        </Button>
      </DialogActions>
    </Dialog>
  );
};