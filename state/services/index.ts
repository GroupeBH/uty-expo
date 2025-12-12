// ==================== API BASE ====================
export { api } from './api';

// ==================== TYPES ====================
export * from './types';

// ==================== AUTH ====================
export {
  authApi,
  useRegisterMutation,
  useLoginMutation,
  useRefreshTokenMutation,
  useLogoutMutation,
} from './auth.api';

// ==================== USER ====================
export {
  userApi,
  useGetMeQuery,
  useLazyGetMeQuery,
  useSubmitKycMutation,
  useUpdatePickupAddressMutation,
  useUpdateProfileMutation,
  useAddDeviceMutation,
} from './user.api';

// ==================== LISTINGS ====================
export {
  listingsApi,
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
} from './listings.api';

// ==================== SHOPS ====================
export {
  shopsApi,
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
} from './shops.api';

// ==================== CART ====================
export {
  cartApi,
  useGetCartQuery,
  useLazyGetCartQuery,
  useAddToCartMutation,
  useUpdateCartItemMutation,
  useRemoveFromCartMutation,
  useClearCartMutation,
  useGetCartTotalQuery,
} from './cart.api';

// ==================== CATEGORIES ====================
export {
  categoriesApi,
  useGetCategoriesQuery,
  useLazyGetCategoriesQuery,
  useGetCategoryQuery,
  useLazyGetCategoryQuery,
  useGetRootCategoriesQuery,
  useGetSubcategoriesQuery,
  useGetCategoryTreeQuery,
} from './categories.api';

