import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as productAPI from './productAPI';

// Women Products
export const fetchWomenProducts = createAsyncThunk('products/fetchWomen', productAPI.fetchWomenProducts);
export const createWomenProduct = createAsyncThunk('products/createWomen', productAPI.createWomenProduct);
export const updateWomenProduct = createAsyncThunk('products/updateWomen', productAPI.updateWomenProduct);
export const deleteWomenProduct = createAsyncThunk('products/deleteWomen', productAPI.deleteWomenProduct);

// Men Products
export const fetchMenProducts = createAsyncThunk('products/fetchMen', productAPI.fetchMenProducts);
export const createMenProduct = createAsyncThunk('products/createMen', productAPI.createMenProduct);
export const updateMenProduct = createAsyncThunk('products/updateMen', productAPI.updateMenProduct);
export const deleteMenProduct = createAsyncThunk('products/deleteMen', productAPI.deleteMenProduct);

// Kids Products
export const fetchKidsProducts = createAsyncThunk('products/fetchKids', productAPI.fetchKidsProducts);
export const createKidsProduct = createAsyncThunk('products/createKids', productAPI.createKidsProduct);
export const updateKidsProduct = createAsyncThunk('products/updateKids', productAPI.updateKidsProduct);
export const deleteKidsProduct = createAsyncThunk('products/deleteKids', productAPI.deleteKidsProduct);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    women: [],
    men: [],
    kids: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Women
    builder
      .addCase(fetchWomenProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWomenProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.women = action.payload;
      })
      .addCase(fetchWomenProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createWomenProduct.fulfilled, (state, action) => {
        state.women.push(action.payload);
      })
      .addCase(updateWomenProduct.fulfilled, (state, action) => {
        const index = state.women.findIndex(p => p.id === action.payload.id);
        if (index !== -1) state.women[index] = action.payload;
      })
      .addCase(deleteWomenProduct.fulfilled, (state, action) => {
        state.women = state.women.filter(p => p.id !== action.meta.arg);
      });

    // Men
    builder
      .addCase(fetchMenProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMenProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.men = action.payload;
      })
      .addCase(fetchMenProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createMenProduct.fulfilled, (state, action) => {
        state.men.push(action.payload);
      })
      .addCase(updateMenProduct.fulfilled, (state, action) => {
        const index = state.men.findIndex(p => p.id === action.payload.id);
        if (index !== -1) state.men[index] = action.payload;
      })
      .addCase(deleteMenProduct.fulfilled, (state, action) => {
        state.men = state.men.filter(p => p.id !== action.meta.arg);
      });

    // Kids
    builder
      .addCase(fetchKidsProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchKidsProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.kids = action.payload;
      })
      .addCase(fetchKidsProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createKidsProduct.fulfilled, (state, action) => {
        state.kids.push(action.payload);
      })
      .addCase(updateKidsProduct.fulfilled, (state, action) => {
        const index = state.kids.findIndex(p => p.id === action.payload.id);
        if (index !== -1) state.kids[index] = action.payload;
      })
      .addCase(deleteKidsProduct.fulfilled, (state, action) => {
        state.kids = state.kids.filter(p => p.id !== action.meta.arg);
      });
  },
});

export default productSlice.reducer;
