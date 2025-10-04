import { Box, Typography, useTheme, useMediaQuery } from '@mui/material';

const SponsorsSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Minimalist brand representations
  const sponsors = [
    { 
      name: "Gucci", 
      logo: (
        <svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
          <path d="M30,10 L70,10 L70,30 L30,30 Z" stroke="#0F9D58" strokeWidth="2" fill="none" />
          <line x1="30" y1="20" x2="70" y2="20" stroke="#0F9D58" strokeWidth="1.5" />
          <line x1="40" y1="10" x2="40" y2="30" stroke="#0F9D58" strokeWidth="1.5" />
          <line x1="60" y1="10" x2="60" y2="30" stroke="#0F9D58" strokeWidth="1.5" />
        </svg>
      )
    },
    { 
      name: "Chanel", 
      logo: (
        <svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="30" cy="20" r="8" stroke="#000000" strokeWidth="2" fill="none" />
          <circle cx="70" cy="20" r="8" stroke="#000000" strokeWidth="2" fill="none" />
          <line x1="38" y1="20" x2="62" y2="20" stroke="#000000" strokeWidth="2" />
        </svg>
      )
    },
    { 
      name: "Louis Vuitton", 
      logo: (
        <svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
          <path d="M25,10 L35,30 M45,10 L35,30 M45,10 L55,30 M65,10 L55,30" stroke="#8B4513" strokeWidth="2" fill="none" />
          <path d="M35,15 L45,25 M55,15 L45,25" stroke="#8B4513" strokeWidth="1.5" fill="none" />
        </svg>
      )
    },
    { 
      name: "Prada", 
      logo: (
        <svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
          <path d="M30,10 L40,30 M50,10 L40,30 M50,10 L60,30 M70,10 L60,30" stroke="#000000" strokeWidth="2" fill="none" />
          <line x1="35" y1="20" x2="55" y2="20" stroke="#000000" strokeWidth="1.5" />
        </svg>
      )
    },
    { 
      name: "Dior", 
      logo: (
        <svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
          <path d="M30,15 C30,10 40,10 40,15 C40,20 50,20 50,15 C50,10 60,10 60,15 C60,20 70,20 70,15 C70,10 80,10 80,15" 
                stroke="#000000" strokeWidth="2" fill="none" />
          <line x1="30" y1="25" x2="80" y2="25" stroke="#000000" strokeWidth="1.5" />
        </svg>
      )
    },
    { 
      name: "Hermès", 
      logo: (
        <svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
          <path d="M30,10 L50,30 L70,10" stroke="#D53F34" strokeWidth="2" fill="none" />
          <line x1="40" y1="20" x2="60" y2="20" stroke="#D53F34" strokeWidth="1.5" />
        </svg>
      )
    },
    { 
      name: "Balenciaga", 
      logo: (
        <svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
          <path d="M25,15 L35,25 M45,15 L35,25 M45,15 L55,25 M65,15 L55,25" stroke="#000000" strokeWidth="2" fill="none" />
          <line x1="30" y1="20" x2="60" y2="20" stroke="#000000" strokeWidth="1.5" />
          <line x1="35" y1="15" x2="55" y2="25" stroke="#000000" strokeWidth="1" strokeDasharray="2" />
        </svg>
      )
    },
    { 
      name: "Versace", 
      logo: (
        <svg viewBox="0 0 100 40" xmlns="http://www.w3.org/2000/svg">
          <path d="M40,10 L50,20 L60,10" stroke="#FFD700" strokeWidth="2" fill="none" />
          <path d="M40,30 L50,20 L60,30" stroke="#FFD700" strokeWidth="2" fill="none" />
          <line x1="50" y1="10" x2="50" y2="30" stroke="#FFD700" strokeWidth="1.5" />
        </svg>
      )
    },
  ];

  return (
    <Box 
      sx={{ 
        py: 5,
        backgroundColor: '#F3EEEA',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <Typography 
        variant="h6" 
        align="center" 
        sx={{ 
          mb: 4,
          color: '#776B5D',
          fontWeight: 500,
          textTransform: 'uppercase',
          fontSize: '0.9rem',
          letterSpacing: '3px',
          fontFamily: "'FontAK', sans-serif"
        }}
      >
        As Featured In
      </Typography>
      
      {/* Scrolling sponsors container */}
      <Box 
        sx={{ 
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          '&:hover .sponsor-item': {
            animationPlayState: 'paused'
          }
        }}
      >
        {/* Animated scrolling track */}
        <Box 
          className="sponsor-item"
          sx={{
            display: 'flex',
            animation: 'scroll 30s linear infinite',
            width: 'max-content',
            '@keyframes scroll': {
              '0%': {
                transform: 'translateX(0)',
              },
              '100%': {
                transform: 'translateX(-50%)',
              }
            }
          }}
        >
          {/* Double the sponsors for seamless looping */}
          {[...sponsors, ...sponsors].map((sponsor, index) => (
            <Box 
              key={index}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                mx: isMobile ? 3 : 5,
                minWidth: isMobile ? 90 : 120,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  '& .sponsor-logo': {
                    boxShadow: '0 8px 20px rgba(119, 107, 93, 0.15)',
                    transform: 'scale(1.05)',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)'
                  }
                }
              }}
            >
              {/* Sponsor Logo */}
              <Box 
                className="sponsor-logo"
                sx={{
                  width: isMobile ? 70 : 90,
                  height: isMobile ? 70 : 90,
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(119, 107, 93, 0.1)',
                  border: `1px solid #EBE3D5`,
                  transition: 'all 0.3s ease',
                  mb: 2,
                  padding: '15px',
                  '& svg': {
                    width: '100%',
                    height: '100%'
                  }
                }}
              >
                {sponsor.logo}
              </Box>
              
              {/* Sponsor Name */}
              <Typography 
                variant="body2" 
                sx={{ 
                  color: '#776B5D',
                  fontWeight: 500,
                  fontSize: isMobile ? '0.75rem' : '0.85rem',
                  whiteSpace: 'nowrap',
                  textAlign: 'center',
                  fontFamily: "'FontAK', sans-serif",
                  letterSpacing: '0.5px'
                }}
              >
                {sponsor.name}
              </Typography>
            </Box>
          ))}
        </Box>
        
        {/* Gradient fades on edges */}
        <Box 
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: 100,
            background: 'linear-gradient(90deg, #F3EEEA 0%, transparent 100%)',
            zIndex: 2
          }}
        />
        <Box 
          sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: '100%',
            width: 100,
            background: 'linear-gradient(270deg, #F3EEEA 0%, transparent 100%)',
            zIndex: 2
          }}
        />
      </Box>
    </Box>
  );
};

export default SponsorsSection;