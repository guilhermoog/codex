import { createServerSupabase } from '@/lib/supabase/server';

export const getStudios = async (studioType?: string) => {
  const supabase = createServerSupabase();
  let query = supabase
    .from('studios')
    .select('*, studio_photos(image_url)')
    .order('created_at', { ascending: false });

  if (studioType && studioType !== 'all') {
    query = query.eq('studio_type', studioType);
  }

  const { data, error } = await query;
  if (error) throw error;

  return data;
};

export const getStudioById = async (id: string) => {
  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from('studios')
    .select('*, studio_photos(*), studio_equipment(*)')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
};
