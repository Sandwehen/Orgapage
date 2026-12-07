-- Einmal im Supabase SQL-Editor ausführen (SQL Editor → New query → einfügen → Run).
-- Legt die Tabelle für deine Einstellungen an und sorgt dafür, dass nur du deine Daten siehst.

create table if not exists public.prefs (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.prefs enable row level security;

drop policy if exists "nur eigene Daten" on public.prefs;
create policy "nur eigene Daten" on public.prefs
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Angemeldete Nutzer dürfen ihre eigene Zeile lesen und schreiben (die Regel oben begrenzt auf die eigene).
grant select, insert, update, delete on public.prefs to authenticated;
-- Ohne Anmeldung nur lesen, wegen der Regel oben aber ohne Ergebnis. Das nutzt der Wachhalte-Auftrag.
grant select on public.prefs to anon;
