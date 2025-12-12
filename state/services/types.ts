// ==================== USER TYPES ====================

export type UserRole = 'buyer' | 'seller' | 'courier' | 'admin';
export type KycStatus = 'pending' | 'verified' | 'rejected';
export type AuthProvider = 'local' | 'google' | 'facebook' | 'apple';
export type DeliveryMode = 'moto' | 'velo' | 'voiture' | 'a_pied';

export type PickupAddress = {
  type: 'Point';
  coordinates: [number, number]; // [lng, lat]
  label?: string;
  street?: string;
  city?: string;
  country?: string;
};

export type User = {
  _id: string;
  email?: string;
  username?: string;
  phone: string;
  roles: UserRole[];
  kycStatus: KycStatus;
  kycDocumentUrl?: string;
  kycVerifiedAt?: string;
  profile?: Record<string, unknown>;
  devices?: string[];
  provider: AuthProvider;
  providerId?: string;
  avatarUrl?: string;
  pickupAddress?: PickupAddress;
  createdAt: string;
  updatedAt: string;
};

// ==================== AUTH TYPES ====================

export type TokenPair = {
  accessToken: string;
  refreshToken: string;
};

export type RegisterPayload = {
  phone: string;
  password: string;
  roles?: UserRole[];
};

export type LoginPayload = {
  phone: string;
  password: string;
};

// ==================== LISTING TYPES ====================

export type ListingStatus = 'draft' | 'published' | 'moderation' | 'disabled';
export type ListingType = 'product' | 'service';

export type Listing = {
  _id: string;
  sellerId: string;
  categoryId: string;
  subCategoryId?: string;
  type: ListingType;
  shopId?: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  attributes?: Record<string, unknown>;
  mediaIds?: string[];
  status: ListingStatus;
  auctionId?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateListingPayload = {
  categoryId: string;
  subCategoryId?: string;
  type: ListingType;
  title: string;
  description: string;
  price: number;
  stock?: number;
  attributes?: Record<string, unknown>;
  mediaIds?: string[];
};

export type UpdateListingPayload = Partial<CreateListingPayload> & {
  status?: ListingStatus;
};

// ==================== SHOP TYPES ====================

export type ShopStatus = 'active' | 'suspended';

export type Shop = {
  _id: string;
  name: string;
  description?: string;
  ownerId: string;
  logoUrl?: string;
  status: ShopStatus;
  createdAt: string;
  updatedAt: string;
};

export type CreateShopPayload = {
  name: string;
  description?: string;
  logoUrl?: string;
};

export type UpdateShopPayload = Partial<CreateShopPayload> & {
  status?: ShopStatus;
};

// ==================== CART TYPES ====================

export type CartItem = {
  listingId: string;
  qty: number;
  priceSnapshot: number;
};

export type Cart = {
  _id: string;
  userId: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
};

// ==================== CATEGORY TYPES ====================

export type CategoryAttributeType = 'string' | 'number' | 'boolean' | 'enum' | 'array' | 'object';

export type CategoryAttribute = {
  key: string;
  label: string;
  type: CategoryAttributeType;
  required?: boolean;
  options?: string[];
  unit?: string;
};

export type Category = {
  _id: string;
  name: string;
  slug?: string;
  parentId?: string | null;
  level?: number;
  attributes?: CategoryAttribute[];
  createdAt: string;
  updatedAt: string;
};

// ==================== ORDER TYPES ====================

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export type Order = {
  _id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  deliveryAddress?: PickupAddress;
  createdAt: string;
  updatedAt: string;
};

