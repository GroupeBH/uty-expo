import AsyncStorage from '@react-native-async-storage/async-storage';
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { RootState } from '@/state/store';
import type { UserRole } from '../services/types';

const STORAGE_KEY = 'uty_app_state';

export type AppState = {
  hasSeenWelcome: boolean;
  activeRole: UserRole | null;
  isInitialized: boolean;
};

const initialState: AppState = {
  hasSeenWelcome: false,
  activeRole: null,
  isInitialized: false,
};

// Async thunk to load app state from AsyncStorage
export const loadAppState = createAsyncThunk('app/loadState', async () => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as Partial<AppState>;
    }
  } catch (error) {
    console.error('Failed to load app state:', error);
  }
  return null;
});

// Async thunk to persist app state
export const persistAppState = createAsyncThunk(
  'app/persistState',
  async (state: Partial<AppState>) => {
    try {
      const current = await AsyncStorage.getItem(STORAGE_KEY);
      const merged = { ...(current ? JSON.parse(current) : {}), ...state };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      return merged;
    } catch (error) {
      console.error('Failed to persist app state:', error);
      throw error;
    }
  }
);

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setHasSeenWelcome(state, action: PayloadAction<boolean>) {
      state.hasSeenWelcome = action.payload;
    },
    setActiveRole(state, action: PayloadAction<UserRole | null>) {
      state.activeRole = action.payload;
    },
    resetAppState(state) {
      state.hasSeenWelcome = false;
      state.activeRole = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadAppState.fulfilled, (state, action) => {
        if (action.payload) {
          state.hasSeenWelcome = action.payload.hasSeenWelcome ?? false;
          state.activeRole = action.payload.activeRole ?? null;
        }
        state.isInitialized = true;
      })
      .addCase(loadAppState.rejected, (state) => {
        state.isInitialized = true;
      })
      .addCase(persistAppState.fulfilled, (state, action) => {
        if (action.payload.hasSeenWelcome !== undefined) {
          state.hasSeenWelcome = action.payload.hasSeenWelcome;
        }
        if (action.payload.activeRole !== undefined) {
          state.activeRole = action.payload.activeRole;
        }
      });
  },
});

export const { setHasSeenWelcome, setActiveRole, resetAppState } = appSlice.actions;

// Selectors
export const selectHasSeenWelcome = (state: RootState) => state.app.hasSeenWelcome;
export const selectActiveRole = (state: RootState) => state.app.activeRole;
export const selectIsAppInitialized = (state: RootState) => state.app.isInitialized;

export default appSlice.reducer;

