import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface SocialLinks {
  instagram: string;
  whatsapp: string;
  tiktok: string;
}

export interface Announcement {
  id: string;
  title: string | null;
  video_url: string;
  is_active: boolean;
  created_at: string;
}

export function useSocialLinks() {
  return useQuery({
    queryKey: ['social-links'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('settings')
        .select('value')
        .eq('key', 'social_links')
        .maybeSingle();
      
      if (error) throw error;
      if (data?.value && typeof data.value === 'object' && !Array.isArray(data.value)) {
        const val = data.value as Record<string, unknown>;
        return {
          instagram: (val.instagram as string) || '',
          whatsapp: (val.whatsapp as string) || '',
          tiktok: (val.tiktok as string) || ''
        } as SocialLinks;
      }
      return { instagram: '', whatsapp: '', tiktok: '' };
    }
  });
}

export function useUpdateSocialLinks() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (links: SocialLinks) => {
      const { data: existing } = await supabase
        .from('settings')
        .select('id')
        .eq('key', 'social_links')
        .maybeSingle();
      
      const jsonValue = JSON.parse(JSON.stringify(links));
      
      if (existing) {
        const { error } = await supabase
          .from('settings')
          .update({ value: jsonValue })
          .eq('key', 'social_links');
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('settings')
          .insert([{ key: 'social_links', value: jsonValue }]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-links'] });
      toast.success('Social links saved!');
    },
    onError: (error: Error) => {
      toast.error('Failed to save social links: ' + error.message);
    }
  });
}

export function useAnnouncements() {
  return useQuery({
    queryKey: ['announcements'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Announcement[];
    }
  });
}

export function useAllAnnouncements() {
  return useQuery({
    queryKey: ['all-announcements'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Announcement[];
    }
  });
}

export function useAddAnnouncement() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (announcement: { title?: string; video_url: string }) => {
      const { data, error } = await supabase
        .from('announcements')
        .insert(announcement)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      queryClient.invalidateQueries({ queryKey: ['all-announcements'] });
      toast.success('Announcement added!');
    },
    onError: (error: Error) => {
      toast.error('Failed to add announcement: ' + error.message);
    }
  });
}

export function useDeleteAnnouncement() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('announcements').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      queryClient.invalidateQueries({ queryKey: ['all-announcements'] });
      toast.success('Announcement deleted!');
    },
    onError: (error: Error) => {
      toast.error('Failed to delete announcement: ' + error.message);
    }
  });
}

export async function uploadVideo(file: File): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}.${fileExt}`;
  const filePath = `videos/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('media')
    .upload(filePath, file);

  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from('media').getPublicUrl(filePath);
  return data.publicUrl;
}
