'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { signupSchema } from '@/lib/validators/forms';

export const SignupForm = () => {
  const supabase = createClient();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const values = {
      name: String(formData.get('name')),
      email: String(formData.get('email')),
      password: String(formData.get('password')),
      cpf: String(formData.get('cpf')),
      role: String(formData.get('role'))
    };

    const parseResult = signupSchema.safeParse(values);
    if (!parseResult.success) {
      setError(parseResult.error.errors[0]?.message ?? 'Invalid signup data');
      setLoading(false);
      return;
    }

    const profilePhotoFile = formData.get('profilePhoto') as File | null;
    let profilePhotoPath: string | null = null;

    if (profilePhotoFile && profilePhotoFile.size > 0) {
      const filePath = `profiles/${Date.now()}-${profilePhotoFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from('profile-photos')
        .upload(filePath, profilePhotoFile, { upsert: false });

      if (uploadError) {
        setError(uploadError.message);
        setLoading(false);
        return;
      }
      profilePhotoPath = filePath;
    }

    const { data, error: authError } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          name: values.name,
          cpf: values.cpf,
          role: values.role,
          profile_photo: profilePhotoPath
        }
      }
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      const { error: profileError } = await supabase.from('users').insert({
        id: data.user.id,
        name: values.name,
        email: values.email,
        cpf: values.cpf,
        role: values.role,
        profile_photo: profilePhotoPath
      });

      if (profileError) {
        setError(profileError.message);
        setLoading(false);
        return;
      }
    }

    router.push('/dashboard');
    router.refresh();
  };

  return (
    <form className="card space-y-4" onSubmit={onSubmit}>
      <h1 className="text-2xl font-semibold">Create your SoundHub account</h1>
      <input className="input" name="name" placeholder="Full name" required />
      <input className="input" name="email" type="email" placeholder="Email" required />
      <input className="input" name="cpf" placeholder="CPF" required />
      <input className="input" name="password" type="password" placeholder="Password" required />
      <select className="input" name="role" required defaultValue="artist">
        <option value="artist">Artist</option>
        <option value="producer">Producer</option>
        <option value="studio_owner">Studio Owner</option>
      </select>
      <input className="input" type="file" name="profilePhoto" accept="image/*" />
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button disabled={loading} className="btn-primary w-full" type="submit">
        {loading ? 'Creating account...' : 'Sign up'}
      </button>
    </form>
  );
};
