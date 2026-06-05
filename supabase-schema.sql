-- The Samaritan — Policy Voice database schema
-- Form page: policy-voice.html (https://deepufinix.github.io/DNDAAMJUNTA/policy-voice.html)
-- Run in Supabase: SQL Editor → New query → paste → Run

create table if not exists public.policy_proposals (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  policy_area text not null,
  proposed_change text not null,
  reason text not null,
  submitter_name text,
  email text,
  phone text,
  state_ut text,
  consent boolean not null default false,
  user_agent text,
  status text not null default 'new',
  highlighted boolean not null default false,
  highlighted_at timestamptz
);

-- If table already exists, run only these lines:
-- alter table public.policy_proposals add column if not exists highlighted boolean not null default false;
-- alter table public.policy_proposals add column if not exists highlighted_at timestamptz;

comment on table public.policy_proposals is 'Aam Junta policy change proposals from The Samaritan website';

create index if not exists policy_proposals_created_at_idx
  on public.policy_proposals (created_at desc);

create index if not exists policy_proposals_policy_area_idx
  on public.policy_proposals (policy_area);

alter table public.policy_proposals enable row level security;

-- Allow anonymous visitors to INSERT only (website form)
create policy "anon_insert_policy_proposals"
  on public.policy_proposals
  for insert
  to anon
  with check (
    consent = true
    and char_length(proposed_change) >= 20
    and char_length(reason) >= 20
  );

-- Public can read only proposals marked highlighted (for website display)
drop policy if exists "no_public_select" on public.policy_proposals;
create policy "anon_read_highlighted"
  on public.policy_proposals
  for select
  to anon
  using (highlighted = true);

-- Authenticated admins (your Supabase login) can read all rows
create policy "authenticated_select_all"
  on public.policy_proposals
  for select
  to authenticated
  using (true);

create policy "authenticated_update_status"
  on public.policy_proposals
  for update
  to authenticated
  using (true)
  with check (true);
