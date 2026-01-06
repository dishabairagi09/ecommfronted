import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {

    addToCart(state, action) {
      const item = action.payload;
      const existing = state.find(p => p.id === item.id);

      if (existing) {
        existing.qty += 1;
      } else {
        state.push({ ...item, qty: 1 });
      }
    },

    increaseQty(state, action) {
      const item = state.find(p => p.id === action.payload);
      if (item) item.qty += 1;
    },

    decreaseQty(state, action) {
      const item = state.find(p => p.id === action.payload);
      if (item && item.qty > 1) item.qty -= 1;
    },

    removeFromCart(state, action) {
      return state.filter(item => item.id !== action.payload);
    }
  }
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart
} = cartSlice.actions;

export default cartSlice.reducer;
