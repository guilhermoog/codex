import Link from 'next/link';

export default function LandingPage() {
  return (
    <section className="space-y-12">
      <div className="grid gap-8 rounded-2xl border border-slate-800 bg-gradient-to-r from-violet-950/20 to-slate-900 p-8 md:grid-cols-2 md:p-12">
        <div className="space-y-6">
          <p className="inline-block rounded-full border border-violet-400/50 px-3 py-1 text-xs uppercase tracking-wide text-violet-300">
            São Paulo (Zona Norte) MVP
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Discover, book and network with the best music studios on SoundHub.
          </h1>
          <p className="text-slate-300">
            Airbnb + LinkedIn for independent artists, bands, producers, and studio owners.
          </p>
          <div className="flex gap-3">
            <Link href="/map" className="btn-primary">
              Explore map
            </Link>
            <Link href="/signup" className="btn-secondary">
              Create account
            </Link>
          </div>
        </div>
        <div className="card">
          <h2 className="mb-4 text-xl font-semibold">Why SoundHub?</h2>
          <ul className="space-y-2 text-slate-300">
            <li>• Realtime availability + instant bookings</li>
            <li>• Secure Stripe payments</li>
            <li>• Verified profiles for studios and producers</li>
            <li>• Scalable architecture for global expansion</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
