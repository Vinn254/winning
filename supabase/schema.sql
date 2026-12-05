create table if not exists public.site_content (
    id text primary key check (id = 'main'),
    content jsonb not null,
    updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
    user_id uuid primary key references auth.users (id) on delete cascade,
    created_at timestamptz not null default now()
);

create table if not exists public.contact_enquiries (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    email text not null,
    phone text,
    service text not null,
    message text not null,
    email_status text not null default 'pending' check (email_status in ('pending', 'sent', 'failed')),
    read_at timestamptz,
    replied_at timestamptz,
    reply_subject text,
    reply_message text,
    created_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.admin_users enable row level security;
alter table public.contact_enquiries enable row level security;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
    select exists (
        select 1
        from public.admin_users
        where user_id = auth.uid()
    );
$$;

grant execute on function public.is_site_admin() to anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant select on public.admin_users to authenticated;
revoke all on public.contact_enquiries from public, anon, authenticated;
grant select on public.contact_enquiries to authenticated;
grant insert, update on public.contact_enquiries to service_role;

drop policy if exists "Public can read published site content" on public.site_content;
create policy "Public can read published site content"
    on public.site_content for select
    using (id = 'main');

drop policy if exists "Admins can insert site content" on public.site_content;
create policy "Admins can insert site content"
    on public.site_content for insert to authenticated
    with check (public.is_site_admin() and id = 'main');

drop policy if exists "Admins can update site content" on public.site_content;
create policy "Admins can update site content"
    on public.site_content for update to authenticated
    using (public.is_site_admin() and id = 'main')
    with check (public.is_site_admin() and id = 'main');

drop policy if exists "Admins can delete site content" on public.site_content;
create policy "Admins can delete site content"
    on public.site_content for delete to authenticated
    using (public.is_site_admin() and id = 'main');

drop policy if exists "Admins can read their own admin record" on public.admin_users;
create policy "Admins can read their own admin record"
    on public.admin_users for select to authenticated
    using (user_id = auth.uid());

drop policy if exists "Admins can read website enquiries" on public.contact_enquiries;
create policy "Admins can read website enquiries"
    on public.contact_enquiries for select to authenticated
    using (public.is_site_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 52428800, array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view website media" on storage.objects;
create policy "Public can view website media"
    on storage.objects for select
    using (bucket_id = 'site-media');

drop policy if exists "Admins can upload website media" on storage.objects;
create policy "Admins can upload website media"
    on storage.objects for insert to authenticated
    with check (bucket_id = 'site-media' and public.is_site_admin());

drop policy if exists "Admins can update website media" on storage.objects;
create policy "Admins can update website media"
    on storage.objects for update to authenticated
    using (bucket_id = 'site-media' and public.is_site_admin())
    with check (bucket_id = 'site-media' and public.is_site_admin());

drop policy if exists "Admins can delete website media" on storage.objects;
create policy "Admins can delete website media"
    on storage.objects for delete to authenticated
    using (bucket_id = 'site-media' and public.is_site_admin());
