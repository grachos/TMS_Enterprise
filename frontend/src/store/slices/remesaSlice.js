import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { remesaApi } from '../../api/modules/remesa.api';

const initialState = {
  data: [],
  selectedItem: null,
  loading: false,
  error: null,
  meta: { total: 0, page: 1, limit: 20 },
};

export const fetchAll = createAsyncThunk(
  'remesas/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await remesaApi.list(params);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchById = createAsyncThunk(
  'remesas/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await remesaApi.getById(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const create = createAsyncThunk(
  'remesas/create',
  async (data, { rejectWithValue }) => {
    try {
      const response = await remesaApi.create(data);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const update = createAsyncThunk(
  'remesas/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await remesaApi.update(id, data);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const remove = createAsyncThunk(
  'remesas/remove',
  async (id, { rejectWithValue }) => {
    try {
      await remesaApi.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const remesaSlice = createSlice({
  name: 'remesas',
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

export const { clearSelectedItem, clearError } = remesaSlice.actions;
export default remesaSlice.reducer;
