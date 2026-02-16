'use client';

import mapboxgl from 'mapbox-gl';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Studio } from '@/lib/types';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

export const StudiosMap = ({ studios }: { studios: Studio[] }) => {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapRef.current || studios.length === 0) return;

    const map = new mapboxgl.Map({
      container: mapRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-46.6333, -23.5505],
      zoom: 11
    });

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        map.flyTo({
          center: [position.coords.longitude, position.coords.latitude],
          zoom: 13
        });
      });
    }

    studios.forEach((studio) => {
      const popupNode = document.createElement('div');
      popupNode.innerHTML = `<div style="color:#fff"><strong>${studio.name}</strong><p>R$ ${studio.price_per_hour}/h</p><a href="/studios/${studio.id}">Ver perfil</a></div>`;

      new mapboxgl.Marker({ color: '#7C3AED' })
        .setLngLat([studio.longitude, studio.latitude])
        .setPopup(new mapboxgl.Popup({ offset: 16 }).setDOMContent(popupNode))
        .addTo(map);
    });

    return () => map.remove();
  }, [studios]);

  return (
    <div className="space-y-4">
      <div ref={mapRef} className="h-[560px] w-full rounded-xl border border-slate-800" />
      <div className="grid gap-3 md:grid-cols-3">
        {studios.slice(0, 3).map((studio) => (
          <Link key={studio.id} href={`/studios/${studio.id}`} className="card hover:border-violet-500">
            <p className="font-semibold">{studio.name}</p>
            <p className="text-sm text-slate-400">{studio.address}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};
