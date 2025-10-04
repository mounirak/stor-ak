import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Tabs,
  Tab,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  Fade,
  Alert,
  Divider,
  Zoom,
  Slide,
  Chip,
  Grid,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  FormControl,
  useTheme,
  useMediaQuery,
  ThemeProvider,
  createTheme
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Lock,
  Google,
  Facebook,
  GitHub,
  AccountCircle,
  Woman,
  Man,
  Checkroom,
  Diversity3
} from '@mui/icons-material';

// Create theme with your custom font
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
    fontFamily: "'fontak', sans-serif",
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      color: '#776B5D',
      letterSpacing: '0.1rem',
    },
  },
});

// Add font-face styles
const fontFaceStyle = `
  @font-face {
    font-family: 'fontak';
    src: url('/fonts/fontak.woff2') format('woff2');
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }
`;

const Login = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    gender: '',
    categories: []
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const customTheme = useTheme();
  const isMobile = useMediaQuery(customTheme.breakpoints.down('md'));

  // Category options
  const categoryOptions = [
    { id: 'women', label: 'Women', icon: <Woman /> },
    { id: 'men', label: 'Men', icon: <Man /> },
    { id: 'accessories', label: 'Accessories', icon: <Checkroom /> },
    { id: 'all', label: 'All Categories', icon: <Diversity3 /> }
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setErrors({});
    setSuccessMessage('');
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleCategoryToggle = (categoryId) => {
    setFormData(prevData => {
      // If "All Categories" is selected, toggle all others
      if (categoryId === 'all') {
        const allSelected = prevData.categories.includes('all');
        return {
          ...prevData,
          categories: allSelected ? [] : categoryOptions.map(opt => opt.id)
        };
      }
      
      // For other categories
      const newCategories = prevData.categories.includes(categoryId)
        ? prevData.categories.filter(id => id !== categoryId && id !== 'all')
        : [...prevData.categories.filter(id => id !== 'all'), categoryId];
      
      return {
        ...prevData,
        categories: newCategories
      };
    });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (activeTab === 0) {
      // Login validation
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
      if (!formData.password) newErrors.password = 'Password is required';
    } else {
      // Signup validation
      if (!formData.name) newErrors.name = 'Name is required';
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
      if (!formData.password) newErrors.password = 'Password is required';
      if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
      if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      if (!formData.gender) newErrors.gender = 'Please select your gender';
      if (formData.categories.length === 0) newErrors.categories = 'Please select at least one category';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        if (activeTab === 0) {
          // Login success
          setSuccessMessage('Login successful! Redirecting...');
        } else {
          // Signup success
          setSuccessMessage('Account created successfully! You can now login.');
          // Reset form but keep categories for UX
          setFormData({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            gender: '',
            categories: formData.categories
          });
        }
      }, 1500);
    }
  };

  const handleSocialLogin = (provider) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMessage(`Logged in with ${provider} successfully!`);
    }, 1000);
  };

  return (
    <ThemeProvider theme={theme}>
      <style>{fontFaceStyle}</style>
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #F3EEEA 0%, #EBE3D5 50%, #F3EEEA 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 4,
          position: 'relative',
          overflow: 'hidden',
          fontFamily: "'fontak', sans-serif",
          '&::before': {
            content: '""',
            position: 'absolute',
            width: '200%',
            height: '200%',
            top: '-50%',
            left: '-50%',
            zIndex: 0,
            background: 'radial-gradient(circle, rgba(183,170,152,0.1) 0%, rgba(183,170,152,0) 70%)'
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4
          }}>
            {/* Left side - Illustration/Info */}
            <Zoom in={true} timeout={800}>
              <Paper
                elevation={8}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: 'linear-gradient(145deg, #776B5D, #B0A695)',
                  color: '#F3EEEA',
                  display: { xs: 'none', md: 'flex' },
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  maxWidth: 400,
                  minHeight: 550,
                  textAlign: 'center'
                }}
              >
                <AccountCircle sx={{ fontSize: 80, mb: 2 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, fontFamily: "'fontak', sans-serif" }}>
                  Welcome to Fashion Store
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, opacity: 0.9, fontFamily: "'fontak', sans-serif" }}>
                  {activeTab === 0 
                    ? 'Sign in to access personalized recommendations and exclusive offers.' 
                    : 'Join our fashion community and get updates on the latest trends.'
                  }
                </Typography>
                <Box 
                  component="img"
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='120' height='120'%3E%3Cpath fill='%23F3EEEA' d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E"
                  alt="User illustration"
                  sx={{ width: 120, height: 120, opacity: 0.8, mt: 2 }}
                />
              </Paper>
            </Zoom>

            {/* Right side - Login Form */}
            <Slide direction="left" in={true} timeout={800}>
              <Paper
                elevation={10}
                sx={{
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(119, 107, 93, 0.3)',
                  width: '100%',
                  maxWidth: 450,
                  fontFamily: "'fontak', sans-serif"
                }}
              >
                <Box
                  sx={{
                    background: 'linear-gradient(to right, #776B5D, #B0A695)',
                    py: 3,
                    textAlign: 'center',
                    position: 'relative'
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      color: '#F3EEEA',
                      fontWeight: 700,
                      letterSpacing: 1,
                      fontFamily: "'fontak', sans-serif"
                    }}
                  >
                    {activeTab === 0 ? 'Sign In' : 'Create Account'}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#EBE3D5',
                      mt: 1,
                      fontFamily: "'fontak', sans-serif"
                    }}
                  >
                    {activeTab === 0 ? 'Access your account' : 'Join us today'}
                  </Typography>
                </Box>

                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                  <Tabs
                    value={activeTab}
                    onChange={handleTabChange}
                    centered
                    sx={{
                      '& .MuiTab-root': {
                        color: '#776B5D',
                        fontWeight: 600,
                        fontSize: '1rem',
                        textTransform: 'none',
                        py: 2.5,
                        width: '50%',
                        fontFamily: "'fontak', sans-serif"
                      },
                      '& .Mui-selected': {
                        color: '#776B5D !important'
                      },
                      '& .MuiTabs-indicator': {
                        backgroundColor: '#B0A695',
                        height: 3
                      }
                    }}
                  >
                    <Tab label="Login" />
                    <Tab label="Sign Up" />
                  </Tabs>
                </Box>

                <Box sx={{ px: 4, py: 3 }}>
                  {successMessage && (
                    <Fade in={!!successMessage}>
                      <Alert severity="success" sx={{ mb: 2, borderRadius: 2, fontFamily: "'fontak', sans-serif" }}>
                        {successMessage}
                      </Alert>
                    </Fade>
                  )}

                  <form onSubmit={handleSubmit}>
                    {activeTab === 1 && (
                      <TextField
                        fullWidth
                        label="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        error={!!errors.name}
                        helperText={errors.name}
                        margin="normal"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Person sx={{ color: '#776B5D' }} />
                            </InputAdornment>
                          )
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&.Mui-focused fieldset': {
                              borderColor: '#776B5D',
                              borderWidth: 2
                            }
                          }
                        }}
                      />
                    )}

                    <TextField
                      fullWidth
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      error={!!errors.email}
                      helperText={errors.email}
                      margin="normal"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: '#776B5D' }} />
                          </InputAdornment>
                        )
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '&.Mui-focused fieldset': {
                            borderColor: '#776B5D',
                            borderWidth: 2
                          }
                        }
                      }}
                    />

                    <TextField
                      fullWidth
                      label="Password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleInputChange}
                      error={!!errors.password}
                      helperText={errors.password}
                      margin="normal"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: '#776B5D' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="toggle password visibility"
                              onClick={handleClickShowPassword}
                              edge="end"
                              sx={{ color: '#776B5D' }}
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '&.Mui-focused fieldset': {
                            borderColor: '#776B5D',
                            borderWidth: 2
                          }
                        }
                      }}
                    />

                    {activeTab === 1 && (
                      <>
                        <TextField
                          fullWidth
                          label="Confirm Password"
                          name="confirmPassword"
                          type={showPassword ? 'text' : 'password'}
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          error={!!errors.confirmPassword}
                          helperText={errors.confirmPassword}
                          margin="normal"
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Lock sx={{ color: '#776B5D' }} />
                              </InputAdornment>
                            )
                          }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              '&.Mui-focused fieldset': {
                                borderColor: '#776B5D',
                                borderWidth: 2
                              }
                            }
                          }}
                        />

                        <FormControl component="fieldset" error={!!errors.gender} sx={{ mt: 2, width: '100%' }}>
                          <FormLabel component="legend" sx={{ color: '#776B5D', mb: 1, fontFamily: "'fontak', sans-serif" }}>
                            Gender
                          </FormLabel>
                          <RadioGroup
                            row
                            name="gender"
                            value={formData.gender}
                            onChange={handleInputChange}
                            sx={{ justifyContent: 'space-between' }}
                          >
                            <FormControlLabel 
                              value="female" 
                              control={<Radio sx={{ color: '#776B5D', '&.Mui-checked': { color: '#776B5D' } }} />} 
                              label="Female" 
                              sx={{ fontFamily: "'fontak', sans-serif" }}
                            />
                            <FormControlLabel 
                              value="male" 
                              control={<Radio sx={{ color: '#776B5D', '&.Mui-checked': { color: '#776B5D' } }} />} 
                              label="Male" 
                              sx={{ fontFamily: "'fontak', sans-serif" }}
                            />
                            <FormControlLabel 
                              value="other" 
                              control={<Radio sx={{ color: '#776B5D', '&.Mui-checked': { color: '#776B5D' } }} />} 
                              label="Other" 
                              sx={{ fontFamily: "'fontak', sans-serif" }}
                            />
                          </RadioGroup>
                          {errors.gender && (
                            <Typography variant="caption" color="error" sx={{ fontFamily: "'fontak', sans-serif" }}>
                              {errors.gender}
                            </Typography>
                          )}
                        </FormControl>

                        <FormControl component="fieldset" error={!!errors.categories} sx={{ mt: 2, width: '100%' }}>
                          <FormLabel component="legend" sx={{ color: '#776B5D', mb: 1, fontFamily: "'fontak', sans-serif" }}>
                            Interested Categories
                          </FormLabel>
                          <Grid container spacing={1}>
                            {categoryOptions.map((category) => (
                              <Grid item xs={6} key={category.id}>
                                <Chip
                                  icon={category.icon}
                                  label={category.label}
                                  onClick={() => handleCategoryToggle(category.id)}
                                  color={formData.categories.includes(category.id) ? 'primary' : 'default'}
                                  variant={formData.categories.includes(category.id) ? 'filled' : 'outlined'}
                                  sx={{ 
                                    width: '100%', 
                                    fontFamily: "'fontak', sans-serif",
                                    backgroundColor: formData.categories.includes(category.id) ? '#776B5D' : 'transparent',
                                    color: formData.categories.includes(category.id) ? '#F3EEEA' : '#776B5D',
                                    borderColor: '#776B5D',
                                    '&:hover': {
                                      backgroundColor: formData.categories.includes(category.id) ? '#776B5D' : '#EBE3D5'
                                    }
                                  }}
                                />
                              </Grid>
                            ))}
                          </Grid>
                          {errors.categories && (
                            <Typography variant="caption" color="error" sx={{ fontFamily: "'fontak', sans-serif" }}>
                              {errors.categories}
                            </Typography>
                          )}
                        </FormControl>
                      </>
                    )}

                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={isSubmitting}
                      sx={{
                        mt: 3,
                        mb: 2,
                        py: 1.5,
                        borderRadius: 2,
                        background: 'linear-gradient(to right, #776B5D, #B0A695)',
                        fontWeight: 600,
                        fontSize: '1.1rem',
                        textTransform: 'none',
                        boxShadow: '0 4px 14px rgba(119, 107, 93, 0.4)',
                        transition: 'all 0.3s',
                        fontFamily: "'fontak', sans-serif",
                        '&:hover': {
                          boxShadow: '0 6px 20px rgba(119, 107, 93, 0.6)',
                          transform: 'translateY(-2px)',
                          background: 'linear-gradient(to right, #6B604F, #9C8E7D)'
                        }
                      }}
                    >
                      {isSubmitting ? 'Processing...' : activeTab === 0 ? 'Sign In' : 'Create Account'}
                    </Button>
                  </form>

                  <Box sx={{ display: 'flex', alignItems: 'center', my: 2 }}>
                    <Divider sx={{ flexGrow: 1, backgroundColor: '#EBE3D5' }} />
                    <Typography variant="body2" sx={{ px: 2, color: '#776B5D', fontFamily: "'fontak', sans-serif" }}>
                      Or continue with
                    </Typography>
                    <Divider sx={{ flexGrow: 1, backgroundColor: '#EBE3D5' }} />
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 3 }}>
                    <IconButton 
                      onClick={() => handleSocialLogin('Google')}
                      sx={{ 
                        backgroundColor: '#F3EEEA', 
                        '&:hover': { backgroundColor: '#EBE3D5' },
                        transition: 'transform 0.2s',
                        '&:active': { transform: 'scale(0.95)' }
                      }}
                    >
                      <Google sx={{ color: '#DB4437' }} />
                    </IconButton>
                    <IconButton 
                      onClick={() => handleSocialLogin('Facebook')}
                      sx={{ 
                        backgroundColor: '#F3EEEA', 
                        '&:hover': { backgroundColor: '#EBE3D5' },
                        transition: 'transform 0.2s',
                        '&:active': { transform: 'scale(0.95)' }
                      }}
                    >
                      <Facebook sx={{ color: '#4267B2' }} />
                    </IconButton>
                    <IconButton 
                      onClick={() => handleSocialLogin('GitHub')}
                      sx={{ 
                        backgroundColor: '#F3EEEA', 
                        '&:hover': { backgroundColor: '#EBE3D5' },
                        transition: 'transform 0.2s',
                        '&:active': { transform: 'scale(0.95)' }
                      }}
                    >
                      <GitHub sx={{ color: '#333' }} />
                    </IconButton>
                  </Box>

                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography
                      variant="body2"
                      sx={{ 
                        color: '#776B5D', 
                        cursor: 'pointer',
                        display: 'inline-block',
                        transition: 'all 0.2s',
                        fontFamily: "'fontak', sans-serif",
                        '&:hover': {
                          color: '#B0A695',
                          transform: 'translateY(-1px)'
                        }
                      }}
                      onClick={() => setActiveTab(activeTab === 0 ? 1 : 0)}
                    >
                      {activeTab === 0
                        ? "Don't have an account? Sign Up"
                        : 'Already have an account? Sign In'}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Slide>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default Login;