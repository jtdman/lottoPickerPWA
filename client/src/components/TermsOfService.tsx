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

export const TermsOfService: React.FC = () => {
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
          Terms of Service
        </Typography>
        
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Last updated: {new Date().toLocaleDateString()}
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h5" gutterBottom>
            Acceptance of Terms
          </Typography>
          <Typography paragraph>
            By accessing and using Better Lotto Pick ("the Service"), you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by the above, please do not use this service.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Description of Service
          </Typography>
          <Typography paragraph>
            Better Lotto Pick provides a lottery number generation service using cryptographically secure randomization. Our service generates random number combinations for various lottery games including Powerball, Mega Millions, and other supported games.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Important Disclaimers
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>
              <strong>No Guarantee of Winning:</strong> Better Lotto Pick does not guarantee, promise, or imply that using our service will result in winning any lottery. All lottery games are games of chance.
            </Typography>
            <Typography component="li" paragraph>
              <strong>Educational Purpose:</strong> Our service is provided for entertainment and educational purposes to demonstrate secure random number generation.
            </Typography>
            <Typography component="li" paragraph>
              <strong>Not Gambling Advice:</strong> We do not provide gambling advice, strategies, or recommendations. Users are solely responsible for their lottery participation decisions.
            </Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            User Responsibilities
          </Typography>
          <Typography paragraph>
            By using our service, you agree to:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>Use the service legally and responsibly</Typography>
            <Typography component="li" paragraph>Be at least 18 years old or the legal gambling age in your jurisdiction</Typography>
            <Typography component="li" paragraph>Comply with all applicable laws regarding lottery participation</Typography>
            <Typography component="li" paragraph>Not use the service for any unlawful purposes</Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Age Restrictions
          </Typography>
          <Typography paragraph>
            You must be at least 18 years old to use this service. In jurisdictions where the legal gambling age is higher than 18, you must meet that age requirement. We do not knowingly provide services to minors.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Limitation of Liability
          </Typography>
          <Typography paragraph>
            Better Lotto Pick, its owners, employees, and affiliates shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from the use of our service. This includes but is not limited to:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>Loss of money from lottery participation</Typography>
            <Typography component="li" paragraph>Technical errors or service interruptions</Typography>
            <Typography component="li" paragraph>Any decisions made based on generated numbers</Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Intellectual Property
          </Typography>
          <Typography paragraph>
            The Service and its original content, features, and functionality are owned by Better Lotto Pick and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Privacy
          </Typography>
          <Typography paragraph>
            Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, to understand our practices.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Responsible Gaming
          </Typography>
          <Typography paragraph>
            We encourage responsible lottery participation. If you believe you have a gambling problem, please seek help from:
          </Typography>
          <Typography component="ul" sx={{ pl: 3 }}>
            <Typography component="li" paragraph>National Council on Problem Gambling: 1-800-522-4700</Typography>
            <Typography component="li" paragraph>Gamblers Anonymous: www.gamblersanonymous.org</Typography>
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Termination
          </Typography>
          <Typography paragraph>
            We may terminate or suspend your access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Changes to Terms
          </Typography>
          <Typography paragraph>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect.
          </Typography>

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
            Contact Information
          </Typography>
          <Typography paragraph>
            If you have any questions about these Terms of Service, please contact us at:
            <br />
            Email: legal@betterlottopick.com
            <br />
            Website: betterlottopick.com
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
            sx={{ textDecoration: 'none', color: 'text.secondary', '&:hover': { textDecoration: 'underline' } }}
          >
            Privacy Policy
          </Typography>
          <Typography 
            variant='body2' 
            component={Link} 
            to="/terms" 
            sx={{ textDecoration: 'none', color: 'text.secondary', fontWeight: 'bold' }}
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