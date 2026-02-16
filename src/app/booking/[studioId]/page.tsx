import { BookingForm } from '@/components/booking/booking-form';
import { getStudioById } from '@/lib/services/studios';
import { requireAuth } from '@/lib/auth/guards';

export default async function BookingPage({ params }: { params: { studioId: string } }) {
  await requireAuth();
  const studio = await getStudioById(params.studioId);

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-3xl font-bold">Book {studio.name}</h1>
      <BookingForm studioId={studio.id} pricePerHour={studio.price_per_hour} />
    </div>
  );
}
