export type Category =
  | 'Grains'
  | 'Dairy'
  | 'Bakery'
  | 'Fruits'
  | 'Vegetables'
  | 'Meat'
  | 'Pantry'
  | 'Beverages';

export interface CartItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  quantity: number;
  discount: number; // percentage 0-100
}

export interface CatalogProduct {
  name: string;
  category: Category;
  price: number;
}

export interface Recommendation {
  name: string;
  category: Category;
  price: number;
  reason: string;
}
