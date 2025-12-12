import { api } from './api';
import type { Listing, CreateListingPayload, UpdateListingPayload } from './types';

// ==================== LISTINGS ENDPOINTS ====================

export const listingsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get single listing
    getListing: builder.query<Listing, string>({
      query: (id) => `/listings/${id}`,
      providesTags: (_res, _err, id) => [{ type: 'Listings', id }],
    }),

    // Get listings with filters
    getListings: builder.query<Listing[], {
      categoryId?: string;
      subCategoryId?: string;
      sellerId?: string;
      status?: string;
      search?: string;
      page?: number;
      limit?: number;
    }>({
      query: (params) => ({
        url: '/listings',
        params,
      }),
      providesTags: ['Listings'],
    }),

    // Get my listings (seller)
    getMyListings: builder.query<Listing[], {
      status?: string;
      page?: number;
      limit?: number;
    }>({
      query: (params) => ({
        url: '/listings/me',
        params,
      }),
      providesTags: ['Listings'],
    }),

    // Create listing
    createListing: builder.mutation<Listing, CreateListingPayload>({
      query: (body) => ({
        url: '/listings',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Listings'],
    }),

    // Update listing
    updateListing: builder.mutation<Listing, { id: string; data: UpdateListingPayload }>({
      query: ({ id, data }) => ({
        url: `/listings/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_res, _err, { id }) => [{ type: 'Listings', id }, 'Listings'],
    }),

    // Publish listing
    publishListing: builder.mutation<Listing, string>({
      query: (id) => ({
        url: `/listings/${id}/publish`,
        method: 'PATCH',
      }),
      invalidatesTags: (_res, _err, id) => [{ type: 'Listings', id }, 'Listings'],
    }),

    // Deactivate listing
    deactivateListing: builder.mutation<Listing, string>({
      query: (id) => ({
        url: `/listings/${id}/deactivate`,
        method: 'PATCH',
      }),
      invalidatesTags: (_res, _err, id) => [{ type: 'Listings', id }, 'Listings'],
    }),

    // Delete listing
    deleteListing: builder.mutation<void, string>({
      query: (id) => ({
        url: `/listings/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Listings'],
    }),

    // Search listings
    searchListings: builder.query<Listing[], {
      q: string;
      categoryId?: string;
      minPrice?: number;
      maxPrice?: number;
      page?: number;
      limit?: number;
    }>({
      query: (params) => ({
        url: '/listings/search',
        params,
      }),
      providesTags: ['Listings'],
    }),
  }),
  overrideExisting: false,
});

// ==================== HOOKS EXPORT ====================

export const {
  useGetListingQuery,
  useLazyGetListingQuery,
  useGetListingsQuery,
  useLazyGetListingsQuery,
  useGetMyListingsQuery,
  useCreateListingMutation,
  useUpdateListingMutation,
  usePublishListingMutation,
  useDeactivateListingMutation,
  useDeleteListingMutation,
  useSearchListingsQuery,
  useLazySearchListingsQuery,
} = listingsApi;

