import { StudiosMap } from '@/components/map/studios-map';
import { StudioCard } from '@/components/studios/studio-card';
import { getStudios } from '@/lib/services/studios';

interface MapPageProps {
  searchParams: { type?: string };
}

export default async function MapPage({ searchParams }: MapPageProps) {
  const studios = await getStudios(searchParams.type);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold">Map Explorer</h1>
        <a href="/map?type=all" className="btn-secondary text-xs">All</a>
        <a href="/map?type=recording" className="btn-secondary text-xs">Recording</a>
        <a href="/map?type=rehearsal" className="btn-secondary text-xs">Rehearsal</a>
        <a href="/map?type=production" className="btn-secondary text-xs">Production</a>
      </div>
      <StudiosMap studios={studios} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {studios.map((studio) => (
          <StudioCard key={studio.id} studio={studio} />
        ))}
      </div>
    </div>
  );
}
