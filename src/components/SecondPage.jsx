import React, { useState, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import axios from 'axios';

// Define Font AK - assuming it's a custom font you want to use
const fontAk = {
  fontFamily: 'FontAK',
  fontStyle: 'normal',
  fontDisplay: 'swap',
  fontWeight: 400,
  src: `
    local('FontAK'),
    url('/fonts/fontak-regular.woff2') format('woff2')
  `,
};

// Create theme with Font AK integration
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

export default function SecondPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState(categories[0]);
    const [fadeIn, setFadeIn] = useState(true);
    
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products/');
                setProducts(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products:', error);
                setLoading(false);
            }
        };
        
        fetchProducts();

        const intervalId = setInterval(() => {
            // Fade out before changing category
            setFadeIn(false);
            setTimeout(() => {
                setCategory(prevCategory => {
                    const currentIndex = categories.indexOf(prevCategory);
                    const nextIndex = (currentIndex + 1) % categories.length;
                    return categories[nextIndex];
                });
                setFadeIn(true); // Fade in with new category
            }, 300);
        }, 10000);

        return () => clearInterval(intervalId);
    }, []);

    const filteredProducts = () => {
        switch(category) {
            case 'Best Seller':
                return [...products].filter(p => p.rating.rate >= 4.5);
            case 'New Arrivals':
                return [...products].slice(-4);
            case 'Most Popular':
                return [...products].filter(p => p.rating.count > 150);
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
                    <Typography variant="h3" sx={{ 
                        mb: 3, 
                        fontWeight: 400,
                        letterSpacing: 1,
                        color: '#776B5D',
                        fontSize: { xs: '1.8rem', md: '2.4rem' },
                        fontFamily: "'FontAK', sans-serif"
                    }}>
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
                                onClick={() => {
                                    setFadeIn(false);
                                    setTimeout(() => {
                                        setCategory(cat);
                                        setFadeIn(true);
                                    }, 300);
                                }}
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

                {loading ? (
                    <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '50vh'
                    }}>
                        <CircularProgress size={60} sx={{ color: '#B0A695' }} />
                    </Box>
                ) : (
                    <Fade in={fadeIn} timeout={500}>
                        <Box sx={{ 
                            display: 'grid',
                            gridTemplateColumns: { 
                                xs: '1fr', 
                                sm: 'repeat(2, 1fr)', 
                                md: 'repeat(3, 1fr)', 
                                lg: 'repeat(4, 1fr)' 
                            },
                            gap: { xs: 3, md: 4 }
                        }}>
                            {filteredProducts().map(product => (
                                <Card 
                                    key={product.id} 
                                    elevation={0}
                                    sx={{ 
                                        backgroundColor: '#FFFFFF',
                                        borderRadius: 0,
                                        border: '1px solid #EBE3D5',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            boxShadow: '0 4px 12px rgba(119, 107, 93, 0.1)'
                                        }
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="240"
                                        image={product.image}
                                        alt={product.title}
                                        sx={{ 
                                            objectFit: 'contain', 
                                            p: 3,
                                            backgroundColor: '#FFFFFF'
                                        }}
                                    />
                                    <CardContent sx={{ 
                                        p: 3,
                                        borderTop: '1px solid #EBE3D5'
                                    }}>
                                        <Typography 
                                            gutterBottom 
                                            variant="body1" 
                                            component="div" 
                                            sx={{ 
                                                fontWeight: 400,
                                                color: '#776B5D',
                                                mb: 2,
                                                minHeight: '48px',
                                                fontSize: '1rem',
                                                fontFamily: "'FontAK', sans-serif"
                                            }}
                                        >
                                            {product.title}
                                        </Typography>
                                        <Box sx={{ 
                                            display: 'flex', 
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <Typography variant="h6" sx={{ 
                                                fontWeight: 500,
                                                color: '#776B5D',
                                                fontFamily: "'FontAK', sans-serif"
                                            }}>
                                                ${product.price}
                                            </Typography>
                                            <Box sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                backgroundColor: '#F3EEEA',
                                                px: 1.5,
                                                py: 0.5,
                                                borderRadius: 1
                                            }}>
                                                <Typography variant="body2" sx={{ 
                                                    color: '#776B5D',
                                                    fontSize: '0.8rem',
                                                    fontFamily: "'FontAK', sans-serif"
                                                }}>
                                                    ⭐ {product.rating.rate} | {product.rating.count} reviews
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            ))}
                        </Box>
                    </Fade>
                )}
            </Box>
        </ThemeProvider>
    );
}