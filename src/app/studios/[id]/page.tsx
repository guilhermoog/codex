import Link from 'next/link';
import { getStudioById } from '@/lib/services/studios';

export default async function StudioProfilePage({ params }: { params: { id: string } }) {
  const studio = await getStudioById(params.id);

  return (
    <section className="space-y-6">
      <div className="card space-y-4">
        <p className="text-sm uppercase text-violet-300">{studio.studio_type}</p>
        <h1 className="text-3xl font-bold">{studio.name}</h1>
        <p className="text-slate-300">{studio.description}</p>
        <p className="text-slate-400">{studio.address}</p>
        <p className="font-semibold text-violet-300">R$ {studio.price_per_hour}/hora</p>
        <div className="flex flex-wrap gap-2">
          {studio.amenities?.map((amenity: string) => (
            <span key={amenity} className="rounded-full border border-slate-700 px-3 py-1 text-xs">
              {amenity}
            </span>
          ))}
        </div>
        <Link href={`/booking/${studio.id}`} className="btn-primary inline-flex">
          Book this studio
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <h2 className="mb-3 text-lg font-semibold">Equipment</h2>
          <ul className="space-y-2 text-sm text-slate-300">
            {studio.studio_equipment?.map((equipment: { id: string; equipment_name: string; category: string }) => (
              <li key={equipment.id}>{equipment.equipment_name} · {equipment.category}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2 className="mb-3 text-lg font-semibold">Photos</h2>
          <div className="grid grid-cols-2 gap-3">
            {studio.studio_photos?.map((photo: { id: string; image_url: string }) => (
              <img key={photo.id} src={photo.image_url} alt={studio.name} className="h-28 w-full rounded-lg object-cover" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
