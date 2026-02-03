import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface HeroSlide {
  id: string;
  image_url: string;
  title_fr: string;
  title_ar: string | null;
  title_en: string | null;
  subtitle_fr: string | null;
  subtitle_ar: string | null;
  subtitle_en: string | null;
  display_order: number;
  is_active: boolean;
}

export const useHeroSlides = () => {
  return useQuery({
    queryKey: ['hero_slides_public'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('hero_slides')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });
      
      if (error) throw error;
      return data as HeroSlide[];
    },
  });
};
