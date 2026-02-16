insert into public.users (id, name, email, cpf, role, bio, location)
values
  ('11111111-1111-1111-1111-111111111111', 'Lucas Almeida', 'lucas@soundhub.dev', '11122233344', 'studio_owner', 'Owner of Aurora Records.', 'Santana, São Paulo'),
  ('22222222-2222-2222-2222-222222222222', 'Beatriz Costa', 'bia@soundhub.dev', '55566677788', 'studio_owner', 'Rehearsal specialist.', 'Casa Verde, São Paulo'),
  ('33333333-3333-3333-3333-333333333333', 'Rafa Santos', 'rafa@soundhub.dev', '99988877766', 'artist', 'Indie vocalist and guitarist.', 'Mandaqui, São Paulo')
on conflict (id) do nothing;

insert into public.studios (id, owner_id, name, description, address, latitude, longitude, price_per_hour, studio_type, amenities)
values
  ('aaaaaaa1-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'Aurora Records', 'Premium recording rooms and analog synth collection.', 'Rua Voluntários da Pátria, 3180 - Santana, São Paulo', -23.506938, -46.624731, 220.00, 'recording', '{"wifi","air_conditioning","parking","mixing_console"}'),
  ('bbbbbbb2-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 'NorthJam Rehearsal', 'Acoustically treated rehearsal rooms for bands.', 'Av. Casa Verde, 900 - Casa Verde, São Paulo', -23.504937, -46.664858, 140.00, 'rehearsal', '{"drum_kit","amplifiers","locker_room"}'),
  ('ccccccc3-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'Violet Producer Hub', 'Beatmaking and production suite with vocal booth.', 'Rua Conselheiro Moreira de Barros, 1050 - Santana, São Paulo', -23.496006, -46.620249, 180.00, 'production', '{"midi_controllers","vocal_booth","monitoring"}')
on conflict (id) do nothing;

insert into public.studio_equipment (studio_id, equipment_name, category)
values
  ('aaaaaaa1-1111-1111-1111-111111111111', 'Neumann U87', 'microphone'),
  ('aaaaaaa1-1111-1111-1111-111111111111', 'Apollo x8', 'audio_interface'),
  ('bbbbbbb2-2222-2222-2222-222222222222', 'Marshall JVM210', 'guitar_amp'),
  ('ccccccc3-3333-3333-3333-333333333333', 'Moog Subsequent 37', 'synthesizer')
on conflict do nothing;

insert into public.studio_photos (studio_id, image_url)
values
  ('aaaaaaa1-1111-1111-1111-111111111111', 'https://images.unsplash.com/photo-1461784121038-f088ca1e7714'),
  ('bbbbbbb2-2222-2222-2222-222222222222', 'https://images.unsplash.com/photo-1511379938547-c1f69419868d'),
  ('ccccccc3-3333-3333-3333-333333333333', 'https://images.unsplash.com/photo-1516280440614-37939bbacd81')
on conflict do nothing;
