export interface Product {
  id: string;
  name: string;
  code: string;
  category: string;
  images: string[];
  dimensions: {
    height: number;
    width: number;
    depth: number;
    unit: string;
  };
  materials: string[];
  weight: number;
  loadCapacity: number;
  availableColors: string[];
  price: number;
  availability: 'in-stock' | 'low-stock' | 'out-of-stock';
  stock: number;
  careInstructions: string[];
  description: string;
  features: string[];
}

export interface FilterState {
  category: string;
  materials: string[];
  priceRange: [number, number];
  minHeight: number;
  maxHeight: number;
  minWidth: number;
  maxWidth: number;
  availability: string;
  searchTerm: string;
}

export type Category = {
  id: string;
  name: string;
  count: number;
};