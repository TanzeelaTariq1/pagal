export type Role = 'user' | 'admin';
export type AgeGroup = 'Under 3s' | '3-5' | '6-9' | '9-12';
export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'JazzCash' | 'Easypaisa' | 'Cash on Delivery';

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: Role;
  createdAt: any; 
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageURL: string;
  stock: number;
  ageGroup: AgeGroup | string;
  isFeatured: boolean;
  rating?: number;
  createdAt: any;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userPhoto: string;
  rating: number;
  comment: string;
  createdAt: any;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  phone: string;
  email?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
    imageURL: string;
  }[];
  totalAmount: number;
  shippingFee?: number;
  status: OrderStatus | string;
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod | string;
  message?: string;
  createdAt: any;
  updatedAt: any;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: 'create' | 'update' | 'delete' | 'list' | 'get' | 'write';
  path: string | null;
  authInfo: {
    userId: string;
    email: string;
    emailVerified: boolean;
    isAnonymous: boolean;
    providerInfo: { providerId: string; displayName: string; email: string; }[];
  }
}
