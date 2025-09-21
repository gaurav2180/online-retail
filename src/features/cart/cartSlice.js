// src/features/cart/cartSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as cartAPI from "./cartAPI";

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ productId, quantity, userId }) => {
    await cartAPI.addToCart(productId, quantity, userId);
    // You may want to refetch cart here or optimistically update state
    return { productId, quantity };
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
    loading: false,
    error: null,
  },
  reducers: {
    // For local state updates as needed
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        // Optionally update local cartItems state
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default cartSlice.reducer;