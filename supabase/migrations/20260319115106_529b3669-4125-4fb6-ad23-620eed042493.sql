
-- Create app_role enum
create type public.app_role as enum ('admin', 'user');

-- Create user_roles table
create table public.user_roles (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade not null,
    role app_role not null,
    unique (user_id, role)
);

alter table public.user_roles enable row level security;

-- Security definer function for role checking
create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  )
$$;

-- RLS for user_roles
create policy "Admins can view roles"
on public.user_roles
for select
to authenticated
using (public.has_role(auth.uid(), 'admin') or user_id = auth.uid());

-- Create portfolio_videos table
create table public.portfolio_videos (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text,
    category text not null default 'video',
    tag text not null default 'Video',
    storage_path text not null,
    thumbnail_path text,
    file_size bigint,
    mime_type text,
    created_at timestamptz default now(),
    updated_at timestamptz default now(),
    uploaded_by uuid references auth.users(id) on delete set null
);

alter table public.portfolio_videos enable row level security;

create policy "Anyone can view videos"
on public.portfolio_videos for select to anon, authenticated using (true);

create policy "Admins can insert videos"
on public.portfolio_videos for insert to authenticated
with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update videos"
on public.portfolio_videos for update to authenticated
using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete videos"
on public.portfolio_videos for delete to authenticated
using (public.has_role(auth.uid(), 'admin'));

-- Storage bucket for videos (2GB limit)
insert into storage.buckets (id, name, public, file_size_limit)
values ('portfolio-videos', 'portfolio-videos', true, 2147483648);

create policy "Public video read"
on storage.objects for select to anon, authenticated
using (bucket_id = 'portfolio-videos');

create policy "Admin video upload"
on storage.objects for insert to authenticated
with check (bucket_id = 'portfolio-videos' and public.has_role(auth.uid(), 'admin'));

create policy "Admin video delete"
on storage.objects for delete to authenticated
using (bucket_id = 'portfolio-videos' and public.has_role(auth.uid(), 'admin'));
