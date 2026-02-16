export type UserRole = 'artist' | 'studio_owner' | 'producer';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Studio {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  price_per_hour: number;
  studio_type: 'recording' | 'rehearsal' | 'production';
  amenities: string[];
  created_at: string;
  studio_photos?: { image_url: string }[];
}
