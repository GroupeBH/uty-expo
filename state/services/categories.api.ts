import { api } from './api';
import type { Category } from './types';

// ==================== CATEGORIES ENDPOINTS ====================

export const categoriesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get all categories
    getCategories: builder.query<Category[], {
      parentId?: string | null;
      level?: number;
    } | void>({
      query: (params) => ({
        url: '/categories',
        params: params || {},
      }),
      providesTags: ['Categories'],
    }),

    // Get single category
    getCategory: builder.query<Category, string>({
      query: (id) => `/categories/${id}`,
      providesTags: (_res, _err, id) => [{ type: 'Categories', id }],
    }),

    // Get root categories (level 0)
    getRootCategories: builder.query<Category[], void>({
      query: () => '/categories?level=0',
      providesTags: ['Categories'],
    }),

    // Get subcategories
    getSubcategories: builder.query<Category[], string>({
      query: (parentId) => `/categories?parentId=${parentId}`,
      providesTags: ['Categories'],
    }),

    // Get category tree
    getCategoryTree: builder.query<(Category & { children?: Category[] })[], void>({
      query: () => '/categories/tree',
      providesTags: ['Categories'],
    }),
  }),
  overrideExisting: false,
});

// ==================== HOOKS EXPORT ====================

export const {
  useGetCategoriesQuery,
  useLazyGetCategoriesQuery,
  useGetCategoryQuery,
  useLazyGetCategoryQuery,
  useGetRootCategoriesQuery,
  useGetSubcategoriesQuery,
  useGetCategoryTreeQuery,
} = categoriesApi;

