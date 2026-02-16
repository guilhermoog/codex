'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

interface StudioEditorFormProps {
  ownerId: string;
  studio?: {
    id: string;
    name: string;
    description: string;
    address: string;
    latitude: number;
    longitude: number;
    price_per_hour: number;
    studio_type: string;
    amenities: string[];
  };
}

export const StudioEditorForm = ({ ownerId, studio }: StudioEditorFormProps) => {
  const supabase = createClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      owner_id: ownerId,
      name: String(formData.get('name')),
      description: String(formData.get('description')),
      address: String(formData.get('address')),
      latitude: Number(formData.get('latitude')),
      longitude: Number(formData.get('longitude')),
      price_per_hour: Number(formData.get('price_per_hour')),
      studio_type: String(formData.get('studio_type')),
      amenities: String(formData.get('amenities')).split(',').map((item) => item.trim())
    };

    const result = studio
      ? await supabase.from('studios').update(payload).eq('id', studio.id)
      : await supabase.from('studios').insert(payload);

    if (result.error) {
      setError(result.error.message);
      setLoading(false);
      return;
    }

    const equipmentName = String(formData.get('equipment_name') || '');
    if (equipmentName && studio?.id) {
      await supabase.from('studio_equipment').insert({
        studio_id: studio.id,
        equipment_name: equipmentName,
        category: String(formData.get('equipment_category'))
      });
    }

    const photo = formData.get('studio_photo') as File | null;
    if (photo && photo.size > 0 && studio?.id) {
      const photoPath = `studios/${studio.id}/${Date.now()}-${photo.name}`;
      const upload = await supabase.storage.from('studio-photos').upload(photoPath, photo);
      if (!upload.error) {
        await supabase.from('studio_photos').insert({ studio_id: studio.id, image_url: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/studio-photos/${photoPath}` });
      }
    }

    router.push('/dashboard');
    router.refresh();
  };

  return (
    <form className="card space-y-4" onSubmit={onSubmit}>
      <input className="input" name="name" defaultValue={studio?.name} placeholder="Studio name" required />
      <textarea className="input min-h-24" name="description" defaultValue={studio?.description} placeholder="Description" required />
      <input className="input" name="address" defaultValue={studio?.address} placeholder="Address" required />
      <div className="grid grid-cols-2 gap-3">
        <input className="input" name="latitude" defaultValue={studio?.latitude} type="number" step="0.000001" placeholder="Latitude" required />
        <input className="input" name="longitude" defaultValue={studio?.longitude} type="number" step="0.000001" placeholder="Longitude" required />
      </div>
      <input className="input" name="price_per_hour" defaultValue={studio?.price_per_hour} type="number" placeholder="Price per hour" required />
      <select className="input" name="studio_type" defaultValue={studio?.studio_type || 'recording'}>
        <option value="recording">Recording</option>
        <option value="rehearsal">Rehearsal</option>
        <option value="production">Production</option>
      </select>
      <input className="input" name="amenities" defaultValue={studio?.amenities?.join(', ')} placeholder="Amenities comma-separated" />
      <div className="grid grid-cols-2 gap-3">
        <input className="input" name="equipment_name" placeholder="Equipment name" />
        <input className="input" name="equipment_category" placeholder="Equipment category" />
      </div>
      <input className="input" name="studio_photo" type="file" accept="image/*" />
      <div className="rounded-lg border border-slate-800 p-3 text-sm text-slate-300">
        Calendar availability (MVP): slots are available unless existing booking overlaps.
      </div>
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button className="btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save studio'}</button>
    </form>
  );
};
