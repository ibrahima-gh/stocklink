export interface User {
  id: number;
  username: string;
  password_hash: string;
  role: 'user' | 'admin';
  created_at: Date;
}

export interface Product {
  id: number;
  name: string;
  sku: string | null;
  description: string | null;
  stock: number;
  created_at: Date;
  updated_at: Date;
}

export interface Warehouse {
  id: number;
  name: string;
  address: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface Location {
  id: number;
  warehouse_id: number;
  name: string;
  description: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface Movement {
  id: number;
  product_id: number;
  warehouse_id: number | null;
  location_id: number | null;
  movement_type: 'IN' | 'OUT';
  quantity: number;
  note: string | null;
  created_at: Date;
}

