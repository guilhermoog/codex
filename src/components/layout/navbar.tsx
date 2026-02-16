import Link from 'next/link';

export const Navbar = () => {
  return (
    <header className="border-b border-slate-800 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-violet-400">
          SoundHub
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/map">Map</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/login" className="btn-secondary">
            Login
          </Link>
          <Link href="/signup" className="btn-primary">
            Join now
          </Link>
        </nav>
      </div>
    </header>
  );
};
