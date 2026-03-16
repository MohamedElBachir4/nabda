-- Nabda Database Schema
-- Paste this into Supabase SQL Editor (https://supabase.com/dashboard/project/_/editor)

-- User profiles (extends auth.users)
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  lmp_date date not null,
  edd date not null,
  current_week int not null default 1,
  is_first_pregnancy boolean default true,
  previous_pregnancies int default 0,
  weight numeric,
  height numeric,
  medical_conditions text[] default '{}',
  onboarding_completed boolean default false,
  created_at timestamptz default now()
);

-- Journal entries
create table if not exists journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  date timestamptz default now(),
  week int not null,
  text text not null,
  mood text check (mood in ('happy','sad','tired','anxious','loved')),
  image_url text,
  voice_url text,
  created_at timestamptz default now()
);

-- Baby letters (messages to baby)
create table if not exists baby_letters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  date timestamptz default now(),
  week int not null,
  message text not null,
  image_url text,
  voice_url text,
  created_at timestamptz default now()
);

-- Appointments
create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  type text check (type in ('visit','test','medication','vaccine')),
  date timestamptz not null,
  description text,
  completed boolean default false,
  created_at timestamptz default now()
);

-- Medical measurements
create table if not exists measurements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  type text check (type in ('blood_pressure','blood_sugar','weight')),
  date timestamptz default now(),
  value_1 numeric,  -- systolic / fasting sugar / weight
  value_2 numeric,  -- diastolic / postprandial sugar / null
  unit text,
  week int,
  created_at timestamptz default now()
);
-- Nursing sessions
create table if not exists nursing_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  started_at timestamptz not null,
  duration_minutes int not null,
  side text check (side in ('left','right','both')),
  created_at timestamptz default now()
);

-- Wellness Favorites (Baby Names)
create table if not exists wellness_favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  item_id text not null,
  item_type text not null, -- e.g., 'baby_name'
  created_at timestamptz default now(),
  unique(user_id, item_id, item_type)
);

-- Baby care logs (checks for diapers, bath, etc.)
create table if not exists baby_care_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  type text check (type in ('diaper','bath','sleep','other')),
  note text,
  occurred_at timestamptz default now(),
  created_at timestamptz default now()
);

-- Enable RLS
alter table profiles enable row level security;
alter table journal_entries enable row level security;
alter table baby_letters enable row level security;
alter table appointments enable row level security;
alter table measurements enable row level security;
alter table nursing_sessions enable row level security;
alter table wellness_favorites enable row level security;
alter table baby_care_logs enable row level security;

-- RLS Policies
create policy "Users can only access their own profile" on profiles for all using (auth.uid() = id);
create policy "Users can only access their own journal" on journal_entries for all using (auth.uid() = user_id);
create policy "Users can only access their own baby letters" on baby_letters for all using (auth.uid() = user_id);
create policy "Users can only access their own appointments" on appointments for all using (auth.uid() = user_id);
create policy "Users can only access their own measurements" on measurements for all using (auth.uid() = user_id);
create policy "Users can only access their own nursing sessions" on nursing_sessions for all using (auth.uid() = user_id);
create policy "Users can only access their own wellness favorites" on wellness_favorites for all using (auth.uid() = user_id);
create policy "Users can only access their own baby care logs" on baby_care_logs for all using (auth.uid() = user_id);

-- Profile Trigger (Auto-create profile on signup)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, lmp_date, edd, current_week)
  values (new.id, current_date, current_date + interval '280 days', 1);
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
