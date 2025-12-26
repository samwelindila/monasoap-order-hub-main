export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  created_at?: string;
}

export interface Order {
  id: string;
  user_id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  total_amount: number;
  status: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  delivery_address: string | null;
  created_at: string;
  updated_at?: string;
}

export interface Profile {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  address: string | null;
  created_at: string;
}

export type OrderStatus = 'Pending' | 'On Delivery' | 'Completed' | 'Cancelled';
