'use client';

import { FormEvent, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

export const BookingForm = ({ studioId, pricePerHour }: { studioId: string; pricePerHour: number }) => {
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('12:00');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const totalPrice = useMemo(() => {
    const [startHour] = startTime.split(':').map(Number);
    const [endHour] = endTime.split(':').map(Number);
    return Math.max(1, endHour - startHour) * pricePerHour;
  }, [startTime, endTime, pricePerHour]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const response = await fetch('/api/stripe/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studioId,
        bookingDate: date,
        startTime,
        endTime,
        totalPrice
      })
    });

    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error ?? 'Unable to initialize payment intent');
      setLoading(false);
      return;
    }

    router.push(`/dashboard?payment_intent=${payload.paymentIntentId}`);
  };

  return (
    <form className="card space-y-4" onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold">Booking checkout</h2>
      <label className="space-y-2 text-sm">
        Date
        <input value={date} onChange={(e) => setDate(e.target.value)} className="input" required type="date" />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label className="space-y-2 text-sm">
          Start time
          <input className="input" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
        </label>
        <label className="space-y-2 text-sm">
          End time
          <input className="input" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
        </label>
      </div>
      <p className="text-sm text-slate-300">Estimated total: R$ {totalPrice.toFixed(2)}</p>
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button className="btn-primary w-full" disabled={loading}>
        {loading ? 'Processing...' : 'Continue to payment'}
      </button>
    </form>
  );
};
