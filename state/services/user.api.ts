import { api } from './api';
import { setUser } from '../slices/authSlice';
import type { User, UserRole, DeliveryMode } from './types';

// ==================== KYC TYPES ====================

export type KycSubmitPayload = {
  documentBase64: string; // Base64 encoded ID document image
  documentType: 'passport' | 'national_id' | 'drivers_license';
};

export type KycSelfiePayload = {
  selfieBase64: string; // Base64 encoded selfie image
};

export type UpgradeToSellerPayload = {
  documentBase64: string;
  selfieBase64: string;
  pickupAddress: {
    label?: string;
    street?: string;
    city?: string;
    country?: string;
    latitude: number;
    longitude: number;
  };
  categories: string[]; // Category IDs
};

export type UpgradeToCourierPayload = {
  documentBase64: string;
  selfieBase64: string;
  deliveryModes: DeliveryMode[];
  coverageZone?: {
    center: { latitude: number; longitude: number };
    radiusKm: number;
  };
};

// ==================== USER ENDPOINTS ====================

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<User, void>({
      query: () => '/users/me',
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setUser(data));
        } catch {}
      },
      providesTags: ['User'],
    }),

    // Legacy KYC submit (simple)
    submitKyc: builder.mutation<User, { documentUrl: string }>({
      query: (body) => ({
        url: '/users/kyc/submit',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),

    // Submit KYC document (ID card, passport, etc.)
    submitKycDocument: builder.mutation<{ success: boolean; documentId: string }, KycSubmitPayload>({
      query: (body) => ({
        url: '/users/kyc/document',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),

    // Submit KYC selfie for facial verification
    submitKycSelfie: builder.mutation<{ success: boolean; verified: boolean }, KycSelfiePayload>({
      query: (body) => ({
        url: '/users/kyc/selfie',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),

    // Upgrade current user to seller role
    upgradeToSeller: builder.mutation<User, UpgradeToSellerPayload>({
      query: (body) => ({
        url: '/users/upgrade/seller',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setUser(data));
        } catch {}
      },
      invalidatesTags: ['User'],
    }),

    // Upgrade current user to courier role
    upgradeToCourier: builder.mutation<User, UpgradeToCourierPayload>({
      query: (body) => ({
        url: '/users/upgrade/courier',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setUser(data));
        } catch {}
      },
      invalidatesTags: ['User'],
    }),

    // Check KYC status
    getKycStatus: builder.query<{ status: string; message?: string; verifiedAt?: string }, void>({
      query: () => '/users/kyc/status',
      providesTags: ['User'],
    }),

    updatePickupAddress: builder.mutation<User, {
      label?: string;
      street?: string;
      city?: string;
      country?: string;
      latitude: number;
      longitude: number;
    }>({
      query: (body) => ({
        url: '/users/pickup-address',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['User'],
    }),

    updateProfile: builder.mutation<User, {
      username?: string;
      email?: string;
      avatarUrl?: string;
      profile?: Record<string, unknown>;
    }>({
      query: (body) => ({
        url: '/users/profile',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['User'],
    }),

    addDevice: builder.mutation<User, { fcmToken: string }>({
      query: (body) => ({
        url: '/users/devices',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),
  }),
  overrideExisting: false,
});

// ==================== HOOKS EXPORT ====================

export const {
  useGetMeQuery,
  useLazyGetMeQuery,
  useSubmitKycMutation,
  useSubmitKycDocumentMutation,
  useSubmitKycSelfieMutation,
  useUpgradeToSellerMutation,
  useUpgradeToCourierMutation,
  useGetKycStatusQuery,
  useUpdatePickupAddressMutation,
  useUpdateProfileMutation,
  useAddDeviceMutation,
} = userApi;

