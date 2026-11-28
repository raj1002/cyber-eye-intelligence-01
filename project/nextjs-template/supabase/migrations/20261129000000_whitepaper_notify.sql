-- P2.3: "Notify me" sign-ups for whitepapers marked Coming soon (WP-04 first).
-- Written only by the site's Server Action with the service-role key. RLS is on with
-- no policies, so the anon key can neither read nor write this table.
create table if not exists public.whitepaper_notify (
  id            bigint generated always as identity primary key,
  email         text        not null check (char_length(email) <= 254),
  paper_code    text        not null check (paper_code ~ '^WP-[0-9]{2}$'),
  consent_text  text        not null,                -- the notice shown next to the field
  ip_hash       text,                                -- SHA-256 of IP + paper code, for abuse checks
  user_agent    text,
  created_at    timestamptz not null default now(),
  notified_at   timestamptz,                         -- set once the paper is sent
  unique (email, paper_code)
);

alter table public.whitepaper_notify enable row level security;

comment on table public.whitepaper_notify is
  'Whitepaper "Notify me" sign-ups. Email used only to announce that paper; delete rows once notified_at is set.';
