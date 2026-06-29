import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { manifiestoApi } from '../../api/modules/manifiesto.api';

const initialState = {
  data: [],
  selectedItem: null,
  loading: false,
  error: null,
  meta: { total: 0, page: 1, limit: 20 },
};

export const fetchAll = createAsyncThunk(
  'manifiestos/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await manifiestoApi.list(params);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchById = createAsyncThunk(
  'manifiestos/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await manifiestoApi.getById(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const create = createAsyncThunk(
  'manifiestos/create',
  async (data, { rejectWithValue }) => {
    try {
      const response = await manifiestoApi.create(data);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const update = createAsyncThunk(
  'manifiestos/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await manifiestoApi.update(id, data);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const remove = createAsyncThunk(
  'manifiestos/remove',
  async (id, { rejectWithValue }) => {
    try {
      await manifiestoApi.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const manifiestoSlice = createSlice({
  name: 'manifiestos',
  initialState,
  reducers: {
    clearSelectedItem: (state) => {
      state.selectedItem = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAll.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAll.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.meta = action.payload.meta;
      })
      .addCase(fetchAll.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedItem = action.payload.data;
      })
      .addCase(fetchById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(create.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(create.fulfilled, (state, action) => {
        state.loading = false;
        state.data.unshift(action.payload.data);
      })
      .addCase(create.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(update.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(update.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.data.findIndex((item) => item.id === action.payload.data.id);
        if (index !== -1) state.data[index] = action.payload.data;
        state.selectedItem = action.payload.data;
      })
      .addCase(update.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(remove.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(remove.fulfilled, (state, action) => {
        state.loading = false;
        state.data = state.data.filter((item) => item.id !== action.payload);
      })
      .addCase(remove.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedItem, clearError } = manifiestoSlice.actions;
export default manifiestoSlice.reducer;
