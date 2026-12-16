-- ============================================================================
-- KrishiMitra AI — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- Run this SQL inside your Supabase Dashboard -> SQL Editor.
-- ============================================================================

create extension if not exists "pgcrypto";

-- Helper trigger function for updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- 1. Farmer Profiles (1:1 with auth.users)
create table if not exists public.farmer_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Farmer',
  email text,
  phone text,
  state text not null default 'Madhya Pradesh',
  district text not null default 'Indore',
  village text default '',
  preferred_language text not null default 'en' check (preferred_language in ('en', 'hi')),
  total_land_acres numeric(10, 2) not null default 0,
  primary_soil_type text default 'Black (Regur)',
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger set_farmer_profiles_updated_at
  before update on public.farmer_profiles
  for each row execute function public.set_updated_at();

-- Automatically create farmer_profiles row when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.farmer_profiles (
    id,
    full_name,
    email,
    phone,
    state,
    district,
    village,
    total_land_acres
  )
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'Farmer'),
    new.email,
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->>'state', 'Madhya Pradesh'),
    coalesce(new.raw_user_meta_data->>'district', 'Indore'),
    coalesce(new.raw_user_meta_data->>'village', ''),
    coalesce(nullif(new.raw_user_meta_data->>'total_land_acres', '')::numeric, 0)
  )
  on conflict (id) do nothing;

  insert into public.notifications (user_id, title, message, category, severity, action_url)
  values (
    new.id,
    'Welcome to KrishiMitra AI',
    'Add your farm plots and active crops under My Farm to unlock personalized weather & irrigation advisories.',
    'system',
    'info',
    '/my-farm'
  );

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Farms / Plots (supports multiple fields per farmer)
create table if not exists public.farms (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  state text not null,
  district text not null,
  village text default '',
  area_acres numeric(10, 2) not null default 1.0,
  soil_type text not null default 'Alluvial',
  soil_ph numeric(4, 2) default 6.8,
  nitrogen numeric(8, 2),
  phosphorus numeric(8, 2),
  potassium numeric(8, 2),
  irrigation_type text not null default 'Tube Well',
  latitude numeric(9, 6),
  longitude numeric(9, 6),
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_farms_user_id on public.farms(user_id);
create trigger set_farms_updated_at
  before update on public.farms
  for each row execute function public.set_updated_at();

-- 3. Crops (active & historical crops per plot)
create table if not exists public.crops (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  farm_id uuid references public.farms(id) on delete set null,
  crop_name text not null,
  variety text default '',
  season text not null check (season in ('Kharif', 'Rabi', 'Zaid')),
  sowing_date date,
  expected_harvest_date date,
  actual_harvest_date date,
  area_acres numeric(10, 2) not null default 1.0,
  status text not null default 'active' check (status in ('planned', 'active', 'harvested')),
  health_status text not null default 'good' check (health_status in ('good', 'watch', 'attention')),
  notes text default '',
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_crops_user_id on public.crops(user_id);
create trigger set_crops_updated_at
  before update on public.crops
  for each row execute function public.set_updated_at();

-- 4. Disease Scans (AI vision diagnosis history)
create table if not exists public.disease_scans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  farm_id uuid references public.farms(id) on delete set null,
  crop_name text not null default 'Unknown Crop',
  image_preview text,
  identified_disease text not null,
  is_uncertain boolean not null default false,
  confidence_score numeric(5, 2),
  symptoms jsonb not null default '[]'::jsonb,
  preventive_measures jsonb not null default '[]'::jsonb,
  treatment_guidance jsonb not null default '[]'::jsonb,
  safety_warnings jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_disease_scans_user_id on public.disease_scans(user_id);

-- 5. AI Conversations & Messages
create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Agriculture Consultation',
  language text not null default 'en',
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_ai_conversations_user_id on public.ai_conversations(user_id);
create trigger set_ai_conversations_updated_at
  before update on public.ai_conversations
  for each row execute function public.set_updated_at();

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_ai_messages_conv_id on public.ai_messages(conversation_id);

-- 6. Saved Recommendations (Crop, Fertilizer, Irrigation)
create table if not exists public.saved_recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  farm_id uuid references public.farms(id) on delete set null,
  recommendation_type text not null check (recommendation_type in ('crop', 'fertilizer', 'irrigation')),
  title text not null,
  input_payload jsonb not null default '{}'::jsonb,
  result_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_saved_recommendations_user_id on public.saved_recommendations(user_id);

-- 7. Farming Activity Records
create table if not exists public.farming_activities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  farm_id uuid references public.farms(id) on delete set null,
  crop_id uuid references public.crops(id) on delete set null,
  activity_type text not null default 'inspection',
  title text not null,
  activity_date date not null default current_date,
  notes text default '',
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_farming_activities_user_id on public.farming_activities(user_id);

-- 8. Farming Expenses & Harvest Income
create table if not exists public.farming_expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  farm_id uuid references public.farms(id) on delete set null,
  crop_id uuid references public.crops(id) on delete set null,
  transaction_type text not null default 'expense' check (transaction_type in ('expense', 'income')),
  category text not null,
  description text not null,
  amount_inr numeric(12, 2) not null check (amount_inr >= 0),
  expense_date date not null default current_date,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_farming_expenses_user_id on public.farming_expenses(user_id);

-- 9. Notifications & Weather/Crop Alerts
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  message text not null,
  category text not null default 'system',
  severity text not null default 'info' check (severity in ('info', 'warning', 'critical')),
  is_read boolean not null default false,
  action_url text default '/dashboard',
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_notifications_user_id on public.notifications(user_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES — STRICT PRIVATE ACCESS
-- ============================================================================

alter table public.farmer_profiles enable row level security;
alter table public.farms enable row level security;
alter table public.crops enable row level security;
alter table public.disease_scans enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
alter table public.saved_recommendations enable row level security;
alter table public.farming_activities enable row level security;
alter table public.farming_expenses enable row level security;
alter table public.notifications enable row level security;

-- farmer_profiles policies (primary key id = auth.uid())
create policy "Users can view own profile"
  on public.farmer_profiles for select using (auth.uid() = id);
create policy "Users can insert own profile"
  on public.farmer_profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile"
  on public.farmer_profiles for update using (auth.uid() = id);

-- Standard user_id policies for all private tables
create policy "Users manage own farms"
  on public.farms for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own crops"
  on public.crops for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own disease scans"
  on public.disease_scans for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own AI conversations"
  on public.ai_conversations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own AI messages"
  on public.ai_messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own saved recommendations"
  on public.saved_recommendations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own farming activities"
  on public.farming_activities for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own farming expenses"
  on public.farming_expenses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own notifications"
  on public.notifications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
