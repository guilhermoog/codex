import { redirect } from 'next/navigation';
import { createServerSupabase } from '@/lib/supabase/server';

export const requireAuth = async () => {
  const supabase = createServerSupabase();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return user;
};

export const requireRole = async (role: 'studio_owner' | 'artist' | 'producer') => {
  const user = await requireAuth();
  const supabase = createServerSupabase();

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== role) {
    redirect('/dashboard');
  }

  return user;
};
