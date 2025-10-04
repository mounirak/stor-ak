import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  Link, 
  TextField, 
  Button, 
  Divider,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
  Twitter as TwitterIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  LocalOffer as SaleIcon,
  People as PeopleIcon,
  Woman as WomanIcon,
  Man as ManIcon,
  Help as HelpIcon,
  Policy as PolicyIcon,
  LocalShipping as ShippingIcon,
  SwapHoriz as ExchangeIcon,
  Mail as NewsletterIcon,
  Close as CloseIcon
} from '@mui/icons-material';

// Define Font AK styles
const fontAkStyles = {
  fontFamily: "'FontAK', sans-serif",
};

const Footer = () => {
  const [email, setEmail] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      setOpen(true);
      setEmail('');
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box 
      component="footer" 
      sx={{ 
        backgroundColor: '#776B5D', // Dark brown as background
        color: '#F3EEEA', // Light cream as text
        py: 6,
        mt: 'auto',
        ...fontAkStyles // Apply Font AK to entire footer
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* About Section */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ 
              fontWeight: 'bold',
              color: '#EBE3D5', // Light tan for headings
              borderBottom: '2px solid #B0A695', // Medium taupe for borders
              pb: 1,
              display: 'inline-block',
              ...fontAkStyles
            }}>
              AK Clothing
            </Typography>
            <Typography variant="body2" sx={{ 
              mt: 2, 
              mb: 2, 
              color: '#F3EEEA',
              ...fontAkStyles 
            }}>
              Bringing you the latest fashion trends with quality materials and unique designs for every occasion.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Link href="#" sx={{ 
                color: '#EBE3D5', 
                '&:hover': { color: '#F3EEEA' } 
              }}>
                <FacebookIcon fontSize="medium" />
              </Link>
              <Link href="#" sx={{ 
                color: '#EBE3D5', 
                '&:hover': { color: '#F3EEEA' } 
              }}>
                <InstagramIcon fontSize="medium" />
              </Link>
              <Link href="#" sx={{ 
                color: '#EBE3D5', 
                '&:hover': { color: '#F3EEEA' } 
              }}>
                <TwitterIcon fontSize="medium" />
              </Link>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ 
              fontWeight: 'bold',
              color: '#EBE3D5',
              borderBottom: '2px solid #B0A695',
              pb: 1,
              display: 'inline-block',
              ...fontAkStyles
            }}>
              Shop
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', pl: 0, mt: 2 }}>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <SaleIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  New Arrivals
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <ManIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  Men's Collection
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <WomanIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  Women's Collection
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <SaleIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  Sale Items
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <PeopleIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  Size Guide
                </Link>
              </Box>
            </Box>
          </Grid>

          {/* Customer Service */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ 
              fontWeight: 'bold',
              color: '#EBE3D5',
              borderBottom: '2px solid #B0A695',
              pb: 1,
              display: 'inline-block',
              ...fontAkStyles
            }}>
              Support
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', pl: 0, mt: 2 }}>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <HelpIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  Contact Us
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <ShippingIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  Shipping Policy
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <ExchangeIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  Returns & Exchanges
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <HelpIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  FAQs
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <PolicyIcon sx={{ mr: 1, fontSize: '1rem', color: '#EBE3D5' }} />
                <Link href="#" underline="hover" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>
                  Privacy Policy
                </Link>
              </Box>
            </Box>
          </Grid>

          {/* Contact & Newsletter */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ 
              fontWeight: 'bold',
              color: '#EBE3D5',
              borderBottom: '2px solid #B0A695',
              pb: 1,
              display: 'inline-block',
              ...fontAkStyles
            }}>
              Contact
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <LocationIcon sx={{ mr: 1, color: '#EBE3D5' }} />
                <Typography variant="body2" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>123 Fashion St, Style City</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <PhoneIcon sx={{ mr: 1, color: '#EBE3D5' }} />
                <Typography variant="body2" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>(123) 456-7890</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <EmailIcon sx={{ mr: 1, color: '#EBE3D5' }} />
                <Typography variant="body2" sx={{ 
                  color: '#F3EEEA',
                  ...fontAkStyles 
                }}>info@akclothing.com</Typography>
              </Box>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom sx={{ 
                fontWeight: 'bold',
                color: '#EBE3D5',
                borderBottom: '2px solid #B0A695',
                pb: 1,
                display: 'inline-block',
                ...fontAkStyles
              }}>
                Newsletter
              </Typography>
              <Typography variant="body2" sx={{ 
                mt: 2, 
                mb: 2, 
                color: '#F3EEEA',
                ...fontAkStyles 
              }}>
                Subscribe to get updates on new arrivals and special offers.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: '#B0A695',
                      },
                      '&:hover fieldset': {
                        borderColor: '#EBE3D5',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#EBE3D5',
                      },
                      '& input': {
                        ...fontAkStyles,
                        color: '#776B5D'
                      }
                    },
                    backgroundColor: '#F3EEEA',
                    borderRadius: '4px',
                  }}
                />
                <Button 
                  variant="contained" 
                  onClick={handleSubscribe}
                  sx={{ 
                    backgroundColor: '#B0A695',
                    color: '#776B5D',
                    '&:hover': {
                      backgroundColor: '#EBE3D5',
                    },
                    ...fontAkStyles
                  }}
                >
                  <NewsletterIcon sx={{ mr: 1 }} />
                  Join
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: '#B0A695' }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#F3EEEA',
              ...fontAkStyles 
            }}
          >
            &copy; {new Date().getFullYear()} AK Clothing. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: { xs: 2, sm: 0 } }}>
            <Link href="#" underline="hover" sx={{ 
              color: '#F3EEEA', 
              fontSize: '0.875rem',
              ...fontAkStyles 
            }}>
              Terms of Service
            </Link>
            <Link href="#" underline="hover" sx={{ 
              color: '#F3EEEA', 
              fontSize: '0.875rem',
              ...fontAkStyles 
            }}>
              Privacy Policy
            </Link>
            <Link href="#" underline="hover" sx={{ 
              color: '#F3EEEA', 
              fontSize: '0.875rem',
              ...fontAkStyles 
            }}>
              Cookie Policy
            </Link>
          </Box>
        </Box>
      </Container>

      {/* Subscription Success Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{ 
          backgroundColor: '#776B5D', 
          color: '#F3EEEA',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          ...fontAkStyles
        }}>
          Subscription Successful
          <IconButton onClick={handleClose} sx={{ color: '#F3EEEA' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ 
          backgroundColor: '#F3EEEA', 
          py: 3,
          ...fontAkStyles 
        }}>
          <Typography sx={{ 
            color: '#776B5D',
            ...fontAkStyles 
          }}>
            Thank you for subscribing to our newsletter! You'll receive updates about new arrivals and special offers.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ 
          backgroundColor: '#F3EEEA',
          ...fontAkStyles 
        }}>
          <Button onClick={handleClose} sx={{ 
            color: '#776B5D',
            ...fontAkStyles 
          }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Footer;