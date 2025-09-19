import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as categoryAPI from './categoryAPI';

// Async thunks for fetching categories
export const fetchWomenCategories = createAsyncThunk(
  'categories/fetchWomenCategories',
  async (_, thunkAPI) => {
    return await categoryAPI.fetchWomenCategories(_, thunkAPI);
  }
);

export const fetchMenCategories = createAsyncThunk(
  'categories/fetchMenCategories',
  async (_, thunkAPI) => {
    return await categoryAPI.fetchMenCategories(_, thunkAPI);
  }
);

export const fetchKidsCategories = createAsyncThunk(
  'categories/fetchKidsCategories',
  async (_, thunkAPI) => {
    return await categoryAPI.fetchKidsCategories(_, thunkAPI);
  }
);

// Thunks for CRUD operations - Women
export const createWomenCategory = createAsyncThunk(
  'categories/createWomenCategory',
  async (data, thunkAPI) => {
    return await categoryAPI.createWomenCategory(data, thunkAPI);
  }
);

export const updateWomenCategory = createAsyncThunk(
  'categories/updateWomenCategory',
  async ({ id, data }, thunkAPI) => {
    return await categoryAPI.updateWomenCategory({ id, data }, thunkAPI);
  }
);

export const deleteWomenCategory = createAsyncThunk(
  'categories/deleteWomenCategory',
  async (id, thunkAPI) => {
    await categoryAPI.deleteWomenCategory(id, thunkAPI);
    return id;
  }
);

// Similar for Men and Kids
export const createMenCategory = createAsyncThunk(
  'categories/createMenCategory',
  async (data, thunkAPI) => {
    return await categoryAPI.createMenCategory(data, thunkAPI);
  }
);

export const updateMenCategory = createAsyncThunk(
  'categories/updateMenCategory',
  async ({ id, data }, thunkAPI) => {
    return await categoryAPI.updateMenCategory({ id, data }, thunkAPI);
  }
);

export const deleteMenCategory = createAsyncThunk(
  'categories/deleteMenCategory',
  async (id, thunkAPI) => {
    await categoryAPI.deleteMenCategory(id, thunkAPI);
    return id;
  }
);

export const createKidsCategory = createAsyncThunk(
  'categories/createKidsCategory',
  async (data, thunkAPI) => {
    return await categoryAPI.createKidsCategory(data, thunkAPI);
  }
);

export const updateKidsCategory = createAsyncThunk(
  'categories/updateKidsCategory',
  async ({ id, data }, thunkAPI) => {
    return await categoryAPI.updateKidsCategory({ id, data }, thunkAPI);
  }
);

export const deleteKidsCategory = createAsyncThunk(
  'categories/deleteKidsCategory',
  async (id, thunkAPI) => {
    await categoryAPI.deleteKidsCategory(id, thunkAPI);
    return id;
  }
);

// For subcategories, add similar thunks if needed, but for now, focus on categories

const initialState = {
  women: [],
  men: [],
  kids: [],
  womenSubcategories: [],
  menSubcategories: [],
  kidsSubcategories: [],
  status: 'idle',
  error: null,
};

export const fetchWomenSubcategories = createAsyncThunk(
  'categories/fetchWomenSubcategories',
  async (_, thunkAPI) => {
    return await categoryAPI.fetchWomenSubcategories(_, thunkAPI);
  }
);

export const fetchMenSubcategories = createAsyncThunk(
  'categories/fetchMenSubcategories',
  async (_, thunkAPI) => {
    return await categoryAPI.fetchMenSubcategories(_, thunkAPI);
  }
);

export const fetchKidsSubcategories = createAsyncThunk(
  'categories/fetchKidsSubcategories',
  async (_, thunkAPI) => {
    return await categoryAPI.fetchKidsSubcategories(_, thunkAPI);
  }
);


const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWomenCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchWomenCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.women = action.payload;
      })
      .addCase(fetchWomenCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchMenCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMenCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.men = action.payload;
      })
      .addCase(fetchMenCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchKidsCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchKidsCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.kids = action.payload;
      })
      .addCase(fetchKidsCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Subcategories reducers
      .addCase(fetchWomenSubcategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchWomenSubcategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.womenSubcategories = action.payload;
      })
      .addCase(fetchWomenSubcategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchMenSubcategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMenSubcategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.menSubcategories = action.payload;
      })
      .addCase(fetchMenSubcategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchKidsSubcategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchKidsSubcategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.kidsSubcategories = action.payload;
      })
      .addCase(fetchKidsSubcategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default categorySlice.reducer;
