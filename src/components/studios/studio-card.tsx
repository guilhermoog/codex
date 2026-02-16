import Link from 'next/link';
import { Studio } from '@/lib/types';

export const StudioCard = ({ studio }: { studio: Studio }) => (
  <article className="card space-y-3 transition hover:border-violet-500">
    <p className="text-xs uppercase tracking-wide text-violet-300">{studio.studio_type}</p>
    <h3 className="text-lg font-semibold">{studio.name}</h3>
    <p className="text-sm text-slate-300">{studio.description}</p>
    <p className="text-sm text-slate-400">{studio.address}</p>
    <div className="flex items-center justify-between">
      <span className="text-sm font-semibold text-violet-300">R$ {studio.price_per_hour}/hora</span>
      <Link href={`/studios/${studio.id}`} className="btn-secondary">
        View details
      </Link>
    </div>
  </article>
);
