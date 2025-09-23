import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../slices/cartSlice";
import orderReducer from "../slices/orderSlice";

// Function to load persisted state from localStorage
const loadPersistedState = () => {
  try {
    const serializedState = localStorage.getItem('ordersState');
    if (serializedState === null) {
      return undefined;
    }
    return {
      orderInfo: JSON.parse(serializedState)
    };
  } catch (err) {
    console.error('Error loading persisted state:', err);
    return undefined;
  }
};

// Function to save state to localStorage
const saveStateToLocalStorage = (state) => {
  try {
    const serializedState = JSON.stringify(state.orderInfo);
    localStorage.setItem('ordersState', serializedState);
  } catch (err) {
    console.error('Error saving state to localStorage:', err);
  }
};

const store = configureStore({
  reducer: {
    cartInfo: cartReducer,
    orderInfo: orderReducer,
  },
  preloadedState: loadPersistedState(),
});

// Subscribe to store changes and save orders state to localStorage
store.subscribe(() => {
  const state = store.getState();
  saveStateToLocalStorage(state);
});

export default store;
