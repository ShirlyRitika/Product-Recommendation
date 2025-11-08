export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

export const products: Product[] = [
  { id: 1, name: "iPhone 13", price: 699, category: "phone" },
  { id: 2, name: "Samsung Galaxy A54", price: 449, category: "phone" },
  { id: 3, name: "MacBook Air M2", price: 1099, category: "laptop" },
  { id: 4, name: "Dell Inspiron 15", price: 620, category: "laptop" },
  { id: 5, name: "Google Pixel 7", price: 499, category: "phone" },
];
