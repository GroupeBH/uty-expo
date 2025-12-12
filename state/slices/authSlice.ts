import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';

import type { RootState } from '@/state/store';
import type { User } from '../services/types';

// Empty array constant to avoid creating new references
const EMPTY_ROLES: User['roles'] = [];

export type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
};

export type AuthPayload = {
  accessToken: string;
  refreshToken: string;
};

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<AuthPayload>) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
    },
    setAccessToken(state, action: PayloadAction<string | null>) {
      state.accessToken = action.payload;
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    logout(state) {
      state.accessToken = null;
      state.refreshToken = null;
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setCredentials, setAccessToken, setUser, logout } = authSlice.actions;

// Selectors
export const selectAccessToken = (state: RootState) => state.auth.accessToken;
export const selectRefreshToken = (state: RootState) => state.auth.refreshToken;
export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;

// Memoized selector to avoid returning new array reference
export const selectUserRoles = createSelector(
  [selectUser],
  (user) => user?.roles ?? EMPTY_ROLES
);

export const selectIsSeller = createSelector(
  [selectUserRoles],
  (roles) => roles.includes('seller')
);

export const selectIsCourier = createSelector(
  [selectUserRoles],
  (roles) => roles.includes('courier')
);

export const selectIsKycVerified = createSelector(
  [selectUser],
  (user) => user?.kycStatus === 'verified'
);

export default authSlice.reducer;
