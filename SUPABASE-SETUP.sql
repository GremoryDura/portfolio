-- GREMORY PORTFOLIO: run this entire file in Supabase > SQL Editor > New query.
create extension if not exists pgcrypto;
create table if not exists public.projects (
 id uuid primary key default gen_random_uuid(), title text not null, category text not null default 'other',
 game text default 'Personal', description text default '', image_url text, sort_order integer not null default 0,
 created_at timestamptz not null default now()
);
create table if not exists public.site_settings (
 id integer primary key check (id=1), tagline text default '3D Artist · Modeler · Sculptor',
 bio text default 'I\'m Gremory — a Roblox 3D Artist, Modeler and Sculptor focused on creating detailed assets and memorable experiences.',
 about_text text default 'My work spans weapon and character modeling, clothing, sculpting, texturing and visual effects.',
 guns_url text default 'https://guns.lol/', discord_url text default 'https://discord.com/', roblox_url text default 'https://www.roblox.com/',
 discord_username text default 'gremoryys', commission_status text not null default 'open' check (commission_status in ('open','closed')),
 background_url text
);
insert into public.site_settings (id) values (1) on conflict (id) do nothing;
alter table public.projects enable row level security;
alter table public.site_settings enable row level security;
drop policy if exists "Public can view projects" on public.projects;
create policy "Public can view projects" on public.projects for select to anon, authenticated using (true);
drop policy if exists "Authenticated admins manage projects" on public.projects;
create policy "Authenticated admins manage projects" on public.projects for all to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);
drop policy if exists "Public can view site settings" on public.site_settings;
create policy "Public can view site settings" on public.site_settings for select to anon, authenticated using (true);
drop policy if exists "Authenticated admins manage site settings" on public.site_settings;
create policy "Authenticated admins manage site settings" on public.site_settings for all to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio-assets','portfolio-assets',true,15728640,array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public=true, file_size_limit=15728640, allowed_mime_types=array['image/jpeg','image/png','image/webp','image/gif'];
drop policy if exists "Public can view portfolio assets" on storage.objects;
create policy "Public can view portfolio assets" on storage.objects for select to anon, authenticated using (bucket_id='portfolio-assets');
drop policy if exists "Authenticated admins upload portfolio assets" on storage.objects;
create policy "Authenticated admins upload portfolio assets" on storage.objects for insert to authenticated with check (bucket_id='portfolio-assets' and auth.uid() is not null);
drop policy if exists "Authenticated admins update portfolio assets" on storage.objects;
create policy "Authenticated admins update portfolio assets" on storage.objects for update to authenticated using (bucket_id='portfolio-assets' and auth.uid() is not null) with check (bucket_id='portfolio-assets' and auth.uid() is not null);
drop policy if exists "Authenticated admins delete portfolio assets" on storage.objects;
create policy "Authenticated admins delete portfolio assets" on storage.objects for delete to authenticated using (bucket_id='portfolio-assets' and auth.uid() is not null);
-- Optional: seed the existing sample cards so they can be edited in the dashboard.
insert into public.projects (title,category,game,description,sort_order) values
 ('Poseidon Trident','weapons','Ragnarok Gods vs Mortals','',1),
 ('Rengoku Nichirin','weapons','Personal','',2),
 ('BigMomSkin','characters','Anime Squadron','',3),
 ('Haori Texture','clothing','Personal','',4),
 ('Character Sculpt','sculpts','Personal','',5),
 ('Slash Effect','other','Game VFX','',6)
on conflict do nothing;
