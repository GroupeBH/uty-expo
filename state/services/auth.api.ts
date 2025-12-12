import { api } from './api';
import { deleteRefreshToken, saveRefreshToken } from './auth-storage';
import { logout, setCredentials } from '../slices/authSlice';
import type { TokenPair, LoginPayload, RegisterPayload } from './types';

// ==================== AUTH ENDPOINTS ====================

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<TokenPair, RegisterPayload>({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCredentials({ accessToken: data.accessToken, refreshToken: data.refreshToken }));
          await saveRefreshToken(data.refreshToken);
        } catch {}
      },
      invalidatesTags: ['Auth'],
    }),

    login: builder.mutation<TokenPair, LoginPayload>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCredentials({ accessToken: data.accessToken, refreshToken: data.refreshToken }));
          await saveRefreshToken(data.refreshToken);
        } catch {}
      },
      invalidatesTags: ['Auth'],
    }),

    refreshToken: builder.mutation<TokenPair, { refreshToken: string }>({
      query: (body) => ({
        url: '/auth/refresh',
        method: 'POST',
        body,
      }),
    }),

    logout: builder.mutation<void, void>({
      queryFn: async (_arg, apiCtx) => {
        apiCtx.dispatch(logout());
        await deleteRefreshToken();
        return { data: undefined };
      },
      invalidatesTags: ['Auth', 'User', 'Cart'],
    }),
  }),
  overrideExisting: false,
});

// ==================== HOOKS EXPORT ====================

export const {
  useRegisterMutation,
  useLoginMutation,
  useRefreshTokenMutation,
  useLogoutMutation,
} = authApi;

