
export enum Category {
  MEN = 'Homme',
  WOMEN = 'Femme',
  KIDS = 'Enfant'
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: Category;
  description: string;
  images: string[];
  sizes: number[];
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
  createdAt: string;
}

export interface CartItem extends Product {
  selectedSize: number;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}
