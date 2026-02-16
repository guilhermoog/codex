'use server';

import { redirect } from 'next/navigation';
import { createServerSupabase } from '@/lib/supabase/server';

export const logout = async () => {
  const supabase = createServerSupabase();
  await supabase.auth.signOut();
  redirect('/login');
};
