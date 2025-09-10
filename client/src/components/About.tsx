import React from 'react';
import { Container, Box, Typography, Paper } from '@mui/material';

export const About: React.FC = () => {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          About Better Lotto Pick
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h5" gutterBottom>
            What Makes Us Better?
          </Typography>
          <Typography paragraph>
            Better Lotto Pick uses advanced cryptographically secure randomization to generate lottery numbers, making it superior to standard "quick pick" systems used by most lottery terminals.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            The Problem with Standard Quick Picks
          </Typography>
          <Typography paragraph>
            Most lottery quick pick systems use simple random number generators that can suffer from modulo bias - a mathematical flaw that makes certain numbers appear more frequently than others. This creates an uneven distribution that reduces true randomness.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Our Solution: Rejection Sampling
          </Typography>
          <Typography paragraph>
            We use a technique called "rejection sampling" combined with cryptographically secure random number generation. Here's how it works:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>
              <strong>Secure Random Generation:</strong> We use cryptographic-grade randomness, not simple mathematical formulas
            </Typography>
            <Typography component="li" paragraph>
              <strong>Bias Elimination:</strong> Our rejection sampling method eliminates modulo bias, ensuring truly equal probability for all numbers
            </Typography>
            <Typography component="li" paragraph>
              <strong>Multiple Passes:</strong> We generate 100 potential combinations and randomly select one, adding an extra layer of randomness
            </Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Supported Games
          </Typography>
          <Typography paragraph>
            We support all major lottery games including:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li">Powerball</Typography>
            <Typography component="li">Mega Millions</Typography>
            <Typography component="li">Tennessee Cash</Typography>
            <Typography component="li">Cash4Life</Typography>
            <Typography component="li">Lotto America</Typography>
            <Typography component="li">Daily Tennessee Jackpot</Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Important Disclaimer
          </Typography>
          <Typography paragraph>
            While our method provides truly random number generation, it's important to understand that lottery games are games of chance. No system, including ours, can predict or guarantee winning numbers. We provide a mathematically superior random number generation service, but all lottery outcomes remain completely random and unpredictable.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Technical Transparency
          </Typography>
          <Typography paragraph>
            Unlike other lottery number generators, we're transparent about our methods. Our bias testing demonstrates the mathematical superiority of our approach, and we provide detailed explanations of why our system generates more truly random numbers than standard quick picks.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Responsible Gaming
          </Typography>
          <Typography paragraph>
            We believe in responsible lottery participation. Please remember:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>Only play with money you can afford to lose</Typography>
            <Typography component="li" paragraph>Lottery games are entertainment, not investments</Typography>
            <Typography component="li" paragraph>Set limits and stick to them</Typography>
            <Typography component="li" paragraph>If gambling becomes a problem, seek help</Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Our Mission
          </Typography>
          <Typography paragraph>
            Our mission is to provide lottery enthusiasts with the most mathematically sound random number generation available, while promoting responsible gaming and transparency in how lottery numbers are generated.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Contact Us
          </Typography>
          <Typography paragraph>
            Have questions about our methods or suggestions for improvement? We'd love to hear from you at info@betterlottopick.com.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};