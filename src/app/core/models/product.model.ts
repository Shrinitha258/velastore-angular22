export interface Product {
  id: number;
  name: string;
  category: 'Clothing' | 'Bags' | 'Accessories';
  price: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  description: string;
  featured?: boolean;
}
export interface CartItem {
  product: Product;
  quantity: number;
}
export interface Order {
  id: string;
  date: string;
  total: number;
  items: CartItem[];
}
