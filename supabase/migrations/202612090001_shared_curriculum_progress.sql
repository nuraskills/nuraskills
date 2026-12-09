-- NuraSkills shared curriculum and cross-device learning progress
-- Apply with Supabase SQL editor or Supabase CLI after connecting the project.

create extension if not exists pgcrypto;

create type public.curriculum_node_type as enum (
  'offering','topic','subtopic','lesson','concept','exercise','assessment','project'
);
create type public.learning_status as enum (
  'not_started','in_progress','completed','needs_revision'
);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  role text not null default 'student' check (role in ('student','instructor','admin')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.curriculum_offerings (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  category text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.curriculum_nodes (
  id uuid primary key default gen_random_uuid(),
  offering_id uuid not null references public.curriculum_offerings(id) on delete cascade,
  parent_id uuid references public.curriculum_nodes(id) on delete cascade,
  node_type public.curriculum_node_type not null,
  source_key text not null unique,
  slug text not null,
  title text not null,
  summary text not null default '',
  content jsonb not null default '{}'::jsonb,
  learning_objectives jsonb not null default '[]'::jsonb,
  prerequisites jsonb not null default '[]'::jsonb,
  estimated_minutes integer check (estimated_minutes is null or estimated_minutes > 0),
  difficulty text,
  sort_order integer not null default 0,
  is_required boolean not null default true,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (offering_id, parent_id, slug)
);

create index curriculum_nodes_offering_parent_idx
  on public.curriculum_nodes(offering_id, parent_id, sort_order);
create index curriculum_nodes_type_idx on public.curriculum_nodes(node_type);
create index curriculum_nodes_content_gin_idx on public.curriculum_nodes using gin(content);

create table public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  target_role text,
  level text,
  estimated_minutes integer,
  outcomes jsonb not null default '[]'::jsonb,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.learning_path_items (
  id uuid primary key default gen_random_uuid(),
  learning_path_id uuid not null references public.learning_paths(id) on delete cascade,
  curriculum_node_id uuid not null references public.curriculum_nodes(id) on delete cascade,
  parent_item_id uuid references public.learning_path_items(id) on delete cascade,
  sequence integer not null,
  is_required boolean not null default true,
  rationale text not null default '',
  unique (learning_path_id, curriculum_node_id),
  unique (learning_path_id, sequence)
);
create index learning_path_items_path_sequence_idx
  on public.learning_path_items(learning_path_id, sequence);

create table public.learning_path_enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  learning_path_id uuid not null references public.learning_paths(id) on delete cascade,
  status public.learning_status not null default 'in_progress',
  current_item_id uuid references public.learning_path_items(id) on delete set null,
  started_at timestamptz not null default timezone('utc', now()),
  completed_at timestamptz,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, learning_path_id)
);
create index learning_path_enrollments_user_idx
  on public.learning_path_enrollments(user_id, updated_at desc);

-- One canonical record per student and curriculum node. Roadmaps and Learning
-- Paths both read/write this table, so completion is automatically shared.
create table public.user_learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  curriculum_node_id uuid not null references public.curriculum_nodes(id) on delete cascade,
  status public.learning_status not null default 'not_started',
  progress_percent smallint not null default 0 check (progress_percent between 0 and 100),
  time_spent_seconds integer not null default 0 check (time_spent_seconds >= 0),
  score numeric(6,2),
  attempts integer not null default 0 check (attempts >= 0),
  started_at timestamptz,
  completed_at timestamptz,
  last_activity_at timestamptz not null default timezone('utc', now()),
  reflection text,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, curriculum_node_id),
  check ((status <> 'completed') or progress_percent = 100)
);
create index user_learning_progress_user_idx
  on public.user_learning_progress(user_id, updated_at desc);
create index user_learning_progress_node_idx
  on public.user_learning_progress(curriculum_node_id);

create table public.learning_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  curriculum_node_id uuid not null references public.curriculum_nodes(id) on delete cascade,
  attempt_type text not null check (attempt_type in ('exercise','quiz','assessment','project')),
  status text not null default 'submitted' check (status in ('started','submitted','passed','failed','reviewed')),
  score numeric(6,2),
  max_score numeric(6,2),
  response jsonb not null default '{}'::jsonb,
  feedback jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default timezone('utc', now()),
  submitted_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);
create index learning_attempts_user_node_idx
  on public.learning_attempts(user_id, curriculum_node_id, created_at desc);

create table public.learning_activity_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  curriculum_node_id uuid references public.curriculum_nodes(id) on delete set null,
  event_type text not null,
  metadata jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default timezone('utc', now())
);
create index learning_activity_user_time_idx
  on public.learning_activity_events(user_id, occurred_at desc);

create trigger user_profiles_updated_at before update on public.user_profiles
  for each row execute function public.set_updated_at();
create trigger curriculum_offerings_updated_at before update on public.curriculum_offerings
  for each row execute function public.set_updated_at();
create trigger curriculum_nodes_updated_at before update on public.curriculum_nodes
  for each row execute function public.set_updated_at();
create trigger learning_paths_updated_at before update on public.learning_paths
  for each row execute function public.set_updated_at();
create trigger learning_path_enrollments_updated_at before update on public.learning_path_enrollments
  for each row execute function public.set_updated_at();
create trigger user_learning_progress_updated_at before update on public.user_learning_progress
  for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.user_profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'full_name'),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.user_profiles enable row level security;
alter table public.curriculum_offerings enable row level security;
alter table public.curriculum_nodes enable row level security;
alter table public.learning_paths enable row level security;
alter table public.learning_path_items enable row level security;
alter table public.learning_path_enrollments enable row level security;
alter table public.user_learning_progress enable row level security;
alter table public.learning_attempts enable row level security;
alter table public.learning_activity_events enable row level security;

create policy "Users can read their own profile"
  on public.user_profiles for select to authenticated using (auth.uid() = id);
create policy "Users can update their own profile"
  on public.user_profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "Published offerings are readable"
  on public.curriculum_offerings for select to anon, authenticated using (is_published);
create policy "Published curriculum is readable"
  on public.curriculum_nodes for select to anon, authenticated using (
    is_published and exists (
      select 1 from public.curriculum_offerings o
      where o.id = offering_id and o.is_published
    )
  );
create policy "Published learning paths are readable"
  on public.learning_paths for select to anon, authenticated using (is_published);
create policy "Published path items are readable"
  on public.learning_path_items for select to anon, authenticated using (
    exists (select 1 from public.learning_paths p where p.id = learning_path_id and p.is_published)
  );

create policy "Users manage their own enrollments"
  on public.learning_path_enrollments for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own progress"
  on public.user_learning_progress for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own attempts"
  on public.learning_attempts for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users read their own activity"
  on public.learning_activity_events for select to authenticated using (auth.uid() = user_id);
create policy "Users add their own activity"
  on public.learning_activity_events for insert to authenticated with check (auth.uid() = user_id);

-- The browser client must use only the Supabase publishable/anon key.
-- Never expose a service_role key in this repository or Vite environment.
