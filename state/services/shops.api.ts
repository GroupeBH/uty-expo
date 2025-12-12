import { api } from './api';
import type { Shop, CreateShopPayload, UpdateShopPayload, Listing } from './types';

// ==================== SHOPS ENDPOINTS ====================

export const shopsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Create shop
    createShop: builder.mutation<Shop, CreateShopPayload>({
      query: (body) => ({
        url: '/shops',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Shops'],
    }),

    // Get my shops
    getMyShops: builder.query<Shop[], void>({
      query: () => '/shops/me',
      providesTags: ['Shops'],
    }),

    // Get public shops
    getPublicShops: builder.query<Shop[], {
      page?: number;
      limit?: number;
      search?: string;
    }>({
      query: (params) => ({
        url: '/shops',
        params,
      }),
      providesTags: ['Shops'],
    }),

    // Get single shop
    getShop: builder.query<Shop, string>({
      query: (id) => `/shops/${id}`,
      providesTags: (_res, _err, id) => [{ type: 'Shops', id }],
    }),

    // Update shop
    updateShop: builder.mutation<Shop, { id: string; data: UpdateShopPayload }>({
      query: ({ id, data }) => ({
        url: `/shops/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_res, _err, { id }) => [{ type: 'Shops', id }, 'Shops'],
    }),

    // Get shop listings
    getShopListings: builder.query<Listing[], {
      shopId: string;
      status?: string;
      page?: number;
      limit?: number;
    }>({
      query: ({ shopId, ...params }) => ({
        url: `/shops/${shopId}/listings`,
        params,
      }),
      providesTags: ['Listings', 'Shops'],
    }),

    // Get shop stats
    getShopStats: builder.query<{
      totalListings: number;
      activeListings: number;
      totalOrders: number;
      totalRevenue: number;
    }, string>({
      query: (shopId) => `/shops/${shopId}/stats`,
      providesTags: (_res, _err, id) => [{ type: 'Shops', id }],
    }),
  }),
  overrideExisting: false,
});

// ==================== HOOKS EXPORT ====================

export const {
  useCreateShopMutation,
  useGetMyShopsQuery,
  useLazyGetMyShopsQuery,
  useGetPublicShopsQuery,
  useLazyGetPublicShopsQuery,
  useGetShopQuery,
  useLazyGetShopQuery,
  useUpdateShopMutation,
  useGetShopListingsQuery,
  useGetShopStatsQuery,
} = shopsApi;

