import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: [
    {
      id: 1,
      date: "2023-10-01",
      items: [
        { name: "Pizza", quantity: 2, price: 10 },
        { name: "Burger", quantity: 1, price: 8 }
      ],
      total: 28
    },
    {
      id: 2,
      date: "2023-10-05",
      items: [
        { name: "Pasta", quantity: 1, price: 12 }
      ],
      total: 12
    }
  ],
};

export const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    addOrder: (state, action) => {
      state.orders.push(action.payload);
    },
    setOrders: (state, action) => {
      state.orders = action.payload;
    },
  },
});

export const { addOrder, setOrders } = orderSlice.actions;
export default orderSlice.reducer;
