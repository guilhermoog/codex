import { StudioCard } from '@/components/studios/studio-card';
import { getStudios } from '@/lib/services/studios';

export default async function StudiosPage() {
  const studios = await getStudios();

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Studio listings</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {studios.map((studio) => (
          <StudioCard key={studio.id} studio={studio} />
        ))}
      </div>
    </section>
  );
}
