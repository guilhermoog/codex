'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export const LoginForm = () => {
  const supabase = createClient();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email'));
    const password = String(formData.get('password'));

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  };

  return (
    <form className="card space-y-4" onSubmit={onSubmit}>
      <h1 className="text-2xl font-semibold">Login to SoundHub</h1>
      <input name="email" type="email" placeholder="Email" className="input" required />
      <input name="password" type="password" placeholder="Password" className="input" required />
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button disabled={loading} className="btn-primary w-full" type="submit">
        {loading ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
};
