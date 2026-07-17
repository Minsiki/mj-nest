create type asset_category as enum ('cash', 'savings', 'stock', 'real_estate', 'other');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  created_at timestamptz not null default now()
);

create table assets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id) on delete cascade,
  category asset_category not null,
  name text not null,
  current_value numeric not null check (current_value >= 0),
  currency text not null default 'KRW',
  notes text,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table asset_value_history (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references assets(id) on delete cascade,
  value numeric not null check (value >= 0),
  recorded_at timestamptz not null default now()
);

-- 새 auth 사용자가 생성되면 profiles 행을 자동으로 만든다.
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, split_part(new.email, '@', 1));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table profiles enable row level security;
alter table assets enable row level security;
alter table asset_value_history enable row level security;

create policy "authenticated users can read profiles"
  on profiles for select
  using (auth.role() = 'authenticated');

create policy "authenticated users can read assets"
  on assets for select
  using (auth.role() = 'authenticated');
create policy "authenticated users can insert assets"
  on assets for insert
  with check (auth.role() = 'authenticated');
create policy "authenticated users can update assets"
  on assets for update
  using (auth.role() = 'authenticated');
create policy "authenticated users can delete assets"
  on assets for delete
  using (auth.role() = 'authenticated');

create policy "authenticated users can read history"
  on asset_value_history for select
  using (auth.role() = 'authenticated');
create policy "authenticated users can insert history"
  on asset_value_history for insert
  with check (auth.role() = 'authenticated');
