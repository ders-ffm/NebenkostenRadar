// ─────────────────────────────────────────────────────────────────────────
// testkauf.js — NEU 20.11.2026
//
// Erkennt Testkäufe, damit sie nicht als echte Käufe zählen.
//
// Anlass: Bis 20.11.2026 waren alle Zeilen in nkr_purchases Testkäufe von
// Stefan (zuletzt über einen 100-%-Gutschein im Live-Modus). Die
// Monatsauswertung hat sie als echte Käufe gezählt, und die Mindestfallzahl
// für den Pressetext (30) wäre mit Testdaten erreichbar gewesen. Das wäre
// eine irreführende Angabe (UWG). Zusätzlich gingen Rabatt-Mails und
// Bewertungsbitten an Testkäufe.
//
// Regel: Ein Kauf ist ein Test, wenn
//   (a) die Stripe-Session aus dem Testmodus stammt (livemode === false), oder
//   (b) der tatsächlich bezahlte Betrag 0 ist (100-%-Gutschein).
// Folge von (b): Ein echter Kunde mit 100-%-Gutschein (z. B. für Presse oder
// Partner) zählt ebenfalls nicht als Kauf. Das ist gewollt: Er hat nichts
// bezahlt.
//
// Gespeichert wird das Ergebnis in nkr_purchases.test (siehe
// supabase/2026-11-20-testkaeufe.sql). Die Skripte filtern mit
// TEST_FILTER. Fehlt die Spalte noch (SQL nicht ausgeführt), laufen
// Webhook und Skripte wie bisher weiter, nur ohne Filter.
// ─────────────────────────────────────────────────────────────────────────

export function istTestkauf(session) {
  if (!session) return false;
  if (session.livemode === false) return true;
  const roh = session.amount_total;
  if (roh === null || roh === undefined || roh === "") return false;
  const betrag = Number(roh);
  return Number.isFinite(betrag) && betrag === 0;
}

// PostgREST-Filter: nur echte Käufe. "is.false" schließt NULL aus; die
// Spalte hat deshalb "not null default false".
export const TEST_FILTER = "&test=is.false";

// Erkennt die Fehlermeldung von Supabase/PostgREST, wenn die Spalte "test"
// (noch) nicht existiert: PGRST204 beim Schreiben, 42703 beim Filtern.
export function testSpalteFehlt(fehlertext) {
  const t = String(fehlertext || "");
  return /\btest\b/.test(t) && /PGRST204|42703|column/i.test(t);
}
