export type ProductStatus = 'pending' | 'purchased';
export type ProductCategory = 'basic' | 'treats';

export type GroceryItem = {
  id: string;
  name: string;
  quantity: number;
  category: ProductCategory;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
};

export type GroceryItemInput = {
  name: string;
  quantity: number;
  category: ProductCategory;
};

export type FilterValue = 'all' | ProductStatus;
