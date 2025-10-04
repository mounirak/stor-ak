import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useLocation } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Badge,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { useContext } from 'react';
import { cartContext } from '../contexts/CartContext';

// Navigation items data
const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
];

function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Get cart context
  const context = useContext(cartContext);
  
  // Get total items count directly from context
  const getTotalItems = () => {
    return context ? context.cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
  };

  const cartItemsCount = getTotalItems();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Drawer component for mobile view
  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', py: 2 }}>
      <Typography
        variant="h6"
        component={Link}
        to="/"
        sx={{
          my: 2,
          fontFamily: "'fontak', sans-serif",
          fontWeight: 700,
          color: '#776B5D',
          textDecoration: 'none',
          display: 'inline-block'
        }}
      >
        AK
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              selected={location.pathname === item.path}
              sx={{
                textAlign: 'center',
                color: location.pathname === item.path ? '#776B5D' : 'inherit',
                fontWeight: location.pathname === item.path ? 600 : 400,
                '&.Mui-selected': {
                  backgroundColor: 'rgba(119, 107, 93, 0.1)',
                }
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/login"
            sx={{ textAlign: 'center', justifyContent: 'center' }}
          >
            <ListItemText primary="Log In" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="static"
        sx={{
          backgroundColor: '#776B5D',
          color: '#F3EEEA',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        }}
        elevation={1}
      >
        <Container maxWidth="xl" disableGutters>
          <Toolbar 
            sx={{ 
              minHeight: { xs: '60px', md: '70px' },
              px: { xs: 2, sm: 3, md: 4 },
              justifyContent: 'space-between'
            }}
          >
            {/* Mobile menu button */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            {/* Logo */}
            <Typography
              variant="h5"
              component={Link}
              to="/"
              sx={{
                fontFamily: "'fontak', sans-serif",
                fontWeight: 700,
                letterSpacing: '.15rem',
                color: '#F3EEEA',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                  opacity: 0.9
                },
                flexGrow: { xs: 1, md: 0 }
              }}
            >
              AK
            </Typography>

            {/* Desktop Navigation Links */}
            <Box sx={{ 
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 1,
              mx: 2
            }}>
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  component={Link}
                  to={item.path}
                  sx={{ 
                    px: 3,
                    py: 1,
                    fontFamily: "'fontak', sans-serif",
                    color: location.pathname === item.path ? '#EBE3D5' : '#F3EEEA',
                    fontWeight: location.pathname === item.path ? 600 : 500,
                    fontSize: '1.1rem',
                    textTransform: 'none',
                    borderRadius: '8px',
                    position: 'relative',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(243, 238, 234, 0.15)',
                      transform: 'translateY(-1px)'
                    },
                    '&::after': location.pathname === item.path ? {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '70%',
                      height: '2px',
                      backgroundColor: '#EBE3D5',
                      borderRadius: '1px'
                    } : {}
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* Right side buttons */}
            <Box sx={{ 
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 1, sm: 2 }
            }}>
              {/* Login Button - hidden on mobile, shown in drawer */}
              <Button
                variant="contained"
                component={Link}
                to="/login"
                startIcon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="m15.626 11.769a6 6 0 1 0 -7.252 0 9.008 9.008 0 0 0 -5.374 8.231 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 9.008 9.008 0 0 0 -5.374-8.231zm-7.626-4.769a4 4 0 1 1 4 4 4 4 0 0 1 -4-4zm10 14h-12a1 1 0 0 1 -1-1 7 7 0 0 1 14 0 1 1 0 0 1 -1 1z"/>
                  </svg>
                }
                sx={{
                  display: { xs: 'none', md: 'flex' },
                  fontFamily: "'fontak', sans-serif",
                  backgroundColor: '#F3EEEA',
                  color: '#776B5D',
                  height: '42px',
                  px: 3,
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '0.94rem',
                  textTransform: 'none',
                  boxShadow: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#EBE3D5',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    transform: 'translateY(-2px)'
                  },
                  '& .MuiButton-startIcon': {
                    marginRight: '8px'
                  }
                }}
              >
                Log In
              </Button>
              
              {/* Cart Button */}
              <IconButton 
                aria-label={`Shopping cart with ${cartItemsCount} items`}
                component={Link}
                to="/CartPage"
                sx={{
                  color: '#F3EEEA',
                  padding: '10px',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(243, 238, 234, 0.2)',
                    transform: 'scale(1.05)'
                  }
                }}
              >
                <Badge 
                  badgeContent={cartItemsCount} 
                  color="secondary"
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: '#B0A695',
                      color: '#F3EEEA',
                      border: '2px solid #776B5D',
                      fontSize: '0.7rem',
                      fontWeight: 'bold',
                      height: '20px',
                      minWidth: '20px',
                      borderRadius: '10px'
                    }
                  }}
                >
                  <ShoppingCartIcon sx={{ fontSize: '1.6rem' }} />
                </Badge>
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile navigation drawer */}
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
            backgroundColor: '#F3EEEA'
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}

export default Navbar;