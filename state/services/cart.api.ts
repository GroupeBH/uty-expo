import { api } from './api';
import type { Cart } from './types';

// ==================== CART ENDPOINTS ====================

export const cartApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get cart
    getCart: builder.query<Cart, void>({
      query: () => '/cart',
      providesTags: ['Cart'],
    }),

    // Add item to cart
    addToCart: builder.mutation<Cart, { listingId: string; qty: number }>({
      query: (body) => ({
        url: '/cart/items',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Cart'],
    }),

    // Update cart item quantity
    updateCartItem: builder.mutation<Cart, { listingId: string; qty: number }>({
      query: ({ listingId, qty }) => ({
        url: `/cart/items/${listingId}`,
        method: 'PATCH',
        body: { qty },
      }),
      invalidatesTags: ['Cart'],
    }),

    // Remove item from cart
    removeFromCart: builder.mutation<Cart, string>({
      query: (listingId) => ({
        url: `/cart/items/${listingId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Cart'],
    }),

    // Clear cart
    clearCart: builder.mutation<Cart, void>({
      query: () => ({
        url: '/cart/clear',
        method: 'DELETE',
      }),
      invalidatesTags: ['Cart'],
    }),

    // Get cart total
    getCartTotal: builder.query<{
      subtotal: number;
      deliveryFee: number;
      total: number;
      itemCount: number;
    }, void>({
      query: () => '/cart/total',
      providesTags: ['Cart'],
    }),
  }),
  overrideExisting: false,
});

// ==================== HOOKS EXPORT ====================

export const {
  useGetCartQuery,
  useLazyGetCartQuery,
  useAddToCartMutation,
  useUpdateCartItemMutation,
  useRemoveFromCartMutation,
  useClearCartMutation,
  useGetCartTotalQuery,
} = cartApi;

