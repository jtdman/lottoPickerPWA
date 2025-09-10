import React from 'react';
import { Container, Box, Typography, Paper } from '@mui/material';

export const Contact: React.FC = () => {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Contact Us
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Typography paragraph>
            We'd love to hear from you! Whether you have questions about our random number generation methods, suggestions for improvement, or need support, please don't hesitate to reach out.
          </Typography>

          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap', mt: 2 }}>
            <Box sx={{ flex: 1, minWidth: '300px' }}>
              <Typography variant="h5" gutterBottom>
                General Information
              </Typography>
              <Typography paragraph>
                <strong>Email:</strong> info@betterlottopick.com
                <br />
                <strong>Website:</strong> betterlottopick.com
              </Typography>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Technical Questions
              </Typography>
              <Typography paragraph>
                Have questions about our cryptographic randomization methods or want to learn more about how we eliminate modulo bias? We're happy to discuss the technical details behind our superior number generation.
              </Typography>
            </Box>

            <Box sx={{ flex: 1, minWidth: '300px' }}>
              <Typography variant="h5" gutterBottom>
                Support & Privacy
              </Typography>
              <Typography paragraph>
                <strong>Privacy Concerns:</strong> privacy@betterlottopick.com
                <br />
                <strong>Legal Matters:</strong> legal@betterlottopick.com
                <br />
                <strong>Technical Support:</strong> support@betterlottopick.com
              </Typography>

              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Business Hours
              </Typography>
              <Typography paragraph>
                We typically respond to emails within 24-48 hours during business days (Monday-Friday, 9 AM - 5 PM EST).
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mt: 4, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Frequently Asked Questions
            </Typography>
            
            <Typography variant="subtitle1" sx={{ mt: 2, fontWeight: 'bold' }}>
              Q: How is Better Lotto Pick different from regular quick picks?
            </Typography>
            <Typography paragraph>
              A: We use cryptographically secure randomization with rejection sampling to eliminate modulo bias, ensuring truly equal probability for all numbers - something standard quick picks can't guarantee.
            </Typography>

            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
              Q: Does using your service increase my chances of winning?
            </Typography>
            <Typography paragraph>
              A: No system can predict lottery numbers or increase your odds of winning. We provide superior randomization, but lottery outcomes remain completely unpredictable.
            </Typography>

            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
              Q: Is my personal information safe?
            </Typography>
            <Typography paragraph>
              A: We collect minimal information and prioritize your privacy. Please review our Privacy Policy for complete details on how we handle your data.
            </Typography>

            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
              Q: Can I suggest new lottery games to add?
            </Typography>
            <Typography paragraph>
              A: Absolutely! Send us an email with details about the lottery game you'd like to see added, and we'll consider it for future updates.
            </Typography>
          </Box>

          <Box sx={{ mt: 4, p: 3, bgcolor: 'warning.light', borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Responsible Gaming Resources
            </Typography>
            <Typography paragraph>
              If you or someone you know has a gambling problem, help is available:
            </Typography>
            <Typography component="ul" sx={{ pl: 3 }}>
              <Typography component="li" paragraph>
                <strong>National Council on Problem Gambling:</strong> 1-800-522-4700
              </Typography>
              <Typography component="li" paragraph>
                <strong>Gamblers Anonymous:</strong> www.gamblersanonymous.org
              </Typography>
              <Typography component="li" paragraph>
                <strong>National Suicide Prevention Lifeline:</strong> 988
              </Typography>
            </Typography>
          </Box>

          <Box sx={{ mt: 4 }}>
            <Typography variant="body2" color="text.secondary">
              Please allow 24-48 hours for email responses. We appreciate your interest in Better Lotto Pick and look forward to hearing from you!
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};