import { BaseQueryFn, FetchArgs, FetchBaseQueryError, createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { logout, setCredentials } from '../slices/authSlice';
import type { RootState } from '../store';
import { deleteRefreshToken, getRefreshToken, saveRefreshToken } from './auth-storage';
import type { TokenPair } from './types';

// ==================== API CONFIG ====================

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state.auth.accessToken;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshToken = await getRefreshToken();

    if (!refreshToken) {
      api.dispatch(logout());
      await deleteRefreshToken();
      return result;
    }

    const refreshResult = await baseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
        body: { refreshToken },
      },
      api,
      extraOptions,
    );

    if (refreshResult.data) {
      const data = refreshResult.data as TokenPair;
      api.dispatch(setCredentials({ accessToken: data.accessToken, refreshToken: data.refreshToken }));
      await saveRefreshToken(data.refreshToken);
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logout());
      await deleteRefreshToken();
    }
  }

  return result;
};

// ==================== BASE API ====================

export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Auth', 'User', 'Listings', 'Shops', 'Cart', 'Categories', 'Orders'],
  endpoints: () => ({}),
});

// Re-export types
export * from './types';

