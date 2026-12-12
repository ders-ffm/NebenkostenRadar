// ─────────────────────────────────────────────────────────────────────────
// business.js — Projektspezifische Geschäftskonfiguration (NebenkostenRadar)
//
// Im Unterschied zu theme.js ist diese Datei NICHT wiederverwendbar für ein
// anderes Projekt — hier stehen Preise, Zahlungslink und die fachlichen
// Vergleichswerte für die Nebenkosten-Prüfung.
//
// WICHTIG — Richtwerte-Pflege:
// Quelle: Deutscher Mieterbund, Betriebskostenspiegel Abrechnungsjahr 2024,
// veröffentlicht 18.12.2025 (aktuellste verfügbare Ausgabe, Stand 08/2026).
// https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/
// Diese Datei wird vom geplanten Skript scripts/richtwerte-monitor.mjs auf
// Aktualität geprüft (Benachrichtigung bei neuer DMB-Ausgabe, kein
// automatisches Überschreiben — siehe Skript-Kommentar dort).
// ─────────────────────────────────────────────────────────────────────────
export const BUSINESS = {
  // WICHTIG: Ein Stripe Payment Link ist fest an EINEN Preis gebunden — er lässt
  // sich nicht per URL-Parameter umschalten. Für die zwei Preisstufen braucht es
  // zwei separate Payment Links im Stripe-Dashboard (Produkte → Payment Link
  // erstellen), jeweils mit "Gutscheincodes zulassen" aktiviert (siehe Task
  // "Gutschein-Code-Funktion").
  // 11.08.2026 — Neue Live-Payment-Links zu den aktuellen Beträgen (9,99 €/
  // 12,99 €) angelegt und hier eingetragen. Auslöser: Stefan hatte versehentlich
  // den test-kauf-Branch-Stand (STRIPE_LINK_VOLL zeigte auf einen Stripe-
  // TESTMODUS-Link) auf main hochgeladen — echte Kunden wären beim Kauf von
  // "Auswertung + Brief" auf einer Test-Checkout-Seite gelandet, keine echte
  // Zahlung. Beide Links unten sind jetzt live geprüft (keine "test_"-URL).
  // Zugehöriger Live-Webhook-Endpunkt in Stripe: https://nebenkostenradar.com/api/webhook
  // (checkout.session.completed) — Signing Secret muss mit STRIPE_WEBHOOK_SECRET
  // in Vercel übereinstimmen, sonst schlägt die Rabatt-Mail-Protokollierung fehl.
  // NICHT MEHR VERKAUFT seit 18.10.2026 (Stefans Entscheidung: nur noch
  // das Paket mit Brief, keine Auswahl). Bleibt nur stehen, damit
  // Altkäufe korrekt zugeordnet und ausgewertet werden (webhook.js,
  // get-report.js, monatsauswertung.mjs). Den Payment Link in Stripe
  // deaktivieren.
  STRIPE_LINK_AUSWERTUNG: "https://buy.stripe.com/aFadR99SP26h3os0MzgUM03",
  STRIPE_LINK_VOLL: "https://buy.stripe.com/9B63cv0ifbGR8IMfHtgUM04",
  // Zwei Preisstufen (siehe Projekt-Entscheidung 08/2026):
  //   Stufe 1: nur Auswertung als 1-seitiges PDF
  //   Stufe 2: Auswertung + Musterbrief als 2-seitiges PDF
  PREIS_AUSWERTUNG: 9.99, // nur noch für Altkäufe, siehe oben
  // Der einzige Preis seit 18.10.2026:
  PREIS_VOLL: 12.99,
  RICHTWERTE_JAHR: "2024 (veröffentlicht 12/2025)",
  RICHTWERTE_QUELLE:
    "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/",
  // Alle Werte in €/m²/Monat, mit dem offiziellen DMB-Betriebskostenspiegel
  // abgeglichen (Stand 08/2026). Sub-Splits (Versicherung) sind interne
  // Schätzverhältnisse, da DMB hierzu keine Aufschlüsselung veröffentlicht —
  // Summe bewusst auf 100% gesetzt.
  // ── § 35a EStG, Steuerermäßigung ────────────────────────────────────────
  // AN EINER STELLE, ergänzt 13.09.2026. Vorher standen 20 %, 4.000 € und
  // 1.200 € verstreut im PDF-Baustein und in Fließtexten. Ändert der
  // Gesetzgeber einen Wert, müsste man sie einzeln suchen, und eine übersehene
  // Stelle würde dem Kunden eine falsche Zahl nennen.
  //
  // ÜBERWACHT VON scripts/steuerrecht-monitor.mjs: Das Skript liest § 35a EStG
  // monatlich bei gesetze-im-internet.de und meldet per GitHub-Issue, wenn die
  // Werte dort von diesen hier abweichen. Es überschreibt bewusst NICHTS
  // automatisch, aus demselben Grund wie beim Richtwerte-Monitor: Zahlen, mit
  // denen Kunden gegenüber Finanzamt oder Vermieter auftreten, brauchen eine
  // menschliche Freigabe.
  //
  // Wortlaut geprüft am 13.09.2026:
  //   Abs. 2: "um 20 Prozent, höchstens 4 000 Euro"              (Dienstleistungen)
  //   Abs. 3: "um 20 Prozent ..., höchstens jedoch um 1 200 Euro" (Handwerker)
  STEUER_35A: {
    SATZ: 0.20,
    HOECHST_DIENSTLEISTUNG: 4000,
    HOECHST_HANDWERKER: 1200,
    QUELLE: "https://www.gesetze-im-internet.de/estg/__35a.html",
    GEPRUEFT_AM: "2026-09-13",
  },

  RICHTWERTE: {
    gesamt: 2.67,
    heizung_warmwasser: 1.32,
    heizung_max: 2.18,
    wasser_abwasser: 0.29,
    grundsteuer: 0.18,
    muell: 0.16,
    hausmeister: 0.21, // DMB-Wert "separat abgerechnet", passt zu unseren getrennten Feldern für Hausreinigung und Garten
    versicherungen: 0.31,
    allgemeinstrom: 0.06,
    gebaeudereinigung: 0.21,
    gartenpflege: 0.15,
    strassenreinigung: 0.04,
    aufzug: 0.20,
    schornstein: 0.04,
    sonstiges: 0.07,
  },
  // Kenndaten der DMB-Ausgabe (Vorbereitung 12.12.2026, Freigabe Stefan).
  // Die Ratgeber-Texte (src/artikel.js) ziehen Abrechnungsjahr, Datum und
  // Kennzahlen von hier und aus RICHTWERTE. Bei einer neuen Ausgabe
  // zusammen mit RICHTWERTE und RICHTWERTE_JAHR ändern, Ablauf siehe
  // docs/betriebskostenspiegel-update.md. Werte der Ausgabe vom 18.12.2025
  // (mieterbund.de, abgerufen 12.12.2026).
  RICHTWERTE_AUSGABE: {
    abrechnungsjahr: 2024,
    veroeffentlicht: "18.12.2025",
    // "kann die zweite Miete bis zu … €/qm/Monat betragen" (alle Kostenarten)
    gesamtMax: 3.68,
    // "Für eine 80 Quadratmeter große Wohnung … durchschnittlich … Euro" (alle Kostenarten, Jahr)
    beispiel80qmAlle: 3532.80,
    // "… und damit … Euro mehr als im Vorjahr"
    beispiel80qmMehrAlsVorjahr: 508.80,
    // "stiegen … im Vergleich zum Vorjahr um mehr als 6 Prozent" (Wortlaut für den Fließtext)
    anstiegText: "um mehr als sechs Prozent",
  },
  // Fester Rabattcode für die automatische Mail 10 Monate nach Kauf (an
  // Kunden mit Opt-in, siehe Adressen.jsx + scripts/marketing-rabatt-versand.mjs).
  // WICHTIG: Dieser Code muss VORHER manuell im Stripe-Dashboard angelegt werden
  // (Produkte → Gutscheincodes → neuer Code), und zwar für BEIDE Payment Links
  // gültig. Der Wert hier muss exakt mit dem Stripe-Code übereinstimmen.
  //
  // Geplante Preisanpassung 2028 (Notiz aus Projekt-Chat 08/2026): Der Code
  // soll Bestandskunden dann wieder auf den heutigen Preis (9,99/12,99 €)
  // bringen. Ein PROZENTUALER Rabatt in Stripe trifft das nur zufällig genau —
  // treffsicherer ist dafür ein FESTER Euro-Betrag in Stripe (z. B. "2,00 €
  // Rabatt" statt "10% Rabatt"), exakt in Höhe der geplanten Preiserhöhung.
  // Bei einer Preisänderung: neuen Stripe-Rabattbetrag passend zur Differenz
  // zwischen altem und neuem Preis einstellen.
  MARKETING_RABATT_CODE: "DANKE10",

  // Ziel der Bewertungsbitte (18.10.2026, scripts/bewertung-versand.mjs).
  // Leer lassen = es wird keine Bewertungsbitte verschickt.
  // Google-Bewertungslink aus dem Google-Unternehmensprofil ("Rezensionen
  // anfordern" → Link kopieren), von Stefan am 18.10.2026 vorgegeben.
  // Google-Regeln: alle Kunden gleich fragen, keine Gegenleistung.
  // Alternative ohne Profil-ID: https://de.trustpilot.com/evaluate/nebenkostenradar.com
  BEWERTUNG_URL: "https://g.page/r/CZo7LP2oLNUMEBM/review",
  // Ab wie vielen Tagen nach dem Kauf, und bis wie viele Tage danach
  // höchstens (ältere Käufe bekommen keine Bitte mehr).
  BEWERTUNG_NACH_TAGEN: 5,
  BEWERTUNG_BIS_TAGE: 30,
};
// IS_DEMO: true, solange mindestens ein Stripe-Link nicht konfiguriert ist (Platzhaltererkennung)
export const IS_DEMO = BUSINESS.STRIPE_LINK_VOLL.includes("HIER");
