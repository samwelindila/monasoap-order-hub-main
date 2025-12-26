import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useAuth } from './useAuth';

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
  updated_at: string;
}

export function useOrders(searchQuery?: string) {
  const { isAdmin, user } = useAuth();
  
  return useQuery({
    queryKey: ['orders', isAdmin, user?.id, searchQuery],
    queryFn: async () => {
      let query = supabase.from('orders').select('*').order('created_at', { ascending: false });
      
      if (searchQuery) {
        query = query.or(`id.ilike.%${searchQuery}%,customer_name.ilike.%${searchQuery}%,product_name.ilike.%${searchQuery}%`);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data as Order[];
    },
    enabled: !!user
  });
}

export function useMyOrders(searchQuery?: string) {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['my-orders', user?.id, searchQuery],
    queryFn: async () => {
      if (!user) return [];
      
      let query = supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (searchQuery) {
        query = query.or(`id.ilike.%${searchQuery}%,product_name.ilike.%${searchQuery}%`);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data as Order[];
    },
    enabled: !!user
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  
  return useMutation({
    mutationFn: async (order: {
      product_id: string;
      product_name: string;
      quantity: number;
      total_amount: number;
      customer_name: string;
      customer_email: string;
      customer_phone?: string;
      delivery_address?: string;
    }) => {
      if (!user) throw new Error('Must be logged in to create order');
      
      const { data, error } = await supabase
        .from('orders')
        .insert({
          ...order,
          user_id: user.id,
          status: 'Pending'
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['my-orders'] });
      toast.success('Order placed successfully!');
    },
    onError: (error: Error) => {
      toast.error('Failed to place order: ' + error.message);
    }
  });
}

export function useUpdateOrder() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Order> & { id: string }) => {
      const { data, error } = await supabase
        .from('orders')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['my-orders'] });
      toast.success('Order updated');
    },
    onError: (error: Error) => {
      toast.error('Failed to update order: ' + error.message);
    }
  });
}

export function getOrdersByPeriod(orders: Order[], period: 'day' | 'week' | 'month') {
  const now = new Date();
  let startDate: Date;
  
  switch (period) {
    case 'day':
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    case 'week':
      const dayOfWeek = now.getDay();
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);
      break;
    case 'month':
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
  }
  
  return orders.filter(order => new Date(order.created_at) >= startDate);
}
