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

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      scroll="paper"
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Contact Us
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      
      <DialogContent dividers>
        <Box sx={{ py: 2 }}>
          <Typography paragraph>
            We'd love to hear from you! Whether you have questions about our random number generation methods, suggestions for improvement, or need support.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            General Information
          </Typography>
          <Typography paragraph>
            <strong>Email:</strong> info@betterlottopick.com
            <br />
            <strong>Website:</strong> betterlottopick.com
          </Typography>
          
          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Support & Privacy
          </Typography>
          <Typography paragraph>
            <strong>Privacy:</strong> privacy@betterlottopick.com
            <br />
            <strong>Legal:</strong> legal@betterlottopick.com
            <br />
            <strong>Support:</strong> support@betterlottopick.com
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Response Time
          </Typography>
          <Typography paragraph>
            We typically respond within 24-48 hours during business days (Monday-Friday, 9 AM - 5 PM EST).
          </Typography>

          <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
            <Typography variant="subtitle2" gutterBottom>
              <strong>Quick FAQ:</strong>
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>Q:</strong> How is this different from regular quick picks?
              <br />
              <strong>A:</strong> We use cryptographically secure randomization with rejection sampling to eliminate bias.
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>Q:</strong> Does this increase winning chances?
              <br />
              <strong>A:</strong> No system can predict lottery numbers, but we provide superior randomization.
            </Typography>
          </Box>

          <Box sx={{ mt: 3, p: 2, bgcolor: 'warning.light', borderRadius: 1 }}>
            <Typography variant="subtitle2" gutterBottom>
              <strong>Problem Gambling Help:</strong>
            </Typography>
            <Typography variant="body2">
              National Council on Problem Gambling: 1-800-522-4700
              <br />
              Gamblers Anonymous: gamblersanonymous.org
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};