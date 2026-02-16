create extension if not exists "uuid-ossp";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text unique not null,
  profile_photo text,
  cpf text unique not null,
  role text not null check (role in ('artist', 'studio_owner', 'producer')),
  bio text,
  location text,
  created_at timestamptz default now()
);

create table if not exists public.studios (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text not null,
  address text not null,
  latitude numeric(10, 7) not null,
  longitude numeric(10, 7) not null,
  price_per_hour numeric(10,2) not null,
  studio_type text not null check (studio_type in ('recording', 'rehearsal', 'production')),
  amenities text[] default '{}',
  created_at timestamptz default now()
);

create table if not exists public.studio_equipment (
  id uuid primary key default uuid_generate_v4(),
  studio_id uuid not null references public.studios(id) on delete cascade,
  equipment_name text not null,
  category text not null,
  photo_url text
);

create table if not exists public.studio_photos (
  id uuid primary key default uuid_generate_v4(),
  studio_id uuid not null references public.studios(id) on delete cascade,
  image_url text not null
);

create table if not exists public.bookings (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  studio_id uuid not null references public.studios(id) on delete cascade,
  booking_date date not null,
  start_time time not null,
  end_time time not null,
  total_price numeric(10,2) not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  payment_intent_id text unique,
  created_at timestamptz default now()
);

create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  studio_id uuid not null references public.studios(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  sender_id uuid not null references public.users(id) on delete cascade,
  receiver_id uuid not null references public.users(id) on delete cascade,
  message text not null,
  timestamp timestamptz default now()
);

create index if not exists idx_studios_geo on public.studios(latitude, longitude);
create index if not exists idx_bookings_user_date on public.bookings(user_id, booking_date);
create index if not exists idx_messages_users on public.messages(sender_id, receiver_id, timestamp desc);

alter table public.users enable row level security;
alter table public.studios enable row level security;
alter table public.studio_equipment enable row level security;
alter table public.studio_photos enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.messages enable row level security;

create policy "public read studios" on public.studios for select using (true);
create policy "owners manage studios" on public.studios for all using (auth.uid() = owner_id);
create policy "public read studio_equipment" on public.studio_equipment for select using (true);
create policy "owners manage studio_equipment" on public.studio_equipment for all using (
  exists (select 1 from public.studios s where s.id = studio_id and s.owner_id = auth.uid())
);
create policy "public read studio_photos" on public.studio_photos for select using (true);
create policy "owners manage studio_photos" on public.studio_photos for all using (
  exists (select 1 from public.studios s where s.id = studio_id and s.owner_id = auth.uid())
);
create policy "users read own profile" on public.users for select using (auth.uid() = id);
create policy "users insert own profile" on public.users for insert with check (auth.uid() = id);
create policy "users update own profile" on public.users for update using (auth.uid() = id);
create policy "users read own bookings" on public.bookings for select using (auth.uid() = user_id);
create policy "users insert own bookings" on public.bookings for insert with check (auth.uid() = user_id);
create policy "users update own bookings" on public.bookings for update using (auth.uid() = user_id);
create policy "public read reviews" on public.reviews for select using (true);
create policy "users manage own reviews" on public.reviews for all using (auth.uid() = user_id);
create policy "users read own messages" on public.messages for select using (auth.uid() = sender_id or auth.uid() = receiver_id);
create policy "users write own messages" on public.messages for insert with check (auth.uid() = sender_id);

insert into storage.buckets (id, name, public) values ('profile-photos', 'profile-photos', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('studio-photos', 'studio-photos', true) on conflict (id) do nothing;
