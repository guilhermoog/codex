import Link from 'next/link';
import { requireAuth } from '@/lib/auth/guards';
import { createServerSupabase } from '@/lib/supabase/server';
import { LogoutButton } from '@/components/dashboard/logout-button';

export default async function DashboardPage({ searchParams }: { searchParams: { payment_intent?: string } }) {
  const user = await requireAuth();
  const supabase = createServerSupabase();

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, studios(name)')
    .eq('user_id', user.id)
    .order('booking_date', { ascending: false });

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Hello, {profile?.name}</h1>
        <LogoutButton />
      </div>
      {searchParams.payment_intent && (
        <div className="card border-emerald-600 text-emerald-300">
          Payment intent {searchParams.payment_intent} created. Complete payment on Stripe checkout in production setup.
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-sm text-slate-400">Role</p>
          <p className="text-xl font-semibold">{profile?.role}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-400">Bookings</p>
          <p className="text-xl font-semibold">{bookings?.length ?? 0}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-400">Actions</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Link className="btn-secondary" href="/map">Explore studios</Link>
            {profile?.role === 'studio_owner' && <Link className="btn-primary" href="/owner/studios/new">Manage studio</Link>}
          </div>
        </div>
      </div>
      <div className="card">
        <h2 className="mb-3 text-xl font-semibold">Your bookings</h2>
        <ul className="space-y-2 text-sm text-slate-300">
          {bookings?.map((booking) => (
            <li key={booking.id}>
              {booking.booking_date} · {booking.start_time} - {booking.end_time} · {booking.status} · {booking.studios?.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
