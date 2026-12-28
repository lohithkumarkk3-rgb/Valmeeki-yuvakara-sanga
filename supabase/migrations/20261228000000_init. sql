-- 1. Members table (linked to Supabase Auth users)
create table if not exists public.members (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now()
);

-- 2. Password reset approval queue
create table if not exists public.password_reset_requests (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  member_name text not null,
  member_email text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'completed', 'rejected')),
  requested_at timestamptz not null default now(),
  approved_at timestamptz,
  approved_by uuid references public.members(id)
);

-- 3. Completed Masika Sabe archive
create table if not exists public.completed_sabe (
  id uuid primary key default gen_random_uuid(),
  year_num int not null,
  month_num int not null check (month_num between 1 and 12),
  meeting_date date not null,
  location text not null default 'ದೇವನ ಮನೆ (Devana Mane)',
  summary_update text not null,
  created_by uuid references public.members(id),
  created_at timestamptz not null default now(),
  unique (year_num, month_num)
);

-- Enable Row Level Security (RLS)
alter table public.members enable row level security;
alter table public.password_reset_requests enable row level security;
alter table public.completed_sabe enable row level security;

-- Basic Policies (adjust as needed for your Sangha security rules)
create policy "Public read member names for login dropdown"
  on public.members for select using (true);

create policy "Users can insert own member profile on register"
  on public.members for insert with check (auth.uid() = id);

create policy "Anyone authenticated or anon can create reset request"
  on public.password_reset_requests for insert with check (true);

create policy "Read reset requests"
  on public.password_reset_requests for select using (true);

create policy "Admins can update reset requests"
  on public.password_reset_requests for update using (
    exists (
      select 1 from public.members m
      where m.id = auth.uid() and m.role = 'admin'
    )
  );

create policy "Members can view completed sabe"
  on public.completed_sabe for select using (true);

create policy "Members can log completed sabe"
  on public.completed_sabe for insert with check (auth.uid() is not null);
