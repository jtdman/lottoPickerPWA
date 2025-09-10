import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Container, 
  Box, 
  Typography, 
  Paper, 
  AppBar, 
  Toolbar 
} from '@mui/material';
import { Logo } from './Logo';
import { AboutModal } from './AboutModal';
import { ContactModal } from './ContactModal';
import { WhyBetterModal } from './WhyBetterModal';

export const PrivacyPolicy: React.FC = () => {
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [whyBetterModalOpen, setWhyBetterModalOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <AppBar
        position='fixed'
        sx={{ bgcolor: '#f0f0f0', color: '#000', top: 0, zIndex: 1100 }}
      >
        <Toolbar sx={{ minHeight: '56px !important', py: 0.5 }}>
          <Box component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <Box sx={{ 
              '& svg': { 
                width: { xs: 200, sm: 240, md: 260 }, 
                height: { xs: 40, sm: 48, md: 52 },
                maxWidth: '100%'
              } 
            }}>
              <Logo />
            </Box>
          </Box>
          <Typography 
            variant='body1' 
            sx={{ 
              mr: 2, 
              cursor: 'pointer', 
              '&:hover': { textDecoration: 'underline' } 
            }}
            onClick={() => setAboutModalOpen(true)}
          >
            About
          </Typography>
          <Typography 
            variant='body1' 
            sx={{ 
              mr: 2, 
              cursor: 'pointer', 
              '&:hover': { textDecoration: 'underline' } 
            }}
            onClick={() => setContactModalOpen(true)}
          >
            Contact
          </Typography>
          <Typography
            variant='body1'
            sx={{
              cursor: 'pointer',
              '&:hover': {
                color: 'primary.main',
                textDecoration: 'underline',
              },
            }}
            onClick={() => setWhyBetterModalOpen(true)}
          >
            Why Better?
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ pt: 9, py: 4 }}>
        <Paper sx={{ p: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Privacy Policy
        </Typography>
        
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Last updated: {new Date().toLocaleDateString()}
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h5" gutterBottom>
            Information We Collect
          </Typography>
          <Typography paragraph>
            Better Lotto Pick is committed to protecting your privacy. We collect minimal information necessary to provide our lottery number generation service:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>
              <strong>Usage Data:</strong> We may collect information about how you use our website, including pages visited, time spent, and lottery games selected.
            </Typography>
            <Typography component="li" paragraph>
              <strong>Device Information:</strong> We may collect information about your device, browser type, and IP address for security and optimization purposes.
            </Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            How We Use Information
          </Typography>
          <Typography paragraph>
            We use collected information to:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>Provide and improve our lottery number generation service</Typography>
            <Typography component="li" paragraph>Analyze website usage to enhance user experience</Typography>
            <Typography component="li" paragraph>Ensure website security and prevent abuse</Typography>
            <Typography component="li" paragraph>Display relevant advertisements through Google AdSense</Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Cookies and Tracking
          </Typography>
          <Typography paragraph>
            We use cookies and similar tracking technologies to enhance your experience. This includes:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>Essential cookies for website functionality</Typography>
            <Typography component="li" paragraph>Analytics cookies to understand website usage</Typography>
            <Typography component="li" paragraph>Advertising cookies from Google AdSense to display relevant ads</Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Third-Party Services
          </Typography>
          <Typography paragraph>
            We use Google AdSense to display advertisements. Google may use cookies to serve ads based on your visits to this site and other websites. You can opt out of personalized advertising by visiting Google's Ads Settings.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Data Security
          </Typography>
          <Typography paragraph>
            We implement appropriate security measures to protect your information. However, no method of transmission over the internet is 100% secure.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Your Rights
          </Typography>
          <Typography paragraph>
            You have the right to:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>Access the personal information we hold about you</Typography>
            <Typography component="li" paragraph>Request correction of inaccurate information</Typography>
            <Typography component="li" paragraph>Request deletion of your personal information</Typography>
            <Typography component="li" paragraph>Object to our use of your personal information</Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Contact Us
          </Typography>
          <Typography paragraph>
            If you have any questions about this Privacy Policy, please contact us at:
            <br />
            Email: privacy@betterlottopick.com
            <br />
            Website: betterlottopick.com
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Changes to This Policy
          </Typography>
          <Typography paragraph>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page with an updated "Last updated" date.
          </Typography>
        </Box>
      </Paper>
    </Container>

    {/* Footer */}
    <Box sx={{ bgcolor: 'grey.100', py: 3, mt: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Typography 
            variant='body2' 
            component={Link} 
            to="/privacy" 
            sx={{ textDecoration: 'none', color: 'text.secondary', fontWeight: 'bold' }}
          >
            Privacy Policy
          </Typography>
          <Typography 
            variant='body2' 
            component={Link} 
            to="/terms" 
            sx={{ textDecoration: 'none', color: 'text.secondary', '&:hover': { textDecoration: 'underline' } }}
          >
            Terms of Service
          </Typography>
          <Typography 
            variant='body2' 
            sx={{ 
              cursor: 'pointer', 
              color: 'text.secondary', 
              '&:hover': { textDecoration: 'underline' } 
            }}
            onClick={() => setAboutModalOpen(true)}
          >
            About
          </Typography>
          <Typography 
            variant='body2' 
            sx={{ 
              cursor: 'pointer', 
              color: 'text.secondary', 
              '&:hover': { textDecoration: 'underline' } 
            }}
            onClick={() => setContactModalOpen(true)}
          >
            Contact
          </Typography>
        </Box>
        <Typography variant='body2' color='text.secondary' align='center' sx={{ mt: 2 }}>
          © 2025 Better Lotto Pick. All rights reserved.
        </Typography>
      </Container>
    </Box>

    {/* Modals */}
    <AboutModal
      open={aboutModalOpen}
      onClose={() => setAboutModalOpen(false)}
    />
    
    <ContactModal
      open={contactModalOpen}
      onClose={() => setContactModalOpen(false)}
    />
    
    <WhyBetterModal
      open={whyBetterModalOpen}
      onClose={() => setWhyBetterModalOpen(false)}
    />
    </>
  );
};