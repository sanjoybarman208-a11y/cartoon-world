create table if not exists categories (
  id serial primary key,
  slug text unique not null,
  name text not null
);
insert into categories (slug, name) values
 ('bengali','Bengali Cartoons'),('hindi','Hindi Cartoons'),('english','English Cartoons'),
 ('kids-stories','Kids Stories'),('moral-stories','Moral Stories'),('funny','Funny Cartoons'),
 ('2d-3d','2D & 3D Animation') on conflict do nothing;

create table if not exists videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  category_id int references categories(id),
  language text default 'en',
  video_url text not null,
  thumbnail_url text,
  views int default 0,
  published boolean default true,
  created_at timestamptz default now()
);

alter table categories enable row level security;
alter table videos enable row level security;
create policy "public read categories" on categories for select using (true);
create policy "public read videos" on videos for select using (published = true);
