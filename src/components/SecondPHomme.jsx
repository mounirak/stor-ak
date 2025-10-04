import React, { useState, useEffect, useRef } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { 
  Box,
  Grid,
  Container
} from '@mui/material';
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Components
import ProductCard from './ProductCard ';
import { Link } from 'react-router-dom';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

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
    background: {
      default: '#F3EEEA',
      paper: '#EBE3D5',
    },
  },
  typography: {
    fontFamily: "'FontAK', sans-serif",
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      color: '#776B5D',
      letterSpacing: '0.1rem',
    },
    h3: {
      fontFamily: "'FontAK', sans-serif",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @font-face {
          font-family: 'FontAK';
          font-style: normal;
          font-display: swap;
          font-weight: 400;
          src: local('FontAK'), url('/fonts/fontak-regular.woff2') format('woff2');
        }
      `,
    },
  },
});

const categories = ['Best Seller', 'New Arrivals', 'Most Popular'];

export default function SecondPHomme() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('Best Seller');
  const gridRef = useRef(null);
  const productCardsRef = useRef([]);
  const categoryTitleRef = useRef(null);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products/')
      .then(function (response) {
        console.log(response);
        setProducts(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  // Animation setup when products are loaded
  useEffect(() => {
    if (products.length > 0) {
      animateInitialLoad();
      setupScrollAnimations();
    }
    
    // Clean up ScrollTrigger on component unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [products]);

  // Animation for category changes
  useEffect(() => {
    if (products.length > 0) {
      animateCategoryChange();
    }
  }, [category, products]);

  const animateInitialLoad = () => {
    // Animate category title
    gsap.fromTo(categoryTitleRef.current,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );

    // Animate product cards on initial load
    gsap.fromTo(productCardsRef.current,
      {
        opacity: 0,
        y: 50,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        delay: 0.3
      }
    );
  };

  const setupScrollAnimations = () => {
    // Set up scroll animations for each product card
    productCardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card,
          {
            opacity: 0,
            y: 50
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });
  };

  const animateCategoryChange = () => {
    // Animation for category change
    gsap.to(productCardsRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      onComplete: () => {
        // After fade out, animate back in
        setTimeout(() => {
          gsap.to(productCardsRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.05
          });
        }, 100);
      }
    });
  };

  const filteredProducts = () => {
    switch(category) {
      case 'Best Seller':
        return [...products].filter(p => p.rating?.rate >= 4.5);
      case 'New Arrivals':
        return [...products].slice(-4);
      case 'Most Popular':
        return [...products].filter(p => p.rating?.count > 150);
      default:
        return products;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ 
        minHeight: '100vh', 
        backgroundColor: '#F3EEEA', 
        p: { xs: 3, md: 6 },
        maxWidth: '1800px',
        margin: '0 auto'
      }}>
        <Box sx={{ 
          textAlign: 'center', 
          mb: { xs: 4, md: 6 },
          px: { xs: 2, md: 4 },
          py: { xs: 3, md: 4 },
          backgroundColor: '#F3EEEA',
          borderRadius: 1
        }}>
          <Typography 
            ref={categoryTitleRef}
            variant="h3" 
            sx={{ 
              mb: 3, 
              fontWeight: 400,
              letterSpacing: 1,
              color: '#776B5D',
              fontSize: { xs: '1.8rem', md: '2.4rem' },
              fontFamily: "'FontAK', sans-serif"
            }}
          >
            Curated Collection
          </Typography>
          
          <ButtonGroup 
            variant="text" 
            aria-label="category buttons"
            sx={{ 
              '& .MuiButton-root': {
                textTransform: 'none',
                fontSize: '1rem',
                px: 4,
                py: 1,
                color: '#776B5D',
                backgroundColor: 'rgba(119, 107, 93, 0)',
                transition: 'all 0.3s ease',
                fontFamily: "'FontAK', sans-serif",
                '&:hover': {
                  backgroundColor: 'rgba(119, 107, 93, 0.1)'
                }
              }
            }}
          >
            {categories.map((cat) => (
              <Button 
                key={cat}
                onClick={() => setCategory(cat)}
                sx={{ 
                  opacity: category === cat ? 1 : 0.6,
                  fontWeight: category === cat ? 500 : 400,
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: category === cat ? '60%' : '0%',
                    height: '2px',
                    backgroundColor: '#776B5D',
                    transition: 'all 0.3s ease'
                  },
                  '&:hover:after': {
                    width: '60%',
                    backgroundColor: '#776B5D'
                  }
                }}
              >
                {cat}
              </Button>
            ))}
          </ButtonGroup>
        </Box>
        
        <Container 
          maxWidth="xl" 
          sx={{ 
            py: 7, 
            px: 3 
          }}
        >
          <Grid container spacing={6} ref={gridRef}>
            {filteredProducts().map((product, index) => (
              <Grid 
                item 
                key={product.id} 
                xs={12} 
                sm={6} 
                md={4} 
                lg={3}
                sx={{ display: 'flex' }}
              >
                <Link 
                  to={`/DetailsProduct/${product.id}`} 
                  style={{ textDecoration: 'none', width: '100%' }}
                  onMouseEnter={(e) => {
                    // Hover animation
                    gsap.to(e.currentTarget, {
                      y: -8,
                      scale: 1.03,
                      duration: 0.3,
                      boxShadow: '0 12px 24px rgba(119, 107, 93, 0.15)'
                    });
                  }}
                  onMouseLeave={(e) => {
                    // Reset on mouse leave
                    gsap.to(e.currentTarget, {
                      y: 0,
                      scale: 1,
                      duration: 0.3,
                      boxShadow: 'none'
                    });
                  }}
                >
                  <div ref={el => productCardsRef.current[index] = el}>
                    <ProductCard product={product} type={'homme'} />
                  </div>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}