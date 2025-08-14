// Product Types
export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  badge?: string;
  description?: string;
  stock?: number;
  brand?: string;
  tags?: string[];
}

// Category Types
export interface Category {
  id: number | string;
  name: string;
  icon?: React.ReactNode;
  count?: string;
  color?: string;
  hoverColor?: string;
  image?: string;
}

// Slide Types for Hero Component
export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  background: string;
  image: string;
}

// Feature Types
export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// Social Link Types
export interface SocialLink {
  icon: React.ReactNode;
  name: string;
  href: string;
}

// Footer Section Types
export interface FooterSection {
  title: string;
  links: string[];
}

// Navigation Types
export interface NavItem {
  name: string;
  href: string;
  current?: boolean;
}

// User Types
export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  role?: 'customer' | 'admin' | 'vendor';
}

// Cart Types
export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
}

// Order Types
export interface Order {
  id: string;
  userId: number;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  shippingAddress: Address;
}

// Address Types
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Review Types
export interface Review {
  id: number;
  userId: number;
  productId: number;
  rating: number;
  comment: string;
  createdAt: Date;
  userName: string;
  userAvatar?: string;
}

// Search Types
export interface SearchFilters {
  category?: string;
  priceRange?: [number, number];
  rating?: number;
  brand?: string;
  inStock?: boolean;
  sortBy?: 'price' | 'rating' | 'newest' | 'popular';
  sortOrder?: 'asc' | 'desc';
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Component Props Types
export interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
}

export interface CategoryCardProps {
  category: Category;
  onClick?: (category: Category) => void;
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

