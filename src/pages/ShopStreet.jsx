import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { 
  ThemeProvider,
  createTheme,
  Box, 
  AppBar, 
  Toolbar, 
  Button, 
  IconButton, 
  Drawer, 
  List, 
  ListItem, 
  ListItemText,
  useMediaQuery,
  Typography,
  Badge,
  Grid,
  Container
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingBag as ShoppingBagIcon,
  Search as SearchIcon,
  Person as PersonIcon,
  Favorite as FavoriteIcon,
  Woman as WomanIcon,
  Man as ManIcon,
  Checkroom as CheckroomIcon
} from '@mui/icons-material';
import ProductCard from '../components/ProductCard ';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Create theme with your specifications
const theme = createTheme({
  palette: {
    primary: {
      main: '#453f37ff',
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
    fontFamily: "'fontak', sans-serif",
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      color: '#776B5D',
      letterSpacing: '0.1rem',
    },
  },
});

const ShopStreet = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [products, setProducts] = useState([]);
  const gridRef = useRef(null);
  const productCardsRef = useRef([]);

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
      animateProductCards();
      setupScrollAnimations();
    }
  }, [products]);

  const animateProductCards = () => {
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
        ease: "back.out(1.7)"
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

  const filterOptions = [
    { id: 'all', label: 'All', icon: <CheckroomIcon sx={{ fontSize: '1.2rem', mr: 0.5 }} /> },
    { id: 'woman', label: 'Woman', icon: <WomanIcon sx={{ fontSize: '1.2rem', mr: 0.5 }} /> },
    { id: 'man', label: 'Man', icon: <ManIcon sx={{ fontSize: '1.2rem', mr: 0.5 }} /> },
    { id: 'streetway', label: 'Streetway' },
    { id: 'urban', label: 'Urban' },
    { id: 'vintage', label: 'Vintage' },
    { id: 'sports', label: 'Sports' },
  ];

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    
    // Animation for filter change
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
        }, 300);
      }
    });
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', backgroundColor: '#F3EEEA', height: '100%', pt: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, color: '#776B5D', fontFamily: "'fontak', sans-serif" }}>
        Categories
      </Typography>
      <List>
        {filterOptions.map((option) => (
          <ListItem 
            key={option.id} 
            onClick={() => handleFilterClick(option.id)}
            sx={{ 
              backgroundColor: activeFilter === option.id ? '#EBE3D5' : 'transparent',
              justifyContent: 'center',
              borderRadius: '4px',
              mx: 1,
              mb: 0.5
            }}
          >
            <ListItemText 
              primary={
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  {option.icon && option.icon}
                  <span>{option.label}</span>
                </Box>
              } 
              sx={{ 
                color: '#776B5D',
                textAlign: 'center',
                fontFamily: "'fontak', sans-serif"
              }} 
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flexGrow: 1, fontFamily: "'fontak', sans-serif" }}>
        <AppBar 
          position="static" 
          elevation={0}
          sx={{ 
            backgroundColor: '#F3EEEA',
            color: '#776B5D',
            borderBottom: '1px solid #EBE3D5',
            fontFamily: "'fontak', sans-serif"
          }}
        >
          <Toolbar>
            {/* Logo */}
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
              <ShoppingBagIcon sx={{ mr: 1, color: '#776B5D' }} />
              <Typography 
                variant="h6" 
                component="div" 
                sx={{ 
                  fontWeight: 'bold', 
                  color: '#776B5D',
                  fontFamily: "'fontak', sans-serif"
                }}
              >
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                {filterOptions.map((option) => (
                  <Button
                    key={option.id}
                    onClick={() => handleFilterClick(option.id)}
                    startIcon={option.icon}
                    sx={{
                      color: activeFilter === option.id ? '#776B5D' : '#B0A695',
                      backgroundColor: activeFilter === option.id ? '#EBE3D5' : 'transparent',
                      borderRadius: '20px',
                      px: 2,
                      py: 1,
                      fontWeight: activeFilter === option.id ? 'bold' : 'normal',
                      fontFamily: "'fontak', sans-serif",
                      textTransform: 'none',
                      fontSize: '0.9rem',
                      '&:hover': {
                        backgroundColor: '#EBE3D5',
                        color: '#776B5D'
                      }
                    }}
                  >
                    {option.label}
                  </Button>
                ))}
              </Box>
            )}

            {/* Icons */}
            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
              <IconButton sx={{ color: '#776B5D' }}>
                <SearchIcon />
              </IconButton>
              <IconButton sx={{ color: '#776B5D' }}>
                <Badge badgeContent={4} color="secondary">
                  <FavoriteIcon />
                </Badge>
              </IconButton>
              <IconButton sx={{ color: '#776B5D' }}>
                <PersonIcon />
              </IconButton>
              
              {/* Mobile menu button */}
              {isMobile && (
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ ml: 1 }}
                >
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </AppBar>

        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: 240,
              fontFamily: "'fontak', sans-serif"
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Content area */}
        <Container 
          maxWidth="xl" 
          sx={{ 
            py: 7, 
            px: 3 
          }}
        >
          <Grid container spacing={5} ref={gridRef}>
            {products.map((product, index) => (
              <Grid 
                item 
                xs={12} 
                sm={6} 
                md={4} 
                lg={3}
                sx={{ display: 'flex' }}
                key={product.id}
              >
                <Link 
                  to={`/DetailsProduct/${product.id}`} 
                  style={{ textDecoration: 'none', width: '100%' }}
                  onMouseEnter={(e) => {
                    // Hover animation
                    gsap.to(e.currentTarget, {
                      y: -5,
                      scale: 1.02,
                      duration: 0.3,
                      boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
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
                    <ProductCard product={product} />
                  </div>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default ShopStreet;