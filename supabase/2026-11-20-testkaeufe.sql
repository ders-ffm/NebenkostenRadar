-- ─────────────────────────────────────────────────────────────────────────
-- 2026-11-20-testkaeufe.sql — EINMAL im Supabase-SQL-Editor ausführen
-- (Supabase → Projekt → SQL Editor → New query → einfügen → Run).
--
-- Gehört zu: Testkauf-Filter (siehe CHANGELOG.md, 20.11.2026 und
-- src/lib/testkauf.js). Kann gefahrlos mehrfach laufen.
--
-- REIHENFOLGE: Erst dieses Skript ausführen, dann den Pull Request mergen.
-- Der Code funktioniert auch ohne die Spalte (Kauf, Protokoll und
-- Vertragsbestätigung laufen dann wie bisher), filtert aber erst danach.
-- ─────────────────────────────────────────────────────────────────────────

-- 1. Kennzeichen "Testkauf". Neue Zeilen setzt api/webhook.js
--    (Stripe-Testmodus oder 0 € bezahlt). Ohne Angabe: kein Test.
alter table public.nkr_purchases
  add column if not exists test boolean not null default false;

-- 2. Bestand: Laut Stefan waren alle Käufe VOR dem 30.11.2026 Testkäufe;
--    am 30.11.2026 kam der erste echte Kauf. Stichtag bewusst fest, damit
--    beim erneuten Ausführen kein späterer echter Kauf markiert wird.
update public.nkr_purchases
   set test = true
 where purchased_at < '2026-11-30 00:00:00+01';

-- 3. Kontrolle 1: Übersicht. Erwartet: alle Zeilen vor dem 30.11. mit
--    test = true, ab dem 30.11. nur echte Käufe mit test = false.
select test, count(*) as anzahl, min(purchased_at) as erster, max(purchased_at) as letzter
  from public.nkr_purchases
 group by test;

-- 4. Kontrolle 2: alle Käufe ab dem 30.11.2026, nur Zeitpunkt und Kennzeichen
--    (keine Namen oder E-Mail-Adressen). Mit Stripe abgleichen: Taucht hier
--    ein eigener Testkauf auf, ihn einzeln markieren:
--      update public.nkr_purchases set test = true where session_id = '<ID>';
select session_id, purchased_at, test
  from public.nkr_purchases
 where purchased_at >= '2026-11-30 00:00:00+01'
 order by purchased_at;
