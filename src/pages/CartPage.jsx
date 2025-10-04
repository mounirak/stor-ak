import React, { useContext } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  Box,
  Grid,
  Divider,
  TextField,
  Card,
  CardContent,
  CardMedia
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingCart as ShoppingCartIcon,
  Menu as MenuIcon,
  Home as HomeIcon,
  Store as StoreIcon,
  Info as InfoIcon,
  ContactMail as ContactMailIcon
} from '@mui/icons-material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ReceiptIcon from '@mui/icons-material/Receipt';
import LockIcon from '@mui/icons-material/Lock';
import { cartContext } from '../contexts/CartContext'; // Import the cart context
import { Link } from 'react-router-dom'; // Import Link for navigation

// Create theme with custom colors and font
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
        body {
          background-color: '#F3EEEA';
        }
      `,
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
        }
      }
    }
  },
});

function CartPage() {
  // Use cart context instead of local state
  const context = useContext(cartContext);
  
  if (!context) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="error">
          Cart context is not available. Please make sure you're within the CartProvider.
        </Typography>
      </Container>
    );
  }
  
  const { cartItems, removeFromCart, updateQuantity } = context;

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateItemTotal = (price, quantity) => {
    return (price * quantity).toFixed(2);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    alert(`Proceeding to checkout with ${getTotalItems()} items. Total: $${(calculateTotal() + (calculateTotal() > 50 ? 0 : 5)).toFixed(2)}`);
  };

  const handleUpdateQuantity = (uniqueId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(uniqueId);
      return;
    }
    updateQuantity(uniqueId, newQuantity);
  };

  const handleRemoveItem = (uniqueId) => {
    removeFromCart(uniqueId);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ 
          color: '#776B5D', 
          fontFamily: "'FontAK', sans-serif",
          fontWeight: 700,
          textAlign: 'center',
          mb: 4
        }}>
          Your Shopping Cart
        </Typography>
        
        {cartItems.length === 0 ? (
          <Paper elevation={3} sx={{ p: 4, textAlign: 'center', backgroundColor: '#EBE3D5' }}>
            <Typography variant="h6" color="#776B5D" gutterBottom>
              Your cart is empty
            </Typography>
            <Typography variant="body1" color="#776B5D" paragraph>
              Start adding items to see them here!
            </Typography>
            <Button 
              variant="contained" 
              component={Link}
              to="/shop"
              sx={{ 
                backgroundColor: '#776B5D',
                '&:hover': { backgroundColor: '#B0A695' }
              }}
            >
              Continue Shopping
            </Button>
          </Paper>
        ) : (
          <>
            <TableContainer component={Paper} elevation={3} sx={{ backgroundColor: '#EBE3D5' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#B0A695' }}>
                    <TableCell sx={{ fontWeight: 'bold', color: '#F3EEEA' }}>Product</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold', color: '#F3EEEA' }}>Price</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold', color: '#F3EEEA' }}>Quantity</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold', color: '#F3EEEA' }}>Total</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold', color: '#F3EEEA' }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cartItems.map((item) => (
                    <TableRow key={item.uniqueId} hover sx={{ '&:hover': { backgroundColor: '#F3EEEA' } }}>
                      <TableCell component="th" scope="row">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box
                            component="img"
                            src={item.image}
                            alt={item.title}
                            sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 2 }}
                          />
                          <Box>
                            <Typography variant="body1" sx={{ color: '#776B5D', fontWeight: 600 }}>
                              {item.title}
                            </Typography>
                            {item.selectedSize && (
                              <Typography variant="body2" sx={{ color: '#776B5D' }}>
                                Size: {item.selectedSize}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell align="center" sx={{ color: '#776B5D', fontWeight: 600 }}>
                        ${item.price.toFixed(2)}
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <IconButton
                            size="small"
                            onClick={() => handleUpdateQuantity(item.uniqueId, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            sx={{ color: '#776B5D' }}
                          >
                            <RemoveIcon />
                          </IconButton>
                          <TextField
                            size="small"
                            value={item.quantity}
                            onChange={(e) => handleUpdateQuantity(item.uniqueId, parseInt(e.target.value) || 1)}
                            inputProps={{ 
                              style: { textAlign: 'center', width: 50, color: '#776B5D' },
                              min: 1 
                            }}
                            variant="outlined"
                            sx={{ mx: 1 }}
                          />
                          <IconButton
                            size="small"
                            onClick={() => handleUpdateQuantity(item.uniqueId, item.quantity + 1)}
                            sx={{ color: '#776B5D' }}
                          >
                            <AddIcon />
                          </IconButton>
                        </Box>
                      </TableCell>
                      <TableCell align="center" sx={{ color: '#776B5D', fontWeight: 600 }}>
                        ${calculateItemTotal(item.price, item.quantity)}
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          color="error"
                          onClick={() => handleRemoveItem(item.uniqueId)}
                          aria-label="delete"
                          sx={{ color: '#776B5D' }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            
            {/* Total section */}
            <Box sx={{ width: '100%', mt: 4 }}>
              <Grid container spacing={3}>
                {/* Special Offer Card */}
                <Grid item xs={12} lg={8}>
                  <Card 
                    sx={{ 
                      background: 'linear-gradient(135deg, #EBE3D5 0%, #e2d9c6 100%)',
                      border: '1px solid #d6cdbb',
                      borderRadius: 3,
                      boxShadow: '0 6px 16px rgba(119, 107, 93, 0.2)',
                      p: 3,
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                  >
                    {/* Decorative elements */}
                    <Box sx={{
                      position: 'absolute',
                      top: -20,
                      right: -20,
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(176, 166, 149, 0.15)',
                      zIndex: 0
                    }} />
                    
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'flex-start',
                      position: 'relative',
                      zIndex: 1
                    }}>
                      <Box sx={{ 
                        backgroundColor: '#776B5D', 
                        borderRadius: '12px', 
                        p: 1.5, 
                        mr: 2.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 8px rgba(119, 107, 93, 0.3)'
                      }}>
                        <LocalShippingIcon sx={{ color: '#F3EEEA', fontSize: 28 }} />
                      </Box>
                      
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#776B5D', fontWeight: 700, mb: 1.5 }}>
                          Free Shipping Offer
                        </Typography>
                        
                        {calculateTotal() > 50 ? (
                          <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            backgroundColor: 'rgba(76, 175, 80, 0.1)',
                            p: 1.5,
                            borderRadius: 2,
                            mb: 1.5
                          }}>
                            <CheckCircleIcon sx={{ color: '#4caf50', mr: 1.5, fontSize: 24 }} />
                            <Typography variant="body2" sx={{ color: '#2e7d32', fontWeight: 500 }}>
                              Congratulations! You've qualified for free shipping.
                            </Typography>
                          </Box>
                        ) : (
                          <Box>
                            <Typography variant="body2" sx={{ color: '#776B5D', lineHeight: 1.6, mb: 2 }}>
                              Add <Box component="span" sx={{ fontWeight: 700 }}>${(50 - calculateTotal()).toFixed(2)}</Box> more to your cart to get free shipping!
                            </Typography>
                            
                            {/* Progress bar */}
                            <Box sx={{ width: '100%', bgcolor: '#e2d9c6', borderRadius: 10, height: 8, mb: 1.5 }}>
                              <Box sx={{ 
                                width: `${Math.min(calculateTotal() / 50 * 100, 100)}%`, 
                                bgcolor: '#776B5D', 
                                borderRadius: 10, 
                                height: 8,
                                transition: 'width 0.5s ease'
                              }} />
                            </Box>
                            <Typography variant="caption" sx={{ color: '#776B5D', display: 'block', textAlign: 'right' }}>
                              ${calculateTotal().toFixed(2)} of $50
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    </Box>
                  </Card>
                </Grid>
                
                {/* Order Summary */}
                <Grid item xs={12} lg={4}>
                  <Paper 
                    elevation={6} 
                    sx={{ 
                      p: 3.5, 
                      background: 'linear-gradient(135deg, #EBE3D5 0%, #e2d9c6 100%)',
                      border: '1px solid #d6cdbb',
                      borderRadius: 3,
                      boxShadow: '0 6px 16px rgba(119, 107, 93, 0.2)',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                  >
                    {/* Decorative corner */}
                    <Box sx={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: 0,
                      height: 0,
                      borderStyle: 'solid',
                      borderWidth: '0 60px 60px 0',
                      borderColor: 'transparent #776B5D transparent transparent',
                      zIndex: 0
                    }} />
                    
                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                      <Typography 
                        variant="h5" 
                        gutterBottom 
                        sx={{ 
                          color: '#776B5D', 
                          textAlign: 'center', 
                          fontWeight: 700,
                          pb: 2,
                          borderBottom: '2px solid #B0A695',
                          mb: 3,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <ReceiptIcon sx={{ mr: 1.5, fontSize: 28 }} />
                        Order Summary
                      </Typography>
                      
                      <Box sx={{ mb: 2.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                          <Typography sx={{ color: '#776B5D', fontWeight: 500 }}>Subtotal ({getTotalItems()} items):</Typography>
                          <Typography sx={{ color: '#776B5D', fontWeight: 500 }}>${calculateTotal().toFixed(2)}</Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                          <Typography sx={{ color: '#776B5D', fontWeight: 500 }}>Shipping:</Typography>
                          <Typography sx={{ 
                            color: calculateTotal() > 50 ? '#2e7d32' : '#776B5D', 
                            fontWeight: 600 
                          }}>
                            {calculateTotal() > 50 ? (
                              <Box component="span" sx={{ display: 'flex', alignItems: 'center' }}>
                                <CheckCircleIcon sx={{ fontSize: 18, mr: 0.5 }} />
                                FREE
                              </Box>
                            ) : '$5.00'}
                          </Typography>
                        </Box>
                        
                        {calculateTotal() > 50 && (
                          <Box sx={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            mb: 2,
                            backgroundColor: 'rgba(76, 175, 80, 0.1)',
                            p: 1.5,
                            borderRadius: 2
                          }}>
                            <Typography sx={{ color: '#2e7d32', fontWeight: 500 }}>Shipping Savings:</Typography>
                            <Typography sx={{ color: '#2e7d32', fontWeight: 600 }}>-$5.00</Typography>
                          </Box>
                        )}
                        
                        <Divider sx={{ my: 2.5, borderColor: '#B0A695', borderWidth: 1 }} />
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                          <Typography variant="h6" sx={{ color: '#776B5D', fontWeight: 700 }}>Total:</Typography>
                          <Typography variant="h6" sx={{ color: '#776B5D', fontWeight: 700 }}>
                            ${(calculateTotal() + (calculateTotal() > 50 ? 0 : 5)).toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Button
                        variant="contained"
                        fullWidth
                        size="large"
                        onClick={handleCheckout}
                        disabled={cartItems.length === 0}
                        sx={{ 
                          py: 1.75, 
                          backgroundColor: '#776B5D',
                          fontSize: '1.05rem',
                          fontWeight: 600,
                          borderRadius: 2,
                          '&:hover': { 
                            backgroundColor: '#5e5448',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 6px 12px rgba(119, 107, 93, 0.4)'
                          },
                          '&:disabled': {
                            backgroundColor: '#B0A695',
                            color: '#F3EEEA'
                          },
                          transition: 'all 0.3s ease',
                          mb: 2,
                          boxShadow: '0 4px 10px rgba(119, 107, 93, 0.3)'
                        }}
                      >
                        {cartItems.length === 0 ? 'Cart is Empty' : 'Proceed to Checkout'}
                      </Button>
                      
                      <Box sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        mt: 1.5
                      }}>
                        <LockIcon sx={{ fontSize: 16, color: '#776B5D', mr: 1, opacity: 0.7 }} />
                        <Typography variant="caption" sx={{ color: '#776B5D', textAlign: 'center', opacity: 0.8 }}>
                          Secure checkout. Taxes calculated at next step.
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          </>
        )}
      </Container>
    </ThemeProvider>
  );
}

export default CartPage;