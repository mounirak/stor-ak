// contexts/CartContext.js
import { createContext } from 'react';

export const cartContext = createContext({
  cartItems: [],
  setCartItems: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  getTotalItems: () => 0
});