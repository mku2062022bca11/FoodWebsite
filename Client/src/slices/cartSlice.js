import { createSlice } from "@reduxjs/toolkit";

const loadCartFromStorage = () => {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
};

const initialState = {
  cart: loadCartFromStorage(),
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCartItems: (state, action) => {
      const existingItem = state.cart.find(i => i.dish === action.payload.dish);
      if (existingItem) {
        existingItem.count += 1;
      } else {
        state.cart.push(action.payload);
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    incrementQuantity: (state, action) => {
      const item = state.cart.find(i => i.dish === action.payload);
      if (item) {
        item.count += 1;
        localStorage.setItem('cart', JSON.stringify(state.cart));
      }
    },
    decrementQuantity: (state, action) => {
      const item = state.cart.find(i => i.dish === action.payload);
      if (item) {
        item.count -= 1;
        if (item.count <= 0) {
          state.cart = state.cart.filter(i => i.dish !== action.payload);
        }
        localStorage.setItem('cart', JSON.stringify(state.cart));
      }
    },
    removeItem: (state, action) => {
      state.cart = state.cart.filter(i => i.dish !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    clearCart: (state) => {
      state.cart = [];
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
  },
});

export const { setCartItems, incrementQuantity, decrementQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
