// ProductCard.js
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Button,
  Rating,
  Snackbar,
  Alert
} from '@mui/material';
import { ShoppingBag as ShoppingBagIcon } from '@mui/icons-material';
import { useState, useContext } from 'react';
import { cartContext } from '../contexts/CartContext';

const ProductCard = ({ product, type }) => {
  const isHomme = type === 'homme';
  const { addToCart } = useContext(cartContext);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleButtonClick = (e) => {
    e.stopPropagation();
    addToCart(product);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <Card 
        elevation={0}
        sx={{ 
          backgroundColor: '#ffffffff',
          borderRadius: 1.5,
          border: '1px solid #EBE3D5',
          transition: 'all 0.3s ease',
          height: 'auto',
          width: isHomme ? '300px' : '260px',
          display: 'block', 
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 24px rgba(90, 79, 64, 0.15)',
            cursor: 'pointer'
          }
        }}
      >
        {/* Fixed height image container */}
        <Box 
          sx={{ 
            height: isHomme ? 210 : 190,
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            p: 2,
            backgroundColor: '#FFFFFF',
          }}
        >
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{ 
              objectFit: 'contain', 
              maxHeight: '100%',
              maxWidth: '100%',
              width: 'auto',
              height: 'auto'
            }}
          />
        </Box>
        
        <CardContent sx={{ 
          p: 2,
          height: isHomme ? 'calc(400px - 210px)' : 'calc(380px - 190px)',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#fcfbfbff'
        }}>
          <Typography 
            variant="body1" 
            component="h3" 
            sx={{ 
              fontWeight: 700,
              color: '#49433bff',
              mb: 1,
              minHeight: '48px',
              fontSize: isHomme ? '1.1rem' : '1rem',
              fontFamily: "'fontak', sans-serif",
              lineHeight: 1.3,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {product.title}
          </Typography>
          
          <Typography 
            variant="caption" 
            sx={{ 
              color: '#655f56ff',
              mb: 2,
              textTransform: 'uppercase',
              fontSize: isHomme ? '0.85rem' : '0.8rem',
              fontFamily: "'fontak', sans-serif"
            }}
          >
            {product.category}
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2
          }}>
            <Typography variant="h6" sx={{ 
              fontWeight: 600,
              color: '#453f37ff',
              fontSize: isHomme ? '1.2rem' : '1rem',
              fontFamily: "'fontak', sans-serif"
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
              <Rating
                value={product.rating.rate}
                precision={0.1}
                readOnly
                size="small"
                sx={{ 
                  color: '#776B5D',
                  mr: 0.5,
                  '& .MuiRating-icon': {
                    fontSize: isHomme ? '1rem' : '0.9rem'
                  }
                }}
              />
              <Typography variant="caption" sx={{ 
                color: '#776B5D',
                fontSize: isHomme ? '0.8rem' : '0.7rem',
                fontFamily: "'fontak', sans-serif"
              }}>
                ({product.rating.count})
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            fullWidth
            startIcon={<ShoppingBagIcon />}
            onClick={handleButtonClick}
            sx={{
              backgroundColor: '#453f37ff',
              color: '#F3EEEA',
              borderRadius: 1,
              py: isHomme ? 1.2 : 1,
              fontSize: isHomme ? '1rem' : '0.9rem',
              textTransform: 'none',
              fontFamily: "'fontak', sans-serif",
              fontWeight: 500,
              '&:hover': {
                backgroundColor: '#776B5D'
              }
            }}
          >
            Add to Cart
          </Button>
        </CardContent>
      </Card>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          {product.title} added to cart!
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProductCard;