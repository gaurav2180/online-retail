import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as orderAPI from "./orderAPI";

export const fetchUserOrders = createAsyncThunk(
  "orders/fetchUserOrders",
  async (userId) => await orderAPI.getUserOrders(userId)
);

export const cancelOrderThunk = createAsyncThunk(
  "orders/cancelOrder",
  async ({orderId, userId}) => {
    await orderAPI.cancelOrder(orderId, userId);
    return orderId; // Return for removals/updates
  }
);

export const updateOrderStatusThunk = createAsyncThunk(
  "orders/updateOrderStatus",
  async ({orderId, status, userId}) => {
    return await orderAPI.updateOrderStatus(orderId, status, userId);
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState: { orders: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    builder
      .addCase(cancelOrderThunk.fulfilled, (state, action) => {
        state.orders = state.orders.map(order =>
          order.orderId === action.payload
            ? { ...order, status: 'CANCELLED' }
            : order
        );
      });
    builder
      .addCase(updateOrderStatusThunk.fulfilled, (state, action) => {
        const updatedOrder = action.payload;
        state.orders = state.orders.map(order =>
          order.orderId === updatedOrder.orderId ? updatedOrder : order
        );
      });
  },
});
export default orderSlice.reducer;