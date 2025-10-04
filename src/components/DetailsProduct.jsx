import axios from 'axios';
import { 
  Box,
  Button,
  Container,
  CardMedia,
  Typography,
  FormControl,
  FormLabel,
  Rating,
  Grid,
  Chip,
  Snackbar,
  Alert
} from '@mui/material';
import { ShoppingBag as ShoppingBagIcon } from '@mui/icons-material';
import { useState, useEffect, useContext, useRef } from 'react';
import styled from '@emotion/styled';
import { useParams } from 'react-router-dom';
import { cartContext } from '../contexts/CartContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CountUp from 'react-countup';


// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Styled radio component
const StyledRadioWrapper = styled.div`
  .radio-input {
    --container_width: 300px;
    position: relative;
    display: flex;
    align-items: center;
    border-radius: 10px;
    background-color: #F3EEEA;
    color: #776B5D;
    width: var(--container_width);
    overflow: hidden;
    border: 2px solid #EBE3D5;
    margin: 20px 0;
  }

  .radio-input label {
    width: 100%;
    padding: 12px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1;
    font-weight: 600;
    font-size: 16px;
    transition: all 0.3s ease;
  }

  .radio-input label:hover {
    background-color: #EBE3D5;
  }

  .selection {
    position: absolute;
    height: 100%;
    width: calc(var(--container_width) / 4);
    z-index: 0;
    left: 0;
    top: 0;
    transition: 0.3s ease;
    background-color: #B0A695;
  }

  .radio-input input[type="radio"] {
    display: none;
  }

  .radio-input label:has(input:checked) {
    color: #fff;
  }

  .radio-input label:nth-child(1):has(input:checked) ~ .selection {
    transform: translateX(calc(var(--container_width) * 0 / 4));
  }

  .radio-input label:nth-child(2):has(input:checked) ~ .selection {
    transform: translateX(calc(var(--container_width) * 1 / 4));
  }

  .radio-input label:nth-child(3):has(input:checked) ~ .selection {
    transform: translateX(calc(var(--container_width) * 2 / 4));
  }

  .radio-input label:nth-child(4):has(input:checked) ~ .selection {
    transform: translateX(calc(var(--container_width) * 3 / 4));
  }
`;

export default function DetailsProduct() {
  const [product, setProduct] = useState({ rating: { rate: 0, count: 0 } });
  const [selectedSize, setSelectedSize] = useState('M');
  const [categories, setCategories] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const { postId } = useParams();
  
  // Refs for animation elements
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const detailsRef = useRef(null);
  const sizeSelectorRef = useRef(null);
  const priceRef = useRef(null);
  const buttonRef = useRef(null);
  const categorySectionRef = useRef(null);
  const categoryChipsRef = useRef([]);
  
  // Get cart context
  const cartContextValue = useContext(cartContext);

  useEffect(() => {
    // Fetch product details
    axios.get(`https://fakestoreapi.com/products/${postId}`)
      .then(function (response) {
        setProduct(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });

    // Fetch categories
    axios.get('https://fakestoreapi.com/products/categories')
      .then(function (response) {
        setCategories(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, [postId]);

  // GSAP animations
  useEffect(() => {
    // Only animate when product data is available
    if (product.title) {
      const tl = gsap.timeline();
      
      // Image animation - fade in and slide from left
      tl.fromTo(imageRef.current, 
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }
      );
      
      // Title animation - fade in and slide from right
      tl.fromTo(titleRef.current, 
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      );
      
      // Details animation - fade in
      tl.fromTo(detailsRef.current, 
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.3"
      );
      
      // Size selector animation - scale up
      tl.fromTo(sizeSelectorRef.current, 
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }
      );
      
      // Price and rating animation
      tl.fromTo([priceRef.current, buttonRef.current], 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.2, ease: "power2.out" }
      );
      
      // Category section animation with ScrollTrigger
      gsap.fromTo(categorySectionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: categorySectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );
      
      // Category chips animation
      categoryChipsRef.current.forEach((chip, index) => {
        if (chip) {
          gsap.fromTo(chip,
            { opacity: 0, scale: 0 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.4,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: categorySectionRef.current,
                start: "top 70%",
                toggleActions: "play none none none"
              }
            }
          );
        }
      });
    }
  }, [product]);

  const handleSizeChange = (event) => {
    setSelectedSize(event.target.value);
    
    // Animation for size selection
    gsap.to(sizeSelectorRef.current.querySelector('.selection'), {
      x: function() {
        const index = ['S', 'M', 'L', 'XL'].indexOf(event.target.value);
        return (300 / 4) * index;
      },
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleAddToCart = () => {
    if (cartContextValue && cartContextValue.addToCart) {
      // Add the selected size to the product object
      const productWithSize = {
        ...product,
        selectedSize: selectedSize
      };
      
      // Button animation on click
      gsap.to(buttonRef.current, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          cartContextValue.addToCart(productWithSize);
          setSnackbarOpen(true);
        }
      });
    } else {
      console.error('Cart context is not available');
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <Container maxWidth="xl" sx={{ py: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Image Section */}
        <Box 
          ref={imageRef}
          sx={{ 
            width: { xs: '100%', md: '50%' }, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            p: 3
          }}
        >
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{ 
              objectFit: 'contain', 
              maxHeight: '400px',
              width: 'auto',
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Product Details Section */}
        <Box sx={{ 
          width: { xs: '100%', md: '50%' }, 
          display: 'flex', 
          flexDirection: 'column',
          p: 3 
        }}>
          <Typography 
            ref={titleRef}
            variant="h4" 
            component="h1" 
            sx={{ 
              fontWeight: 700,
              color: '#49433b',
              mb: 2,
              fontFamily: "'fontak', sans-serif",
            }}
          >
            {product.title}
          </Typography>
          
          <Typography 
            variant="h6" 
            sx={{ 
              color: '#655f56',
              mb: 3,
              textTransform: 'uppercase',
              fontFamily: "'fontak', sans-serif"
            }}
          >
            {product.category}
          </Typography>

          <Typography 
            ref={detailsRef}
            variant="body1" 
            sx={{ 
              color: '#453f37',
              mb: 3,
              lineHeight: 1.6,
              fontFamily: "'fontak', sans-serif"
            }}
          >
            {product.description}
          </Typography>

          {/* Size Selector */}
          <FormControl ref={sizeSelectorRef} component="fieldset" sx={{ mb: 3 }}>
            <FormLabel component="legend" sx={{ 
              color: '#776B5D', 
              fontWeight: 600, 
              mb: 2,
              fontFamily: "'fontak', sans-serif"
            }}>
              Select Size
            </FormLabel>
            <StyledRadioWrapper>
              <div className="radio-input">
                <label>
                  <input 
                    type="radio" 
                    id="size-s" 
                    name="size-radio" 
                    value="S" 
                    checked={selectedSize === 'S'}
                    onChange={handleSizeChange}
                  />
                  <span>S</span>
                </label>
                <label>
                  <input 
                    type="radio" 
                    id="size-m" 
                    name="size-radio" 
                    value="M" 
                    checked={selectedSize === 'M'}
                    onChange={handleSizeChange}
                  />
                  <span>M</span>
                </label>
                <label>
                  <input 
                    type="radio" 
                    id="size-l" 
                    name="size-radio" 
                    value="L" 
                    checked={selectedSize === 'L'}
                    onChange={handleSizeChange}
                  />
                  <span>L</span>
                </label>
                <label>
                  <input 
                    type="radio" 
                    id="size-xl" 
                    name="size-radio" 
                    value="XL" 
                    checked={selectedSize === 'XL'}
                    onChange={handleSizeChange}
                  />
                  <span>XL</span>
                </label>
                <span className="selection" />
              </div>
            </StyledRadioWrapper>
          </FormControl>

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3
          }}>
            <Typography ref={priceRef} variant="h4" sx={{ 
              fontWeight: 600,
              color: '#453f37',
              fontFamily: "'fontak', sans-serif"
            }}>
              ${product.price}
            </Typography>
            
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#F3EEEA',
              px: 2,
              py: 1,
              borderRadius: 2
            }}>
              <Rating
                value={product.rating?.rate || 0}
                precision={0.1}
                readOnly
                sx={{ 
                  color: '#776B5D',
                  mr: 1,
                }}
              />
              <Typography variant="body2" sx={{ 
                color: '#776B5D',
                fontFamily: "'fontak', sans-serif"
              }}>
                ({product.rating?.count || 0} reviews)
              </Typography>
            </Box>
          </Box>

          <Button
            ref={buttonRef}
            variant="contained"
            startIcon={<ShoppingBagIcon />}
            onClick={handleAddToCart}
            sx={{
              backgroundColor: '#776B5D',
              color: '#F3EEEA',
              borderRadius: 2,
              py: 2,
              fontSize: '1.1rem',
              textTransform: 'none',
              fontFamily: "'fontak', sans-serif",
              fontWeight: 500,
              '&:hover': {
                backgroundColor: '#B0A695'
              }
            }}
          >
            Add to Cart - Size {selectedSize}
          </Button>
        </Box>
      </Container>

      {/* Category Section at the Bottom */}
      <Box 
        ref={categorySectionRef}
        sx={{ 
          backgroundColor: '#F3EEEA', 
          py: 6, 
          mt: 4,
          borderTop: '1px solid #EBE3D5'
        }}
      >
        <Container maxWidth="xl">
          <Typography 
            variant="h4" 
            component="h2" 
            align="center" 
            sx={{ 
              mb: 4, 
              fontWeight: 700,
              color: '#776B5D',
              fontFamily: "'fontak', sans-serif"
            }}
          >
            Browse Categories
          </Typography>
          
          <Grid container spacing={2} justifyContent="center">
            {categories.map((category, index) => (
              <Grid item key={index}>
                <Chip
                  ref={el => categoryChipsRef.current[index] = el}
                  label={category}
                  clickable
                  sx={{
                    backgroundColor: '#EBE3D5',
                    color: '#776B5D',
                    fontSize: '1rem',
                    px: 2,
                    py: 3,
                    fontWeight: 600,
                    fontFamily: "'fontak', sans-serif",
                    '&:hover': {
                      backgroundColor: '#B0A695',
                      color: '#fff'
                    }
                  }}
                />
              </Grid>
            ))}
          </Grid>
          
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button
              variant="outlined"
              sx={{
                borderColor: '#776B5D',
                color: '#776B5D',
                borderRadius: 2,
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                textTransform: 'none',
                fontFamily: "'fontak', sans-serif",
                fontWeight: 500,
                '&:hover': {
                  borderColor: '#B0A695',
                  backgroundColor: '#B0A695',
                  color: '#fff'
                }
              }}
            >
              View All Categories
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Success Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity="success" 
          sx={{ 
            width: '100%',
            backgroundColor: '#776B5D',
            color: '#F3EEEA'
          }}
        >
          Product added to cart successfully!
        </Alert>
      </Snackbar>
    </>
  );
}