import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

// Articles hooks
export const useArticles = (publishedOnly = false) => {
  return useQuery({
    queryKey: ['articles', publishedOnly],
    queryFn: async () => {
      let query = supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (publishedOnly) {
        query = query.eq('published', true);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (article: {
      title_fr: string;
      title_ar?: string;
      title_en?: string;
      content_fr: string;
      content_ar?: string;
      content_en?: string;
      excerpt_fr?: string;
      excerpt_ar?: string;
      excerpt_en?: string;
      image_url?: string;
      category?: string;
      published?: boolean;
    }) => {
      const { data, error } = await supabase
        .from('articles')
        .insert(article)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
    },
  });
};

export const useUpdateArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...article }: { id: string } & Partial<{
      title_fr: string;
      title_ar: string;
      title_en: string;
      content_fr: string;
      content_ar: string;
      content_en: string;
      excerpt_fr: string;
      excerpt_ar: string;
      excerpt_en: string;
      image_url: string;
      category: string;
      published: boolean;
    }>) => {
      const { data, error } = await supabase
        .from('articles')
        .update(article)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
    },
  });
};

export const useDeleteArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('articles')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
    },
  });
};

// Documents hooks
export const useDocuments = (publishedOnly = false) => {
  return useQuery({
    queryKey: ['documents', publishedOnly],
    queryFn: async () => {
      let query = supabase
        .from('documents')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (publishedOnly) {
        query = query.eq('published', true);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (doc: {
      title_fr: string;
      title_ar?: string;
      title_en?: string;
      description_fr?: string;
      description_ar?: string;
      description_en?: string;
      file_url?: string;
      category?: string;
      document_date?: string;
      published?: boolean;
    }) => {
      const { data, error } = await supabase
        .from('documents')
        .insert(doc)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
};

export const useUpdateDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...doc }: { id: string } & Partial<{
      title_fr: string;
      title_ar: string;
      title_en: string;
      description_fr: string;
      description_ar: string;
      description_en: string;
      file_url: string;
      category: string;
      document_date: string;
      published: boolean;
    }>) => {
      const { data, error } = await supabase
        .from('documents')
        .update(doc)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
};

export const useDeleteDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
};

// Bureau members hooks
export const useBureauMembers = (activeOnly = false) => {
  return useQuery({
    queryKey: ['bureau_members', activeOnly],
    queryFn: async () => {
      let query = supabase
        .from('bureau_members')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (activeOnly) {
        query = query.eq('is_active', true);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateBureauMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (member: {
      name: string;
      role_fr: string;
      role_ar?: string;
      role_en?: string;
      description_fr?: string;
      description_ar?: string;
      description_en?: string;
      photo_url?: string;
      display_order?: number;
      is_active?: boolean;
    }) => {
      const { data, error } = await supabase
        .from('bureau_members')
        .insert(member)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bureau_members'] });
    },
  });
};

export const useUpdateBureauMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...member }: { id: string } & Partial<{
      name: string;
      role_fr: string;
      role_ar: string;
      role_en: string;
      description_fr: string;
      description_ar: string;
      description_en: string;
      photo_url: string;
      display_order: number;
      is_active: boolean;
    }>) => {
      const { data, error } = await supabase
        .from('bureau_members')
        .update(member)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bureau_members'] });
    },
  });
};

export const useDeleteBureauMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('bureau_members')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bureau_members'] });
    },
  });
};

// Councilors hooks
export const useCouncilors = (activeOnly = false) => {
  return useQuery({
    queryKey: ['councilors', activeOnly],
    queryFn: async () => {
      let query = supabase
        .from('councilors')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (activeOnly) {
        query = query.eq('is_active', true);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateCouncilor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (councilor: {
      name: string;
      constituency_fr?: string;
      constituency_ar?: string;
      constituency_en?: string;
      photo_url?: string;
      display_order?: number;
      is_active?: boolean;
    }) => {
      const { data, error } = await supabase
        .from('councilors')
        .insert(councilor)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['councilors'] });
    },
  });
};

export const useUpdateCouncilor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...councilor }: { id: string } & Partial<{
      name: string;
      constituency_fr: string;
      constituency_ar: string;
      constituency_en: string;
      photo_url: string;
      display_order: number;
      is_active: boolean;
    }>) => {
      const { data, error } = await supabase
        .from('councilors')
        .update(councilor)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['councilors'] });
    },
  });
};

export const useDeleteCouncilor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('councilors')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['councilors'] });
    },
  });
};

// Commissions hooks
export const useCommissions = (activeOnly = false) => {
  return useQuery({
    queryKey: ['commissions', activeOnly],
    queryFn: async () => {
      let query = supabase
        .from('commissions')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (activeOnly) {
        query = query.eq('is_active', true);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateCommission = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (commission: {
      name_fr: string;
      name_ar?: string;
      name_en?: string;
      description_fr?: string;
      description_ar?: string;
      description_en?: string;
      president_name?: string;
      display_order?: number;
      is_active?: boolean;
    }) => {
      const { data, error } = await supabase
        .from('commissions')
        .insert(commission)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['commissions'] });
    },
  });
};

export const useUpdateCommission = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...commission }: { id: string } & Partial<{
      name_fr: string;
      name_ar: string;
      name_en: string;
      description_fr: string;
      description_ar: string;
      description_en: string;
      president_name: string;
      display_order: number;
      is_active: boolean;
    }>) => {
      const { data, error } = await supabase
        .from('commissions')
        .update(commission)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['commissions'] });
    },
  });
};

export const useDeleteCommission = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('commissions')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['commissions'] });
    },
  });
};
