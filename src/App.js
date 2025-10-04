// App.js (updated)
import './App.css';
import { Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import { cartContext } from './contexts/CartContext';
// Components
import Navbar from './components/Navbar'; 
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import ShopStreet from './pages/ShopStreet';
import Login from './pages/Login';
import CartPage from './pages/CartPage';
import DetailsProduct from './components/DetailsProduct';

function App() {
  const [cartItems, setCartItems] = useState([]);

  // Add item to cart - UPDATED TO HANDLE SIZES
  const addToCart = (product) => {
    setCartItems(prevItems => {
      // Create a unique ID that includes product ID and size
      const uniqueId = product.selectedSize 
        ? `${product.id}-${product.selectedSize}`
        : product.id;
      
      const existingItem = prevItems.find(item => item.uniqueId === uniqueId);
      
      if (existingItem) {
        // If item exists, increase quantity
        return prevItems.map(item =>
          item.uniqueId === uniqueId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // If item doesn't exist, add new item with quantity 1
        return [...prevItems, { 
          ...product, 
          quantity: 1,
          uniqueId: uniqueId // Store the unique identifier
        }];
      }
    });
  };

  // Remove item from cart - UPDATED TO USE UNIQUE ID
  const removeFromCart = (uniqueId) => {
    setCartItems(prevItems => prevItems.filter(item => item.uniqueId !== uniqueId));
  };

  // Update item quantity - UPDATED TO USE UNIQUE ID
  const updateQuantity = (uniqueId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(uniqueId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.uniqueId === uniqueId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Get total number of items in cart
  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const cartValue = {
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalItems
  };

  return (
    <>
      <cartContext.Provider value={cartValue}>
        <Navbar cartItemsCount={getTotalItems()} />        
        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ShopStreet />} />
          <Route path="/login" element={<Login />} />
          <Route path="/CartPage" element={<CartPage />} />
          <Route path="/DetailsProduct/:postId" element={<DetailsProduct />} />
        </Routes>
      </cartContext.Provider>
      <Footer/>
    </>
  );
}

export default App;