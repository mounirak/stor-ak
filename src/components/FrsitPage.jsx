import React, { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

// Create theme with your color palette
const theme = createTheme({
  palette: {
    primary: {
      main: '#776B5D',
      contrastText: '#F3EEEA',
    },
    secondary: {
      main: '#B0A695',
      contrastText: '#F3EEEA',
    },
    accent: {
      main: '#EBE3D5',
      contrastText: '#776B5D',
    },
    background: {
      default: '#F3EEEA',
      paper: '#EBE3D5',
    },
  },
  typography: {
    fontFamily: "'fontak', sans-serif",
    h1: {
      fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
      fontWeight: 700,
      lineHeight: 1.2,
      marginBottom: '1.5rem',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '0',
          padding: '12px 32px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-3px)',
          },
        },
      },
    },
  },
});

export default function FirstPage() {
  // Create refs for GSAP animations
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const button1Ref = useRef(null);
  const button2Ref = useRef(null);
  
  // GSAP animations on component mount
  useEffect(() => {
    const tl = gsap.timeline();
    
    // Set initial positions
    gsap.set([titleRef.current, subtitleRef.current, button1Ref.current, button2Ref.current], {
      y: 100,
      opacity: 0
    });
    
    // Animate the title
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out"
    });
    
    // Animate the subtitle
    tl.to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out"
    }, "-=0.7");
    
    // Animate the buttons with stagger
    tl.to([button1Ref.current, button2Ref.current], {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "back.out(1.7)",
      onComplete: function() {
        // Create continuous pulse animation only for the first button
        gsap.to(button1Ref.current, {
          scale: 1.05,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }
    }, "-=0.4");
    
    // Clean up function to kill animations when component unmounts
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          minHeight: '100vh',
          backgroundColor: '#B0A695',
          backgroundImage: 'url(/img/storak.jpg)',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundSize: 'contain',
          display: 'flex',
          alignItems: 'center',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.1) 50%, transparent 100%)',
            zIndex: 1,
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            left: { xs: '0', md: '8%', lg: '10%' },
            top: { xs: '0', md: '0' },
            transform: { xs: 'none', md: 'none' },
            maxWidth: { xs: '90%', sm: '80%', md: '50%', lg: '40%' },
            zIndex: 2,
            textAlign: { xs: 'center', md: 'left' },
            padding: { xs: '2rem 1rem', md: '0' },
            marginTop: { xs: '-3rem', md: '0' } // Slight adjustment for mobile
          }}
        >
          <Typography 
            ref={titleRef}
            variant="h1" 
            component="h1" 
            sx={{ 
              color: '#F3EEEA',
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '4.5rem' },
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
              mb: 4,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Streetwear with a Touch of Luxury
          </Typography>
          
          <Typography 
            ref={subtitleRef}
            variant="h6" 
            sx={{ 
              color: '#F3EEEA',
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.4)',
              mb: 5,
              fontWeight: 300,
              lineHeight: 1.6,
              fontSize: { xs: '1rem', sm: '1.2rem' },
            }}
          >
            "Discover streetwear redefined — bold, modern, and elevated with a touch of luxury. Designed for those who move with confidence and style."
          </Typography>
          
          <Box sx={{ 
            display: 'flex', 
            gap: 3, 
            flexWrap: 'wrap',
            justifyContent: { xs: 'center', md: 'flex-start' },
          }}>
            <Link to="/shop">
              <Button 
                ref={button1Ref}
                variant="contained" 
                color="primary" 
                size="large"
                sx={{
                  '&:hover': {
                    backgroundColor: '#5D5348',
                    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.3)',
                  },
                }}
              >
                Shop Now
              </Button>
            </Link>
            <Link to="/Footer">
              <Button 
                ref={button2Ref}
                variant="outlined" 
                size="large"
                sx={{
                  color: '#F3EEEA',
                  borderColor: '#F3EEEA',
                  borderWidth: '2px',
                  '&:hover': {
                    borderColor: '#F3EEEA',
                    borderWidth: '2px',
                    backgroundColor: 'rgba(243, 238, 234, 0.15)',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
                  },
                }}
              >
                About Us
              </Button>
            </Link>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}