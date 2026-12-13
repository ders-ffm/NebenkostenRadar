// NebenkostenRadar — Ratgeber-Artikel
// Diese Datei wird vom Rechtsmonitor (scripts/rechtsmonitor.mjs) automatisch erweitert.
// Neue Artikel werden am Array-Anfang eingefügt (neueste zuerst).
// Alte Artikel NIEMALS löschen — sie ranken bei Google weiter.
//
// BEREINIGUNG 26.07.2026: Durch einen Bug im Rechtsmonitor-Skript (KI hat sich
// die "id" pro Lauf neu ausgedacht statt sie deterministisch aus dem Thema
// abzuleiten) sind beim Testen mehrfach Duplikate zum selben Thema entstanden
// ("Heizkostenabrechnung häufigste Fehler" 3x, "BGH-Urteile 2026" 2x). Da diese
// Duplikate erst Stunden alt waren und von Google noch nicht indexiert wurden,
// wurden die schwächeren Kopien entfernt (u.a. zwei mit kaputten <cite>-Tags
// aus der Websuche im sichtbaren Text). Der Root-Cause-Fix ist in
// scripts/rechtsmonitor.mjs umgesetzt (deterministische ID-Vergabe).
// ───────────────────────────────────────────────────────────────────────────
// PLATZHALTER {JAHR}, eingeführt 19.09.2026 auf Stefans Hinweis
//
// DAS PROBLEM: Der Artikel zum Betriebskostenspiegel trägt das laufende Jahr
// im Titel, weil Mieter danach suchen. Fest eingetippt wäre er ab dem
// 1. Januar falsch und jemand müsste jedes Jahr daran denken. Genau das
// passiert erfahrungsgemäß nicht.
//
// DIE LÖSUNG: Wo "das laufende Jahr" gemeint ist, steht {JAHR}. Die Ersetzung
// passiert ganz unten in dieser Datei, in einem Durchgang über alle Texte.
// Alle anderen Jahreszahlen bleiben fest eingetippt, und das ist Absicht:
// "Grundsteuerreform 2026" und "BGH-Urteile 2026" bezeichnen tatsächliche
// Ereignisse. Würden die mitwandern, stünde dort irgendwann etwas Falsches.
//
// FAUSTREGEL BEIM SCHREIBEN NEUER ARTIKEL:
//   Meint die Jahreszahl "jetzt gerade"?        -> {JAHR}
//   Meint sie ein bestimmtes Jahr oder Ereignis? -> Zahl ausschreiben
//
// WICHTIG ZUR WIRKUNG: Im Browser wird {JAHR} bei jedem Seitenaufruf ersetzt,
// dort stimmt es also immer. Google liest aber die vorgerenderten Dateien aus
// dem Build. Damit die Jahreszahl dort mitwandert, muss einmal im Jahr neu
// gebaut werden. Das erledigt .github/workflows/jahreswechsel.yml.
// ───────────────────────────────────────────────────────────────────────────
import { jahrEinsetzenTief, enthaeltJahrPlatzhalter } from "./lib/jahr.js";
import { BUSINESS } from "./config/business.js";

// Tabelle "Nebenkosten nach Wohnungsgröße" (29.10.2026) für den
// Betriebskostenspiegel-Artikel. Berechnet aus BUSINESS.RICHTWERTE, damit
// Ratgeber, Prüfung und Prüfbericht dieselben Zahlen verwenden. Reine
// Multiplikation, keine eigene Schätzung.
function groessenTabelle() {
  const R = BUSINESS.RICHTWERTE;
  // Geschütztes Leerzeichen vor € und m², damit die Einheit auf schmalen
  // Bildschirmen nicht allein in die nächste Zeile rutscht. Jahresbeträge
  // auf volle Euro gerundet (Spaltenüberschrift sagt "rund").
  const eur = (x, stellen) => x.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen }) + "\u00A0€";
  const kopf = ["Fläche", "Ø Monat", "Ø Jahr (rund)", "davon Heizung + Warmwasser (Jahr)"];
  const zeilen = [40, 50, 60, 70, 80, 100].map(qm => [
    qm + "\u00A0m²",
    eur(R.gesamt * qm, 2),
    eur(R.gesamt * qm * 12, 0),
    eur(R.heizung_warmwasser * qm * 12, 0),
  ]);
  return [kopf, ...zeilen];
}

// Gartenpflege nach Wohnungsgröße (SEO-LAUF 04.12.2026). Wie oben aus
// BUSINESS.RICHTWERTE berechnet, damit eine neue DMB-Ausgabe automatisch
// in Tabelle, Titel und Text ankommt.
const euroDE = (x, stellen) => x.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen }) + "\u00A0€";
function gartenTabelle() {
  const g = BUSINESS.RICHTWERTE.gartenpflege;
  const kopf = ["Fläche", "Ø Monat", "Ø Jahr"];
  const zeilen = [50, 70, 90, 110].map(qm => [qm + "\u00A0m²", euroDE(g * qm, 2), euroDE(g * qm * 12, 0)]);
  return [kopf, ...zeilen];
}
// DMB-Ausgabe (Vorbereitung 12.12.2026): Jahr, Datum und Kennzahlen kommen
// aus BUSINESS.RICHTWERTE_AUSGABE und BUSINESS.RICHTWERTE. Bei einer neuen
// Ausgabe ändern sich alle Texte unten mit; nur die als AUSGABE-SPEZIFISCH
// markierten Sätze (Treiber, Kabel) müssen neu geschrieben werden.
// Ablauf: docs/betriebskostenspiegel-update.md
const DMB = BUSINESS.RICHTWERTE_AUSGABE;
const RW = BUSINESS.RICHTWERTE;
const DMB_JAHR = String(DMB.abrechnungsjahr);
const DMB_VORJAHR = String(DMB.abrechnungsjahr - 1);
const DMB_NAECHSTES = String(DMB.abrechnungsjahr + 1);
const DMB_STAND = "Abrechnungsjahr " + DMB_JAHR + ", veröffentlicht am " + DMB.veroeffentlicht;
const zahlDE = (x, stellen) => x.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
const GARTEN_QM = euroDE(BUSINESS.RICHTWERTE.gartenpflege, 2);
const GARTEN_70_JAHR = euroDE(BUSINESS.RICHTWERTE.gartenpflege * 70 * 12, 0);
// FELD "quellen" (11.12.2026): Liste der im Artikel zitierten Primärquellen,
// { titel, url } mit Link auf gesetze-im-internet.de bzw. mieterbund.de,
// BGH-Aktenzeichen ohne Link. Wird unter dem Artikel sichtbar angezeigt
// (src/pages/Artikel.jsx, scripts/prerender.mjs) und als "citation" ins
// Article-Schema übernommen. Grund: Zitierfähigkeit für KI-Antworten (GEO)
// und Nachprüfbarkeit für Leser. Neue Paragrafen im Text hier mit ergänzen.
// Ratgeber-Überarbeitung 11.12.2026: Durchschnittswerte für Versicherungen und
// Gesamtkosten, ebenfalls aus BUSINESS.RICHTWERTE (neue DMB-Ausgabe kommt so
// automatisch im Text an).
const VERS_QM = euroDE(BUSINESS.RICHTWERTE.versicherungen, 2);
const VERS_70_JAHR = euroDE(BUSINESS.RICHTWERTE.versicherungen * 70 * 12, 0);
const GESAMT_QM = euroDE(BUSINESS.RICHTWERTE.gesamt, 2);
const GESAMT_70_JAHR = euroDE(BUSINESS.RICHTWERTE.gesamt * 70 * 12, 0);
// Heizung und Warmwasser nach Wohnungsgröße (SEO/GEO-Lauf 13.12.2026) für
// den Artikel "Heizkostenabrechnung prüfen". Aus BUSINESS.RICHTWERTE, damit
// eine neue DMB-Ausgabe automatisch ankommt. Reine Multiplikation.
function heizTabelle() {
  const d = BUSINESS.RICHTWERTE.heizung_warmwasser;
  const m = BUSINESS.RICHTWERTE.heizung_max;
  const kopf = ["Fläche", "Ø Monat", "Ø Jahr", "Spitzenwert Jahr"];
  const zeilen = [50, 70, 90].map(qm => [qm + "\u00A0m²", euroDE(d * qm, 2), euroDE(d * qm * 12, 0), euroDE(m * qm * 12, 0)]);
  return [kopf, ...zeilen];
}

const ARTIKEL_ROH = [
    // ─────────────────────────────────────────────────────────────────────
    // NEUER ARTIKEL "Heizkostenabrechnung prüfen", SEO/GEO-Lauf 13.12.2026.
    //
    // LÜCKE (Search Console, 3 Monate bis 11.12.2026): "heizkostenabrechnung
    // prüfen" Ø Position 89, "heizkostenabrechnung prüfen kostenlos" 82,
    // "widerspruch heizkostenabrechnung" 5 Impressionen, Position 55,4. Es gab
    // keine eigene Seite dazu, nur den Fehler-Leitfaden. google.de am
    // 13.12.2026 für "heizkostenabrechnung prüfen": vorn verbraucherzentrale.de,
    // heizspiegel.de (co2online), nebenkostenpro.de, adac.de, dmb-hannover.de,
    // senercon.de, mieterbund.de, heizkostenchecker.de, alle mit eigener
    // Prüf-Anleitung; Anzeigen mineko.de, co2online.de. Wir nicht auf Seite 1.
    //
    // ABGRENZUNG zum Fehler-Leitfaden (heizkostenabrechnung-vermieterfehler-
    // 2026-leitfaden): Der Leitfaden erklärt typische Fehler und Kürzungsrechte,
    // dieser Artikel führt in der Reihenfolge der Abrechnung durch die
    // Prüfung (Geltungsbereich, Kostenposten nach § 7 Abs. 2, Aufteilung
    // Heizung/Warmwasser, Verteilung, Schätzung, Nutzerwechsel, Pflicht-
    // angaben) und verweist für Kürzungen und CO₂ auf den Leitfaden.
    //
    // RECHTSGRUNDLAGEN am 13.12.2026 auf gesetze-im-internet.de gelesen:
    // §§ 1, 6, 6a, 7, 8, 9, 9a, 9b, 10, 11, 12 HeizkostenV; § 556, § 560 BGB;
    // § 1 BetrKV; § 7 CO2KostAufG. Durchschnittswerte aus BUSINESS.RICHTWERTE.
    // ─────────────────────────────────────────────────────────────────────
    {
      id: "heizkostenabrechnung-pruefen",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 560 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__560.html" },
        { titel: "§ 1 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__1.html" },
        { titel: "§ 1 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__1.html" },
        { titel: "§ 6 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__6.html" },
        { titel: "§ 6a HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__6a.html" },
        { titel: "§ 7 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__7.html" },
        { titel: "§ 8 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__8.html" },
        { titel: "§ 9 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__9.html" },
        { titel: "§ 9a HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__9a.html" },
        { titel: "§ 9b HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__9b.html" },
        { titel: "§ 10 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__10.html" },
        { titel: "§ 11 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__11.html" },
        { titel: "§ 12 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__12.html" },
        { titel: "§ 7 CO2KostAufG, Kohlendioxidkostenaufteilungsgesetz (CO2KostAufG) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/co2kostaufg/__7.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
      ],
      seoTitel: "Heizkostenabrechnung prüfen: Checkliste in 8 Schritten",
      metaBeschreibung: "Heizkostenabrechnung kostenlos selbst prüfen: Frist, erlaubte Kosten, 50–70 % nach Verbrauch, geschätzte Werte, Pflichtangaben und CO₂-Aufteilung. Mit Paragrafen und Durchschnittswerten.",
      titelKurz: "Heizkostenabrechnung prüfen",
      titel: "Heizkostenabrechnung prüfen: Schritt für Schritt durch Ihre Abrechnung",
      teaser: "Von der Frist über die erlaubten Kostenposten bis zum Verbrauchsanteil: In acht Schritten prüfen Sie Ihre Heizkostenabrechnung selbst, mit der jeweiligen Vorschrift der Heizkostenverordnung und Vergleichswerten des Deutschen Mieterbunds.",
      datum: "Dezember 2026",
      lesezeit: "8 Min.",
      bild: "/artikelbilder/heizkostenabrechnung-pruefen.jpg",
      bildAlt: "Grafik: Checkliste mit Häkchen neben einem Heizkörper, dazu der Verbrauchsanteil 50 bis 70 Prozent",
      kategorie: "Mietrecht",
      keywords: ["Heizkostenabrechnung prüfen", "Heizkostenabrechnung prüfen kostenlos", "Heizkostenverordnung", "Verbrauchsanteil 50 bis 70 Prozent", "Widerspruch Heizkostenabrechnung"],
      inhalt: [
        { typ: "intro", text: "Die Heizkostenabrechnung ist meist der größte Posten der Nebenkosten und zugleich der am schwersten lesbare. Sie folgt aber festen Regeln: der Heizkostenverordnung (HeizkostenV) und, für die Frist, § 556 BGB. Wer die Abrechnung in der richtigen Reihenfolge durchgeht, erkennt in rund einer halben Stunde, ob etwas nicht stimmt. Diese Anleitung führt Sie Schritt für Schritt durch die Prüfung." },
        { typ: "h2", text: "Kurz beantwortet" },
        { typ: "liste", items: [
          "Frist: Die Abrechnung muss spätestens zwölf Monate nach Ende des Abrechnungszeitraums bei Ihnen sein, sonst ist eine Nachforderung in der Regel ausgeschlossen (§ 556 Abs. 3 Satz 2 und 3 BGB).",
          "Verteilung: Mindestens 50 und höchstens 70 Prozent der Heizkosten müssen nach Ihrem Verbrauch verteilt werden, der Rest nach Fläche (§ 7 Abs. 1 HeizkostenV). Ein höherer Verbrauchsanteil darf vereinbart werden (§ 10 HeizkostenV).",
          "Kosten: Umlegen darf der Vermieter nur die in § 7 Abs. 2 HeizkostenV genannten Betriebskosten der Anlage, keine Reparaturen und keine Verwaltung (§ 1 Abs. 2 BetrKV).",
          "Vergleich: Im Schnitt kosteten Heizung und Warmwasser laut Deutschem Mieterbund " + euroDE(RW.heizung_warmwasser, 2) + " pro m² und Monat (Abrechnungsjahr " + DMB_JAHR + ").",
          "Einwände: spätestens zwölf Monate nach Zugang der Abrechnung (§ 556 Abs. 3 Satz 5 BGB). Belege dürfen Sie einsehen (§ 556 Abs. 4 BGB).",
        ]},
        { typ: "h2", text: "Was Sie für die Prüfung brauchen" },
        { typ: "text", text: "Legen Sie die aktuelle Heizkostenabrechnung, die des Vorjahres und Ihren Mietvertrag nebeneinander. Die Heizkostenabrechnung ist oft ein eigenes Blatt des Messdienstes, das der Vermieter seiner Betriebskostenabrechnung beilegt. Notieren Sie das Datum, an dem die Abrechnung bei Ihnen angekommen ist: Davon hängen beide Fristen ab." },
        { typ: "h2", text: "Schritt 1: Gilt die Heizkostenverordnung für Sie?" },
        { typ: "text", text: "Die Heizkostenverordnung gilt, wenn eine zentrale Heizungs- oder Warmwasseranlage mehrere Wohnungen versorgt oder wenn Wärme oder Warmwasser gewerblich geliefert wird, etwa als Fernwärme (§ 1 Abs. 1 HeizkostenV). Heizen Sie mit einer eigenen Gasetagenheizung und rechnen direkt mit dem Versorger ab, gibt es keine Heizkostenabrechnung des Vermieters. Ausnahmen von der verbrauchsabhängigen Abrechnung gibt es nur in den Fällen des § 11 HeizkostenV, zum Beispiel für Gebäude mit einem Heizwärmebedarf unter 15 kWh pro m² und Jahr oder wenn die Verbrauchserfassung nur mit unverhältnismäßig hohen Kosten möglich wäre." },
        { typ: "h2", text: "Schritt 2: Zeitraum und Zugang" },
        { typ: "text", text: "Der Abrechnungszeitraum umfasst in der Regel zwölf Monate und muss zu Ihrer Mietzeit passen. Entscheidend ist, wann die Abrechnung bei Ihnen eingegangen ist, nicht das Datum auf dem Schreiben. Endet der Abrechnungszeitraum am 31. Dezember {VORJAHR}, muss die Abrechnung bis zum 31. Dezember {JAHR} bei Ihnen sein (§ 556 Abs. 3 Satz 2 BGB). Kommt sie später, kann der Vermieter keine Nachzahlung mehr verlangen, es sei denn, er hat die Verspätung nicht zu vertreten. Ein Guthaben muss er trotzdem auszahlen." },
        { typ: "h2", text: "Schritt 3: Die Gesamtkosten der Heizanlage" },
        { typ: "text", text: "Ganz oben steht, was die Heizung für das ganze Haus gekostet hat. Welche Posten dazugehören dürfen, legt § 7 Abs. 2 HeizkostenV fest:" },
        { typ: "liste", items: [
          "die verbrauchten Brennstoffe und ihre Lieferung, bei Wärmepumpen der Strom zur Wärmeerzeugung,",
          "der Betriebsstrom, etwa für Brenner und Umwälzpumpe,",
          "Bedienung, Überwachung und Pflege der Anlage, die regelmäßige Prüfung durch eine Fachkraft sowie die Reinigung der Anlage und des Heizraums,",
          "die Messungen nach dem Bundes-Immissionsschutzgesetz,",
          "Miete oder Kauf, Eichung und Ablesung der Messgeräte sowie die Kosten der Abrechnung und der Verbrauchsinformationen.",
        ]},
        { typ: "text", text: "Bei Fernwärme tritt an die Stelle der Brennstoffkosten das Entgelt für die Wärmelieferung (§ 7 Abs. 4 HeizkostenV). Nicht in die Heizkosten gehören Reparaturen und der Austausch defekter Teile (Instandhaltung) sowie Verwaltungskosten, denn beides sind keine Betriebskosten (§ 1 Abs. 2 BetrKV). Abgerechnet werden die verbrauchten Brennstoffe (§ 7 Abs. 2 HeizkostenV), bei Heizöl also nicht einfach die im Jahr gekaufte Menge. Nachvollziehbar wird das über Anfangsbestand, Zukäufe und Endbestand im Tank. Fehlen diese Angaben, ist das ein Grund, die Belege anzusehen." },
        { typ: "h2", text: "Schritt 4: Aufteilung zwischen Heizung und Warmwasser" },
        { typ: "text", text: "Erzeugt dieselbe Anlage Wärme und Warmwasser, müssen die Kosten zuerst auf beides aufgeteilt werden (§ 9 Abs. 1 HeizkostenV). Die Wärmemenge für das Warmwasser ist mit einem Wärmezähler zu messen. Nur wenn das einen unzumutbar hohen Aufwand bedeuten würde, darf sie mit einer Formel aus der Warmwassermenge berechnet werden, und nur in Ausnahmefällen pauschal nach der Wohnfläche (§ 9 Abs. 2 HeizkostenV). Steht in Ihrer Abrechnung eine Formel statt eines gemessenen Werts, fragen Sie nach dem Grund." },
        { typ: "h2", text: "Schritt 5: Grundkosten und Verbrauchskosten" },
        { typ: "text", text: "Danach werden die Heizkosten und die Warmwasserkosten jeweils in einen Grundanteil und einen Verbrauchsanteil geteilt. Nach Verbrauch müssen mindestens 50 und höchstens 70 Prozent verteilt werden, der Rest nach Wohn- oder Nutzfläche (§ 7 Abs. 1, § 8 Abs. 1 HeizkostenV). In älteren Gebäuden mit Öl- oder Gasheizung, die die Wärmeschutzverordnung von 1994 nicht erfüllen und deren freiliegende Heizleitungen überwiegend gedämmt sind, sind es genau 70 Prozent (§ 7 Abs. 1 Satz 2 HeizkostenV)." },
        { typ: "liste", items: [
          "Vergleichen Sie den Schlüssel mit dem Vorjahr. Der Vermieter darf ihn nur aus den in § 6 Abs. 4 HeizkostenV genannten Gründen und nur mit Wirkung zum Beginn eines Abrechnungszeitraums ändern.",
          "Wird gar nicht nach Verbrauch abgerechnet, etwa alles nach Wohnfläche, dürfen Sie Ihren Anteil um 15 Prozent kürzen (§ 12 Abs. 1 Satz 1 HeizkostenV).",
          "Prüfen Sie, ob die Wohnfläche für den Grundanteil mit Ihrem Mietvertrag übereinstimmt.",
        ]},
        { typ: "h2", text: "Schritt 6: Ihre Verbrauchswerte" },
        { typ: "text", text: "Auf dem Einzelblatt stehen Ihre Zähler oder Heizkostenverteiler mit Nummer, Raum und Ablesewert. Stimmen Anzahl und Räume mit Ihrer Wohnung überein? Steht bei einem Wert „geschätzt“, gilt § 9a HeizkostenV: Schätzen darf der Vermieter nur, wenn ein Gerät ausgefallen ist oder der Verbrauch aus anderen zwingenden Gründen nicht erfasst werden konnte. Grundlage ist dann Ihr Verbrauch in vergleichbaren Zeiträumen, der Verbrauch vergleichbarer Räume oder der Durchschnitt des Hauses. Betrifft die Schätzung mehr als 25 Prozent der Fläche im Haus, müssen die Kosten insgesamt nach Fläche verteilt werden (§ 9a Abs. 2 HeizkostenV)." },
        { typ: "text", text: "Sind Sie im Abrechnungszeitraum ein- oder ausgezogen, muss der Vermieter eine Zwischenablesung vornehmen und die Verbrauchskosten danach aufteilen (§ 9b HeizkostenV). Ist Ihr Verbrauch gegenüber dem Vorjahr stark gestiegen, ohne dass sich an Ihrem Heizverhalten etwas geändert hat, lohnt ein Blick auf die Ablesewerte beider Jahre." },
        { typ: "h2", text: "Schritt 7: Pflichtangaben und CO₂-Kosten" },
        { typ: "text", text: "Beruht die Abrechnung auf gemessenem Verbrauch oder auf Heizkostenverteilern, muss sie zusätzliche Informationen enthalten (§ 6a Abs. 3 HeizkostenV). Dazu gehören:" },
        { typ: "liste", items: [
          "der Anteil der eingesetzten Energieträger, bei Fernwärme auch die Treibhausgasemissionen und der Primärenergiefaktor des Netzes,",
          "die erhobenen Steuern, Abgaben und Zölle,",
          "die Entgelte für Messgeräte, Ablesung und Abrechnung,",
          "Kontaktadressen von Verbraucherorganisationen oder Energieagenturen,",
          "ein Vergleich mit einem Durchschnittsnutzer und ein grafischer Vergleich Ihres witterungsbereinigten Verbrauchs mit dem Vorjahr.",
        ]},
        { typ: "text", text: "Fehlen diese Angaben, dürfen Sie Ihren Anteil an den Heiz- und Warmwasserkosten um 3 Prozent kürzen (§ 12 Abs. 1 Satz 3 HeizkostenV). Enthält die Abrechnung CO₂-Kosten, muss sie außerdem ausweisen, welchen Anteil davon Sie tragen, wie das Gebäude eingestuft ist und wie gerechnet wurde (§ 7 Abs. 3 CO2KostAufG). Fehlt das, ist ebenfalls eine Kürzung um 3 Prozent möglich (§ 7 Abs. 4 CO2KostAufG)." },
        { typ: "verweis", ziel: "heizkostenabrechnung-vermieterfehler-2026-leitfaden", text: "Wann welche Kürzung greift, wie der CO₂-Anteil des Vermieters berechnet wird und was ab 2027 für alte, nicht fernablesbare Zähler gilt, steht im Leitfaden zu typischen Fehlern in der Heizkostenabrechnung." },
        { typ: "h2", text: "Schritt 8: Vergleich mit dem Durchschnitt und Vorauszahlungen" },
        { typ: "text", text: "Teilen Sie Ihre Heiz- und Warmwasserkosten durch Ihre Wohnfläche und durch zwölf. Laut Betriebskostenspiegel des Deutschen Mieterbunds (" + DMB_STAND + ") lagen die Kosten für Heizung und Warmwasser im Schnitt bei " + euroDE(RW.heizung_warmwasser, 2) + " pro m² und Monat, in der Spitze bei " + euroDE(RW.heizung_max, 2) + ". Daraus ergeben sich diese Beträge:" },
        { typ: "tabelle", zeilen: heizTabelle() },
        { typ: "text", text: "Ein höherer Betrag ist kein Beweis für einen Fehler, denn Energieträger, Versorger und Zustand des Gebäudes unterscheiden sich stark. Er ist aber ein Anlass, die Belege anzusehen. Prüfen Sie zum Schluss, ob alle Vorauszahlungen, die Sie für Heizung und Warmwasser geleistet haben, richtig abgezogen sind." },
        { typ: "tabelle", zeilen: [
          ["Prüfpunkt", "Wo in der Abrechnung", "Vorschrift"],
          ["Frist eingehalten", "Datum des Zugangs", "§ 556 Abs. 3 BGB"],
          ["Nur erlaubte Kosten", "Gesamtkosten der Anlage", "§ 7 Abs. 2 HeizkostenV"],
          ["Warmwasser gemessen", "Aufteilung Heizung/Warmwasser", "§ 9 HeizkostenV"],
          ["50–70 % nach Verbrauch", "Verteilerschlüssel", "§§ 7, 8 HeizkostenV"],
          ["Schätzung begründet", "Ablesewerte", "§ 9a HeizkostenV"],
          ["Pflichtangaben vorhanden", "Zusatzblatt, Grafik", "§ 6a HeizkostenV"],
          ["CO₂-Aufteilung ausgewiesen", "CO₂-Kosten", "§ 7 CO2KostAufG"],
        ]},
        { typ: "h2", text: "Fehler gefunden: So gehen Sie vor" },
        { typ: "schritte", items: [
          "Belege anfordern: Sie haben ein Recht auf Einsicht in die Rechnungen, etwa des Brennstofflieferanten und des Messdienstes (§ 556 Abs. 4 BGB). Der Vermieter darf sie auch elektronisch bereitstellen.",
          "Einwände mitteilen: Nennen Sie jede beanstandete Position mit Betrag und Begründung. Die Einwände müssen spätestens zwölf Monate nach Zugang der Abrechnung beim Vermieter sein (§ 556 Abs. 3 Satz 5 BGB).",
          "Unter Vorbehalt zahlen: Ein Widerspruch allein schiebt die Fälligkeit nicht auf. Wer unter Vorbehalt zahlt, vermeidet Verzug und kann zu viel Gezahltes zurückfordern.",
          "Vorauszahlungen anpassen: Nach einer Abrechnung können beide Seiten die Vorauszahlungen in Textform auf eine angemessene Höhe anpassen (§ 560 Abs. 4 BGB). Das gilt auch, wenn Ihre Abrechnung ein hohes Guthaben ergibt.",
        ]},
        { typ: "verweis", ziel: "widerspruch-nebenkostenabrechnung", text: "Einen Musterbrief für Ihre Einwände und die Fristen im Detail finden Sie im Ratgeber zum Widerspruch gegen die Nebenkostenabrechnung." },
        { typ: "verweis", ziel: "belegeinsicht-nebenkostenabrechnung-verlangen", text: "Wie Sie die Belege anfordern und was der Vermieter vorlegen muss, steht im Ratgeber zur Belegeinsicht." },
        { typ: "hinweis", text: "Dieser Artikel erklärt die allgemeine Rechtslage und ersetzt keine Rechtsberatung im Einzelfall. Bei hohen Beträgen oder Streit mit dem Vermieter helfen ein Mieterverein oder eine Anwältin für Mietrecht." },
        { typ: "cta", text: "NebenkostenRadar prüft Ihre Nebenkosten- und Heizkostenabrechnung gegen die Heizkostenverordnung, die CO₂-Aufteilung, die Fristen und den Betriebskostenspiegel. Die Basisanalyse ist kostenlos." },
      ],
      // Preis 12,99 € in Frage 2: bei Preisänderung (src/config/business.js,
      // PREIS_VOLL) hier mitziehen.
      // Fragenblock: Fragen aus "Weitere Fragen" bei google.de für
      // "heizkostenabrechnung prüfen" (13.12.2026) und den Suchanfragen
      // "heizkostenabrechnung prüfen kostenlos", "widerspruch heizkosten-
      // abrechnung" (Search Console, 3 Monate bis 11.12.2026).
      faq: [
        { frage: "Wie kann ich meine Heizkostenabrechnung selbst prüfen?", antwort: "Gehen Sie in dieser Reihenfolge vor: Zugang innerhalb von zwölf Monaten nach Ende des Abrechnungszeitraums (§ 556 Abs. 3 BGB), nur erlaubte Kosten der Anlage (§ 7 Abs. 2 HeizkostenV), Aufteilung zwischen Heizung und Warmwasser (§ 9), 50 bis 70 Prozent nach Verbrauch (§§ 7, 8), Ihre Ablesewerte und eventuelle Schätzungen (§ 9a), Pflichtangaben und CO₂-Aufteilung (§ 6a HeizkostenV, § 7 CO2KostAufG), dann der Vergleich mit dem Durchschnitt und der Abzug Ihrer Vorauszahlungen." },
        { frage: "Wo kann man eine Heizkostenabrechnung kostenlos prüfen lassen?", antwort: "Selbst prüfen kostet nichts: Mit der Anleitung oben und den Belegen, die Sie einsehen dürfen (§ 556 Abs. 4 BGB). Für Mitglieder prüfen Mietervereine die Abrechnung, dafür fällt ein Mitgliedsbeitrag an. Eine Rechtsschutzversicherung übernimmt die Prüfung je nach Vertrag. Bei NebenkostenRadar ist die Basisanalyse kostenlos, der Bericht mit Musterbrief kostet einmalig 12,99 Euro." },
        { frage: "Wann ist eine Heizkostenabrechnung ungültig?", antwort: "Formell unwirksam ist sie, wenn Mindestangaben fehlen: die Gesamtkosten, der Verteilerschlüssel, die Berechnung Ihres Anteils oder der Abzug Ihrer Vorauszahlungen. Kommt sie später als zwölf Monate nach Ende des Abrechnungszeitraums, kann der Vermieter in der Regel keine Nachzahlung mehr verlangen (§ 556 Abs. 3 Satz 3 BGB). Inhaltliche Fehler, etwa ein falscher Verteilerschlüssel, machen sie nicht ungültig, sondern führen zu einer Korrektur." },
        { frage: "Was tun, wenn die Heizkostenabrechnung extrem hoch ist?", antwort: "Vergleichen Sie Ihre Kosten pro m² und Monat mit dem Vorjahr und mit dem Durchschnitt des Deutschen Mieterbunds (" + euroDE(RW.heizung_warmwasser, 2) + "). Prüfen Sie, ob Werte geschätzt wurden und ob die Brennstoffmenge plausibel ist. Fordern Sie die Belege an, zahlen Sie im Zweifel unter Vorbehalt und passen Sie die Vorauszahlungen an (§ 560 Abs. 4 BGB)." },
        { frage: "Wie lange kann ich der Heizkostenabrechnung widersprechen?", antwort: "Ihre Einwände müssen dem Vermieter spätestens bis zum Ablauf des zwölften Monats nach Zugang der Abrechnung vorliegen (§ 556 Abs. 3 Satz 5 BGB). Eine bestimmte Form schreibt das Gesetz nicht vor; wichtig ist, dass Sie den rechtzeitigen Zugang nachweisen können." },
      ],
    },
    // ─────────────────────────────────────────────────────────────────────
    // ZIELSEITE "Nebenkostenabrechnung prüfen lassen", angelegt 25.09.2026.
    //
    // WARUM: Das ist die Suchanfrage mit der klarsten Kaufabsicht. Laut Search
    // Console stand die Startseite dafür auf Position 87. Alle Seiten, die für
    // diese Anfrage auf Seite 1 stehen, haben eine eigene ausführliche Seite
    // zu genau dieser Frage (Stand 25.09.2026 geprüft). NebenkostenRadar hatte
    // keine.
    //
    // INHALTLICHE LINIE: ehrlicher Vergleich aller Wege, auch der, bei denen
    // man uns nicht braucht. Keine Wettbewerber namentlich, nur Kategorien
    // (vergleichende Werbung, § 6 UWG).
    //
    // ALLE ZAHLEN AM 25.09.2026 GEPRÜFT:
    //   Mieterverein Dresden 96 €/Jahr + 15 € Aufnahme (mieterverein-dresden.de)
    //   Mieterverein München 120 €/Jahr + 15 € Aufnahme, Mindestdauer 2 Jahre,
    //     Rechtsschutz nach 3 Monaten Wartezeit (mieterverein-muenchen.de)
    //   Anwalt, Erstberatung Verbraucher max. 190 € netto = 226,10 € brutto
    //     (§ 34 Abs. 1 RVG)
    //   Rechtsschutz meist 3 Monate Wartezeit (finanztip.de)
    //   Automatisierte Online-Berichte 9,90 € bis 19,90 €, Expertenprüfung
    //     ab 49 €, mit Rechtsschutz teils kostenlos (Anbieterseiten)
    //
    // PREISE VON NEBENKOSTENRADAR stehen hier als Text, weil diese Datei reine
    // Daten enthält. Bei einer Preisänderung in src/config/business.js hier
    // im Abschnitt "Was NebenkostenRadar prüft" mitziehen.
    // ─────────────────────────────────────────────────────────────────────
    {
      id: "nebenkostenabrechnung-pruefen-lassen",
      quellen: [
        { titel: "§ 273 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__273.html" },
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 1 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__1.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "§ 7 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__7.html" },
        { titel: "§ 34 RVG, Rechtsanwaltsvergütungsgesetz (RVG) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/rvg/__34.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 78/05 vom 08.03.2006 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%2078%2F05%22" },
      ],
      // SEO-LAUF 20.11.2026: 177 Impressionen in 28 Tagen, Ø Position 20,1,
      // 0 Klicks; der Hauptbegriff "nebenkostenabrechnung prüfen lassen
      // online" steht auf 54,5. Bisher ohne eigenen Suchtitel (titelKurz +
      // Markenzusatz, ohne Kostenangabe). Neuer Titel greift die Frage "Was kostet es, eine Nebenkostenabrechnung
      // überprüfen zu lassen?" aus "Weitere Fragen" bei google.de auf
      // (abgerufen 20.11.2026). Beträge wie im Text (Stand September 2026).
      // Der bisherige Fragenblock (Liste) ist jetzt Feld "faq" und damit
      // auch als FAQPage-Markup lesbar.
      seoTitel: "Nebenkostenabrechnung prüfen lassen: Was es {JAHR} kostet",
      metaBeschreibung: "Selbst und per Online-Vorschau kostenlos, Fachleute ab etwa 50 €, Mieterverein ab 96 €/Jahr, Anwalt bis 226,10 €: alle Wege mit Kosten, Dauer, Fristen.",
      aktualisiert: "November 2026",
      titelKurz: "Nebenkostenabrechnung prüfen lassen {JAHR}",
      titel: "Nebenkostenabrechnung prüfen lassen {JAHR}: alle Wege, Kosten und Fristen im Vergleich",
      teaser: "Mieterverein, Anwalt, Rechtsschutz oder online: Was es kostet, wie schnell es geht und welcher Weg zu Ihrer Nebenkostenabrechnung passt. Mit allen Fristen und einer Anleitung zum Selbstprüfen.",
      datum: "September 2026",
      lesezeit: "7 Min.",
      bild: "/artikelbilder/nebenkostenabrechnung-pruefen-lassen.svg",
      bildAlt: "Nebenkostenabrechnung mit geprüften Positionen und Lupe",
      kategorie: "Mietrecht",
      keywords: ["Nebenkostenabrechnung prüfen lassen", "Nebenkostenabrechnung prüfen", "Nebenkostenabrechnung online prüfen", "Nebenkostenabrechnung prüfen lassen Kosten", "Nebenkostenabrechnung kostenlos prüfen lassen", "Betriebskostenabrechnung prüfen lassen"],
      inhalt: [
        { typ: "intro", text: "Die Nebenkostenabrechnung ist da, und die Nachzahlung wirkt zu hoch? Dann stellt sich die Frage, ob und von wem Sie die Abrechnung prüfen lassen. Die Wege unterscheiden sich deutlich bei Kosten, Dauer und dem, was Sie am Ende in der Hand haben. Dieser Ratgeber vergleicht alle Möglichkeiten, nennt die Fristen, die Sie nicht verpassen dürfen, und zeigt, was Sie vorab selbst prüfen können." },

        { typ: "h2", text: "Die Wege im Überblick" },
        { typ: "tabelle", zeilen: [
          ["Weg", "Kosten", "Dauer"],
          ["Selbst prüfen", "kostenlos", "eigene Zeit"],
          ["Automatisierte Online-Prüfung", "Vorschau kostenlos, Bericht etwa 10 bis 20 €", "sofort"],
          ["Prüfung durch Fachleute online", "ab etwa 50 €, mit Rechtsschutz teils kostenlos", "einige Tage"],
          ["Mieterverein", "z. B. 96 bis 120 € im Jahr, dazu Aufnahmegebühr", "je nach Termin"],
          ["Anwalt", "Erstberatung bis 226,10 € inkl. USt", "je nach Termin"],
        ]},
        { typ: "hinweis", text: "Stand der Preisangaben: September 2026, geprüft auf den Seiten der Anbieter und Vereine. Beiträge und Preise ändern sich, maßgeblich ist immer das aktuelle Angebot." },

        { typ: "h2", text: "Selbst prüfen: was Sie ohne Hilfe klären können" },
        { typ: "text", text: "Einige Punkte lassen sich ohne Fachwissen prüfen, weil es um Daten und Zahlen geht, die auf der Abrechnung selbst stehen. Gehen Sie diese Liste durch, bevor Sie Geld für eine Prüfung ausgeben." },
        { typ: "schritte", items: [
          "Zugang und Frist: Die Abrechnung muss Ihnen spätestens zwölf Monate nach Ende des Abrechnungszeitraums zugehen (§ 556 Abs. 3 Satz 2 BGB). Endet der Zeitraum am 31. Dezember, muss sie bis zum 31. Dezember des Folgejahres bei Ihnen sein. Kommt sie später, kann der Vermieter eine Nachzahlung in der Regel nicht mehr verlangen.",
          "Wohnfläche: Vergleichen Sie die Fläche in der Abrechnung mit der im Mietvertrag. Eine falsche Fläche wirkt sich auf alle Positionen aus, die nach Fläche verteilt werden.",
          "Vorauszahlungen: Stimmen die angerechneten Abschläge mit dem überein, was Sie tatsächlich überwiesen haben?",
          "Nicht umlagefähige Kosten: Verwaltungskosten, Instandhaltung und Reparaturen gehören nicht in die Abrechnung (§ 1 Abs. 2 BetrKV). Der Kabelanschluss ist seit dem 1. Juli 2024 grundsätzlich nicht mehr umlagefähig.",
          "Heizkosten: Mindestens 50 und höchstens 70 Prozent der Heizkosten müssen nach Verbrauch verteilt werden (§ 7 Abs. 1 HeizkostenV).",
          "Auffällig hohe Posten: Vergleichen Sie einzelne Positionen mit dem Betriebskostenspiegel des Deutschen Mieterbundes. Eine Abweichung nach oben ist ein Anlass, Belege anzufordern, aber noch kein Beweis für einen Fehler.",
        ]},
        { typ: "verweis", ziel: "nicht-umlagefaehige-nebenkosten", text: "Welche Kosten Ihr Vermieter nicht umlegen darf, steht mit allen Rechtsgrundlagen im Ratgeber zu nicht umlagefähigen Nebenkosten." },
        { typ: "verweis", ziel: "betriebskostenspiegel-2024", text: "Die Durchschnittswerte für jede Kostenart finden Sie im Ratgeber zum Betriebskostenspiegel {JAHR}." },

        { typ: "h2", text: "Online prüfen lassen" },
        { typ: "text", text: "Online-Dienste gibt es in zwei Formen. Automatisierte Prüfungen gleichen Ihre Angaben mit Richtwerten und Rechtsvorschriften ab und liefern sofort ein Ergebnis, meist mit kostenloser Vorschau und einem Bericht für etwa 10 bis 20 Euro. Bei anderen Anbietern sehen sich Fachleute die Abrechnung an. Das dauert einige Tage und kostet ab etwa 50 Euro. Mit einer Rechtsschutzversicherung übernimmt bei manchen Anbietern die Versicherung die Kosten." },
        { typ: "text", text: "Der Unterschied liegt in der Tiefe. Eine automatisierte Prüfung erkennt, was sich aus den Zahlen und den Vorschriften ablesen lässt: nicht umlagefähige Posten, eine falsche Verteilung der Heizkosten, verpasste Fristen, ungewöhnlich hohe Beträge. Belege einsehen, den Mietvertrag auslegen oder Sie gegenüber dem Vermieter vertreten kann sie nicht." },

        { typ: "h2", text: "Mieterverein" },
        { typ: "text", text: "Ein Mieterverein berät seine Mitglieder persönlich und tritt auf Wunsch auch gegenüber dem Vermieter auf. Die Beratung ist im Mitgliedsbeitrag enthalten. Zwei Beispiele, Stand September 2026: Der Mieterverein Dresden verlangt 96 Euro im Jahr, der Mieterverein München 120 Euro, jeweils zuzüglich einer einmaligen Aufnahmegebühr von 15 Euro. In München beträgt die Mindestmitgliedschaft zwei Jahre." },
        { typ: "text", text: "Wichtig, wenn es eilt: Der Rechtsschutz, den viele Vereine mit der Mitgliedschaft anbieten, greift oft erst nach einer Wartezeit, in München nach drei Monaten ab Beginn der Mitgliedschaft. Für einen Streit um eine Abrechnung, die Sie schon erhalten haben, hilft er deshalb meist nicht. Ab wann die Beratung selbst möglich ist, fragen Sie am besten beim Eintritt nach." },

        { typ: "h2", text: "Anwalt" },
        { typ: "text", text: "Ein Anwalt für Mietrecht bewertet Ihren Einzelfall umfassend, auch mit Blick auf den Mietvertrag und frühere Abrechnungen. Ohne besondere Vereinbarung darf er Verbrauchern für ein erstes Beratungsgespräch höchstens 190 Euro berechnen, mit Umsatzsteuer also 226,10 Euro (§ 34 Abs. 1 RVG). Jede weitere Tätigkeit, etwa ein Schreiben an den Vermieter, kostet zusätzlich." },
        { typ: "text", text: "Das lohnt sich vor allem bei hohen Beträgen, wenn der Vermieter auf Einwände nicht reagiert oder ein Rechtsstreit droht. Bei einer Nachzahlung von wenigen hundert Euro übersteigen die Kosten schnell den möglichen Ertrag, sofern keine Rechtsschutzversicherung zahlt." },

        { typ: "h2", text: "Rechtsschutzversicherung" },
        { typ: "text", text: "Haben Sie eine Rechtsschutzversicherung mit Mietrechtsschutz, übernimmt sie die Kosten für einen Anwalt und bei manchen Anbietern auch für eine Prüfung durch Fachleute. Meist gilt eine Wartezeit von drei Monaten ab Vertragsbeginn. Wer die Versicherung erst abschließt, wenn die Abrechnung schon da ist, ist für diesen Fall in der Regel nicht geschützt." },

        { typ: "h2", text: "Verbraucherzentrale" },
        { typ: "text", text: "Die Verbraucherzentralen bieten eine Energieberatung an, die sich auch Heizkosten und Verbrauch in der Nebenkostenabrechnung ansieht. Eine mietrechtliche Prüfung der gesamten Abrechnung gehört nicht in jedem Bundesland zum Angebot. Fragen Sie am besten vorher bei der Verbraucherzentrale Ihres Landes nach." },

        { typ: "h2", text: "Welcher Weg passt zu Ihnen?" },
        { typ: "liste", items: [
          "Sie wollen wissen, ob überhaupt etwas auffällig ist: selbst prüfen oder eine automatisierte Online-Prüfung. Beides geht schnell und kostet wenig oder nichts.",
          "Sie haben Zweifel an einzelnen Posten: Belegeinsicht verlangen. Das Recht darauf haben Sie ohne Begründung (§ 556 Abs. 4 BGB).",
          "Der Vermieter reagiert nicht, oder es geht um viel Geld: Mieterverein oder Anwalt. Haben Sie eine Rechtsschutzversicherung, melden Sie den Fall zuerst dort.",
          "Die Frist läuft bald ab: Erheben Sie Ihre Einwendungen rechtzeitig schriftlich und so konkret wie möglich, auch wenn noch nicht jede Frage geklärt ist.",
        ]},
        { typ: "verweis", ziel: "belegeinsicht-nebenkostenabrechnung-verlangen", text: "Wie Sie Belegeinsicht verlangen und was der Vermieter Ihnen zeigen muss, erklärt der Ratgeber zur Belegeinsicht." },

        { typ: "h2", text: "Die Fristen, die Sie kennen müssen" },
        { typ: "liste", items: [
          "Abrechnungsfrist für den Vermieter: zwölf Monate nach Ende des Abrechnungszeitraums (§ 556 Abs. 3 Satz 2 BGB).",
          "Einwendungsfrist für Sie: zwölf Monate nach Zugang der Abrechnung (§ 556 Abs. 3 Satz 5 BGB). Danach können Sie Fehler grundsätzlich nicht mehr geltend machen.",
          "Nachzahlung: Zahlen Sie im Zweifel unter Vorbehalt. Dann bleibt Ihr Rückforderungsanspruch erhalten, und Sie geraten nicht in Zahlungsverzug.",
        ]},
        { typ: "verweis", ziel: "betriebskostenabrechnung-fristen-und-verjaehrung-2026", text: "Alle Fristen mit Ausnahmen und Beispielen stehen im Ratgeber zu Fristen und Verjährung." },
        { typ: "verweis", ziel: "widerspruch-nebenkostenabrechnung", text: "Wie ein Widerspruch gegen die Nebenkostenabrechnung aufgebaut sein muss, zeigt der Widerspruchs-Ratgeber." },

        { typ: "h2", text: "Was NebenkostenRadar prüft und was nicht" },
        { typ: "text", text: "NebenkostenRadar ist eine automatisierte Prüfung. Sie geben die Posten Ihrer Abrechnung ein oder laden ein Foto hoch. Jeder Posten wird mit dem Betriebskostenspiegel des Deutschen Mieterbundes verglichen und auf Umlagefähigkeit nach § 2 BetrKV geprüft, dazu kommen die Heizkostenverordnung, die Aufteilung der CO₂-Abgabe und die Fristen. Die Basisanalyse ist kostenlos und ohne Registrierung. Der Bericht als PDF mit Musterbrief an den Vermieter kostet einmalig 12,99 Euro." },
        { typ: "text", text: "Was NebenkostenRadar nicht leistet: Belege einsehen, Ihren Mietvertrag auslegen oder Sie vertreten. Im Bericht trennen wir klar zwischen Posten, die rechtlich nicht umgelegt werden dürfen, und Posten, die nur statistisch auffällig sind. Bei hohen Beträgen oder einem Streit ist ein Mieterverein oder ein Anwalt der richtige nächste Schritt." },
        { typ: "cta", text: "Prüfen Sie Ihre Nebenkostenabrechnung jetzt kostenlos. Das Ergebnis sehen Sie sofort, bezahlen müssen Sie nur, wenn Sie den Bericht als PDF möchten." },
      ],
      // Fragenblock (SEO-LAUF 20.11.2026): Fragen 1, 2, 3 und 5 aus "Weitere
      // Fragen" bei google.de für "nebenkostenabrechnung prüfen (lassen)"
      // (abgerufen 20.11.2026). Frage 5: Die verbreiteten Fehlerquoten
      // stammen aus Werbung von Prüfdiensten (gesehen in Anzeigen bei
      // google.de am 20.11.2026, u. a. "9 von 10 geprüften Abrechnungen");
      // eine unabhängige repräsentative Erhebung wurde nicht gefunden.
      // Eigene Quoten erst ab der Mindestfallzahl der Monatsauswertung.
      faq: [
        { frage: "Was kostet es, eine Nebenkostenabrechnung prüfen zu lassen?", antwort: "Selbst prüfen und eine kostenlose Online-Vorschau kosten nichts. Ein automatisierter Bericht kostet etwa 10 bis 20 Euro, eine Prüfung durch Fachleute online ab etwa 50 Euro. Ein Mieterverein verlangt einen Jahresbeitrag, zum Beispiel 96 bis 120 Euro zuzüglich Aufnahmegebühr. Eine anwaltliche Erstberatung kostet Verbraucher höchstens 226,10 Euro einschließlich Umsatzsteuer (§ 34 Abs. 1 RVG). Stand der Preise: September 2026." },
        { frage: "Kann man die Nebenkostenabrechnung kostenlos prüfen lassen?", antwort: "Ja, mit Einschränkungen. Selbst prüfen und kostenlose Online-Vorschauen kosten nichts. Mit einer Rechtsschutzversicherung, die Mietrecht abdeckt, übernehmen manche Dienste die Prüfung ohne Zuzahlung, meist aber erst nach einer Wartezeit von drei Monaten ab Vertragsbeginn. Als Mitglied eines Mietervereins ist die Beratung im Beitrag enthalten." },
        { frage: "Wie lange hat ein Mieter Zeit, die Nebenkostenabrechnung zu prüfen?", antwort: "Zwölf Monate ab Zugang der Abrechnung. Bis dahin müssen Ihre Einwendungen beim Vermieter sein (§ 556 Abs. 3 Satz 5 BGB). Die Nachzahlung wird aber unabhängig davon fällig; wer Zweifel hat, zahlt unter Vorbehalt." },
        { frage: "Muss ich die Nachzahlung zahlen, während ich prüfen lasse?", antwort: "Im Zweifel ja, unter Vorbehalt der Rückforderung. Wer gar nicht zahlt, riskiert Verzugszinsen, auch wenn der Einwand später Erfolg hat. Solange der Vermieter eine berechtigte Bitte um Belegeinsicht nicht erfüllt, dürfen Sie die Nachzahlung zurückhalten (§ 273 Abs. 1 BGB; BGH, Urteil vom 8. März 2006, Az. VIII ZR 78/05)." },
        { frage: "Wie viel Prozent der Nebenkostenabrechnungen sind falsch?", antwort: "Belastbar weiß das niemand. Eine amtliche oder unabhängige repräsentative Erhebung haben wir nicht gefunden (Recherche November 2026). Die verbreiteten Quoten stammen aus der Werbung von Prüfdiensten und beziehen sich auf die dort geprüften Abrechnungen, also meist auf Fälle, in denen Mieter schon Zweifel hatten. NebenkostenRadar veröffentlicht eigene Zahlen erst, wenn genügend Prüfungen für eine Auswertung vorliegen." },
      ],
    },
    {
      id: "grundsteuerreform-2026-auswirkungen-auf-die-nebenkostenabrechnung",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 556a BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556a.html" },
        { titel: "§ 560 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__560.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 167/03 vom 07.04.2004 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20167%2F03%22" },
      ],
      titelKurz: "Grundsteuerreform 2026 in der Abrechnung",
      titel: "Grundsteuerreform 2026: Auswirkungen auf die Nebenkostenabrechnung für Mieter",
      teaser: "Die neuen Grundsteuerwerte tauchen 2026 erstmals in vielen Nebenkostenabrechnungen auf, mit teils erheblichen Nachzahlungen. Dieser Ratgeber erklärt, welche Rechtsgrundlage gilt, was Sie prüfen sollten und wann Sie sich gegen eine überhöhte Umlage wehren können.",
      datum: "September 2026",
      lesezeit: "9 Min.",
      bild: "/artikelbilder/grundsteuerreform-2026-auswirkungen-auf-die-nebenkostenabrechnung.jpg",
      bildAlt: "Steuerformulare mit Taschenrechner auf einem Schreibtisch",
      kategorie: "Mietrecht",
      keywords: [],
      inhalt: [
        {
                "typ": "intro",
                "text": "Viele Mieter erhalten in diesen Wochen ihre Nebenkostenabrechnung für das Jahr 2025 und stoßen dort erstmals auf einen deutlich veränderten Posten: die Grundsteuer. Grund dafür ist die Grundsteuerreform, die zum 1. Januar 2025 in Kraft getreten ist und die Bemessungsgrundlage für praktisch jedes Grundstück in Deutschland neu berechnet hat. Wer eine überraschend hohe Nachforderung in seiner Abrechnung findet, sollte wissen, worauf sich diese stützt und wo die Grenzen der Umlage liegen."
        },
        {
                "typ": "h2",
                "text": "Warum wurde die Grundsteuer überhaupt reformiert?"
        },
        {
                "typ": "text",
                "text": "Auslöser der Reform war eine höchstrichterliche Entscheidung. Das Bundesverfassungsgericht erklärte die alte Grundsteuerbemessung 2018 für verfassungswidrig, weil sie auf völlig veralteten Einheitswerten aus dem Jahr 1964 in Westdeutschland und 1935 in Ostdeutschland beruhte. Der Gesetzgeber musste daraufhin eine neue Bewertungsgrundlage schaffen, die seit dem 1. Januar 2025 bundesweit gilt. Dabei durfte jedes Bundesland eigene Berechnungsmodelle festlegen: Bayern, Baden-Württemberg und einige weitere Länder wählten eigene Modelle, während in den übrigen Ländern das sogenannte Bundesmodell zur Anwendung kommt."
        },
        {
                "typ": "h2",
                "text": "Ändert sich die Umlagefähigkeit der Grundsteuer?"
        },
        {
                "typ": "text",
                "text": "Die Reform betrifft ausschließlich die Berechnung der Grundsteuer, nicht ihre grundsätzliche Umlagefähigkeit. Rechtsgrundlage bleibt § 2 Nr. 1 der Betriebskostenverordnung (BetrKV), der die Grundsteuer als erste von siebzehn Betriebskostenarten ausdrücklich als laufende öffentliche Last des Grundstücks benennt. Damit ein Vermieter diese Kosten tatsächlich auf Sie umlegen darf, muss die Umlage der Betriebskosten im Mietvertrag wirksam vereinbart worden sein, wobei bei Wohnraummietverhältnissen die strengeren Anforderungen des § 556 BGB gelten. Fehlt eine solche Klausel im Mietvertrag vollständig, etwa bei einer reinen Bruttomiete ohne jeden Betriebskostenbezug, bleibt die Grundsteuer beim Vermieter, unabhängig davon, wie stark sie durch die Reform gestiegen ist."
        },
        {
                "typ": "text",
                "text": "Praktisch reicht dabei häufig schon ein pauschaler Verweis im Mietvertrag auf § 2 BetrKV. Der Bundesgerichtshof hat bereits mit Urteil vom 7. April 2004 (Az. VIII ZR 167/03) entschieden, dass ein solcher Verweis genügt, damit alle dort aufgeführten Positionen und damit auch die Grundsteuer, als vereinbart gelten. Eine gesonderte, namentliche Nennung der Grundsteuer im Vertrag ist also nicht zwingend erforderlich."
        },
        {
                "typ": "h2",
                "text": "Wann taucht die neue Grundsteuer erstmals in Ihrer Abrechnung auf?"
        },
        {
                "typ": "text",
                "text": "Auch wenn die neuen Grundsteuerwerte bereits ab dem 1. Januar 2025 gelten, erfolgt die Abrechnung der Betriebskosten üblicherweise erst nach Ablauf des Kalenderjahres. Die konkreten finanziellen Veränderungen werden für Mieter deshalb erstmals mit der Nebenkostenabrechnung für das Kalenderjahr 2025 spürbar, die üblicherweise im Laufe des Jahres 2026 zugeht. Da viele Vermieter diese Abrechnung erst gegen Ende des Jahres verschicken, sehen viele Mieter die neue, höhere Grundsteuer zum ersten Mal in einer Abrechnung, die bereits ein ganzes Jahr zurückliegt, häufig verbunden mit einer Nachzahlung, die auf einen Schlag fällig wird."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenabrechnung-fristen-und-verjaehrung-2026",
                "text": "Welche Frist Ihr Vermieter für die Zusendung der Jahresabrechnung überhaupt einhalten muss und wann Ansprüche verjähren, erfahren Sie im Ratgeber zu Fristen und Verjährung bei der Betriebskostenabrechnung."
        },
        {
                "typ": "h2",
                "text": "Regionale Unterschiede: Warum die Erhöhung so stark variiert"
        },
        {
                "typ": "text",
                "text": "Die Auswirkungen der Reform fallen je nach Region und Immobilienlage sehr unterschiedlich aus. In begehrten Metropolregionen und Ballungszentren wie München oder Berlin, wo die Bodenrichtwerte in den letzten Jahren erheblich gestiegen sind, ist tendenziell mit deutlichen Steigerungen der Grundsteuer zu rechnen. In der Praxis werden dabei mitunter Erhöhungen von teils 30 bis 100 Prozent in gefragten Lagen beobachtet, während die Grundsteuer in strukturschwächeren Regionen stagnieren oder sogar sinken kann. Ein pauschaler Vergleich mit dem Vorjahreswert ist deshalb wenig aussagekräftig, entscheidend ist der aktuelle Bescheid für Ihr konkretes Objekt."
        },
        {
                "typ": "h2",
                "text": "Wie die Grundsteuer auf Sie als Mieter verteilt wird"
        },
        {
                "typ": "text",
                "text": "Für die Verteilung der Grundsteuer auf einzelne Mietparteien gilt grundsätzlich der Verteilerschlüssel, der im Mietvertrag vereinbart wurde. Fehlt eine ausdrückliche Vereinbarung, wird üblicherweise die Wohnfläche als Maßstab herangezogen, wie es § 556a Abs. 1 Satz 1 BGB vorsieht. Bei gemischt genutzten Objekten mit Gewerbe- und Wohnflächen kann es zudem erforderlich sein, die Grundsteuer zu unterschiedlichen Anteilen umzulegen, da Gewerbeeinheiten häufig andere Bewertungsfaktoren haben als Wohnraum."
        },
        {
                "typ": "liste",
                "items": [
                        "Mietvertrag prüfen: Enthält er eine Betriebskostenklausel oder einen Verweis auf § 2 BetrKV?",
                        "Verteilerschlüssel nachvollziehen: Wurde die Grundsteuer nach Wohnfläche oder einem anderen vereinbarten Maßstab verteilt?",
                        "Grundsteuerbescheid einsehen: Sie können vom Vermieter Einsicht in den aktuellen Bescheid verlangen, der als Beleg der Abrechnung zugrunde liegt.",
                        "Abrechnungszeitraum kontrollieren: Wurde der neue, höhere Betrag nur für den Zeitraum angesetzt, in dem er tatsächlich galt?",
                        "Nachforderungen für mehrere Jahre hinterfragen: Fordert die Gemeinde Grundsteuer für vergangene Jahre nach, muss die periodengerechte Zuordnung zum jeweiligen Abrechnungsjahr stimmen."
                ]
        },
        {
                "typ": "h2",
                "text": "Zeitanteilige Berechnung, wenn sich der Hebesatz unterjährig ändert"
        },
        {
                "typ": "text",
                "text": "Eine Besonderheit ergibt sich, wenn eine Kommune den neuen Hebesatz nicht zum Jahresbeginn, sondern erst im Laufe des Jahres beschlossen hat. In solchen Fällen muss der Vermieter den Abrechnungszeitraum unter Umständen in zwei Teilperioden splitten und die alte sowie die neue Grundsteuer jeweils anteilig berechnen. Diese zeitanteilige Berechnung, auch pro rata temporis genannt, ist in der Betriebskostenabrechnung zulässig und im Streitfall auch geboten. Taucht in Ihrer Abrechnung ein einheitlicher Jahresbetrag auf, obwohl der Hebesatz sich unterjährig geändert hat, ist das ein berechtigter Prüfpunkt."
        },
        {
                "typ": "hinweis",
                "text": "Eine rückwirkende Umlage der Grundsteuer ist nur für Zeiträume zulässig, in denen bereits eine entsprechende vertragliche Vereinbarung bestand. Wurde die Betriebskostenklausel erst nachträglich in den Mietvertrag aufgenommen, darf der Vermieter die Grundsteuer nicht für Zeiträume davor nachfordern."
        },
        {
                "typ": "h2",
                "text": "Vorauszahlung anpassen: Was gilt nach § 560 Abs. 4 BGB?"
        },
        {
                "typ": "text",
                "text": "Liegt die erste Betriebskostenabrechnung mit der neuen, höheren Grundsteuer vor, kann der Vermieter die monatliche Vorauszahlung anpassen. Rechtsgrundlage dafür ist § 560 Abs. 4 BGB: Sind Betriebskostenvorauszahlungen vereinbart worden, kann jede Vertragspartei nach einer Abrechnung durch Erklärung in Textform eine Anpassung auf eine angemessene Höhe vornehmen. Die Erklärung muss also in Textform erfolgen und die neue Höhe nachvollziehbar auf die vorangegangene Abrechnung stützen. Eine Zustimmung Ihrerseits ist dafür nicht erforderlich: die Anpassung wirkt als einseitige Erklärung, sobald sie Ihnen zugeht."
        },
        {
                "typ": "text",
                "text": "Wichtig ist die Grenze der Angemessenheit. Bei der Berechnung des Erhöhungsbetrags ist die Grenze der angemessenen Höhe im Sinne des § 556 Abs. 2 Satz 2 BGB zu beachten, wonach die Nachforderung aus der Abrechnung durch zwölf Monate geteilt wird. Eine Vorauszahlungserhöhung, die deutlich über diesen rechnerischen Wert hinausgeht, etwa weil zusätzlich ein pauschaler Sicherheitszuschlag eingerechnet wurde, ist rechtlich angreifbar."
        },
        {
                "typ": "h2",
                "text": "Zusammenspiel mit anderen Betriebskostenarten"
        },
        {
                "typ": "text",
                "text": "Die Grundsteuer steht in der Abrechnung selten allein. Wer die Gesamtabrechnung prüft, sollte auch die übrigen Kostenpositionen im Blick behalten, da Fehler bei mehreren Posten gleichzeitig auftreten können."
        },
        {
                "typ": "verweis",
                "ziel": "hausmeisterkosten-in-der-nebenkostenabrechnung-was-ist-umlagefaehig",
                "text": "Welche Hausmeisterleistungen tatsächlich umlagefähig sind und wo die Grenze zu nicht umlagefähigen Verwaltungstätigkeiten liegt, lesen Sie im separaten Ratgeber dazu."
        },
        {
                "typ": "verweis",
                "ziel": "muellgebuehren-und-abfallentsorgung-als-betriebskosten-2026",
                "text": "Auch bei den Müllgebühren lohnt sich ein Blick auf die korrekte Verteilung, da hier ähnliche Prüfmaßstäbe wie bei der Grundsteuer gelten."
        },
        {
                "typ": "verweis",
                "ziel": "wasserkosten-und-kaltwasserzaehler-in-der-nebenkostenabrechnung",
                "text": "Wie Wasserkosten korrekt erfasst und verteilt werden müssen, erklärt der Ratgeber zu Kaltwasserzählern und Wasserkosten."
        },
        {
                "typ": "verweis",
                "ziel": "heizkostenabrechnung-vermieterfehler-2026-leitfaden",
                "text": "Bei der Heizkostenabrechnung passieren besonders häufig Fehler: ein Überblick zu den typischen Vermieterfehlern hilft, auch diesen Posten kritisch zu prüfen."
        },
        {
                "typ": "verweis",
                "ziel": "kabelanschluss-nicht-umlagefaehig",
                "text": "Dass sich der Katalog umlagefähiger Betriebskosten auch in anderer Richtung verändert, zeigt der Wegfall der Kabelanschlussgebühren als umlagefähige Position seit Juli 2024."
        },
        {
                "typ": "h2",
                "text": "Aktuelle Rechtsprechung im Blick behalten"
        },
        {
                "typ": "text",
                "text": "Da die Grundsteuerreform noch relativ neu ist, ist mit weiterer Rechtsprechung zu einzelnen Detailfragen zu rechnen, etwa zur zeitanteiligen Berechnung bei unterjährigen Hebesatzänderungen oder zur Angemessenheit von Vorauszahlungsanpassungen."
        },
        {
                "typ": "verweis",
                "ziel": "bgh-urteile-mietrecht-nebenkosten-2026",
                "text": "Eine laufend aktualisierte Übersicht aktueller BGH-Entscheidungen zum Nebenkostenrecht finden Sie in der Urteilsübersicht für 2026."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenspiegel-2024",
                "text": "Ob der Gesamtbetrag Ihrer Nebenkosten trotz der Grundsteuererhöhung noch im üblichen Rahmen liegt, lässt sich anhand des Betriebskostenspiegels des Deutschen Mieterbunds einordnen."
        },
        {
                "typ": "h2",
                "text": "Was tun, wenn die Abrechnung fehlerhaft erscheint?"
        },
        {
                "typ": "text",
                "text": "Stellen Sie nach der Prüfung fest, dass die Grundsteuer falsch berechnet, ohne wirksame Vertragsgrundlage umgelegt oder nach dem falschen Schlüssel verteilt wurde, müssen Sie die Nachforderung nicht kommentarlos akzeptieren."
        },
        {
                "typ": "verweis",
                "ziel": "widerspruch-nebenkostenabrechnung",
                "text": "Wie Sie formal korrekt Widerspruch gegen eine fehlerhafte Nebenkostenabrechnung einlegen und welche Frist dabei gilt, erklärt die Schritt-für-Schritt-Anleitung mit Musterschreiben."
        },
        {
                "typ": "cta",
                "text": "Jetzt Abrechnung kostenlos prüfen lassen."
        }
],
    },
    {
      id: "hausmeisterkosten-in-der-nebenkostenabrechnung-was-ist-umlagefaehig",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
      ],
      seoTitel: "Hausmeisterkosten Nebenkosten: was Mieter nicht zahlen",
      metaBeschreibung: "Reparaturen und Verwaltung erledigt der Hausmeister oft nebenbei, umlegen darf der Vermieter aber nur die Betriebskosten-Anteile. So trennen Sie richtig.",
      titelKurz: "Hausmeisterkosten: was ist umlagefähig?",
      titel: "Hausmeisterkosten in der Nebenkostenabrechnung 2026: Was ist umlagefähig und was nicht?",
      teaser: "Hausmeisterkosten zählen zu den häufigsten Streitpunkten in der Nebenkostenabrechnung, weil Vermieter oft Verwaltungs- und Reparaturarbeiten mit einrechnen, die Mieter gar nicht zahlen müssen. Dieser Ratgeber zeigt, welche Tätigkeiten wirklich umlagefähig sind und wie Sie typische Fehler in Ihrer Abrechnung erkennen.",
      datum: "August 2026",
      lesezeit: "8 Min.",
      bild: "/artikelbilder/hausmeisterkosten-in-der-nebenkostenabrechnung-was-ist-umlagefaehig.jpg",
      bildAlt: "Eimer und Besen im Hausflur",
      kategorie: "Mietrecht",
      keywords: [],
      inhalt: [
        {
                "typ": "intro",
                "text": "Kaum eine Position in der Nebenkostenabrechnung sorgt für so viel Verwirrung wie die Hausmeisterkosten. Das liegt daran, dass ein Hausmeister ganz unterschiedliche Aufgaben übernimmt, manche davon dürfen auf Sie als Mieter umgelegt werden, andere ausdrücklich nicht. Wer die Grenzen kennt, kann seine Abrechnung gezielt prüfen und überzahlte Beträge zurückfordern."
        },
        {
                "typ": "h2",
                "text": "Die rechtliche Grundlage: § 2 Nr. 14 BetrKV"
        },
        {
                "typ": "text",
                "text": "Die Umlage von Hausmeisterkosten stützt sich auf § 2 Nr. 14 der Betriebskostenverordnung. Die Vorschrift erlaubt ausdrücklich die Umlage der Kosten des Hauswarts, definiert jedoch gleichzeitig eine wichtige Einschränkung: Nur solche Tätigkeiten sind umlagefähig, die nicht bereits unter andere Betriebskostenpositionen fallen und keine Verwaltungs- oder Instandhaltungsarbeiten darstellen. Ergänzend gilt § 556 BGB, wonach nur vertraglich vereinbarte und tatsächlich laufend anfallende Betriebskosten auf Mieter umgelegt werden dürfen."
        },
        {
                "typ": "text",
                "text": "Wichtig ist außerdem der Grundsatz der Wirtschaftlichkeit: Die Kosten für den Hauswart dürfen nur umgelegt werden, wenn dieser Grundsatz eingehalten ist, schaltet der Vermieter eine externe Hausmeisterfirma ein, muss er auch dieses Gebot beachten. Überhöhte oder unangemessene Kosten können Mieter also grundsätzlich beanstanden."
        },
        {
                "typ": "h2",
                "text": "Diese Hausmeistertätigkeiten dürfen umgelegt werden"
        },
        {
                "typ": "text",
                "text": "Umlagefähig sind nach der Rechtsprechung nur Tätigkeiten, die laufend anfallen und dem Betrieb des Gebäudes dienen, nicht der Verwaltung oder der Instandsetzung. Als umlagefähige Kosten des Hauswarts kommen dabei Aufwendungen für bestimmte Wartungs-, Reinigungs- und Pflegetätigkeiten in Betracht, etwa die Überwachung, dass Rettungs- oder Fluchtwege frei bleiben, Außentüren ordnungsgemäß schließen, die Beleuchtung von Gemeinschaftsflächen funktioniert und haustechnische Anlagen in ordnungsgemäßem Zustand sind."
        },
        {
                "typ": "liste",
                "items": [
                        "Kontrolle und Überwachung technischer Anlagen (Heizung, Aufzug, Beleuchtung, Wasserversorgung)",
                        "Reinigung und Pflege von Treppenhaus, Gemeinschaftsflächen und Außenanlagen",
                        "Gartenpflege und Winterdienst, soweit vom Hausmeister übernommen",
                        "Kontrollgänge zur Verkehrssicherung (Frostschutz, Brandschutz, freie Fluchtwege)",
                        "Einweisung von Handwerkern im Rahmen umlagefähiger Wartungs- und Pflegearbeiten"
                ]
        },
        {
                "typ": "h2",
                "text": "Diese Kosten sind nicht umlagefähig"
        },
        {
                "typ": "text",
                "text": "Führt der Hauswart hingegen notwendige Reparaturen und Verwaltungstätigkeiten durch, so gehört dies zwar an sich zu seinem Aufgabenkreis, doch diese Tätigkeitsbereiche sind nicht umlagefähig. Verwaltungstätigkeiten werden auch nicht dadurch zu Betriebskosten, dass sie unter dem Sammelbegriff 'Hausmeister' abgerechnet werden."
        },
        {
                "typ": "liste",
                "items": [
                        "Verwaltungsaufgaben: Mieterwechsel organisieren, Schriftverkehr mit Behörden oder Mietern, Wohnungsabnahmen",
                        "Reparaturen und Instandhaltung: defekte Türen, Rohre oder Malerarbeiten im Treppenhaus",
                        "Bereitschafts- oder Notdienstpauschalen für die Entgegennahme von Störungsmeldungen außerhalb der regulären Arbeitszeit"
                ]
        },
        {
                "typ": "text",
                "text": "Besonders die Notdienstpauschale beschäftigt regelmäßig die Gerichte. Der BGH hat klargestellt, dass eine Notdienstpauschale des Hausmeisters nicht zu den umlagefähigen Betriebskosten zählt, da mit ihr Tätigkeiten abgegolten werden, die der Grundstücksverwaltung und nicht dem Sicherheits- oder Ordnungsbereich zuzuordnen sind. Ausnahmsweise können Notrufbereitschaften umlagefähig sein, soweit diese die Überwachung von Aufzügen betreffen, da hierfür besondere Sicherheitsvorschriften gelten."
        },
        {
                "typ": "h2",
                "text": "Doppelabrechnung: Der häufigste Fehler in der Praxis"
        },
        {
                "typ": "text",
                "text": "Übernimmt der Hausmeister zusätzlich die Gartenpflege oder die Treppenhausreinigung, dürfen diese Kosten zwar grundsätzlich umgelegt werden, aber nur einmal. Wenn der Hausmeister etwa die Treppenhausreinigung übernimmt, darf der Vermieter entweder die Reinigungskosten als Teil der Hausmeisterkosten abrechnen oder die Position Gebäudereinigung separat aufführen, nicht beides gleichzeitig. Findet sich in Ihrer Abrechnung sowohl eine eigene Position 'Gartenpflege' oder 'Reinigung' als auch Hausmeisterkosten, die diese Leistungen mit umfassen, sollten Sie genau nachrechnen."
        },
        // SEO-LAUF 04.12.2026: interne Verlinkung auf den Gartenpflege-
        // Artikel; bisher verwies keine Seite darauf.
        {
                "typ": "verweis",
                "ziel": "gartenpflege-nebenkostenabrechnung",
                "text": "Was zur Gartenpflege gehört, was sie im Schnitt pro Quadratmeter kostet und was der BGH zur Baumfällung entschieden hat, steht im Ratgeber zur Gartenpflege."
        },
        {
                "typ": "h2",
                "text": "Gemischte Tätigkeiten: Aufteilung ist Pflicht"
        },
        {
                "typ": "text",
                "text": "Übernimmt der Hausmeister sowohl umlagefähige als auch nicht umlagefähige Aufgaben, muss der Vermieter die Kosten sachgerecht aufteilen. Wird eine klare Abgrenzung zwischen umlagefähigen und nicht umlagefähigen Tätigkeiten des Hauswarts nicht vorgenommen und ist dies für das Gericht nicht erkennbar, sind die vollständig angesetzten Kosten für den Hauswart insgesamt nicht umlagefähig. In Streitfällen muss der Vermieter den umlagefähigen Anteil nachvollziehbar darlegen und beweisen, üblicherweise über Zeitnachweise oder eine plausible Schätzung."
        },
        {
                "typ": "hinweis",
                "text": "Fehlt in Ihrer Abrechnung jede Erläuterung, wie sich die Hausmeisterkosten zusammensetzen, oder wirkt die Position im Vergleich zu ähnlichen Objekten auffällig hoch, ist das ein starkes Indiz für eine fehlerhafte Abrechnung. Prüfen Sie in diesem Fall Ihr Recht auf Belegeinsicht."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenspiegel-2024",
                "text": "Mit dem DMB Betriebskostenspiegel können Sie einschätzen, ob die in Ihrer Abrechnung ausgewiesenen Hausmeisterkosten der Höhe nach überhaupt plausibel sind."
        },
        {
                "typ": "h2",
                "text": "Was Sie als Mieter tun können"
        },
        {
                "typ": "liste",
                "items": [
                        "Fordern Sie eine Aufschlüsselung der Hausmeistertätigkeiten, falls diese in der Abrechnung fehlt",
                        "Prüfen Sie, ob Reinigungs- oder Gartenpflegekosten doppelt abgerechnet werden",
                        "Achten Sie auf versteckte Notdienst- oder Bereitschaftspauschalen",
                        "Vergleichen Sie die Höhe mit dem örtlichen Betriebskostenspiegel",
                        "Legen Sie bei Zweifeln fristgerecht Widerspruch ein"
                ]
        },
        {
                "typ": "verweis",
                "ziel": "widerspruch-nebenkostenabrechnung",
                "text": "Wie Sie bei fehlerhaften Hausmeisterkosten formal richtig Widerspruch einlegen, erklärt unsere ausführliche Anleitung mit Muster."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenabrechnung-fristen-und-verjaehrung-2026",
                "text": "Welche Fristen für Ihren Einwand gegen zu hohe Hausmeisterkosten gelten und wann Nachforderungen verjähren, lesen Sie im Beitrag zu Fristen und Verjährung."
        },
        {
                "typ": "verweis",
                "ziel": "bgh-urteile-mietrecht-nebenkosten-2026",
                "text": "Weitere aktuelle Gerichtsentscheidungen rund um umlagefähige und nicht umlagefähige Nebenkosten finden Sie in unserer Übersicht der wichtigsten BGH-Urteile."
        },
        {
                "typ": "verweis",
                "ziel": "heizkostenabrechnung-vermieterfehler-2026-leitfaden",
                "text": "Ähnlich wie bei den Hausmeisterkosten schleichen sich auch bei der Heizkostenabrechnung häufig typische Vermieterfehler ein: ein Vergleich lohnt sich."
        },
        {
                "typ": "verweis",
                "ziel": "muellgebuehren-und-abfallentsorgung-als-betriebskosten-2026",
                "text": "Auch bei den Müllgebühren gibt es klare Grenzen der Umlagefähigkeit, die Sie parallel zu den Hausmeisterkosten prüfen sollten."
        },
        {
                "typ": "verweis",
                "ziel": "kabelanschluss-nicht-umlagefaehig",
                "text": "Dass nicht jede vertraute Nebenkostenposition automatisch umlagefähig bleibt, zeigt auch die Rechtsänderung beim Kabelanschluss."
        },
        {
                "typ": "verweis",
                "ziel": "wasserkosten-und-kaltwasserzaehler-in-der-nebenkostenabrechnung",
                "text": "Wenn Sie Ihre gesamte Nebenkostenabrechnung Position für Position prüfen möchten, hilft Ihnen auch unser Ratgeber zu Wasserkosten und Kaltwasserzählern weiter."
        },
        {
                "typ": "cta",
                "text": "Jetzt Abrechnung kostenlos prüfen lassen."
        }
],
    },
    {
      id: "muellgebuehren-und-abfallentsorgung-als-betriebskosten-2026",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 556a BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556a.html" },
        { titel: "§ 1 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__1.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
      ],
      // SEO-LAUF 18.10.2026 (zweiter Lauf): 3 Monate 246 Impressionen bei
      // Ø Position 8,0, bisher ohne eigenen Suchtitel und Beschreibung.
      // 0,16 € = DMB-Richtwert Müllbeseitigung (business.js, RICHTWERTE.muell);
      // bei neuer DMB-Ausgabe hier, in metaBeschreibung und im Absatz
      // "Um einzuschätzen …" mitziehen.
      // SEO-LAUF 23.10.2026: 28 Tage 813 Impressionen (7 Tage: 689, GSC:
      // +780 %), Ø Position 7,5, CTR 0,3–0,6 %. Sichtbare Suchanfragen sind
      // Fragen: "müllgebühren pro person oder qm", "wer zahlt müllgebühren
      // mieter oder vermieter", "berechnung müllgebühren …". Titel greift die
      // häufigste Frage auf; Fragenblock unten beantwortet alle drei.
      seoTitel: "Müllgebühren: pro Person oder m²? Schnitt 0,16 €/m²",
      metaBeschreibung: "Nach Personen oder nach m²? Was ohne Regel im Mietvertrag gilt, was Müll im Schnitt kostet (0,16 €/m², DMB) und wann Sie zu viel zahlen.",
      titelKurz: "Müllgebühren als Betriebskosten",
      titel: "Müllgebühren und Abfallentsorgung als Betriebskosten 2026: Was Mieter zahlen müssen und was nicht",
      teaser: "Müllgebühren gehören zu den Nebenkosten, die fast jede Abrechnung enthält, doch nicht jede Position darf der Vermieter umlegen. Dieser Ratgeber zeigt, was 2026 rechtlich zulässig ist, welche Kosten Vermieter selbst tragen müssen und wie Sie eine überhöhte Müllabrechnung erkennen.",
      datum: "August 2026",
      aktualisiert: "Oktober 2026",
      lesezeit: "8 Min.",
      bild: "/artikelbilder/muellgebuehren-und-abfallentsorgung-als-betriebskosten-2026.jpg",
      bildAlt: "Mülltonnen an einer Wohnstraße",
      kategorie: "Mietrecht",
      keywords: [],
      inhalt: [
        {
                "typ": "intro",
                "text": "Kaum eine Position taucht in der Nebenkostenabrechnung so zuverlässig auf wie die Müllgebühren. Gleichzeitig zählt die Abfallentsorgung zu den Kostenarten, bei denen Mieter häufig zu viel zahlen, etwa weil ein falscher Verteilerschlüssel verwendet wird oder Kosten abgerechnet werden, die eigentlich der Vermieter tragen müsste. Dieser Artikel erklärt verständlich, welche Müllkosten 2026 umlagefähig sind, welche nicht, und wie Sie als Mieter reagieren, wenn etwas nicht stimmt."
        },
        {
                "typ": "h2",
                "text": "Rechtsgrundlage: Warum Müllgebühren überhaupt Nebenkosten sind"
        },
        {
                "typ": "text",
                "text": "Die gesetzliche Grundlage für die Umlage von Müllkosten findet sich in der Betriebskostenverordnung. Nach dieser Vorschrift zählen Müllgebühren zu den umlagefähigen Betriebskosten, wobei Voraussetzung eine wirksame Vereinbarung im Mietvertrag ist. Das bedeutet konkret: Nur wenn im Mietvertrag ausdrücklich Betriebskosten vereinbart wurden, auf die Betriebskostenverordnung verwiesen wird oder Müllgebühren dort konkret genannt sind, darf der Vermieter diese Kosten überhaupt auf Sie umlegen. Fehlt eine solche Klausel, sind Müllkosten grundsätzlich nicht umlagefähig und müssen vom Vermieter selbst getragen werden."
        },
        {
                "typ": "h2",
                "text": "Was gehört zu den umlagefähigen Müllkosten?"
        },
        {
                "typ": "text",
                "text": "Zu den umlagefähigen Kosten der Müllbeseitigung zählen die eigentliche Müllabfuhr durch kommunale Betriebe oder private Entsorger sowie nicht-öffentliche Maßnahmen zur Müllbeseitigung, der Betrieb von Müllkompressoren, Müllschluckern, Müllabsauganlagen und Müllmengenerfassungsanlagen einschließlich der Kosten für Berechnung und Aufteilung. Auch die Entsorgung von Gartenabfällen und die Reinigung der Mülltonnen bei Mietverträgen ab dem 1. Januar 2004 gehören dazu."
        },
        {
                "typ": "liste",
                "items": [
                        "Gebühren der kommunalen Müllabfuhr für Restmüll-, Bio- und Papiertonnen",
                        "Kosten privater Entsorgungsunternehmen, sofern beauftragt",
                        "Betrieb und Wartung von Müllkompressoren, Müllschluckern und Absauganlagen",
                        "Reinigung des Müllstandplatzes und der Tonnen",
                        "Entsorgung von Gartenabfällen auf dem Grundstück",
                        "Regelmäßige Sperrmüllabholungen, wenn Verursacher nicht ermittelbar sind"
                ]
        },
        {
                "typ": "h2",
                "text": "Was der Vermieter nicht umlegen darf"
        },
        {
                "typ": "text",
                "text": "Nicht alles rund um die Mülltonne darf abgerechnet werden. Nicht umlagefähig sind Anschaffungskosten für Mülltonnen, der Ersatz beschädigter Container, Bußgelder wegen falscher Mülltrennung oder einmalige Sondermaßnahmen wie Entrümpelungen. Auch Container für Gelben Sack oder Altpapier, die keiner Gebührenpflicht unterliegen, sind in der Regel nicht Bestandteil der umlagefähigen Müllkosten, da für diese meist kein direktes Entgelt anfällt."
        },
        {
                "typ": "liste",
                "items": [
                        "Anschaffung neuer Mülltonnen oder Container",
                        "Reparatur oder Ersatz beschädigter Behälter",
                        "Bußgelder wegen fehlerhafter Mülltrennung",
                        "Einmalige Entrümpelungen oder Sonderentsorgungen ohne erkennbaren Verursacher",
                        "Kosten, die durch unwirtschaftliches Handeln des Vermieters entstehen"
                ]
        },
        {
                "typ": "h2",
                "text": "Fehlwurf-Kontrollen und Mülltrennung: Was der BGH 2022 entschieden hat"
        },
        {
                "typ": "text",
                "text": "Ein praxisrelevantes Urteil betrifft die Kontrolle der Mülltrennung: Die Kosten eines externen Dienstleisters für die regelmäßige Kontrolle der Restmüllbehälter auf Einhaltung der satzungsmäßigen Vorgaben zur Mülltrennung und für die bei fehlerhafter Trennung erfolgende Nachsortierung von Hand sind im Wohnraummietverhältnis nach § 2 Nr. 8 der Betriebskostenverordnung umlegbare Betriebskosten. Diese Entscheidung geht auf ein BGH-Urteil vom 5. Oktober 2022 zurück. Für Mieter bedeutet das: Auch wenn Sie selbst korrekt trennen, können Sie über die Umlage indirekt an den Kosten beteiligt werden, die durch das Fehlverhalten anderer Hausbewohner entstehen."
        },
        {
                "typ": "verweis",
                "ziel": "bgh-urteile-mietrecht-nebenkosten-2026",
                "text": "Eine Übersicht weiterer aktueller Gerichtsentscheidungen zu Nebenkosten, nicht nur zu Müll, sondern zu allen Betriebskostenarten, finden Sie in unserer Zusammenfassung der wichtigsten BGH-Urteile."
        },
        {
                "typ": "h2",
                "text": "Der richtige Verteilerschlüssel: Wohnfläche, Personenzahl oder Tonnen?"
        },
        {
                "typ": "text",
                "text": "Ein häufiger Streitpunkt bei Müllgebühren ist der gewählte Verteilerschlüssel. Maßgeblich ist zuerst der Mietvertrag. Ist nichts vereinbart, wird nach dem Anteil der Wohnfläche umgelegt (§ 556a Abs. 1 Satz 1 BGB); wird die Müllmenge je Wohnung erfasst, etwa durch eine Müllmengenerfassungsanlage, ist ein Maßstab zu wählen, der diese Verursachung berücksichtigt (Satz 2). Vereinbart werden kann auch eine Verteilung nach Personenzahl. Dabei gilt die Verteilung nach Personenzahl oft als sachgerechter, da das Müllaufkommen meist stärker von der Bewohnerzahl als von der Wohnungsgröße abhängt. Wichtig ist in jedem Fall, dass der einmal gewählte Schlüssel konsequent und einheitlich auf alle Mieteinheiten angewendet wird."
        },
        {
                "typ": "verweis",
                "ziel": "wasserkosten-und-kaltwasserzaehler-in-der-nebenkostenabrechnung",
                "text": "Wie Verteilerschlüssel bei einer anderen verbrauchsabhängigen Kostenart korrekt angewendet werden, erfahren Sie in unserem Ratgeber zu Wasserkosten und Kaltwasserzählern."
        },
        {
                "typ": "h2",
                "text": "Sonderfall: Direkte Gebührenveranlagung durch die Gemeinde"
        },
        {
                "typ": "text",
                "text": "In manchen Kommunen erhält jede Wohneinheit eine eigene Müllgebührenveranlagung direkt von der Gemeinde. In diesem Fall entfällt die Umlage über die Nebenkostenabrechnung, und Sie zahlen die Gebühr direkt an die Gemeinde, ohne dass ein weiterer Posten in der Abrechnung erscheint. Prüfen Sie daher, ob Ihre Kommune dieses Modell anwendet, dann sollte in der Nebenkostenabrechnung Ihres Vermieters keine zusätzliche Müllposition auftauchen."
        },
        {
                "typ": "h2",
                "text": "Wirtschaftlichkeitsgebot: Wenn der Vermieter unnötig teuer entsorgt"
        },
        {
                "typ": "text",
                "text": "Vermieter sind an das sogenannte Wirtschaftlichkeitsgebot gebunden. Bestellt der Vermieter zusätzliche Mülltonnen oder häufigere Leerungen, ohne dass dies erforderlich ist, kann dies gegen dieses Gebot verstoßen, und überhöhte Kosten sind als Klärungspunkt in der Abrechnung aufzunehmen. Auch der Einsatz eines externen Müllmanagements ist nur dann umlagefähig, wenn dieser tatsächlich zu einer Kostenersparnis führt, lässt sich das nicht nachweisen, muss der Vermieter die Mehrkosten selbst tragen."
        },
        {
                "typ": "verweis",
                "ziel": "heizkostenabrechnung-vermieterfehler-2026-leitfaden",
                "text": "Ähnliche Fehlerquellen wie unwirtschaftliches Handeln des Vermieters treten auch bei der Heizkostenabrechnung häufig auf, unser Leitfaden zeigt, wie Sie diese erkennen."
        },
        {
                "typ": "h2",
                "text": "Was ist ein normaler Betrag für Müllgebühren?"
        },
        {
                "typ": "text",
                "text": "Um einzuschätzen, ob Ihre Müllkosten im üblichen Rahmen liegen, hilft ein Blick auf regionale und bundesweite Vergleichswerte. Diese schwanken je nach Kommune, Objektgröße und Entsorgungsmodell teils deutlich, geben aber eine erste Orientierung, ob eine Nachforderung plausibel erscheint. Laut Betriebskostenspiegel des Deutschen Mieterbunds (" + DMB_STAND + ") kostet die Müllbeseitigung im Schnitt " + zahlDE(RW.muell, 2) + " Euro pro Quadratmeter und Monat, für eine 75-Quadratmeter-Wohnung also rund " + zahlDE(RW.muell * 75 * 12, 0) + " Euro im Jahr."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenspiegel-2024",
                "text": "Im DMB Betriebskostenspiegel finden Sie bundesweite Durchschnittswerte, mit denen Sie Ihre eigenen Müllkosten realistisch einordnen können."
        },
        {
                "typ": "h2",
                "text": "Auch andere Betriebskostenarten verändern sich"
        },
        {
                "typ": "text",
                "text": "Nicht nur bei den Müllgebühren gibt es regelmäßig Änderungen in der Umlagefähigkeit einzelner Kostenpositionen. Ein bekanntes Beispiel aus jüngerer Zeit betrifft eine ganz andere Kostenart, die seit einer Gesetzesänderung nicht mehr pauschal umgelegt werden darf."
        },
        {
                "typ": "verweis",
                "ziel": "kabelanschluss-nicht-umlagefaehig",
                "text": "Welche Kostenart seit Juli 2024 nicht mehr auf Mieter umgelegt werden darf, lesen Sie in unserem Artikel zum Kabelanschluss."
        },
        {
                "typ": "h2",
                "text": "Was tun bei überhöhten oder unklaren Müllkosten?"
        },
        {
                "typ": "text",
                "text": "Wenn Sie den Eindruck haben, dass Ihre Müllkosten zu hoch angesetzt sind, ein falscher Verteilerschlüssel verwendet wurde oder nicht umlagefähige Posten enthalten sind, sollten Sie die Abrechnung genau prüfen und gegebenenfalls fristgerecht widersprechen. Wichtig ist dabei, die gesetzlichen Fristen im Blick zu behalten, da ein verspäteter Widerspruch Ihre Erfolgschancen erheblich mindern kann."
        },
        {
                "typ": "verweis",
                "ziel": "widerspruch-nebenkostenabrechnung",
                "text": "Eine konkrete Anleitung samt Musterformulierung für Ihren Widerspruch finden Sie in unserem Ratgeber zum Widerspruch gegen die Nebenkostenabrechnung."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenabrechnung-fristen-und-verjaehrung-2026",
                "text": "Welche Fristen für Vermieter und Mieter bei der gesamten Betriebskostenabrechnung gelten, erklären wir ausführlich in unserem Fristen-Ratgeber."
        },
        {
                "typ": "hinweis",
                "text": "Prüfen Sie bei Ihrer nächsten Nebenkostenabrechnung gezielt, ob die Position Müll im Mietvertrag als umlagefähig genannt ist, welcher Verteilerschlüssel angewendet wurde und ob einmalige oder nicht umlagefähige Posten wie Bußgelder oder Anschaffungskosten enthalten sind."
        },
        {
                "typ": "cta",
                "text": "Jetzt Abrechnung kostenlos prüfen lassen."
        }
],
      // Fragenblock (23.10.2026): Fragen aus Search Console (28 Tage).
      // Belegt mit § 556 Abs. 1, § 556a Abs. 1 und 2 BGB, § 1 Abs. 1 und
      // § 2 Nr. 8 BetrKV (gesetze-im-internet.de, abgerufen 23.10.2026) und
      // dem DMB-Betriebskostenspiegel. Werte seit 12.12.2026 aus
      // BUSINESS.RICHTWERTE und RICHTWERTE_AUSGABE (ziehen automatisch mit).
      faq: [
        { frage: "Werden Müllgebühren nach Personen oder nach Quadratmetern verteilt?", antwort: "Zuerst gilt, was im Mietvertrag vereinbart ist; das kann auch die Personenzahl sein. Ist nichts vereinbart, wird nach dem Anteil der Wohnfläche verteilt (§ 556a Abs. 1 Satz 1 BGB). Wird die Müllmenge je Wohnung erfasst, etwa mit einer Müllmengenerfassungsanlage, muss der Maßstab diese Verursachung berücksichtigen (Satz 2). Auf eine solche Verteilung darf der Vermieter auch einseitig umstellen, in Textform und nur vor Beginn eines Abrechnungszeitraums (§ 556a Abs. 2 BGB)." },
        { frage: "Wer zahlt die Müllgebühren: Mieter oder Vermieter?", antwort: "Die Gebühren der Müllabfuhr sind Betriebskosten (§ 2 Nr. 8 BetrKV). Der Mieter trägt sie nur, wenn der Mietvertrag die Umlage der Betriebskosten vereinbart (§ 556 Abs. 1 BGB), sonst bleiben sie beim Vermieter. Rechnet die Gemeinde die Gebühr direkt mit den Bewohnern ab, darf sie nicht zusätzlich in der Nebenkostenabrechnung stehen." },
        { frage: "Wie viel Müllgebühren sind normal?", antwort: "Laut Betriebskostenspiegel des Deutschen Mieterbunds (" + DMB_STAND + ") im Schnitt " + zahlDE(RW.muell, 2) + " € pro Quadratmeter und Monat, bei 75 m² also rund " + zahlDE(RW.muell * 75 * 12, 0) + " € im Jahr. Die Gebühren unterscheiden sich je nach Kommune deutlich. Ein höherer Betrag ist ein Anlass, die Belege anzusehen, aber noch kein Beweis für einen Fehler." },
        { frage: "Welche Müllkosten darf der Vermieter umlegen?", antwort: "Nach § 2 Nr. 8 BetrKV die Gebühren der Müllabfuhr, die Kosten vergleichbarer nicht öffentlicher Entsorgung sowie den Betrieb von Müllkompressoren, Müllschluckern, Müllabsauganlagen und Müllmengenerfassungsanlagen einschließlich Berechnung und Aufteilung. Die Anschaffung oder der Ersatz von Tonnen gehört nicht dazu, weil Betriebskosten laufend entstehen müssen (§ 1 Abs. 1 BetrKV)." },
      ],
    },
    {
      id: "wasserkosten-und-kaltwasserzaehler-in-der-nebenkostenabrechnung",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 556a BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556a.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 112/10 vom 17.11.2010 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20112%2F10%22" },
      ],
      // SEO-LAUF 18.10.2026: 249 Impressionen, Ø Position 7,4, 0 Klicks. Bisher
      // ohne eigenen Suchtitel ("Wasserkosten und Zähler prüfen | …") und
      // ohne Beschreibung. 0,29 € = DMB-Richtwert Wasser/Abwasser
      // (business.js, RICHTWERTE.wasser_abwasser); bei neuer DMB-Ausgabe
      // hier, in metaBeschreibung und im Absatz "Zur Orientierung" mitziehen.
      seoTitel: "Wasserabrechnung prüfen: Ø 0,29 €/m², Zähler und Eichfrist",
      metaBeschreibung: "Wasser und Abwasser kosten Mieter im Schnitt 0,29 € pro m² und Monat (DMB). Was umlagefähig ist, was bei abgelaufener Eichfrist gilt und wie Sie prüfen.",
      titelKurz: "Wasserkosten und Zähler prüfen",
      titel: "Wasserkosten und Kaltwasserzähler in der Nebenkostenabrechnung 2026: Was Mieter wissen müssen",
      teaser: "Wasserkosten zählen zu den größten Posten in der Nebenkostenabrechnung und Kaltwasserzähler sind dabei oft eine Fehlerquelle. Erfahren Sie, welche Kosten umlagefähig sind, wie die Eichpflicht funktioniert und wie Sie Ihre Abrechnung selbst prüfen.",
      datum: "Juli 2026",
      aktualisiert: "Oktober 2026",
      lesezeit: "8 Min.",
      bild: "/artikelbilder/wasserkosten-und-kaltwasserzaehler-in-der-nebenkostenabrechnung.jpg",
      bildAlt: "Mehrere Wasserzähler an Rohren an einer Wand",
      kategorie: "Mietrecht",
      keywords: [],
      inhalt: [
        {
                "typ": "intro",
                "text": "Nach den Heizkosten sind Wasserkosten der zweithäufigste Streitpunkt in der Nebenkostenabrechnung. Viele Mieter wissen nicht genau, welche Positionen rund um Kaltwasser und Kaltwasserzähler überhaupt umgelegt werden dürfen und worauf sie bei der Prüfung ihrer Abrechnung achten sollten. Dieser Ratgeber erklärt die aktuelle Rechtslage 2026 verständlich und zeigt, wie Sie typische Fehler erkennen."
        },
        {
                "typ": "h2",
                "text": "Welche Wasserkosten dürfen in der Nebenkostenabrechnung stehen?"
        },
        {
                "typ": "text",
                "text": "Die gesetzliche Grundlage für die Umlage von Wasserkosten bildet § 2 Nr. 2 der Betriebskostenverordnung (BetrKV). Danach dürfen die Kosten der Wasserversorgung auf Basis der Rechnung des Versorgers, Grundgebühren, die Miete für Wasserzähler sowie deren Ablesung auf die Mieter umgelegt werden. Ebenso zählen die Kosten der Verbrauchserfassung und -aufteilung durch externe Messdienstleister zu den umlagefähigen Positionen."
        },
        {
                "typ": "liste",
                "items": [
                        "Frischwasserkosten laut Rechnung des kommunalen Wasserversorgers",
                        "Grundgebühr für den Wasseranschluss",
                        "Miete für Kaltwasserzähler und deren Ablesung",
                        "Eichkosten für die Wasserzähler",
                        "Kosten der Verbrauchserfassung durch externe Dienstleister (z. B. Ista, Techem, Minol)"
                ]
        },
        {
                "typ": "text",
                "text": "Nicht umlagefähig sind dagegen einmalige Reparaturen an Wasserleitungen oder die Beseitigung von Wasserschäden, da es sich hierbei um Instandhaltungskosten handelt, die der Vermieter selbst tragen muss. Ebenfalls problematisch ist es, wenn Wasserkosten für ausschließlich gewerblich genutzte Flächen im selben Gebäude auf Wohnmieter mitverteilt werden, obwohl der Verbrauch klar zuordenbar wäre."
        },
        {
                "typ": "h2",
                "text": "Kaltwasserzähler: Eichpflicht und was bei abgelaufener Eichung gilt"
        },
        {
                "typ": "text",
                "text": "Kaltwasserzähler unterliegen einer gesetzlichen Eichpflicht nach dem Mess- und Eichgesetz (MessEG). Die Eichfrist für Kaltwasserzähler beträgt sechs Jahre, während Warmwasserzähler bereits nach fünf Jahren neu geeicht werden müssen. Ist diese Frist abgelaufen, spricht keine Vermutung mehr dafür, dass die abgelesenen Werte stimmen."
        },
        {
                "typ": "text",
                "text": "Was dann gilt, hat der Bundesgerichtshof mit Urteil vom 17. November 2010 (Az. VIII ZR 112/10) entschieden: Der Vermieter darf die Werte eines nicht mehr geeichten Zählers zwar verwenden, muss aber beweisen, dass sie stimmen, etwa mit dem Prüfbericht einer staatlich anerkannten Prüfstelle. Gelingt ihm das nicht, sind die Werte nicht verwertbar, und der Verbrauch muss anders ermittelt werden, zum Beispiel durch Schätzung anhand früherer Abrechnungen. Ein pauschales Kürzungsrecht wie bei der Heizkostenverordnung gibt es für Kaltwasser nicht. Für die rechtzeitige Erneuerung der Zähler ist der Vermieter verantwortlich."
        },
        {
                "typ": "hinweis",
                "text": "Prüfen Sie in Ihrer Abrechnung oder im Zählerprotokoll, ob ein Eichdatum bzw. Prüfjahr angegeben ist. Fehlt diese Angabe oder liegt sie mehr als sechs Jahre zurück, sollten Sie dies schriftlich gegenüber dem Vermieter ansprechen."
        },
        {
                "typ": "h2",
                "text": "Muss Kaltwasser überhaupt nach Verbrauch abgerechnet werden?"
        },
        {
                "typ": "text",
                "text": "Anders als bei Heizung und Warmwasser gibt es für Kaltwasser keine gesetzliche Pflicht zur verbrauchsabhängigen Abrechnung. Sind jedoch Wasserzähler in den Wohnungen installiert, sollte der tatsächliche Verbrauch als Verteilerschlüssel herangezogen werden, weil dies dem Wirtschaftlichkeitsgebot entspricht und die gerechteste Verteilung zwischen Wenig- und Vielverbrauchern ermöglicht."
        },
        {
                "typ": "text",
                "text": "Fehlen individuelle Wasserzähler, wird häufig ersatzweise nach der Personenzahl je Wohneinheit abgerechnet, da der Wasserverbrauch stark von der Anzahl der Bewohner abhängt. Eine Verteilung allein nach Wohnfläche ist zulässig, gilt aber als weniger gerecht, weil sie die tatsächliche Nutzung nicht berücksichtigt."
        },
        {
                "typ": "liste",
                "items": [
                        "Verbrauch nach geeichtem Wasserzähler, fairster und empfohlener Maßstab",
                        "Personenzahl pro Wohnung, gängiger Ersatzschlüssel ohne Einzelzähler",
                        "Wohnfläche, zulässig, aber weniger verursachungsgerecht"
                ]
        },
        {
                "typ": "text",
                "text": "Zur Orientierung: Laut Betriebskostenspiegel des Deutschen Mieterbunds (" + DMB_STAND + ") kosten Wasser und Abwasser im Schnitt " + zahlDE(RW.wasser_abwasser, 2) + " Euro pro Quadratmeter und Monat. Für eine 75-Quadratmeter-Wohnung sind das rund " + zahlDE(RW.wasser_abwasser * 75 * 12, 0) + " Euro im Jahr. Liegt Ihr Betrag deutlich darüber, ist das kein Beweis für einen Fehler, aber ein guter Grund, die Rechnung des Versorgers und die Zählerstände einzusehen."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenspiegel-2024",
                "text": "Wie sich Ihre Wasserkosten im bundesweiten Vergleich einordnen, zeigt der aktuelle DMB Betriebskostenspiegel mit Durchschnittswerten für alle Kostenarten."
        },
        {
                "typ": "h2",
                "text": "Typische Fehler in der Wasserkostenabrechnung"
        },
        {
                "typ": "text",
                "text": "Ein häufiger Streitpunkt ist der nachträgliche Wechsel des Verteilerschlüssels. Einseitig darf der Vermieter den Maßstab nur in eine Richtung ändern: Nach § 556a Abs. 2 BGB kann er durch Erklärung in Textform bestimmen, dass künftig ganz oder teilweise nach erfasstem Verbrauch abgerechnet wird, und zwar nur vor Beginn eines Abrechnungszeitraums. Andere einseitige Wechsel deckt das Gesetz nicht. Ebenso problematisch ist die Umlage von Wasserkosten für leerstehende Wohnungen: Diese Kosten trägt der Vermieter, sie dürfen nicht anteilig auf die übrigen Mieter verteilt werden."
        },
        {
                "typ": "liste",
                "items": [
                        "Verteilerschlüssel wurde ohne vertragliche Grundlage geändert",
                        "Kosten für Gartenbewässerung oder Gewerbeflächen wurden mitabgerechnet",
                        "Leerstehende Wohnungen wurden bei der Verteilung übergangen",
                        "Zählerstände von Einzelzählern plus Allgemeinverbrauch stimmen nicht mit dem Hauptzähler überein",
                        "Eichfrist der Kaltwasserzähler ist abgelaufen"
                ]
        },
        {
                "typ": "text",
                "text": "Auch die formellen Anforderungen an die Abrechnung selbst spielen eine Rolle: Nach § 556 Abs. 3 Satz 2 BGB muss die Abrechnung verständlich und nachvollziehbar sein. Der Bundesgerichtshof hat in seiner Rechtsprechung hohe Anforderungen an diese Transparenz gestellt, sodass unklare oder unvollständige Angaben zu Wasserkosten formell angreifbar sein können."
        },
        {
                "typ": "verweis",
                "ziel": "bgh-urteile-mietrecht-nebenkosten-2026",
                "text": "Welche weiteren aktuellen BGH-Entscheidungen für Nebenkostenabrechnungen relevant sind, lesen Sie in unserer Übersicht der wichtigsten Urteile 2026."
        },
        {
                "typ": "h2",
                "text": "Was tun bei Zweifeln an der Wasserkostenabrechnung?"
        },
        {
                "typ": "text",
                "text": "Wenn Ihnen die Wasserkosten in Ihrer Abrechnung zu hoch erscheinen oder Sie einen der oben genannten Fehler vermuten, haben Sie als Mieter das Recht, Einsicht in die Belege zu verlangen. Fordern Sie die Rechnung des Wasserversorgers sowie das Ablese- und Eichprotokoll der Zähler an und vergleichen Sie die dort genannten Werte mit den Angaben in Ihrer Abrechnung."
        },
        {
                "typ": "verweis",
                "ziel": "widerspruch-nebenkostenabrechnung",
                "text": "Wie Sie formal korrekt Widerspruch gegen eine fehlerhafte Abrechnung einlegen und welche Fristen dabei gelten, erklärt unsere ausführliche Anleitung mit Musterschreiben."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenabrechnung-fristen-und-verjaehrung-2026",
                "text": "Wie lange Ihr Vermieter überhaupt Zeit hat, die Abrechnung zu erstellen, und wann Nachforderungen verjähren, erfahren Sie in unserem Beitrag zu Fristen und Verjährung."
        },
        {
                "typ": "text",
                "text": "Da Warmwasserkosten häufig gemeinsam mit Heizkosten abgerechnet werden und ähnliche Fehlerquellen wie bei Kaltwasserzählern aufweisen, lohnt sich bei gemischten Anlagen auch ein Blick auf die Heizkostenabrechnung."
        },
        {
                "typ": "verweis",
                "ziel": "heizkostenabrechnung-vermieterfehler-2026-leitfaden",
                "text": "Wenn Ihre Wohnung auch über eine zentrale Warmwasserversorgung verfügt, zeigt unser Leitfaden zu Vermieterfehlern bei der Heizkostenabrechnung weitere typische Stolperfallen."
        },
        {
                "typ": "verweis",
                "ziel": "kabelanschluss-nicht-umlagefaehig",
                "text": "Nicht jede Position, die im Mietvertrag als Nebenkosten aufgeführt wird, darf tatsächlich umgelegt werden: ein Beispiel dafür ist der Kabelanschluss, der seit Juli 2024 nicht mehr umlagefähig ist."
        },
        {
                "typ": "hinweis",
                "text": "Dieser Artikel ersetzt keine individuelle Rechtsberatung. Bei komplexen oder strittigen Fällen empfiehlt sich der Gang zu einem Fachanwalt für Mietrecht oder zum örtlichen Mieterverein."
        },
        {
                "typ": "cta",
                "text": "Jetzt Abrechnung kostenlos prüfen lassen."
        }
],
    },
    {
      id: "betriebskostenabrechnung-fristen-und-verjaehrung-2026",
      quellen: [
        { titel: "§ 195 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__195.html" },
        { titel: "§ 199 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__199.html" },
        { titel: "§ 286 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__286.html" },
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 107/08 vom 21.01.2009 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20107%2F08%22" },
      ],
      // SEO-LAUF 18.10.2026: 491 Impressionen in 28 Tagen bei Ø Position 8,0,
      // aber 0 Klicks. Der Titel nennt jetzt den konkreten Stichtag, nach
      // dem Mieter mit der Abrechnung in der Hand suchen.
      // SEO-LAUF 23.10.2026: 1.247 Impressionen in 28 Tagen (7 Tage: 829) bei
      // Ø Position 7,5, CTR weiter 0,1 %, obwohl der Titel vom 18.10. seit dem
      // Crawl am 18.10. live ist. Häufigste sichtbare Suchanfrage: "wann kommt
      // die nebenkostenabrechnung 2026" (und Varianten). Titel jetzt als
      // genau diese Frage mit Antwort; Kurzantwort-Block oben, BGH zum Zugang.
      // SEO-LAUF 20.11.2026: 7.029 Impressionen in 28 Tagen, Ø Position 6,7,
      // CTR 0,4 %. Gesucht wird ganz überwiegend mit dem laufenden Jahr
      // ("wann kommt die nebenkostenabrechnung 2026": 333 Impressionen, dazu
      // Varianten mit zusammen rund 300; mit dem Vorjahr nur rund 60). Titel
      // und Überschrift nannten bisher das Vorjahr ("… 2025?"), die Suchenden
      // meinen die Abrechnung, die {JAHR} kommt. Jetzt nennt der Titel die
      // Frage in ihrer Wortwahl und den Stichtag; die Beschreibung klärt, für
      // welches Jahr abgerechnet wird. Quelle Stichtag: § 556 Abs. 3 Satz 2 BGB.
      seoTitel: "Wann kommt die Nebenkostenabrechnung {JAHR}? Frist 31.12.{JAHR}",
      metaBeschreibung: "Bis wann muss die Abrechnung für {VORJAHR} da sein? Stichtag 31.12.{JAHR}. Was bei Verspätung gilt, wann die Nachzahlung entfällt, mit Fristenrechner.",
      aktualisiert: "November 2026",
      titelKurz: "Fristen und Verjährung 2026",
      // SEO-LAUF 29.10.2026: Google zeigte in der Trefferliste nicht den
      // <title> (seit 23.10. "Wann kommt die Nebenkostenabrechnung …?"),
      // sondern diese Überschrift ("Betriebskostenabrechnung 2026: Fristen und
      // Verjährung"), geprüft bei google.de am 29.10.2026. Google nutzt laut
      // Search Central ("Influencing your title links") u. a. die
      // Hauptüberschrift, wenn sie besser zum Inhalt zu passen scheint.
      // Überschrift deshalb an die Suchfrage angeglichen; Titel und H1 sagen
      // jetzt dasselbe. URL unverändert.
      titel: "Wann kommt die Nebenkostenabrechnung {JAHR}? Fristen und Verjährung",
      teaser: "Wann muss der Vermieter abrechnen, wie lange können Sie widersprechen und ab wann sind Nachforderungen verjährt? Der komplette Überblick über alle Fristen rund um die Betriebskostenabrechnung 2026.",
      datum: "Juli 2026",
      lesezeit: "9 Min.",
      bild: "/artikelbilder/betriebskostenabrechnung-fristen-und-verjaehrung-2026.jpg",
      bildAlt: "Kalender mit markierten Terminen",
      kategorie: "Mietrecht",
      keywords: [],
      inhalt: [
        {
                "typ": "intro",
                "text": "Die Betriebskostenabrechnung ist für viele Mieterinnen und Mieter ein jährliches Ärgernis: Zu spät zugestellt, unverständlich aufgebaut oder mit einer überraschenden Nachforderung versehen. Doch das Gesetz gibt klare Fristen vor, an die sich sowohl Vermieter als auch Mieter halten müssen. Wer diese Fristen kennt, kann unberechtigte Nachzahlungen abwehren und weiß genau, wie lange er selbst noch Ansprüche geltend machen kann."
        },
        // Kurzantwort (SEO-LAUF 23.10.2026): beantwortet die häufigste
        // Suchanfrage direkt oben, für Leser und für KI-Übersichten. Beide
        // Lesarten von "Nebenkostenabrechnung {JAHR}" (Abrechnung, die {JAHR}
        // kommt, und Abrechnung über das Jahr {JAHR}). Quelle: § 556 Abs. 3
        // BGB (gesetze-im-internet.de, abgerufen 23.10.2026).
        {
                "typ": "h2",
                "text": "Kurz beantwortet: Wann kommt die Nebenkostenabrechnung {JAHR}?"
        },
        {
                "typ": "liste",
                "items": [
                        "Abrechnung für {VORJAHR} (Zeitraum 1. Januar bis 31. Dezember {VORJAHR}): Sie muss spätestens am 31. Dezember {JAHR} bei Ihnen sein (§ 556 Abs. 3 Satz 2 BGB).",
                        "Abrechnung für das laufende Jahr {JAHR}: Sie kommt erst {FOLGEJAHR}, spätestens am 31. Dezember {FOLGEJAHR}.",
                        "Weicht der Abrechnungszeitraum vom Kalenderjahr ab, etwa 1. Juli bis 30. Juni, endet die Frist zwölf Monate nach dem Ende dieses Zeitraums.",
                        "Einen früheren gesetzlichen Termin gibt es nicht. Der Vermieter darf die zwölf Monate ausschöpfen.",
                        "Maßgeblich ist, wann die Abrechnung bei Ihnen ankommt, nicht wann sie abgeschickt wurde (BGH, Urteil vom 21. Januar 2009, VIII ZR 107/08).",
                        "Kommt sie zu spät, kann der Vermieter keine Nachzahlung mehr verlangen, es sei denn, er hat die Verspätung nicht zu vertreten (§ 556 Abs. 3 Satz 3 BGB). Ein Guthaben muss er trotzdem auszahlen."
                ]
        },
        {
                "typ": "h2",
                "text": "Die 12-Monats-Frist: Wann muss der Vermieter abrechnen?"
        },
        {
                "typ": "text",
                "text": "Grundlage für alle Fristen rund um die Betriebskostenabrechnung ist § 556 Abs. 3 BGB. Danach muss der Vermieter über die geleisteten Vorauszahlungen jährlich abrechnen und die Abrechnung dem Mieter spätestens bis zum Ablauf des zwölften Monats nach Ende des Abrechnungszeitraums zukommen lassen. Endet der Abrechnungszeitraum beispielsweise am 31. Dezember 2025, muss die Abrechnung spätestens am 31. Dezember 2026 im Briefkasten des Mieters liegen. Entscheidend ist dabei nicht das Datum auf der Abrechnung oder der Poststempel, sondern der tatsächliche Zugang beim Mieter."
        },
        {
                "typ": "text",
                "text": "Diese Zwölf-Monats-Frist ist eine sogenannte Ausschlussfrist. Das bedeutet: Es gibt keine Kulanz, keine automatische Verlängerung und keine Gnadenfrist. Versäumt der Vermieter diesen Termin, verliert er grundsätzlich das Recht, eine Nachzahlung von Ihnen zu verlangen, selbst wenn die Abrechnung inhaltlich korrekt wäre."
        },
        {
                "typ": "h2",
                "text": "Was passiert bei Fristversäumnis des Vermieters?"
        },
        {
                "typ": "text",
                "text": "Kommt die Betriebskostenabrechnung erst nach Ablauf der Zwölf-Monats-Frist bei Ihnen an, sind eventuelle Nachforderungen ausgeschlossen. Ein Guthaben aus derselben Abrechnung steht Ihnen als Mieter hingegen weiterhin zu: die Frist schützt nur Sie, nicht den Vermieter. Eine Ausnahme gilt nur dann, wenn der Vermieter die Verspätung nachweislich nicht zu vertreten hat, etwa weil ein Energieversorger selbst extrem spät abgerechnet hat. Solche Fälle sind in der Praxis jedoch selten und müssen vom Vermieter konkret belegt werden."
        },
        {
                "typ": "hinweis",
                "text": "Zahlen Sie eine verspätet zugestellte Nachforderung aus Unwissenheit, können Sie das Geld später zurückverlangen. Prüfen Sie daher bei jeder Abrechnung zuerst das Zugangsdatum, bevor Sie überweisen."
        },
        // SEO-LAUF 23.10.2026: Zugang und Postversand. Primärquelle:
        // BGH-Pressemitteilung Nr. 016/2009 zum Urteil vom 21.01.2009,
        // VIII ZR 107/08 (bundesgerichtshof.de, abgerufen 23.10.2026).
        {
                "typ": "h2",
                "text": "Zugang zählt, nicht der Poststempel: was der BGH verlangt"
        },
        {
                "typ": "text",
                "text": "Der Bundesgerichtshof hat entschieden, dass die rechtzeitige Absendung nicht genügt: Die Abrechnung muss dem Mieter noch innerhalb der Frist zugegangen sein (Urteil vom 21. Januar 2009, VIII ZR 107/08). Für einen einfachen Brief, der zur Post gegeben wurde, gibt es keinen Anscheinsbeweis, dass er angekommen ist. Den Zugang muss also der Vermieter beweisen. Geht die Abrechnung auf dem Postweg verloren oder verzögert sie sich, kann sich der Vermieter nicht ohne Weiteres darauf berufen, er habe das nicht zu vertreten: Die Post ist seine Erfüllungsgehilfin (§ 278 BGB). Ob eine Verzögerung ihm zuzurechnen ist, hängt nach dem BGH von den Umständen des Einzelfalls ab."
        },
        {
                "typ": "hinweis",
                "text": "Notieren Sie, an welchem Tag die Abrechnung bei Ihnen ankam, und heben Sie den Umschlag auf. Kommt sie erst nach dem 31. Dezember, ist dieses Datum Ihr wichtigstes Argument gegen eine Nachforderung."
        },
        {
                "typ": "verweis",
                "ziel": "bgh-urteile-mietrecht-nebenkosten-2026",
                "text": "Wie der Bundesgerichtshof die Ausschlussfrist in der Praxis auslegt und welche aktuellen Urteile Mieter kennen sollten, erfahren Sie im Überblick zu den neuesten BGH-Entscheidungen zu Nebenkosten."
        },
        {
                "typ": "h2",
                "text": "Die Widerspruchsfrist: Wie lange können Sie sich wehren?"
        },
        {
                "typ": "text",
                "text": "Neben der Frist für den Vermieter gibt es auch eine Frist für Sie als Mieter: Sie haben ab Zugang der Abrechnung zwölf Monate Zeit, um formell oder inhaltlich begründete Einwendungen zu erheben, etwa wenn Kostenpositionen falsch berechnet, nicht umlagefähige Posten enthalten sind oder der Verteilerschlüssel nicht stimmt. Lassen Sie diese Frist verstreichen, gilt die Abrechnung grundsätzlich als anerkannt, auch wenn sie tatsächlich fehlerhaft war."
        },
        {
                "typ": "verweis",
                "ziel": "widerspruch-nebenkostenabrechnung",
                "text": "Eine konkrete Anleitung samt Musterformulierung für einen fristgerechten Widerspruch finden Sie im Ratgeber zum Widerspruch gegen die Nebenkostenabrechnung."
        },
        {
                "typ": "h2",
                "text": "Verjährung: Wann sind Ansprüche endgültig weg?"
        },
        {
                "typ": "text",
                "text": "Neben der Ausschlussfrist des § 556 BGB gibt es eine zweite, oft übersehene zeitliche Grenze: die reguläre Verjährung nach § 195 BGB. Sie beträgt drei Jahre und gilt sowohl für Nachforderungen des Vermieters als auch für Guthabenansprüche des Mieters. Der Fristbeginn richtet sich nach § 199 BGB und startet nicht mit dem Zugang der Abrechnung, sondern erst zum Ende des Kalenderjahres, in dem der Anspruch entstanden ist und die Gegenseite davon Kenntnis hatte oder hätte haben müssen."
        },
        {
                "typ": "liste",
                "items": [
                        "Beispiel: Die Abrechnung geht dem Mieter im Juni 2024 zu, der Zahlungsanspruch entsteht damit 2024.",
                        "Die dreijährige Verjährungsfrist beginnt zum 1. Januar 2025 und endet am 31. Dezember 2027.",
                        "Danach kann weder der Vermieter eine offene Nachzahlung noch der Mieter ein offenes Guthaben gerichtlich durchsetzen.",
                        "Verjährung tritt nicht automatisch ein, sie muss von der betroffenen Partei aktiv eingewendet werden.",
                        "Verhandlungen zwischen Mieter und Vermieter über die Abrechnung können die Verjährung vorübergehend hemmen, eine einfache Mahnung reicht dafür jedoch nicht aus."
                ]
        },
        {
                "typ": "hinweis",
                "text": "Wichtig für die Praxis: Die Zwölf-Monats-Ausschlussfrist und die dreijährige Verjährung sind zwei unterschiedliche Dinge und laufen unabhängig voneinander. Eine fristgerecht zugestellte Abrechnung mit berechtigter Nachforderung bleibt bis zu drei Jahre lang durchsetzbar, auch wenn seit Zustellung schon viel Zeit vergangen ist."
        },
        {
                "typ": "h2",
                "text": "Sonderfall: Auszug und Umzug"
        },
        {
                "typ": "text",
                "text": "Auch wenn Sie bereits ausgezogen sind, ändert sich an den Fristen grundsätzlich nichts. Der Vermieter hat weiterhin zwölf Monate nach Ende des Abrechnungszeitraums Zeit, Ihnen die Abrechnung an Ihre neue Adresse zuzustellen. Eine bereits zurückgezahlte Kaution schützt Sie dabei nicht automatisch vor einer fristgerecht geltend gemachten Nachforderung. Verjährte Ansprüche darf der Vermieter allerdings nicht mehr mit einer noch einbehaltenen Kaution verrechnen."
        },
        {
                "typ": "h2",
                "text": "Checkliste: So behalten Sie den Überblick"
        },
        {
                "typ": "liste",
                "items": [
                        "Zugangsdatum der Abrechnung sofort notieren, es ist der Startpunkt für Ihre Widerspruchsfrist.",
                        "Prüfen, ob der Abrechnungszeitraum korrekt zwölf Monate umfasst und ob die Zwölf-Monats-Frist des Vermieters eingehalten wurde.",
                        "Bei verspäteter Zustellung schriftlich und nachweisbar auf die Ausschlussfrist hinweisen, bevor Sie zahlen.",
                        "Einzelne Kostenpositionen mit üblichen Vergleichswerten abgleichen, um auffällig hohe Posten zu erkennen.",
                        "Innerhalb von zwölf Monaten nach Zugang schriftlich widersprechen, wenn Fehler auffallen.",
                        "Bei älteren Nachforderungen zusätzlich die dreijährige Verjährungsfrist im Blick behalten."
                ]
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenspiegel-2024",
                "text": "Ob Ihre Kostenpositionen im üblichen Rahmen liegen oder auffällig hoch sind, lässt sich am besten mit aktuellen Vergleichswerten aus dem Betriebskostenspiegel prüfen."
        },
        {
                "typ": "verweis",
                "ziel": "heizkostenabrechnung-vermieterfehler-2026-leitfaden",
                "text": "Da die Heizkostenabrechnung besonders fehleranfällig ist, lohnt sich ein Blick in den Leitfaden zu den häufigsten Vermieterfehlern bei der Heizkostenabrechnung, bevor die Widerspruchsfrist abläuft."
        },
        {
                "typ": "verweis",
                "ziel": "kabelanschluss-nicht-umlagefaehig",
                "text": "Tauchen in Ihrer Abrechnung noch Kosten für den Kabelanschluss auf, sollten Sie prüfen, ob diese seit der Gesetzesänderung überhaupt noch umlagefähig sind."
        },
        {
                "typ": "cta",
                "text": "Jetzt Abrechnung kostenlos prüfen lassen."
        }
],
      // Fragenblock (18.10.2026): "Ähnliche Fragen" bei google.de für
      // "nebenkostenabrechnung frist" (abgerufen 18.10.2026).
      // Ergänzt 23.10.2026: drei Fragen aus Search Console ("wann kommt die
      // nebenkostenabrechnung 2026") und "Wird auch oft gesucht" bei google.de
      // ("Nebenkostenabrechnung Zahlungsfrist 14 Tage", "… zu spät").
      faq: [
        // SEO-LAUF 20.11.2026: Frage aus "Weitere Fragen" bei google.de für
        // "wann kommt die nebenkostenabrechnung 2026" (abgerufen 20.11.2026).
        { frage: "Für welches Jahr kommt jetzt die Nebenkostenabrechnung?", antwort: "Für das Vorjahr. Wer {JAHR} eine Abrechnung erhält, bekommt in aller Regel die Abrechnung über {VORJAHR}, wenn der Abrechnungszeitraum dem Kalenderjahr entspricht. Der Vermieter kann erst abrechnen, wenn der Zeitraum abgelaufen ist, und hat danach zwölf Monate Zeit (§ 556 Abs. 3 Satz 2 BGB). Welchen Zeitraum Ihre Abrechnung betrifft, muss auf ihr angegeben sein." },
        { frage: "Wann kommt die Nebenkostenabrechnung {JAHR}?", antwort: "Im Jahr {JAHR} ist die Abrechnung für {VORJAHR} dran: Sie muss spätestens am 31. Dezember {JAHR} bei Ihnen sein (§ 556 Abs. 3 Satz 2 BGB). Die Abrechnung über das laufende Jahr {JAHR} kommt erst {FOLGEJAHR}, spätestens am 31. Dezember {FOLGEJAHR}. Einen früheren gesetzlichen Termin gibt es nicht." },
        { frage: "Reicht es, wenn der Vermieter die Abrechnung am 31. Dezember abschickt?", antwort: "Nein. Die Abrechnung muss Ihnen innerhalb der Frist zugehen, die rechtzeitige Absendung genügt nicht. Für einen einfachen Brief gibt es keinen Anscheinsbeweis, dass er angekommen ist, und Verzögerungen oder Verluste bei der Post muss sich der Vermieter grundsätzlich zurechnen lassen (BGH, Urteil vom 21. Januar 2009, VIII ZR 107/08)." },
        { frage: "Wie lange habe ich Zeit, die Nachzahlung zu bezahlen?", antwort: "Eine feste gesetzliche Zahlungsfrist von 14 oder 30 Tagen gibt es nicht. In Verzug kommen Sie nach einer Mahnung des Vermieters (§ 286 Abs. 1 BGB) oder spätestens 30 Tage nach Fälligkeit und Zugang, wenn die Abrechnung ausdrücklich auf diese Folge hinweist (§ 286 Abs. 3 BGB). Die zwölf Monate für Einwendungen schieben die Zahlung nicht hinaus. Wer Zweifel hat, zahlt unter Vorbehalt und lässt die Abrechnung prüfen." },
        { frage: "Wie lange darf sich der Vermieter mit der Nebenkostenabrechnung Zeit lassen?", antwort: "Zwölf Monate nach Ende des Abrechnungszeitraums (§ 556 Abs. 3 Satz 2 BGB). Läuft der Abrechnungszeitraum vom 1. Januar bis 31. Dezember {VORJAHR}, muss die Abrechnung spätestens am 31. Dezember {JAHR} bei Ihnen sein. Maßgeblich ist der Zugang, nicht das Datum auf dem Schreiben." },
        { frage: "Was passiert, wenn die Nebenkostenabrechnung zu spät kommt?", antwort: "Dann kann der Vermieter keine Nachzahlung mehr verlangen, es sei denn, er hat die Verspätung nicht zu vertreten (§ 556 Abs. 3 Satz 3 BGB). Ein Guthaben aus der Abrechnung muss er Ihnen trotzdem auszahlen." },
        { frage: "Wann muss ich die Nebenkostenabrechnung nicht mehr bezahlen?", antwort: "Wenn sie erst nach Ablauf der Zwölf-Monats-Frist bei Ihnen eingeht, wenn die Forderung verjährt ist (drei Jahre ab dem Ende des Jahres, in dem sie entstanden ist, §§ 195, 199 BGB) oder soweit sie Kosten enthält, die nicht umgelegt werden dürfen. Bei einer formell unwirksamen Abrechnung ist die Nachzahlung erst fällig, wenn eine ordnungsgemäße Abrechnung vorliegt." },
        { frage: "Bis wann kann ich der Nebenkostenabrechnung widersprechen?", antwort: "Bis zum Ablauf des zwölften Monats nach Zugang der Abrechnung (§ 556 Abs. 3 Satz 5 BGB). Danach sind Einwendungen ausgeschlossen, es sei denn, Sie haben die Verspätung nicht zu vertreten." },
        { frage: "Wie lange dürfen Nebenkosten rückwirkend eingefordert werden?", antwort: "Nur über die jährliche Abrechnung und nur, wenn diese innerhalb der Zwölf-Monats-Frist zugegangen ist. Eine so geltend gemachte Nachforderung verjährt nach drei Jahren, gerechnet ab dem Ende des Jahres, in dem die Abrechnung zuging (§§ 195, 199 BGB)." },
      ],
    },
    {
      id: "heizkostenabrechnung-vermieterfehler-2026-leitfaden",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 4 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__4.html" },
        { titel: "§ 5 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__5.html" },
        { titel: "§ 6a HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__6a.html" },
        { titel: "§ 7 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__7.html" },
        { titel: "§ 10 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__10.html" },
        { titel: "§ 12 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__12.html" },
        { titel: "§ 5 CO2KostAufG, Kohlendioxidkostenaufteilungsgesetz (CO2KostAufG) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/co2kostaufg/__5.html" },
        { titel: "§ 7 CO2KostAufG, Kohlendioxidkostenaufteilungsgesetz (CO2KostAufG) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/co2kostaufg/__7.html" },
        { titel: "Anlage CO2KostAufG (Stufenmodell), Kohlendioxidkostenaufteilungsgesetz (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/co2kostaufg/anlage.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
      ],
      seoTitel: "Heizkostenabrechnung: 6 Fehler, die Mieter Geld kosten",
      metaBeschreibung: "Verpasste Frist, falscher Verteilerschlüssel, CO₂-Kosten voll umgelegt: 6 typische Fehler in der Heizkostenabrechnung und wie Sie darauf reagieren.",
      titelKurz: "Heizkostenabrechnung: typische Fehler",
      titel: "Heizkostenabrechnung {JAHR}: Typische Fehler der Vermieter und wie Sie als Mieter reagieren",
      teaser: "Verpasste Frist, falscher Verteilerschlüssel, fehlende CO₂-Aufteilung, alte Zähler: Dieser Leitfaden zeigt typische Fehler in der Heizkostenabrechnung, wann Sie 15 oder 3 Prozent kürzen dürfen und was die Frist für fernablesbare Zähler zum 31. Dezember 2026 bedeutet.",
      datum: "Juli 2026",
      lesezeit: "8 Min.",
      bild: "/artikelbilder/heizkostenabrechnung-vermieterfehler-2026-leitfaden.jpg",
      bildAlt: "Weißer Heizkörper an einer Zimmerwand",
      aktualisiert: "Dezember 2026",
      // Fragenblock (SEO-Lauf 12.12.2026): Medienwelle zur Nachrüstfrist
      // 31.12.2026 (KI-Übersicht bei google.de für "heizkosten 3 prozent
      // kürzen", abgerufen 12.12.2026). Rechtsgrundlagen am 12.12.2026 auf
      // gesetze-im-internet.de geprüft.
      faq: [
        { frage: "Wann darf ich die Heizkostenabrechnung kürzen?", antwort: "Um 15 Prozent, wenn nicht nach Verbrauch abgerechnet wird (§ 12 Abs. 1 Satz 1 HeizkostenV). Um 3 Prozent, wenn vorgeschriebene fernablesbare Zähler fehlen (§ 12 Abs. 1 Satz 2) oder Pflichtinformationen nach § 6a fehlen, etwa der grafische Vorjahresvergleich (§ 12 Abs. 1 Satz 3). Ebenfalls um 3 Prozent, wenn die Aufteilung der CO₂-Kosten nicht ausgewiesen ist (§ 7 Abs. 4 CO2KostAufG). Teilen Sie dem Vermieter die Kürzung mit Begründung mit." },
        { frage: "Ab wann gilt die Pflicht für fernablesbare Zähler?", antwort: "Für Geräte, die nach dem 1. Dezember 2021 eingebaut wurden, gilt sie schon jetzt. Ältere Geräte müssen bis zum 31. Dezember 2026 nachgerüstet oder ausgetauscht sein (§ 5 Abs. 3 HeizkostenV). Bei Abrechnung nach Kalenderjahr ist die erste Abrechnung, die Sie wegen alter Geräte um 3 Prozent kürzen können, die über 2027." },
        { frage: "Welchen Anteil der CO₂-Kosten trägt der Vermieter?", antwort: "Das richtet sich nach dem CO₂-Ausstoß des Gebäudes pro Quadratmeter Wohnfläche und Jahr. In zehn Stufen trägt der Vermieter zwischen 0 Prozent (unter 12 kg) und 95 Prozent (ab 52 kg) der CO₂-Kosten (§ 5 CO2KostAufG mit Anlage)." },
      ],
      kategorie: "Mietrecht",
      keywords: [],
      inhalt: [
        {
                "typ": "intro",
                "text": "Jedes Jahr flattert sie ins Haus: die Heizkostenabrechnung. Und jedes Jahr sorgt sie für Kopfschmerzen, nicht nur wegen der Höhe der Nachzahlung, sondern weil sich in vielen Abrechnungen handfeste Fehler verstecken. Wie oft das vorkommt, ist nicht unabhängig erhoben (dazu gleich mehr). Dieser Ratgeber erklärt, welche Fehler typisch sind, welche Kürzungsrechte Ihnen die Heizkostenverordnung und das CO₂-Kostenaufteilungsgesetz geben und wie Sie reagieren."
        },
        {
                "typ": "h2",
                "text": "Wie häufig sind Fehler in der Heizkostenabrechnung wirklich?"
        },
        {
                "typ": "text",
                "text": "Verlässliche, unabhängig geprüfte Statistiken dazu gibt es nicht. Der Deutsche Mieterbund schätzt, dass etwa jede zweite Abrechnung Fehler enthält, eine veröffentlichte Methodik zu dieser Zahl gibt es allerdings nicht. Wichtig für Sie: Nicht jeder Fehler ist böswillig, oft entstehen Ungenauigkeiten schlicht durch die komplizierte Rechtslage, die sich in den letzten Jahren durch CO2-Kostenaufteilung, neue Zählerpflichten und Änderungen bei den Nebenkosten spürbar verschärft hat."
        },
        // SEO/GEO-Lauf 13.12.2026: Verweis auf die neue Prüf-Anleitung.
        {
                "typ": "verweis",
                "ziel": "heizkostenabrechnung-pruefen",
                "text": "Sie möchten Ihre Abrechnung von oben nach unten durchgehen, nicht nur nach Fehlern suchen? Die Anleitung „Heizkostenabrechnung prüfen“ führt in acht Schritten durch alle Posten."
        },
        {
                "typ": "h2",
                "text": "Fehler 1: Die 12-Monats-Frist wird nicht eingehalten"
        },
        {
                "typ": "text",
                "text": "Vermieter müssen die Heizkostenabrechnung fristgerecht zustellen. Wird diese Frist versäumt, hat das für Sie als Mieter erhebliche Vorteile."
        },
        {
                "typ": "liste",
                "items": [
                        "Die Abrechnung muss dem Mieter spätestens 12 Monate nach Ende des Abrechnungszeitraums vorliegen (§ 556 Abs. 3 BGB)",
                        "Verpasst der Vermieter diese Frist, verfällt sein Anspruch auf Nachzahlung",
                        "Ein bestehendes Guthaben muss dem Mieter aber trotzdem ausgezahlt werden"
                ]
        },
        {
                "typ": "text",
                "text": "Prüfen Sie also als Erstes das Datum: Für den Abrechnungszeitraum bis zum 31. Dezember 2025 muss die Abrechnung beispielsweise bis spätestens 31.12.2026 beim Mieter eingegangen sein. Kommt sie später, können Sie eine Nachzahlung verweigern."
        },
        {
                "typ": "h2",
                "text": "Fehler 2: Falscher Verteilerschlüssel zwischen Grund- und Verbrauchskosten"
        },
        {
                "typ": "text",
                "text": "Die Heizkostenverordnung schreibt eine feste Bandbreite vor, nach der Heizkosten aufgeteilt werden müssen. Viele Vermieter setzen hier einen falschen oder unzulässigen Wert an."
        },
        {
                "typ": "liste",
                "items": [
                        "Verbrauchsabhängige Abrechnung ist Pflicht: Mindestens 50 und höchstens 70 Prozent der Kosten für Heizung und Warmwasser werden nach erfasstem Verbrauch verteilt, der Rest nach Wohn- oder Nutzfläche (§ 7 Abs. 1, § 8 Abs. 1 HeizkostenV)",
                        "In älteren Gebäuden mit Öl- oder Gasheizung, die die Wärmeschutzverordnung von 1994 nicht erfüllen und deren freiliegende Heizleitungen überwiegend gedämmt sind, müssen es genau 70 Prozent nach Verbrauch sein (§ 7 Abs. 1 Satz 2 HeizkostenV)",
                        "Ein höherer Verbrauchsanteil als 70 Prozent darf vertraglich vereinbart werden (§ 10 HeizkostenV). Unzulässig ist es dagegen, ohne Ausnahmegrund nach § 11 HeizkostenV ganz auf die Verbrauchserfassung zu verzichten und nur nach Fläche abzurechnen"
                ]
        },
        {
                "typ": "hinweis",
                "text": "Wird gar nicht nach Verbrauch abgerechnet, etwa alles nach Wohnfläche, dürfen Sie Ihren Anteil an diesen Kosten um 15 Prozent kürzen, ohne einen konkreten Nachteil nachweisen zu müssen (§ 12 Abs. 1 Satz 1 HeizkostenV). Liegt dagegen nur der Verbrauchsanteil außerhalb von 50 bis 70 Prozent, ist die Verteilung fehlerhaft: Dann schulden Sie nur den Betrag, der sich bei richtiger Verteilung ergibt, und können eine berichtigte Abrechnung verlangen."
        },
        {
                "typ": "h2",
                "text": "Fehler 3: CO2-Kosten werden komplett auf den Mieter abgewälzt"
        },
        {
                "typ": "text",
                "text": "Seit der Einführung des CO2-Kostenaufteilungsgesetzes müssen sich Vermieter und Mieter die CO2-Abgabe je nach energetischem Zustand des Gebäudes teilen. Genau hier passiert 2026 noch immer einer der häufigsten Fehler."
        },
        {
                "typ": "liste",
                "items": [
                        "Seit dem 01.01.2023 muss die CO2-Abgabe nach dem CO2-Kostenaufteilungsgesetz zwischen Mieter und Vermieter aufgeteilt werden, abhängig vom energetischen Zustand des Gebäudes",
                        "§ 5 CO2KostAufG schreibt eine 10-Stufen-Tabelle vor: Bei sehr schlecht gedämmten Gebäuden trägt der Vermieter bis zu 95 Prozent der CO2-Kosten, bei energetisch sehr guten Gebäuden 0 Prozent",
                        "Der Vermieter muss in der Heizkostenabrechnung Ihren Anteil an den CO2-Kosten, die Einstufung des Gebäudes und die Berechnungsgrundlagen ausweisen (§ 7 Abs. 3 CO2KostAufG). Fehlt das, dürfen Sie Ihren Anteil an den Heizkosten um 3 Prozent kürzen (§ 7 Abs. 4 CO2KostAufG)"
                ]
        },
        {
                "typ": "text",
                "text": "Viele Vermieter legen die CO2-Abgabe schlicht komplett als Teil der Brennstoffkosten um, ohne den eigenen Pflichtanteil abzuziehen: das ist rechtswidrig und kann zu Rückforderungen führen. Prüfen Sie deshalb genau, ob in Ihrer Abrechnung überhaupt eine gesonderte CO2-Kostenaufteilung ausgewiesen ist."
        },
        {
                "typ": "h2",
                "text": "Fehler 4: Warmwasser- und Heizkosten werden nicht sauber getrennt"
        },
        {
                "typ": "text",
                "text": "Besonders bei sogenannten Verbundanlagen, bei denen eine Heizungsanlage gleichzeitig Warmwasser erzeugt, passieren Rechenfehler. Nach der Heizkostenverordnung müssen Heizkosten und Warmwasserkosten getrennt abgerechnet werden, wenn die zentrale Wärmeanlage mit der zentralen Warmwasserversorgung verbunden ist, wobei die Aufteilung nach dem jeweiligen Energieverbrauch erfolgt. Wird hier geschätzt statt korrekt nach der gesetzlich vorgeschriebenen Formel gerechnet, ist die Abrechnung angreifbar."
        },
        {
                "typ": "h2",
                "text": "Fehler 5: Fehlende oder verspätete Verbrauchsinformationen"
        },
        {
                "typ": "text",
                "text": "Sind fernablesbare Zähler oder Heizkostenverteiler installiert, muss der Vermieter Ihnen seit dem 1. Januar 2022 jeden Monat eine Verbrauchsinformation für Heizung und Warmwasser mitteilen: Ihren Verbrauch im Vormonat in Kilowattstunden, den Vergleich mit Vormonat und Vorjahresmonat und mit einem Durchschnittsnutzer (§ 6a Abs. 1 Nr. 2, Abs. 2 HeizkostenV). Fehlen diese Informationen oder sind sie unvollständig, dürfen Sie Ihren Anteil an den Heiz- und Warmwasserkosten um 3 Prozent kürzen (§ 12 Abs. 1 Satz 3 HeizkostenV). Dasselbe gilt, wenn in der Jahresabrechnung der grafische Vergleich mit Ihrem witterungsbereinigten Vorjahresverbrauch fehlt (§ 6a Abs. 3 Satz 1 Nr. 5 HeizkostenV)."
        },
        {
                "typ": "h2",
                "text": "Fernablesbare Zähler: Frist 31. Dezember 2026 und 3 Prozent Kürzung"
        },
        {
                "typ": "text",
                "text": "Heizkostenverteiler, Wärmezähler und Warmwasserzähler, die nicht aus der Ferne ablesbar sind, müssen bis zum 31. Dezember 2026 nachgerüstet oder ausgetauscht werden (§ 5 Abs. 3 HeizkostenV). Fernablesbar ist ein Gerät, wenn es ohne Zugang zu Ihrer Wohnung abgelesen werden kann (§ 5 Abs. 2 Satz 2 HeizkostenV), etwa per Funk. Kommt jedes Jahr ein Ableser in die Wohnung oder werden Glasröhrchen an den Heizkörpern getauscht, ist die Ausstattung nicht fernablesbar. Ausnahmen gibt es nur, wenn die Umrüstung im Einzelfall technisch nicht möglich ist oder eine unbillige Härte wäre. Geräte, die nach dem 1. Dezember 2021 eingebaut wurden, müssen schon jetzt fernablesbar sein (§ 5 Abs. 2 Satz 1 HeizkostenV)."
        },
        {
                "typ": "liste",
                "items": [
                        "Fehlt die vorgeschriebene fernablesbare Ausstattung, dürfen Sie Ihren Anteil an den Heiz- und Warmwasserkosten um 3 Prozent kürzen (§ 12 Abs. 1 Satz 2 HeizkostenV).",
                        "Für ältere Geräte greift das erst für Abrechnungszeiträume nach dem Stichtag. Bei Abrechnung nach Kalenderjahr ist das zuerst die Abrechnung über 2027, die spätestens am 31. Dezember 2028 bei Ihnen sein muss (§ 556 Abs. 3 Satz 2 BGB). Die Abrechnung über 2026 können Sie wegen alter Geräte noch nicht kürzen, außer diese wurden nach dem 1. Dezember 2021 eingebaut.",
                        "Die 3 Prozent beziehen sich auf Ihren Anteil an den Heiz- und Warmwasserkosten laut Abrechnung, nicht auf die Nachzahlung. Rechenbeispiel: Bei 1.200 Euro Anteil sind das 36 Euro.",
                        "Den Einbau neuer Geräte müssen Sie dulden (§ 4 Abs. 2 Satz 1 HeizkostenV). Will der Vermieter die Geräte mieten statt kaufen, muss er das vorher mit den Kosten ankündigen. Widerspricht die Mehrheit der Nutzer innerhalb eines Monats, ist die Anmietung unzulässig (§ 4 Abs. 2 Satz 2 HeizkostenV). Miete, Ablesung und Verbrauchsinformationen darf er als Heizkosten umlegen (§ 7 Abs. 2 HeizkostenV).",
                        "Kaltwasserzähler fallen nicht unter diese Pflicht der Heizkostenverordnung."
                ]
        },
        {
                "typ": "h2",
                "text": "Musterbriefe: Zähler-Anfrage und Widerspruch gegen gemietete Geräte"
        },
        {
                "typ": "text",
                "text": "Mit dem ersten Brief fragen Sie den Vermieter, ob Ihre Zähler fernablesbar sind oder rechtzeitig umgerüstet werden, und fordern die monatlichen Verbrauchsinformationen an. Ersetzen Sie die Angaben in eckigen Klammern und schicken Sie den Brief so, dass Sie den Zugang belegen können."
        },
        {
                "typ": "muster",
                "titel": "Musterbrief: Anfrage zu fernablesbaren Zählern",
                "text": "[Ihr Name]\n[Straße und Hausnummer]\n[PLZ Ort]\n\n[Name des Vermieters oder der Hausverwaltung]\n[Straße und Hausnummer]\n[PLZ Ort]\n\n[Ort], [Datum]\n\nAusstattung zur Verbrauchserfassung nach § 5 HeizkostenV\nMietobjekt: [Adresse, Lage der Wohnung]\n\nSehr geehrte Damen und Herren,\n\nin meiner Wohnung werden die Werte für Heizung und Warmwasser bisher [in der Wohnung abgelesen / mit Heizkostenverteilern mit Glasröhrchen erfasst]. Nach § 5 Abs. 3 HeizkostenV müssen nicht fernablesbare Heizkostenverteiler, Wärme- und Warmwasserzähler bis zum 31. Dezember 2026 nachgerüstet oder ausgetauscht werden.\n\nBitte teilen Sie mir mit,\n1. ob die Ausstattung in meiner Wohnung bereits fernablesbar ist oder bis zum 31. Dezember 2026 fernablesbar gemacht wird und\n2. falls nicht, aus welchem Grund eine Ausnahme nach § 5 Abs. 3 Satz 2 HeizkostenV vorliegen soll.\n\nSobald fernablesbare Geräte installiert sind, bitte ich um die monatlichen Verbrauchsinformationen nach § 6a Abs. 1 Nr. 2 und Abs. 2 HeizkostenV, gern per E-Mail an [E-Mail-Adresse].\n\nVorsorglich weise ich darauf hin, dass ich bei fehlender fernablesbarer Ausstattung oder fehlenden Verbrauchsinformationen meinen Anteil an den Heiz- und Warmwasserkosten nach § 12 Abs. 1 Satz 2 und 3 HeizkostenV um 3 Prozent kürzen kann.\n\nFür eine Antwort bis zum [Datum, etwa drei Wochen später] danke ich Ihnen.\n\nMit freundlichen Grüßen\n\n[Unterschrift]\n[Name]"
        },
        {
                "typ": "text",
                "text": "Der zweite Brief passt, wenn der Vermieter ankündigt, die neuen Geräte zu mieten. Der Widerspruch wirkt nur, wenn die Mehrheit der Nutzer im Haus innerhalb eines Monats nach Zugang der Mitteilung widerspricht (§ 4 Abs. 2 Satz 2 HeizkostenV). Sprechen Sie sich deshalb mit Ihren Nachbarn ab. Den Einbau selbst müssen Sie in jedem Fall dulden."
        },
        {
                "typ": "muster",
                "titel": "Musterbrief: Widerspruch gegen die Anmietung von Messgeräten",
                "text": "[Ihr Name]\n[Straße und Hausnummer]\n[PLZ Ort]\n\n[Name des Vermieters oder der Hausverwaltung]\n[Straße und Hausnummer]\n[PLZ Ort]\n\n[Ort], [Datum]\n\nIhre Mitteilung vom [Datum]: Anmietung von Geräten zur Verbrauchserfassung\nMietobjekt: [Adresse, Lage der Wohnung]\n\nSehr geehrte Damen und Herren,\n\nmit Ihrer Mitteilung vom [Datum], bei mir eingegangen am [Datum], haben Sie angekündigt, die Geräte zur Erfassung von Heizung und Warmwasser zu mieten. Die Kosten geben Sie mit [Betrag] an.\n\nDer Anmietung widerspreche ich nach § 4 Abs. 2 Satz 2 HeizkostenV. [Optional: Ihre Begründung.]\n\nBitte teilen Sie mir nach Ablauf der Monatsfrist mit, wie viele Nutzer der Anmietung widersprochen haben.\n\nMit freundlichen Grüßen\n\n[Unterschrift]\n[Name]"
        },
        {
                "typ": "hinweis",
                "text": "Ob Ihre Abrechnung eine der Kürzungen nach HeizkostenV oder CO2KostAufG auslöst, zeigt der kostenlose Heizkosten-Kürzungs-Check unter „Kostenlose Werkzeuge“ am Ende dieses Artikels in fünf Fragen."
        },
        {
                "typ": "h2",
                "text": "Fehler 6: Nicht umlagefähige Kosten werden versteckt mit abgerechnet"
        },
        {
                "typ": "text",
                "text": "Ein Klassiker, der nicht direkt die Heizung betrifft, aber häufig in derselben Abrechnung auftaucht: Kosten, die gesetzlich gar nicht auf Mieter umgelegt werden dürfen, etwa Verwaltungskosten oder Instandhaltungsaufwand. Ein bekanntes Beispiel der letzten Jahre sind Kabelanschlussgebühren, die seit der Abschaffung des sogenannten Nebenkostenprivilegs nicht mehr umlagefähig sind, aber in manchen Abrechnungen trotzdem weiter auftauchen."
        },
        {
                "typ": "verweis",
                "ziel": "kabelanschluss-nicht-umlagefaehig",
                "text": "Wie Sie erkennen, ob TV-Kabelgebühren zu Unrecht in Ihrer Abrechnung stehen und wie Sie zu viel gezahltes Geld zurückfordern, erfahren Sie im Detailartikel zum Kabelanschluss."
        },
        {
                "typ": "h2",
                "text": "Was tun, wenn Sie einen Fehler entdeckt haben?"
        },
        {
                "typ": "text",
                "text": "Haben Sie einen oder mehrere der genannten Fehler in Ihrer Abrechnung gefunden, sollten Sie nicht einfach zahlen. Sie haben das Recht, innerhalb von zwölf Monaten nach Zugang schriftlich Einwände zu erheben und Einsicht in die zugrunde liegenden Belege zu verlangen."
        },
        {
                "typ": "verweis",
                "ziel": "widerspruch-nebenkostenabrechnung",
                "text": "Eine Schritt-für-Schritt-Anleitung samt Musterschreiben für Ihren Widerspruch und die geltenden Fristen finden Sie im Artikel zum Widerspruch gegen die Nebenkostenabrechnung."
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenspiegel-2024",
                "text": "Um einzuschätzen, ob Ihre Heizkosten überhaupt im üblichen Rahmen liegen, hilft ein Blick in den Betriebskostenspiegel als Vergleichswert."
        },
        {
                "typ": "h2",
                "text": "Rückendeckung durch aktuelle Rechtsprechung"
        },
        {
                "typ": "text",
                "text": "Auch die Gerichte haben in den letzten Jahren mehrfach zugunsten von Mietern entschieden, etwa bei Fragen zum Wirtschaftlichkeitsgebot oder zur korrekten Anwendung des Kürzungsrechts. Diese Urteile stärken Ihre Position, wenn Sie gegen eine fehlerhafte Abrechnung vorgehen möchten."
        },
        {
                "typ": "verweis",
                "ziel": "bgh-urteile-mietrecht-nebenkosten-2026",
                "text": "Welche aktuellen BGH-Entscheidungen 2026 Ihre Rechte bei der Nebenkostenabrechnung stärken, lesen Sie im Überblick zu den wichtigsten Urteilen."
        },
        {
                "typ": "hinweis",
                "text": "Auch wenn viele Fehler auf Unwissen statt Absicht beruhen, ändert das nichts an Ihrem Recht auf eine korrekte Abrechnung. Prüfen Sie im Zweifel jede Position genau, bevor Sie eine Nachzahlung leisten."
        },
        {
                "typ": "cta",
                "text": "Jetzt Abrechnung kostenlos prüfen lassen."
        }
],
    },
    {
      id: "bgh-urteile-mietrecht-nebenkosten-2026",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 556c BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556c.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
      ],
      metaBeschreibung: "Von der Wirtschaftlichkeit der Kosten bis zur Grundsteuer: Was der Bundesgerichtshof 2026 zur Betriebskostenabrechnung entschieden hat.",
      titelKurz: "BGH-Urteile zu Nebenkosten 2026",
      titel: "Aktuelle BGH-Urteile Mietrecht Nebenkosten 2026: Das müssen Mieter wissen",
      teaser: "Der Bundesgerichtshof hat 2026 mehrere wichtige Entscheidungen zur Betriebskostenabrechnung getroffen, von der Wirtschaftlichkeit der Kosten bis zur Grundsteuer. Wir erklären dir verständlich, was sich geändert hat und wie du davon profitierst.",
      datum: "Juli 2026",
      lesezeit: "8 Min.",
      bild: "/artikelbilder/bgh-urteile-mietrecht-nebenkosten-2026.jpg",
      bildAlt: "Gerichtsgebäude mit Säulenfront",
      kategorie: "Mietrecht",
      keywords: [],
      inhalt: [
        {
                "typ": "intro",
                "text": "Jedes Jahr entscheidet der Bundesgerichtshof (BGH) über strittige Fragen rund um die Nebenkostenabrechnung und diese Urteile wirken sich unmittelbar auf deine Rechte als Mieter aus. Im Jahr 2026 gab es gleich mehrere wichtige Entscheidungen, die klären, wann Vermieter Vergleichsangebote einholen müssen, wie sich Einsprüche gegen die Grundsteuer auf deine Abrechnungsfrist auswirken und welche Fehler eine Nachzahlung zu Fall bringen können. Dieser Ratgeber fasst die wichtigsten Urteile zusammen, verständlich erklärt, ohne Juristendeutsch."
        },
        {
                "typ": "h2",
                "text": "Warum BGH-Urteile für deine Abrechnung wichtig sind"
        },
        {
                "typ": "text",
                "text": "Der BGH ist die höchste Instanz für Zivilrecht in Deutschland und damit auch für Mietstreitigkeiten. Seine Entscheidungen sind zwar formal nur für den jeweiligen Einzelfall bindend, werden aber von Amtsgerichten und Landgerichten bundesweit als Maßstab herangezogen. Wenn du weißt, wie der BGH aktuell zu bestimmten Streitfragen urteilt, kannst du besser einschätzen, ob sich ein Widerspruch gegen deine Nebenkostenabrechnung lohnt."
        },
        {
                "typ": "h2",
                "text": "Wirtschaftlichkeitsgebot: Kein automatischer Fehler ohne Vergleichsangebote"
        },
        {
                "typ": "text",
                "text": "Eine der bedeutendsten Entscheidungen des Jahres 2026 betrifft das sogenannte Wirtschaftlichkeitsgebot. Der BGH hat am 20. Mai 2026 klargestellt, dass ein Verstoß gegen dieses Gebot nicht schon dann vorliegt, wenn dein Vermieter vor der Beauftragung von Dienstleistungen keine Vergleichsangebote eingeholt hat."
        },
        {
                "typ": "text",
                "text": "Entscheidend ist laut BGH vielmehr, ob dein Vermieter Leistungen zu nicht marktgerechten, objektiv überhöhten Preisen beauftragt hat und ob das Einholen von Vergleichsangeboten tatsächlich zu einer Kosteneinsparung geführt hätte. Das bedeutet: Es reicht nicht, im Widerspruch nur zu behaupten, es gebe günstigere Anbieter."
        },
        {
                "typ": "liste",
                "items": [
                        "Du musst konkret darlegen, dass der vereinbarte Preis objektiv überhöht war",
                        "Ein bloßer Verweis auf ein einzelnes günstigeres Angebot reicht meist nicht aus",
                        "Der BGH stellte zudem klar, dass die Regelungen zum Einwendungsausschluss auch für Einwände zur Wirtschaftlichkeit gelten, du musst also fristgerecht widersprechen"
                ]
        },
        {
                "typ": "hinweis",
                "text": "Wichtig: Auch wenn dieses Urteil auf den ersten Blick vermieterfreundlich wirkt, bleibt das Wirtschaftlichkeitsgebot bestehen. Bei tatsächlich überhöhten Preisen, etwa deutlich über dem Marktniveau, hast du weiterhin gute Chancen, eine Kürzung durchzusetzen."
        },
        {
                "typ": "h2",
                "text": "Grundsteuer-Einspruch verlängert die Abrechnungsfrist"
        },
        {
                "typ": "text",
                "text": "Ebenfalls im Urteil vom 20. Mai 2026 hat sich der BGH mit einer praxisrelevanten Frage befasst: Was passiert, wenn dein Vermieter gegen einen Grundsteuerbescheid Einspruch eingelegt hat? Der BGH entschied, dass die Frist für eine nachträgliche Abrechnung gegenüber dem Mieter in diesem Fall erst läuft, wenn über den Einspruch entschieden wurde."
        },
        {
                "typ": "text",
                "text": "Für dich als Mieter bedeutet das: Die übliche Zwölf-Monats-Frist zur Abrechnung nach § 556 Abs. 3 BGB kann sich in solchen Fällen ausnahmsweise verschieben. Grundsätzlich gilt aber weiterhin, dass dein Vermieter die Betriebskostenabrechnung spätestens bis zum Ablauf des zwölften Monats nach Ende des Abrechnungszeitraums zustellen muss."
        },
        {
                "typ": "verweis",
                "ziel": "widerspruch-nebenkostenabrechnung",
                "text": "Ob deine Abrechnung fristgerecht war und wie du bei Zweifeln richtig widersprichst, erfährst du in unserem ausführlichen Ratgeber zum Widerspruch gegen die Nebenkostenabrechnung."
        },
        {
                "typ": "h2",
                "text": "Wärmelieferung: Nicht jede Umstellung ist automatisch umlagefähig"
        },
        {
                "typ": "text",
                "text": "Stellt dein Vermieter die Wärmeversorgung von einer Selbstversorgung der Mieter auf eine gewerbliche Wärmelieferung (Contracting) um, dürfen die daraus entstehenden Kosten nicht ohne Weiteres auf dich als Nebenkosten umgelegt werden. Die entsprechende mietrechtliche Vorschrift des § 556c BGB greift laut BGH nur dann, wenn die Mieter bereits vor der Umstellung Heizkosten als Betriebskosten getragen haben."
        },
        {
                "typ": "text",
                "text": "Wurde in deinem Haus also erstmals ein externer Wärmelieferant eingeschaltet, obwohl vorher gar keine Heizkosten separat abgerechnet wurden, solltest du genau prüfen, ob die neuen Kosten überhaupt rechtmäßig umlagefähig sind."
        },
        {
                "typ": "h2",
                "text": "Formelle und materielle Fehler: Unterschiedliche Folgen für deine Nachzahlung"
        },
        {
                "typ": "text",
                "text": "Der BGH hat 2026 auch die Unterscheidung zwischen formellen und materiellen Fehlern in der Betriebskostenabrechnung präzisiert. Erstreckt sich ein formeller Fehler nicht auf alle Abrechnungspositionen, verbleibt dem Vermieter eine Nachforderung insoweit, als sich unwirksame Einzelpositionen unschwer herausrechnen lassen und die Nachforderung auch ohne diese Positionen gerechtfertigt ist."
        },
        {
                "typ": "text",
                "text": "Materiell-rechtliche Fehler, also inhaltliche Fehler bei der Berechnung, führen dagegen lediglich zu einer Kürzung des Nachzahlungsanspruchs, gegebenenfalls bis auf null Euro. Sie machen die Abrechnung aber nicht von vornherein insgesamt unwirksam, wie es bei schweren formellen Mängeln der Fall sein kann."
        },
        {
                "typ": "text",
                "text": "Ein klassisches Beispiel für einen materiellen Fehler, der aktuell noch immer häufig vorkommt: Kosten für einen Kabelanschluss, die seit einer Gesetzesänderung 2024 grundsätzlich nicht mehr als Betriebskosten umgelegt werden dürfen."
        },
        {
                "typ": "verweis",
                "ziel": "kabelanschluss-nicht-umlagefaehig",
                "text": "In unserem Artikel erfährst du, warum Kabelanschlusskosten seit Juli 2024 nicht mehr umlagefähig sind und wie du diesen Posten in deiner Abrechnung erkennst."
        },
        {
                "typ": "h2",
                "text": "Belegeinsicht: Dein Recht bleibt stark"
        },
        {
                "typ": "text",
                "text": "Auch wenn dieses Urteil nicht ganz neu ist, bestätigt sich die Linie des BGH 2026 weiter: Mieter haben Anspruch auf Einsicht in die Originalbelege der Nebenkostenabrechnung, Kopien gelten dabei nicht als gleichwertig. Für dieses Recht musst du kein besonderes Interesse nachweisen, es ergibt sich schon aus der grundsätzlichen Rechenschaftspflicht deines Vermieters."
        },
        {
                "typ": "text",
                "text": "Nur in seltenen Ausnahmefällen, etwa bei begründetem Verdacht auf Schikane, darf dein Vermieter die Einsicht einschränken."
        },
        {
                "typ": "h2",
                "text": "Was bedeutet das konkret für dich als Mieter?"
        },
        {
                "typ": "liste",
                "items": [
                        "Prüfe bei Verdacht auf überhöhte Kosten, ob die Preise objektiv marktunüblich sind: ein einzelnes günstigeres Angebot reicht als Beweis oft nicht",
                        "Achte bei Umstellungen auf Wärmelieferung darauf, ob vorher überhaupt Heizkosten separat abgerechnet wurden",
                        "Verlange bei Zweifeln Einsicht in die Originalbelege, dieses Recht steht dir uneingeschränkt zu",
                        "Vergleiche deine Abrechnung mit üblichen Werten, um schnell zu erkennen, ob einzelne Posten aus dem Rahmen fallen",
                        "Widerspreche fristgerecht, denn auch Einwände zur Wirtschaftlichkeit unterliegen dem Einwendungsausschluss"
                ]
        },
        {
                "typ": "verweis",
                "ziel": "betriebskostenspiegel-2024",
                "text": "Um einzuschätzen, ob einzelne Kostenpositionen in deiner Abrechnung überhöht sind, hilft ein Blick in den DMB Betriebskostenspiegel mit bundesweiten Vergleichswerten."
        },
        {
                "typ": "hinweis",
                "text": "Dieser Artikel ersetzt keine individuelle Rechtsberatung. Bei konkreten Streitfällen mit deinem Vermieter empfiehlt sich eine Prüfung durch den Mieterverein oder einen Fachanwalt für Mietrecht."
        },
        {
                "typ": "cta",
                "text": "Jetzt Abrechnung kostenlos prüfen lassen."
        }
],
    },
    {
      id: "widerspruch-nebenkostenabrechnung",
      quellen: [
        { titel: "§ 273 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__273.html" },
        { titel: "§ 286 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__286.html" },
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 1 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__1.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 78/05 vom 08.03.2006 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%2078%2F05%22" },
      ],
      // SEO-LAUF 18.10.2026 (siehe CHANGELOG): Search Console 28 Tage
      // 992 Impressionen, Ø Position 10,2, CTR 0,8 %; zweitstärkste Seite
      // in den KI-Übersichten (260 Impressionen). Titel bisher ohne Zahl,
      // und die Seite versprach ein "Muster", das sie nicht enthielt. Jetzt:
      // konkrete Frist im Titel, echter Musterbrief und Fragenblock.
      // SEO-LAUF 20.11.2026: Für den Hauptbegriff "widerspruch
      // nebenkostenabrechnung" steht die Seite nur auf Ø Position 48,8 (51
      // Impressionen in 28 Tagen), die Seite insgesamt auf 9,1. Die vorderen
      // Treffer bei google.de (20.11.2026) führen das Jahr bzw. "Muster" im
      // Titel; Jahr ergänzt. Dazu zwei Fragen aus "Weitere Fragen".
      seoTitel: "Widerspruch Nebenkostenabrechnung {JAHR}: Frist + Muster",
      metaBeschreibung: "12 Monate ab Zugang (§ 556 Abs. 3 BGB), die Nachzahlung wird aber früher fällig. Mit kostenlosem Musterbrief zum Kopieren und Anleitung in 5 Schritten.",
      titelKurz: "Widerspruch Nebenkostenabrechnung",
      titel: "Widerspruch Nebenkostenabrechnung {JAHR}: Frist, Musterbrief & Anleitung",
      teaser: "12 Monate Zeit für den Widerspruch, aber die Nachzahlung wird früher fällig: Viele Mieter verwechseln diese Fristen. Mit Musterbrief zum Kopieren.",
      datum: "Juni 2026",
      aktualisiert: "November 2026",
      lesezeit: "6 Min.",
      bild: "/artikelbilder/widerspruch-nebenkostenabrechnung.jpg",
      bildAlt: "Person schreibt mit einem Stift auf einen Notizblock",
      kategorie: "Mietrecht",
      keywords: ["Widerspruch Nebenkostenabrechnung", "Frist", "Muster", "§ 556 BGB"],
      inhalt: [
        { typ: "intro", text: "Sie haben Ihre Nebenkostenabrechnung erhalten und vermuten Fehler? Dann haben Sie als Mieter das Recht, innerhalb von 12 Monaten nach Zugang Einwendungen zu erheben (§ 556 Abs. 3 Satz 5 BGB). Doch Vorsicht: Die Nachzahlung wird viel früher fällig, und der Widerspruch allein schiebt sie nicht auf. Wer das verwechselt, riskiert Verzugszinsen. Unten finden Sie einen Musterbrief zum Kopieren." },
        // Kurzantwort (SEO-LAUF 29.10.2026): Die KI-Übersicht bei google.de
        // für "widerspruch nebenkostenabrechnung" behauptete am 29.10.2026,
        // der Widerspruch müsse "schriftlich und eigenhändig unterschrieben"
        // sein. § 556 Abs. 3 Satz 5 BGB verlangt nur, die Einwendungen
        // "mitzuteilen" (Wortlaut geprüft auf gesetze-im-internet.de,
        // 29.10.2026). Dieser Block stellt die belegbaren Kernaussagen
        // zitierfähig an den Anfang. Belegeinsicht seit 01.01.2025 in
        // § 556 Abs. 4 BGB.
        { typ: "h2", text: "Kurz beantwortet: Widerspruch gegen die Nebenkostenabrechnung" },
        { typ: "liste", items: [
          "Frist: Ihre Einwendungen müssen dem Vermieter spätestens zwölf Monate nach Zugang der Abrechnung vorliegen (§ 556 Abs. 3 Satz 5 BGB).",
          "Form: Das Gesetz verlangt nur, dass Sie die Einwendungen mitteilen. Eine Schriftform oder eigenhändige Unterschrift schreibt es nicht vor. Wichtig ist, dass Sie den rechtzeitigen Zugang beweisen können, etwa mit einem Einwurf-Einschreiben.",
          "Inhalt: Nennen Sie jede beanstandete Position mit Betrag und Grund. „Die Abrechnung stimmt nicht“ reicht nicht.",
          "Zahlung: Der Widerspruch schiebt die Nachzahlung nicht auf. Zahlen Sie unter Vorbehalt oder halten Sie sie zurück, solange der Vermieter eine berechtigte Bitte um Belegeinsicht nicht erfüllt (§ 273 Abs. 1 BGB; BGH, VIII ZR 78/05).",
          "Belege: Sie dürfen die Belege zur Abrechnung einsehen (§ 556 Abs. 4 BGB). Der Vermieter darf sie auch elektronisch bereitstellen.",
          "Abrechnung zu spät: Kam sie später als zwölf Monate nach Ende des Abrechnungszeitraums, ist eine Nachforderung in der Regel ausgeschlossen (§ 556 Abs. 3 Satz 3 BGB).",
        ]},
        { typ: "h2", text: "Die zwei entscheidenden Fristen und warum viele Mieter sie verwechseln" },
        { typ: "text", text: "Das Mietrecht kennt zwei völlig unterschiedliche Fristen nach Erhalt der Nebenkostenabrechnung:" },
        { typ: "liste", items: [
          "Zahlung der Nachforderung: Sie wird nicht erst nach Ablauf der Widerspruchsfrist fällig. Spätestens 30 Tage nach Fälligkeit und Zugang der Abrechnung geraten Sie in Verzug, wenn die Abrechnung ausdrücklich auf diese Folge hinweist (§ 286 Abs. 3 BGB), nach einer Mahnung des Vermieters auch früher (§ 286 Abs. 1 BGB). Lösung: Zahlen Sie unter Vorbehalt, schreiben Sie auf die Überweisung: 'Zahlung unter Vorbehalt der Überprüfung'.",
          "12 Monate: Frist für Ihre Einwendungen (§ 556 Abs. 3 Satz 5 BGB). Sie läuft ab Zugang der Abrechnung. Danach sind Einwendungen ausgeschlossen, es sei denn, Sie haben die Verspätung nicht zu vertreten (Satz 6).",
        ]},
        { typ: "hinweis", text: "Wichtig: Zahlung unter Vorbehalt schützt Sie. Auch wenn Sie die Nachzahlung leisten, können Sie innerhalb von 12 Monaten noch Widerspruch einlegen und zu viel gezahltes Geld zurückfordern." },
        { typ: "h2", text: "Wann lohnt sich ein Widerspruch?" },
        { typ: "text", text: "Ein Widerspruch ist sinnvoll wenn Ihre Abrechnung formelle oder inhaltliche Fehler enthält:" },
        { typ: "liste", items: [
          "Zu spät zugestellt (später als zwölf Monate nach Ende des Abrechnungszeitraums, bei Kalenderjahr also nach dem 31.12. des Folgejahres): Eine Nachforderung ist dann in der Regel ausgeschlossen (§ 556 Abs. 3 Satz 3 BGB). Ein Guthaben steht Ihnen trotzdem zu.",
          "Formelle Fehler: Es fehlen Pflichtangaben, etwa die Gesamtkosten oder ein nachvollziehbarer Verteilerschlüssel. Dann ist die Nachzahlung nicht fällig, bis eine ordnungsgemäße Abrechnung vorliegt.",
          "Inhaltliche Fehler: Nicht umlagefähige Posten (z.B. Kabelanschluss seit Juli 2024, Verwaltungskosten, Reparaturen), überhöhte Beträge über dem DMB-Richtwert, Verstoß gegen die Heizkostenverordnung.",
        ]},
        { typ: "verweis", ziel: "nebenkostenabrechnung-formell-unwirksam", text: "Welche vier Angaben in jeder Abrechnung stehen müssen und was gilt, wenn eine fehlt, erklärt der Artikel zur formell unwirksamen Abrechnung." },
        { typ: "verweis", ziel: "kabelanschluss-nicht-umlagefaehig", text: "Kabelanschluss in Ihrer Abrechnung? Seit Juli 2024 ist dieser Posten grundsätzlich nicht mehr umlagefähig. Details im Artikel zur Rechtsänderung." },
        { typ: "verweis", ziel: "betriebskostenspiegel-2024", text: "Nicht sicher, ob Ihre Beträge zu hoch sind? Der aktuelle DMB-Betriebskostenspiegel (Abrechnungsjahr " + DMB_JAHR + ") zeigt die Durchschnittswerte je Kostenart." },
        { typ: "h2", text: "Schritt-für-Schritt: So legen Sie wirksam Widerspruch ein" },
        { typ: "schritte", items: [
          "Abrechnung systematisch prüfen: Jeden Posten auf Umlagefähigkeit (§ 2 BetrKV) und Plausibilität (DMB-Betriebskostenspiegel) prüfen.",
          "Fehler konkret benennen: Pauschal 'die Abrechnung ist falsch' reicht nicht, benennen Sie jeden strittigen Posten mit Betrag und Begründung.",
          "Widerspruch schriftlich formulieren und nachweisbar zustellen, etwa per Einwurf-Einschreiben oder durch einen Boten, der den Einwurf bezeugen kann. Das Gesetz schreibt keine Form vor, aber Sie müssen den rechtzeitigen Zugang im Streitfall belegen können.",
          "Belegeinsicht anfordern: Sie haben das Recht, die Belege zur Abrechnung einzusehen (§ 556 Abs. 4 BGB). Der Vermieter darf sie auch elektronisch bereitstellen. Verlangen Sie die Belege immer, auch wenn Sie zahlen.",
          "Frist im Blick behalten: Spätestens 12 Monate nach Erhalt der Abrechnung muss der Widerspruch beim Vermieter eingegangen sein.",
        ]},
        { typ: "h2", text: "Was gehört in den Widerspruchsbrief?" },
        { typ: "text", text: "Ein wirksamer Widerspruch muss folgende Elemente enthalten:" },
        { typ: "liste", items: [
          "Ihre vollständige Adresse und die des Vermieters",
          "Klarer Betreff: 'Widerspruch zur Betriebskostenabrechnung [Jahr]'",
          "Konkrete Benennung der beanstandeten Positionen mit Betrag",
          "Rechtsgrundlage (z.B. '§ 2 BetrKV, nicht umlagefähig')",
          "Aufforderung zur Belegeinsicht (§ 556 Abs. 4 BGB)",
          "Vorbehalt für weitere Einwände nach Belegeinsicht",
          "Bitte um schriftliche Stellungnahme",
        ]},
        { typ: "h2", text: "Musterbrief: Widerspruch gegen die Nebenkostenabrechnung" },
        { typ: "text", text: "Die folgende Vorlage können Sie kopieren und anpassen. Ersetzen Sie alle Angaben in eckigen Klammern. Nennen Sie nur Punkte, die auf Ihre Abrechnung tatsächlich zutreffen: Die beiden Beispiele sind Platzhalter, keine Prüfung Ihres Falls." },
        { typ: "muster", titel: "Musterbrief Widerspruch Nebenkostenabrechnung", text: "[Ihr Name]\n[Straße und Hausnummer]\n[PLZ Ort]\n\n[Name des Vermieters oder der Hausverwaltung]\n[Straße und Hausnummer]\n[PLZ Ort]\n\n[Ort], [Datum]\n\nWiderspruch gegen die Betriebskostenabrechnung für den Zeitraum [01.01.{VORJAHR} bis 31.12.{VORJAHR}]\nMietobjekt: [Adresse, Lage der Wohnung]\n\nSehr geehrte Damen und Herren,\n\nIhre Betriebskostenabrechnung vom [Datum der Abrechnung] habe ich am [Datum des Zugangs] erhalten. Gegen diese Abrechnung erhebe ich nach § 556 Abs. 3 Satz 5 BGB folgende Einwendungen:\n\n1. [Position, z. B. Kabelanschluss], [Betrag] €: [Begründung, z. B. Seit dem 1. Juli 2024 nicht mehr als Betriebskosten umlagefähig.]\n2. [Position, z. B. Verwaltungskosten], [Betrag] €: [Begründung, z. B. Verwaltungskosten sind keine Betriebskosten, § 1 Abs. 2 Nr. 1 BetrKV.]\n\nBitte gewähren Sie mir Einsicht in die Originalbelege zu den genannten Positionen sowie zu [weitere Positionen] (§ 556 Abs. 4 BGB). Gern können Sie mir die Belege elektronisch bereitstellen, etwa als Scan per E-Mail; andernfalls nennen Sie mir bitte einen Termin zur Einsicht.\n\nWeitere Einwendungen nach Einsicht in die Belege behalte ich mir vor. Eine etwaige Zahlung leiste ich nur unter dem Vorbehalt der Rückforderung.\n\nBitte senden Sie mir bis zum [Datum, etwa vier Wochen später] eine korrigierte Abrechnung oder eine schriftliche Stellungnahme.\n\nMit freundlichen Grüßen\n\n[Unterschrift]\n[Name]" },
        { typ: "hinweis", text: "Der Musterbrief ist eine allgemeine Vorlage und ersetzt keine Rechtsberatung im Einzelfall. Ob eine Position in Ihrer Abrechnung tatsächlich zu beanstanden ist, hängt von Ihrem Mietvertrag und den Belegen ab." },
        { typ: "verweis", ziel: "nebenkostenabrechnung-pruefen-lassen", text: "Sie überlegen, Ihre Nebenkostenabrechnung prüfen zu lassen? Mieterverein, Anwalt, Rechtsschutz und Online-Prüfung im Vergleich, mit Kosten und Dauer." },
        { typ: "cta", text: "NebenkostenRadar erstellt den Widerspruchsbrief automatisch, mit allen Rechtsgrundlagen, auf Basis Ihrer konkreten Abrechnung." },
        { typ: "h2", text: "Häufige Fehler beim Widerspruch und wie Sie sie vermeiden" },
        { typ: "liste", items: [
          "Nur mündlich widersprechen: Das Gesetz verlangt keine bestimmte Form, aber ohne schriftlichen Nachweis können Sie später kaum belegen, dass und wann Sie widersprochen haben.",
          "Zu pauschal formulieren: 'Die Abrechnung stimmt nicht' reicht nicht, konkrete Positionen nennen.",
          "Frist verpassen: Ab dem 13. Monat nach Erhalt sind Einwände in der Regel ausgeschlossen.",
          "Nicht unter Vorbehalt zahlen: Wer die Nachzahlung ohne Vorbehalt zahlt, erschwert eine spätere Rückforderung.",
        ]},
      ],
      // Fragenblock (18.10.2026): Fragen aus dem Kasten "Ähnliche Fragen"
      // bei google.de für "widerspruch nebenkostenabrechnung" und
      // "… widerspruch frist" (abgerufen 18.10.2026). Sichtbar auf der Seite
      // UND als FAQPage-Markup (prerender.mjs), Antworten nur mit Normen
      // bzw. bereits verifizierten Urteilen.
      faq: [
        { frage: "Muss ich trotz Widerspruch die Nachzahlung bezahlen?", antwort: "Ein Widerspruch allein schiebt die Zahlung nicht auf. Sicherer ist es, unter Vorbehalt zu zahlen und zu viel Gezahltes später zurückzufordern. Eine Ausnahme gilt, solange der Vermieter eine berechtigte Bitte um Belegeinsicht nicht erfüllt: Dann dürfen Sie die Nachzahlung zurückhalten (§ 273 Abs. 1 BGB; BGH, Urteil vom 8. März 2006, Az. VIII ZR 78/05). Kam die Abrechnung zu spät, ist eine Nachforderung in der Regel ganz ausgeschlossen (§ 556 Abs. 3 Satz 3 BGB)." },
        { frage: "Wie lange kann ich gegen die Nebenkostenabrechnung Widerspruch einlegen?", antwort: "Ihre Einwendungen müssen dem Vermieter spätestens bis zum Ablauf des zwölften Monats nach Zugang der Abrechnung vorliegen (§ 556 Abs. 3 Satz 5 BGB). Danach sind sie ausgeschlossen, es sei denn, Sie haben die Verspätung nicht zu vertreten (Satz 6). Notieren Sie deshalb das Datum, an dem die Abrechnung bei Ihnen angekommen ist." },
        { frage: "Muss der Vermieter auf einen Widerspruch reagieren?", antwort: "Eine gesetzliche Antwortfrist gibt es nicht. Der Vermieter muss Ihnen aber auf Verlangen Einsicht in die Belege gewähren (§ 556 Abs. 4 BGB). Ihre Einwendungen bleiben auch dann wirksam erhoben, wenn er nicht antwortet, sofern sie rechtzeitig bei ihm eingegangen sind." },
        { frage: "Ist ein Widerspruch per E-Mail wirksam?", antwort: "Das Gesetz verlangt nur, dass Sie dem Vermieter Ihre Einwendungen mitteilen (§ 556 Abs. 3 Satz 5 BGB), eine bestimmte Form schreibt es nicht vor. Entscheidend ist, dass Sie den rechtzeitigen Zugang später nachweisen können. Ein Brief per Einwurf-Einschreiben ist dafür ein verbreiteter Weg." },
        // SEO-LAUF 20.11.2026: zwei Fragen aus "Weitere Fragen" bei google.de
        // für "widerspruch nebenkostenabrechnung" (abgerufen 20.11.2026).
        { frage: "Wie schreibe ich einen Widerspruch gegen die Nebenkostenabrechnung?", antwort: "Nennen Sie die Abrechnung mit Datum und Abrechnungszeitraum und den Tag, an dem sie bei Ihnen eingegangen ist. Führen Sie dann jede beanstandete Position einzeln mit Betrag und Begründung auf; eine pauschale Ablehnung genügt nicht. Verlangen Sie bei Zweifeln Einsicht in die Belege (§ 556 Abs. 4 BGB) und behalten Sie sich weitere Einwendungen vor. Schicken Sie den Brief so, dass Sie den rechtzeitigen Zugang nachweisen können. Ein Musterbrief zum Kopieren steht oben in diesem Artikel." },
        { frage: "Was macht eine Nebenkostenabrechnung ungültig?", antwort: "Formell unwirksam ist eine Abrechnung nach der ständigen Rechtsprechung des Bundesgerichtshofs, wenn eine der Mindestangaben fehlt: die Gesamtkosten je Kostenart, der Verteilerschlüssel, die Berechnung Ihres Anteils und der Abzug Ihrer Vorauszahlungen. Kommt sie erst nach Ablauf der zwölf Monate (§ 556 Abs. 3 Satz 2 BGB), bleibt sie zwar eine Abrechnung, eine Nachzahlung kann der Vermieter dann aber in der Regel nicht mehr verlangen. Falsche Beträge oder nicht umlagefähige Posten machen die Abrechnung nicht ungültig, sie muss dann korrigiert werden." },
        { frage: "Was passiert nach einem Widerspruch?", antwort: "Der Vermieter prüft Ihre Einwendungen und korrigiert die Abrechnung, legt Belege vor oder bleibt bei seiner Abrechnung. Bleibt es strittig, können ein Mieterverein oder eine Anwältin für Mietrecht weiterhelfen. Bis zur Klärung ist die Zahlung unter Vorbehalt der sichere Weg." },
      ],
    },
    {
      id: "kabelanschluss-nicht-umlagefaehig",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Muss ich seit Juli 2024 noch Kabelgebühren über die Nebenkosten zahlen?", antwort: "Nein. Seit dem 1. Juli 2024 dürfen die Kosten für Kabelfernsehen, also Nutzungsentgelte, Grundgebühren und Urheberrechtsgebühren für die Kabelweitersendung, nicht mehr als Betriebskosten umgelegt werden (§ 2 Nr. 15 BetrKV). Umlagefähig bleibt nur der Betriebsstrom der Anlage im Haus. Wer weiter Kabelfernsehen möchte, schließt dafür einen eigenen Vertrag." },
        { frage: "Was kann ich tun, wenn Kabelgebühren trotzdem abgerechnet wurden?", antwort: "Erheben Sie innerhalb von zwölf Monaten nach Zugang der Abrechnung schriftlich Einwendungen (§ 556 Abs. 3 Satz 5 BGB) und verlangen Sie die Streichung des Postens. Haben Sie die Nachzahlung bereits beglichen, fordern Sie den zu viel gezahlten Betrag zurück." },
        { frage: "Gilt das auch für Glasfaser?", antwort: "Für Glasfaser gibt es eigene Regeln: Der Betrieb einer gebäudeinternen Glasfaser-Verteilanlage ist in § 2 Nr. 15 Buchstabe c BetrKV geregelt, ein Glasfaserbereitstellungsentgelt in § 556 Abs. 3a BGB, jeweils mit Bedingungen. Das klassische Kabelfernsehen betrifft das nicht." },
      ],
      metaBeschreibung: "Seit 1. Juli 2024 dürfen Kabel-TV-Gebühren nicht mehr über die Nebenkosten abgerechnet werden. Was noch erlaubt ist und wie Sie zurückfordern.",
      seoTitel: "Kabelgebühren in den Nebenkosten: seit Juli 2024 nicht mehr",
      titelKurz: "Kabelanschluss nicht mehr umlagefähig",
      titel: "Kabelanschluss in Nebenkosten: Seit Juli 2024 nicht mehr umlagefähig",
      teaser: "Vermieter dürfen Kabelgebühren seit dem 01.07.2024 nicht mehr auf Mieter umlegen. Was das bedeutet und wie Sie zu viel gezahltes Geld zurückbekommen.",
      datum: "Juni 2026",
      lesezeit: "4 Min.",
      bild: "/artikelbilder/kabelanschluss-nicht-umlagefaehig.jpg",
      bildAlt: "Alte Fernsehantenne an einem Wohngebäude",
      kategorie: "Rechtsänderungen",
      keywords: ["Kabelanschluss Nebenkosten", "nicht umlagefähig 2024", "§ 2 Nr. 15 BetrKV"],
      inhalt: [
        { typ: "intro", text: "Seit dem 1. Juli 2024 dürfen Vermieter die Kosten für einen Kabelanschluss nicht mehr als Betriebskosten auf Mieter umlegen. Grundlage ist § 2 Nr. 15 der Betriebskostenverordnung in der durch das Telekommunikationsmodernisierungsgesetz geänderten Fassung, die Übergangsfrist endete am 30. Juni 2024. Trotzdem findet sich der Posten noch in vielen Abrechnungen." },
        { typ: "h2", text: "Was hat sich geändert?" },
        { typ: "text", text: "Bis Juni 2024 war es Vermietern erlaubt, Kosten für einen Sammelkabelanschluss (§ 2 Nr. 15 BetrKV, alte Fassung) auf die Mieter umzulegen: das sogenannte 'Nebenkostenprivileg'. Durch das Telekommunikationsmodernisierungsgesetz (TKMoG) wurde dieses Privileg abgeschafft." },
        { typ: "hinweis", text: "Ab dem 01.07.2024 gilt: Nutzungsentgelte, Grundgebühren und Urheberrechtsgebühren für den Kabelanschluss sind keine umlagefähigen Betriebskosten mehr. Umlagefähig bleibt nur der Betriebsstrom der Antennen- oder Verteilanlage im Haus. Alles andere unter diesem Posten können Sie für Zeiträume ab Juli 2024 beanstanden und zurückfordern, wenn Sie innerhalb von zwölf Monaten nach Zugang der Abrechnung widersprechen." },
        { typ: "h2", text: "Welche Abrechnungen sind betroffen?" },
        { typ: "liste", items: [
          "Abrechnungen für das gesamte Jahr 2025 und später: Kabelkosten komplett nicht umlagefähig.",
          "Abrechnungen für 2024 (gemischter Zeitraum): Nur der Anteil ab Juli 2024 ist nicht umlagefähig, also 6/12 des Jahresbetrags.",
          "Abrechnungen für 2023 und früher: Das alte Recht gilt. Kabelkosten waren umlagefähig.",
        ]},
        { typ: "verweis", ziel: "widerspruch-nebenkostenabrechnung", text: "So legen Sie formal Widerspruch ein und fordern zu viel gezahlte Kabelkosten zurück. Fristen und Muster im Widerspruchs-Ratgeber." },
        { typ: "cta", text: "NebenkostenRadar erkennt Kabelanschlusskosten automatisch und weist sie als nicht umlagefähig aus, mit der korrekten Rechtsgrundlage für Ihren Widerspruch." },
      ],
    },
    {
      id: "betriebskostenspiegel-2024",
      quellen: [
        { titel: "§ 273 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__273.html" },
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
      ],
      // SEO-LAUF 18.10.2026: 1.086 Impressionen, Ø Position 14,5, CTR 0,7 %;
      // stärkste Seite in den KI-Übersichten (322) und bei "betriebskostenspiegel
      // {JAHR}" als Quelle zitiert. Titel nennt jetzt die gesuchte Kernzahl.
      // BEI NEUER DMB-AUSGABE (meist Dezember, scripts/richtwerte-monitor.mjs
      // meldet sie): Seit 12.12.2026 kommen alle Zahlen dieses Artikels aus
      // BUSINESS.RICHTWERTE und RICHTWERTE_AUSGABE. Nur die als
      // AUSGABE-SPEZIFISCH markierten Sätze neu schreiben, siehe
      // docs/betriebskostenspiegel-update.md.
      seoTitel: "Betriebskostenspiegel {JAHR}: " + zahlDE(RW.gesamt, 2) + " €/m² Nebenkosten (DMB)",
      metaBeschreibung: "Durchschnittliche Nebenkosten pro m² laut Deutschem Mieterbund: " + zahlDE(RW.gesamt, 2) + " € im Monat (Abrechnungsjahr " + DMB_JAHR + "). Alle Einzelwerte, Tabelle nach Wohnungsgröße.",
      // WICHTIG: Dieses Feld, nicht "titel", landet im <title> der Seite und
      // damit in der Google-Trefferliste (siehe artikelTitel() in
      // src/config/seo.js). Beim Ändern der Jahreszahl am 19.09.2026 hätte
      // ich das beinahe übersehen und nur die Überschrift im Artikel
      // angefasst, die für die Suche nichts bringt. Gefunden, weil ich das
      // gebaute HTML nachgesehen habe.
      //
      // LÄNGE: Der Zusatz " | NebenkostenRadar" (19 Zeichen) kommt automatisch
      // dazu, bei einer Obergrenze von 60 bleiben also 41 Zeichen. Mein erster
      // Versuch "Betriebskostenspiegel 2026: was ist normal?" hatte 43 und ist
      // von scripts/seo-check.mjs mit "Titel 62 Zeichen (max 60)" abgelehnt
      // worden. Gut so, denn Google hätte ihn abgeschnitten.
      //
      // Die jetzige Fassung hat 37 Zeichen und bringt beide Begriffe unter,
      // auf die es ankommt: die gesuchte Jahreszahl und "Mieter". Die Frage
      // "was ist normal" steht weiterhin in der H1 und in der Beschreibung,
      // dort gibt es keine Längenbegrenzung.
      titelKurz: "Betriebskostenspiegel {JAHR} für Mieter",
      // JAHRESZAHL IM TITEL GEÄNDERT 19.09.2026, siehe
      // planung/sichtbarkeit-umsetzung.md Abschnitt 1.
      //
      // Vorher: "DMB Betriebskostenspiegel 2024: Was ist normal?" Sachlich
      // richtig, denn die Zahlen des Mieterbunds stammen aus dem
      // Abrechnungsjahr 2024. Nur sucht danach niemand. Ein Mieter mit der
      // Abrechnung auf dem Tisch tippt das laufende Jahr ein. Alle drei
      // Wettbewerber, die für das Thema ranken, machen das auch so:
      // mein-nebenkostenrechner.de, nebenkostenpro.de und
      // nebenkosten-verstehen.de führen sämtlich "2026" im Titel.
      //
      // Die URL bleibt bewusst unverändert. Sie trägt die Platzierung, die
      // wir heute haben, und ein Wechsel ohne Weiterleitung würde sie
      // verlieren. Das ist ein eigener Schritt, erst wenn messbar ist, ob
      // diese Änderung hier gewirkt hat.
      //
      // Dass die Daten aus 2024 stammen, steht weiterhin im ersten Absatz und
      // in der Tabelle. Der Titel verspricht Aktualität, der Text liefert die
      // Einordnung. Beides muss so bleiben.
      titel: "Betriebskostenspiegel {JAHR}: was ist normal? Aktuelle DMB-Zahlen",
      teaser: "Der Deutsche Mieterbund veröffentlicht jährlich Durchschnittswerte für alle Nebenkostenarten. Die aktuellen Zahlen stammen aus dem Abrechnungsjahr " + DMB_JAHR + ". Hier erfahren Sie, was für Ihre Wohnungsgröße normal ist und wann Ihre Abrechnung zu teuer ist.",
      datum: "September 2026",
      aktualisiert: "Oktober 2026",
      lesezeit: "5 Min.",
      bild: "/artikelbilder/betriebskostenspiegel-2024.jpg",
      bildAlt: "Diagramme und Auswertungen auf einem Bildschirm",
      kategorie: "Richtwerte",
      keywords: ["Betriebskostenspiegel {JAHR}", "Betriebskostenspiegel 2024", "DMB Richtwerte", "Nebenkosten Durchschnitt {JAHR}"],
      inhalt: [
        // Der erste Absatz stellt sofort klar, aus welchem Jahr die Zahlen
        // stammen. Der Titel nennt das laufende Jahr, weil danach gesucht
        // wird; hier steht, worauf die Zahlen beruhen. Ohne diesen Satz wäre
        // die Überschrift irreführend, und das wollen wir nicht.
        { typ: "intro", text: "Der Deutsche Mieterbund (DMB) veröffentlicht jährlich den Betriebskostenspiegel: eine Auswertung realer Nebenkostenabrechnungen in Deutschland. Er zeigt Durchschnittswerte und Höchstwerte für alle umlagefähigen Kostenarten pro Quadratmeter und Monat. Die aktuell gültige Ausgabe wurde im Dezember 2025 veröffentlicht und wertet Abrechnungen des Jahres 2024 aus. Sie ist damit der Maßstab, an dem Sie eine Abrechnung messen, die Sie {JAHR} erhalten." },
        { typ: "h2", text: "Die wichtigsten Richtwerte im Überblick" },
        { typ: "richtwerte" },
        { typ: "hinweis", text: "Liegt Ihre Abrechnung deutlich über dem Durchschnitt, lohnt sich eine genauere Prüfung. Wichtig: Eine Abweichung nach oben ist ein Anlass zur Nachfrage, kein Beweis für einen Fehler, warum, erklärt der Abschnitt zu den Grenzen weiter unten." },
        { typ: "h2", text: "Wie nutze ich die Richtwerte?" },
        { typ: "text", text: "Multiplizieren Sie den €/m²/Monat-Wert mit Ihrer Wohnfläche und mit 12: das ergibt den erwarteten Jahresbetrag für Ihre Wohnung. Beispiel: Der Gesamtdurchschnitt von " + zahlDE(RW.gesamt, 2) + " €/m²/Monat bedeutet für eine 75-Quadratmeter-Wohnung rund " + zahlDE(RW.gesamt * 75 * 12, 0) + " Euro im Jahr, also etwa " + zahlDE(Math.round(RW.gesamt * 75 / 10) * 10, 0) + " Euro im Monat." },
        { typ: "text", text: "Für einzelne Positionen funktioniert die Rechnung genauso. Liegt ein Posten deutlich über dem erwarteten Wert, ist das der Punkt, an dem Sie Belegeinsicht verlangen sollten, nicht, um sofort zu widersprechen, sondern um nachzuvollziehen, wie der Betrag zustande kommt." },
        // SEO-LAUF 29.10.2026: Search Console (28 Tage) zeigt viele Anfragen
        // nach "nebenkosten pro qm", "durchschnittliche betriebskosten pro m2",
        // "nebenkosten durchschnitt" (Positionen 25 bis 60). Die KI-Übersicht
        // zu "betriebskostenspiegel 2026" zitierte am 29.10.2026 für
        // "Durchschnittskosten nach Wohnungsgröße" zwei Wettbewerber; diese
        // Seite hatte nur ein Rechenbeispiel für 75 m². Die Tabelle wird aus
        // BUSINESS.RICHTWERTE berechnet (siehe groessenTabelle() unten), zieht
        // also bei einer neuen DMB-Ausgabe automatisch mit.
        { typ: "h2", text: "Nebenkosten pro m²: Durchschnitt nach Wohnungsgröße" },
        { typ: "text", text: "Die folgende Tabelle rechnet die DMB-Durchschnittswerte auf typische Wohnungsgrößen um (Wert pro m² und Monat mal Wohnfläche, beim Jahresbetrag mal 12). Sie zeigt, was im bundesweiten Schnitt üblich ist, nicht, was in Ihrem Haus richtig ist." },
        { typ: "tabelle", zeilen: groessenTabelle() },
        { typ: "hinweis", text: "Rechenbeispiel, keine Prüfung: Quelle der Werte ist der Betriebskostenspiegel des Deutschen Mieterbunds für das Abrechnungsjahr " + DMB_JAHR + " (veröffentlicht am " + DMB.veroeffentlicht + "). Fallen in Ihrem Haus alle Kostenarten an, kann der Durchschnitt laut DMB bis zu " + zahlDE(DMB.gesamtMax, 2) + " € pro m² und Monat betragen." },

        { typ: "h2", text: "Was sich gegenüber dem Vorjahr verändert hat" },
        { typ: "text", text: "Der Betriebskostenspiegel für das Abrechnungsjahr " + DMB_JAHR + " wurde am " + DMB.veroeffentlicht + " veröffentlicht. Gegenüber dem Abrechnungsjahr " + DMB_VORJAHR + " sind die durchschnittlichen Betriebskosten " + DMB.anstiegText + " gestiegen. Fallen in einem Gebäude sämtliche denkbaren Betriebskostenarten an, kann die sogenannte zweite Miete laut DMB bis zu " + zahlDE(DMB.gesamtMax, 2) + " €/m²/Monat betragen." },
        // AUSGABE-SPEZIFISCH: Die Sätze 3 und 4 dieser Liste (Treiber, Kabel)
        // beschreiben die Ausgabe vom 18.12.2025 und müssen bei einer neuen
        // Ausgabe nach der DMB-Meldung neu geschrieben werden.
        { typ: "liste", items: [
          "Für eine 80 Quadratmeter große Wohnung ergaben sich beim Anfallen aller Betriebskostenarten durchschnittlich " + zahlDE(DMB.beispiel80qmAlle, 2) + " Euro für das Abrechnungsjahr " + DMB_JAHR + ".",
          "Das sind " + zahlDE(DMB.beispiel80qmMehrAlsVorjahr, 2) + " Euro mehr als im Vorjahr, bei unveränderter Wohnung und unverändertem Verhalten.",
          "Treiber sind vor allem die Energiepreise sowie die CO2-Abgabe, die fossile Energieträger zusätzlich verteuert.",
          "Gegenläufig entwickelte sich eine einzige Position: Antenne und Kabel sanken um rund 42 Prozent, weil das sogenannte Nebenkostenprivileg zum 1. Juli 2024 weggefallen ist.",
        ]},
        { typ: "verweis", ziel: "kabelanschluss-nicht-umlagefaehig", text: "Steht in Ihrer Abrechnung trotzdem noch ein Posten für Kabel oder Gemeinschaftsantenne? Seit Juli 2024 ist er grundsätzlich nicht mehr umlagefähig, was das für Sie bedeutet, steht im Detailartikel." },
        { typ: "verweis", ziel: "grundsteuerreform-2026-auswirkungen-auf-die-nebenkostenabrechnung", text: "Ein zweiter Kostentreiber kommt gerade erst in den Abrechnungen an: die reformierte Grundsteuer, die seit Januar 2025 neu berechnet wird." },
        // SEO-LAUF 04.12.2026: Verweise auf die Detailartikel einzelner
        // Kostenarten (Gartenpflege bisher ohne interne Verlinkung).
        { typ: "verweis", ziel: "gartenpflege-nebenkostenabrechnung", text: "Einzelne Kostenarten im Detail: Was bei der Gartenpflege umlagefähig ist und was sie im Schnitt pro Quadratmeter kostet." },
        { typ: "verweis", ziel: "muellgebuehren-und-abfallentsorgung-als-betriebskosten-2026", text: "Müllgebühren: Ob nach Personen oder Fläche verteilt wird und was im Schnitt normal ist." },
        { typ: "verweis", ziel: "heizkostenabrechnung-pruefen", text: "Heizung und Warmwasser, der größte Posten: Wie Sie die Heizkostenabrechnung Schritt für Schritt prüfen und mit dem Durchschnitt vergleichen." },

        { typ: "h2", text: "Die Grenzen des Betriebskostenspiegels, ehrlich betrachtet" },
        { typ: "text", text: "Der DMB-Betriebskostenspiegel ist ein bundesweiter Durchschnitt. Er unterscheidet nicht nach Region, Gebäudegröße oder Ausstattung. Das macht ihn zu einem guten ersten Anhaltspunkt, aber zu einem schlechten Beweismittel und wer ihn als Beweis benutzt, verliert im Zweifel die Diskussion mit dem Vermieter." },
        { typ: "text", text: "Ein Blick ins Ausland zeigt, wie es sonst gemacht wird: In Südkorea veröffentlicht ein staatliches Portal die Nebenkosten offenlegungspflichtiger Wohnanlagen, und Bewohner können ihre Kosten Position für Position gegen ähnlich große Anlagen stellen. In Japan weist die Wohnungseigentumserhebung des Ministeriums die Werte nach Einheitenzahl, Geschosszahl und Objekttyp getrennt aus. Verglichen wird dort also gegen eine Vergleichsgruppe, nicht gegen einen Landesdurchschnitt." },
        { typ: "liste", items: [
          "Regionale Unterschiede: Die Grundsteuer liegt in Großstädten mit hohen Bodenrichtwerten regelmäßig deutlich über dem Bundesdurchschnitt, ohne dass ein Abrechnungsfehler vorliegt.",
          "Gebäudegröße: Fixkosten wie Hausmeister oder Versicherungen verteilen sich in großen Häusern auf mehr Parteien, pro Quadratmeter sinkt der Anteil.",
          "Ausstattung: Ein Aufzug, eine Tiefgarage oder ein gepflegter Garten erzeugen Kosten, die in einem Haus ohne diese Ausstattung schlicht nicht anfallen.",
          "Verbrauch: Heizkosten hängen stark vom energetischen Zustand des Gebäudes ab, nicht nur vom eigenen Heizverhalten.",
          "Abrechnungszeitraum: Ein besonders kalter Winter verschiebt die Heizkosten aller Haushalte nach oben.",
        ]},
        { typ: "hinweis", text: "Praktische Folge: Eine Abweichung nach oben ist ein Grund, Belege anzufordern, nicht mehr und nicht weniger. Erst wenn sich aus den Belegen keine sachliche Erklärung ergibt, wird daraus ein begründeter Einwand." },

        { typ: "hinweis", text: "Zahlung unter Vorbehalt: Schreiben Sie bei der Überweisung 'Zahlung unter Vorbehalt der Überprüfung' in den Verwendungszweck. Damit erhalten Sie sich den Rückforderungsanspruch, ohne in Zahlungsverzug zu geraten." },

        { typ: "h2", text: "Tabelle auf der eigenen Website einbinden" },
        { typ: "text", text: "Sie betreiben eine Website für Mieter, einen Mieterverein oder einen Blog und möchten diese Tabelle dort zeigen? Sie dürfen sie einbinden. Fügen Sie dazu die folgenden zwei Zeilen an der Stelle ein, an der die Tabelle erscheinen soll:" },
        { typ: "liste", items: [
          '<div id="nkr-betriebskostenspiegel"></div>',
          '<script src="https://nebenkostenradar.com/widget.js" async></script>',
        ]},
        { typ: "text", text: "Die Tabelle aktualisiert sich automatisch, sobald der Deutsche Mieterbund neue Werte veröffentlicht. Sie müssen nichts nachpflegen. Unter der Tabelle erscheint eine Quellenangabe mit Verweis auf diese Seite. Es werden keine Cookies gesetzt und keine Besucherdaten erhoben." },

        { typ: "verweis", ziel: "widerspruch-nebenkostenabrechnung", text: "Liegt Ihre Abrechnung deutlich über dem Durchschnitt? Der Widerspruchs-Ratgeber zeigt Fristen und den korrekten Ablauf." },
        { typ: "verweis", ziel: "betriebskostenabrechnung-fristen-und-verjaehrung-2026", text: "Wie lange Ihr Vermieter für die Abrechnung Zeit hat und bis wann Sie widersprechen können, erklärt der Ratgeber zu Fristen und Verjährung." },
        { typ: "verweis", ziel: "nebenkostenabrechnung-pruefen-lassen", text: "Ihre Abrechnung liegt deutlich über dem Durchschnitt und Sie möchten sie prüfen lassen? Alle Wege mit Kosten und Fristen im Vergleich." },
        { typ: "cta", text: "NebenkostenRadar macht diesen Vergleich automatisch für jeden Posten Ihrer Abrechnung und sagt Ihnen dazu, wo eine Abweichung erklärbar ist und wo nicht." },
      ],
      // Fragenblock (18.10.2026): Bisher stand er als einfache Liste mitten im
      // Artikel. Jetzt als eigener Block mit Frage-Überschriften und
      // FAQPage-Markup; Fragen 1 und 2 aus "Ähnliche Fragen" bei google.de
      // für "betriebskostenspiegel {JAHR}" (abgerufen 18.10.2026). Zahlen:
      // DMB-Meldung vom 18.12.2025 (mieterbund.de), abgerufen 18.10.2026.
      // Zahlen seit 12.12.2026 aus BUSINESS.RICHTWERTE/RICHTWERTE_AUSGABE.
      faq: [
        { frage: "Wie viel Nebenkosten sind {JAHR} normal?", antwort: "Laut aktuellem Betriebskostenspiegel des Deutschen Mieterbunds (" + DMB_STAND + ") zahlen Mieter im Schnitt " + zahlDE(RW.gesamt, 2) + " € pro Quadratmeter und Monat, Heizung und Warmwasser eingerechnet. Fallen alle denkbaren Kostenarten an, können es bis zu " + zahlDE(DMB.gesamtMax, 2) + " € sein. Für eine 75-Quadratmeter-Wohnung entspricht der Durchschnitt rund " + zahlDE(Math.round(RW.gesamt * 75 / 10) * 10, 0) + " € im Monat." },
        { frage: "Wie hoch sind die Nebenkosten pro m² im Durchschnitt?", antwort: "Im Schnitt " + zahlDE(RW.gesamt, 2) + " € pro Quadratmeter und Monat, Heizung und Warmwasser eingerechnet (DMB-Betriebskostenspiegel, Abrechnungsjahr " + DMB_JAHR + "). Für 50 m² sind das rund " + zahlDE(RW.gesamt * 50, 0) + " € im Monat, für 70 m² rund " + zahlDE(RW.gesamt * 70, 0) + " €, für 100 m² rund " + zahlDE(RW.gesamt * 100, 0) + " €. Ohne Heizung und Warmwasser (" + zahlDE(RW.heizung_warmwasser, 2) + " €) bleiben im Schnitt rund " + zahlDE(RW.gesamt - RW.heizung_warmwasser, 2) + " € pro m² für die übrigen Betriebskosten." },
        { frage: "Gibt es schon einen Betriebskostenspiegel für das Abrechnungsjahr " + DMB_NAECHSTES + "?", antwort: "Noch nicht (geprüft am 12.12.2026 auf mieterbund.de). Die aktuelle Ausgabe wertet das Abrechnungsjahr " + DMB_JAHR + " aus und wurde am " + DMB.veroeffentlicht + " veröffentlicht. Sobald der Deutsche Mieterbund neue Werte veröffentlicht, übernehmen wir sie hier." },
        { frage: "Wie hoch sind die durchschnittlichen Heizkosten pro Quadratmeter?", antwort: "Für Heizung und Warmwasser nennt der Deutsche Mieterbund für das Abrechnungsjahr " + DMB_JAHR + " durchschnittlich " + zahlDE(RW.heizung_warmwasser, 2) + " € pro Quadratmeter und Monat, als Spitzenwert " + zahlDE(RW.heizung_max, 2) + " €. Wie hoch die Kosten im Einzelfall sind, hängt stark vom energetischen Zustand des Gebäudes, vom Energieträger und vom Versorger ab." },
        { frage: "Woher stammen die Daten?", antwort: "Vom Deutschen Mieterbund, ausgewertet aus bundesweit eingereichten realen Abrechnungen. Die Ausgabe für das Abrechnungsjahr " + DMB_JAHR + " wurde am " + DMB.veroeffentlicht + " veröffentlicht." },
        { frage: "Warum gibt es keine Werte für meine Stadt?", antwort: "Auf Stadt- oder Kreisebene existieren in Deutschland keine belastbaren Betriebskostendaten. Was dort veröffentlicht wird, sind Mietspiegel: Die bilden die Kaltmiete ab, nicht die Nebenkosten." },
        { frage: "Ist eine Abweichung nach oben ein Beweis für einen Fehler?", antwort: "Nein. Sie ist ein Anlass, Belegeinsicht zu verlangen (§ 556 Abs. 4 BGB). Diesen Anspruch haben Sie ohne Angabe von Gründen." },
        { frage: "Muss ich zahlen, wenn ich die Abrechnung anzweifle?", antwort: "In der Regel ja, und zwar zuerst. Zahlen Sie unter Vorbehalt und widersprechen Sie parallel. Wer nicht zahlt, riskiert Verzugszinsen, unabhängig davon, ob der Widerspruch später Erfolg hat. Solange der Vermieter eine berechtigte Bitte um Belegeinsicht nicht erfüllt, dürfen Sie die Nachzahlung allerdings zurückhalten (§ 273 Abs. 1 BGB)." },
        { frage: "Wie aktuell sind die Werte auf dieser Seite?", antwort: "Sie stammen direkt aus der Konfiguration, mit der auch unsere Prüfung rechnet. Ratgeber und Prüfbericht können deshalb nicht auseinanderlaufen." },
        { frage: "Ist NebenkostenRadar unabhängig?", antwort: "Ja. Keine Verbindung zu Vermietern, Hausverwaltungen, Messdienstleistern oder Immobilienunternehmen. Wir verkaufen ausschließlich die Prüfung an Mieter." },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // THEMEN-CLUSTER, ergänzt am 10.09.2026 (Maßnahme V7).
    //
    // WARUM: Die Wettbewerbsrecherche (planung/europa-potenzial-nkr.md,
    // Abschnitt 5.1 g) hat gezeigt, dass pruefenlassen.ch rund 17
    // Unterseiten allein zum Thema Nebenkosten betreibt — je eine pro
    // konkreter Suchanfrage. NebenkostenRadar hatte 10 Artikel, teils sehr
    // breit angelegt. Breite Artikel ranken schlechter als Seiten, die
    // genau eine Frage beantworten.
    //
    // Die folgenden Artikel decken je einen eigenen Sucheinstieg ab und
    // überschneiden sich bewusst NICHT mit den bestehenden zehn (geprüft:
    // Grundsteuer, Hausmeister, Müll, Wasser, Fristen, Heizkosten, BGH,
    // Widerspruch, Kabel, Betriebskostenspiegel waren vorhanden).
    //
    // ALLE ZITIERTEN URTEILE SIND VERIFIZIERT. Keines stammt aus dem
    // Gedächtnis — jedes wurde am 10.09.2026 gegen eine Fundstelle geprüft.
    // Wer hier einen Artikel ergänzt: bitte genauso verfahren. Ein
    // erfundenes Aktenzeichen in einem Ratgeber wäre für die
    // Glaubwürdigkeit des ganzen Produkts fatal.
    // ─────────────────────────────────────────────────────────────────────
    {
      id: "umlageschluessel-nebenkostenabrechnung-pruefen",
      quellen: [
        { titel: "§ 556a BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556a.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 159/05 vom 31.05.2006 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20159%2F05%22" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Nach welchem Schlüssel werden Nebenkosten verteilt, wenn nichts vereinbart ist?", antwort: "Nach dem Anteil der Wohnfläche (§ 556a Abs. 1 Satz 1 BGB). Kosten, deren Verbrauch erfasst wird, etwa über Zähler, sind nach Verbrauch zu verteilen (§ 556a Abs. 1 Satz 2 BGB). Für Heizung und Warmwasser schreibt die Heizkostenverordnung zusätzlich 50 bis 70 Prozent nach Verbrauch vor." },
        { frage: "Welcher Umlageschlüssel gilt bei einer vermieteten Eigentumswohnung?", antwort: "Ohne andere Vereinbarung der Maßstab, nach dem die Kosten unter den Wohnungseigentümern verteilt werden (§ 556a Abs. 3 BGB). Widerspricht er billigem Ermessen, gilt die Wohnfläche." },
        { frage: "Darf der Vermieter den Umlageschlüssel ändern?", antwort: "Nur eingeschränkt: Er darf verbrauchsabhängige Kosten künftig nach Verbrauch umlegen, durch Erklärung in Textform und nur vor Beginn eines Abrechnungszeitraums (§ 556a Abs. 2 BGB). Eine rückwirkende oder einseitige Änderung zu Ihrem Nachteil ist nicht zulässig." },
      ],
      seoTitel: "Umlageschlüssel prüfen: Fläche, Personen oder Verbrauch?",
      metaBeschreibung: "Wohnfläche, Personen oder Verbrauch: welcher Umlageschlüssel ohne Vereinbarung gilt, was bei Eigentumswohnungen anders ist und wann er geändert werden darf.",
      titelKurz: "Umlageschlüssel prüfen",
      titel: "Umlageschlüssel in der Nebenkostenabrechnung prüfen: Welcher Maßstab gilt?",
      teaser: "Wohnfläche, Personenzahl oder Verbrauch: der Umlageschlüssel entscheidet mit darüber, wie viel Sie zahlen. Was im Mietvertrag stehen muss, was ohne Vereinbarung gilt und wann Ihr Vermieter den Schlüssel ändern darf.",
      datum: "September 2026",
      lesezeit: "6 Min.",
      bild: "/artikelbilder/umlageschluessel-nebenkostenabrechnung-pruefen.jpg",
      bildAlt: "Grundriss eines Wohngebäudes",
      kategorie: "Mietrecht",
      keywords: ["Umlageschlüssel", "Verteilerschlüssel Nebenkosten", "§ 556a BGB", "Nebenkosten nach Personenzahl"],
      inhalt: [
        { typ: "intro", text: "Zwei Mieter im selben Haus, dieselben Gesamtkosten und trotzdem völlig unterschiedliche Beträge auf der Abrechnung. Der Grund liegt oft nicht bei den Kosten selbst, sondern beim Umlageschlüssel: der Regel, nach der die Gesamtkosten auf die einzelnen Wohnungen verteilt werden. Er ist eine der wenigen Stellschrauben, an denen ein Fehler mehrere Hundert Euro ausmachen kann." },
        { typ: "h2", text: "Was gilt, wenn im Mietvertrag nichts steht?" },
        { typ: "text", text: "Dann greift § 556a Abs. 1 Satz 1 BGB: Betriebskosten sind nach dem Anteil der Wohnfläche umzulegen. Der Flächenmaßstab ist also der gesetzliche Auffangmaßstab, er gilt immer dann, wenn die Parteien nichts anderes vereinbart haben. Wer eine Abrechnung nach Personenzahl oder nach Wohneinheiten erhält, sollte deshalb zuerst in den Mietvertrag schauen: Ohne entsprechende Vereinbarung ist dieser Maßstab nicht anwendbar." },
        { typ: "text", text: "Eine wichtige Ausnahme macht § 556a Abs. 1 Satz 2 BGB: Kosten, die von einem erfassten Verbrauch oder einer erfassten Verursachung abhängen, sind nach einem Maßstab umzulegen, der diesen Verbrauch berücksichtigt. Wo also Zähler vorhanden sind, typischerweise für Wasser und Wärme, darf nicht einfach nach Fläche verteilt werden." },
        { typ: "h2", text: "Die gebräuchlichen Umlageschlüssel im Überblick" },
        { typ: "liste", items: [
          "Wohnfläche: der gesetzliche Auffangmaßstab. Sachgerecht bei flächenabhängigen Kosten wie Grundsteuer, Versicherung oder Gebäudereinigung.",
          "Personenzahl: sachgerecht bei personenabhängigen Kosten wie Müllabfuhr oder teils Wasser. Setzt eine Vereinbarung voraus und dass der Vermieter die Personenzahl tatsächlich fortlaufend erfasst.",
          "Wohneinheiten: alle Wohnungen tragen gleich viel, unabhängig von der Größe. Für den Mieter einer kleinen Wohnung meist der ungünstigste Maßstab.",
          "Verbrauch: zwingend, soweit erfasst wird, bei Heizung und Warmwasser zusätzlich durch die Heizkostenverordnung vorgeschrieben.",
        ]},
        { typ: "h2", text: "Sonderfall vermietete Eigentumswohnung" },
        { typ: "text", text: "Wohnen Sie in einer vermieteten Eigentumswohnung und ist im Mietvertrag nichts anderes vereinbart, gilt nicht die Wohnfläche, sondern der Maßstab, nach dem die Kosten zwischen den Wohnungseigentümern verteilt werden (§ 556a Abs. 3 BGB). Widerspricht dieser Maßstab billigem Ermessen, wird nach Wohnfläche umgelegt. Fragen Sie deshalb nach dem Verteilerschlüssel der Eigentümergemeinschaft, wenn Ihnen Ihr Anteil unplausibel erscheint." },
        { typ: "h2", text: "Darf der Vermieter den Schlüssel einfach ändern?" },
        { typ: "text", text: "Nicht nach Belieben. Ein einmal vereinbarter Maßstab bindet beide Seiten. § 556a Abs. 2 BGB erlaubt dem Vermieter zwar, verbrauchsabhängige Kosten künftig auf einen Verbrauchsmaßstab umzustellen: das aber nur durch Erklärung in Textform und nur vor Beginn eines Abrechnungszeitraums, nicht rückwirkend mitten im Jahr." },
        { typ: "hinweis", text: "Besonders kritisch: eine Änderung, die genau dann kommt, wenn sie für den Vermieter günstiger wird. Der Bundesgerichtshof hat mit Urteil vom 31. Mai 2006 (Az. VIII ZR 159/05) entschieden, dass ein Vermieter die Flächen leerstehender Wohnungen nicht plötzlich aus der Verteilung herausnehmen darf, wenn zuvor nach Gesamtfläche verteilt wurde: die Kosten würden sonst auf die verbliebenen Mieter verschoben." },
        { typ: "h2", text: "Was Sie konkret prüfen sollten" },
        { typ: "schritte", items: [
          "Mietvertrag heraussuchen und nachlesen, welcher Umlageschlüssel dort vereinbart ist, oft in der Betriebskostenklausel oder einer Anlage.",
          "Abrechnung danebenlegen: Steht der verwendete Schlüssel überhaupt darauf? Er muss angegeben und verständlich sein.",
          "Prüfen, ob der Schlüssel gegenüber dem Vorjahr gewechselt hat. Ein stiller Wechsel ist ein starkes Warnsignal.",
          "Die eigene Wohnfläche in der Abrechnung mit der Fläche im Mietvertrag vergleichen. Abweichungen wirken sich auf jede einzelne Position aus.",
          "Bei Verbrauchskosten: Sind Zähler vorhanden? Dann darf nicht nach Fläche allein verteilt werden.",
        ]},
        { typ: "verweis", ziel: "belegeinsicht-nebenkostenabrechnung-verlangen", text: "Lässt sich der Schlüssel aus der Abrechnung nicht nachvollziehen, hilft die Belegeinsicht, wie Sie sie verlangen, steht im eigenen Ratgeber dazu." },
        { typ: "cta", text: "NebenkostenRadar prüft jede Position gegen die Richtwerte des Deutschen Mieterbundes und weist aus, wo eine Abweichung erklärbar ist und wo nicht." },
      ],
    },
    {
      id: "belegeinsicht-nebenkostenabrechnung-verlangen",
      quellen: [
        { titel: "§ 259 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__259.html" },
        { titel: "§ 273 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__273.html" },
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 78/05 vom 08.03.2006 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%2078%2F05%22" },
      ],
      // SEO-LAUF 29.10.2026: Rechtsgrundlage aktualisiert. Seit 01.01.2025
      // steht das Einsichtsrecht ausdrücklich in § 556 Abs. 4 BGB (eingefügt
      // durch Art. 14 Nr. 5 Viertes Bürokratieentlastungsgesetz, BGBl. 2024 I
      // Nr. 323); Satz 2 erlaubt dem Vermieter die elektronische
      // Bereitstellung. Wortlaut geprüft auf gesetze-im-internet.de am
      // 29.10.2026. Der Artikel stützte sich bis dahin nur auf § 259 BGB.
      // Saisonplan Oktober bis Dezember: Belegeinsicht ist Schwerpunkt.
      seoTitel: "Belegeinsicht Nebenkosten: Ihr Recht nach § 556 Abs. 4 BGB",
      metaBeschreibung: "Seit 2025 im Gesetz (§ 556 Abs. 4 BGB): Sie dürfen alle Belege einsehen, auch digital. Bis dahin dürfen Sie die Nachzahlung zurückhalten.",
      aktualisiert: "Oktober 2026",
      titelKurz: "Belegeinsicht verlangen",
      titel: "Belegeinsicht bei der Nebenkostenabrechnung verlangen: So gehen Sie vor",
      teaser: "Sie dürfen alle Originalbelege zu Ihrer Abrechnung einsehen und die Nachzahlung bis dahin zurückhalten. Rechtsgrundlage, Ablauf und was der Vermieter Ihnen nicht abverlangen darf.",
      datum: "September 2026",
      lesezeit: "6 Min.",
      bild: "/artikelbilder/belegeinsicht-nebenkostenabrechnung-verlangen.jpg",
      bildAlt: "Rote Aktenordner in einem Regal",
      kategorie: "Mietrecht",
      keywords: ["Belegeinsicht", "Belege Nebenkostenabrechnung", "§ 556 Abs. 4 BGB", "Zurückbehaltungsrecht"],
      inhalt: [
        { typ: "intro", text: "Eine Abrechnung nennt Ihnen Zahlen. Ob diese Zahlen stimmen, sagt sie Ihnen nicht. Genau dafür gibt es das Recht auf Belegeinsicht, den wirksamsten und zugleich am seltensten genutzten Hebel, den Mieter bei der Nebenkostenabrechnung haben." },
        { typ: "h2", text: "Kurz beantwortet: Belegeinsicht in die Nebenkostenabrechnung" },
        { typ: "liste", items: [
          "Rechtsgrundlage: Der Vermieter muss Ihnen auf Verlangen Einsicht in die Belege gewähren, die der Abrechnung zugrunde liegen (§ 556 Abs. 4 Satz 1 BGB, in Kraft seit 1. Januar 2025).",
          "Eine Begründung brauchen Sie dafür nicht. Es genügt, dass Sie die Abrechnung prüfen wollen.",
          "Der Vermieter darf die Belege auch elektronisch bereitstellen, etwa als Scan per E-Mail oder in einem Online-Portal (§ 556 Abs. 4 Satz 2 BGB).",
          "Solange er eine berechtigte Bitte um Einsicht nicht erfüllt, dürfen Sie die Nachzahlung zurückhalten (§ 273 Abs. 1 BGB; BGH, Urteil vom 8. März 2006, VIII ZR 78/05).",
          "Die Frist für Ihre Einwendungen läuft trotzdem weiter: zwölf Monate ab Zugang der Abrechnung (§ 556 Abs. 3 Satz 5 BGB).",
        ]},
        { typ: "h2", text: "Worauf sich der Anspruch stützt" },
        { typ: "text", text: "Seit dem 1. Januar 2025 steht das Recht ausdrücklich im Gesetz: „Der Vermieter hat dem Mieter auf Verlangen Einsicht in die der Abrechnung zugrundeliegenden Belege zu gewähren.“ (§ 556 Abs. 4 Satz 1 BGB, eingefügt durch das Vierte Bürokratieentlastungsgesetz, BGBl. 2024 I Nr. 323). Vorher leiteten die Gerichte den Anspruch aus der Pflicht zur Rechenschaft ab (§ 259 Abs. 1 BGB). Der Bundesgerichtshof hatte ihn mit Urteil vom 8. März 2006 (Az. VIII ZR 78/05) bestätigt: Der Mieter darf die Unterlagen einsehen, die der Betriebskostenabrechnung zugrunde liegen." },
        { typ: "text", text: "Dazu gehören nicht nur die Rechnungen selbst, sondern auch die Unterlagen, aus denen sich die Verteilung nachvollziehen lässt, etwa Verträge mit Dienstleistern, Zählerablesungen oder die Flächenberechnung. Erst diese Unterlagen machen die Abrechnung überprüfbar." },
        { typ: "h2", text: "Der stärkste Punkt: das Zurückbehaltungsrecht" },
        { typ: "text", text: "Solange der Vermieter eine berechtigte Bitte um Belegeinsicht nicht erfüllt, können Sie die Nachzahlung nach § 273 Abs. 1 BGB zurückhalten. Auch das hat der Bundesgerichtshof in derselben Entscheidung (VIII ZR 78/05) festgestellt. Der Gedanke dahinter ist einfach: Wer eine Forderung stellt, muss sie auch belegen können." },
        { typ: "hinweis", text: "Zurückhalten heißt nicht: nicht zahlen und die Sache aussitzen. Das Zurückbehaltungsrecht endet, sobald die Einsicht gewährt wird, dann ist der Betrag fällig. Wer auf Nummer sicher gehen will, zahlt unter Vorbehalt und verlangt die Belege parallel. Damit vermeiden Sie jedes Verzugsrisiko und behalten trotzdem alle Rechte." },
        { typ: "h2", text: "Wo und wie die Einsicht stattfindet" },
        { typ: "text", text: "Der Grundsatz lautet: am Ort der Verwaltung, also dort, wo die Unterlagen geführt werden. Liegt dieser Ort für Sie unzumutbar weit entfernt, kann ausnahmsweise die Übersendung von Kopien geschuldet sein. Kopien darf der Vermieter Ihnen grundsätzlich in Rechnung stellen: die Einsicht in die Originale selbst ist dagegen kostenlos." },
        { typ: "text", text: "Neu seit 2025: Der Vermieter ist berechtigt, die Belege elektronisch bereitzustellen (§ 556 Abs. 4 Satz 2 BGB), zum Beispiel als Scans per E-Mail oder zum Abruf in einem Mieterportal. Das Gesetz formuliert das als Recht des Vermieters, nicht als Anspruch des Mieters. Fragen kostet aber nichts: Bitten Sie in Ihrem Schreiben ausdrücklich um eine elektronische Bereitstellung. Das erspart beiden Seiten einen Termin, und Sie können die Belege in Ruhe mit der Abrechnung vergleichen." },
        { typ: "h2", text: "So formulieren Sie die Aufforderung" },
        { typ: "schritte", items: [
          "Schriftlich anfordern, am besten per Einschreiben, mündliche Bitten lassen sich später nicht nachweisen.",
          "Konkret benennen, welche Positionen Sie prüfen wollen. Eine pauschale Anforderung „aller Unterlagen“ ist zwar zulässig, führt aber oft zu Verzögerungen.",
          "Eine angemessene Frist setzen, üblich sind zwei bis vier Wochen.",
          "Auf § 556 Abs. 4 BGB und auf das Zurückbehaltungsrecht nach § 273 BGB hinweisen, dazu um elektronische Bereitstellung bitten.",
          "Parallel die Nachzahlung unter Vorbehalt überweisen, um Verzug auszuschließen.",
        ]},
        { typ: "verweis", ziel: "betriebskostenabrechnung-fristen-und-verjaehrung-2026", text: "Achten Sie dabei auf die Einwendungsfrist: Wie lange Sie Zeit haben, steht im Ratgeber zu Fristen und Verjährung." },
        { typ: "cta", text: "In der Auswertung mit Brief erstellt NebenkostenRadar das Schreiben an Ihren Vermieter automatisch, mit den passenden Rechtsgrundlagen und den konkreten Positionen aus Ihrer Abrechnung." },
      ],
      // Fragenblock (29.10.2026). Antworten nur mit Gesetzeswortlaut
      // (§ 556 Abs. 3 und 4, § 273 BGB, gesetze-im-internet.de, 29.10.2026)
      // und dem bereits im Artikel verifizierten BGH-Urteil VIII ZR 78/05.
      faq: [
        { frage: "Habe ich ein Recht auf Belegeinsicht bei der Nebenkostenabrechnung?", antwort: "Ja. Der Vermieter muss Ihnen auf Verlangen Einsicht in die Belege gewähren, die der Abrechnung zugrunde liegen (§ 556 Abs. 4 Satz 1 BGB). Eine Begründung müssen Sie nicht angeben." },
        { frage: "Darf der Vermieter mir die Belege per E-Mail schicken?", antwort: "Ja. Seit dem 1. Januar 2025 ist der Vermieter ausdrücklich berechtigt, die Belege elektronisch bereitzustellen (§ 556 Abs. 4 Satz 2 BGB), etwa als Scan per E-Mail oder über ein Portal." },
        { frage: "Muss ich die Nachzahlung zahlen, solange ich die Belege nicht gesehen habe?", antwort: "Solange der Vermieter eine berechtigte Bitte um Belegeinsicht nicht erfüllt, dürfen Sie die Nachzahlung zurückhalten (§ 273 Abs. 1 BGB; BGH, Urteil vom 8. März 2006, VIII ZR 78/05). Sobald er die Einsicht gewährt, wird der Betrag fällig. Sicherer ist es, unter Vorbehalt zu zahlen und die Belege parallel anzufordern." },
        { frage: "Verlängert die Belegeinsicht meine Widerspruchsfrist?", antwort: "Nein. Ihre Einwendungen müssen dem Vermieter spätestens bis zum Ablauf des zwölften Monats nach Zugang der Abrechnung vorliegen (§ 556 Abs. 3 Satz 5 BGB). Fordern Sie die Belege deshalb früh an und erheben Sie Einwendungen notfalls vorsorglich, bevor die Frist abläuft." },
      ],
    },
    {
      id: "nebenkosten-nachzahlung-nicht-zahlen",
      quellen: [
        { titel: "§ 273 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__273.html" },
        { titel: "§ 286 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__286.html" },
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 560 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__560.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 78/05 vom 08.03.2006 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%2078%2F05%22" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Wie viel Nebenkosten-Nachzahlung ist normal?", antwort: "Einen festen Wert gibt es nicht, die Nachzahlung hängt von Ihren Vorauszahlungen ab. Vergleichen Sie stattdessen Ihre Gesamtkosten mit dem Betriebskostenspiegel: im Schnitt " + GESAMT_QM + " pro m² und Monat (Deutscher Mieterbund). Deutlich höhere Kosten sind ein Anlass, die Abrechnung zu prüfen." },
        { frage: "Bis wann muss ich die Nachzahlung bezahlen?", antwort: "Die Nachforderung wird mit Zugang einer formell ordnungsgemäßen Abrechnung fällig. Ohne Mahnung kommen Sie spätestens 30 Tage nach Zugang in Verzug, als Verbraucher aber nur, wenn die Abrechnung auf diese Folge besonders hinweist (§ 286 Abs. 3 BGB). Setzt der Vermieter eine Zahlungsfrist, halten Sie diese am besten ein, notfalls unter Vorbehalt." },
        { frage: "Darf der Vermieter nach einer hohen Nachzahlung die Vorauszahlung erhöhen?", antwort: "Ja, nach einer Abrechnung kann jede Seite die Vorauszahlungen durch Erklärung in Textform auf eine angemessene Höhe anpassen (§ 560 Abs. 4 BGB). Angemessen ist, was sich aus der letzten Abrechnung ergibt, nicht ein beliebiger Aufschlag." },
      ],
      seoTitel: "Hohe Nachzahlung Nebenkosten: normal? Zahlen oder nicht?",
      metaBeschreibung: "Wie viel Nachzahlung normal ist, wann Sie zurückhalten dürfen, warum „Zahlung unter Vorbehalt“ meist besser ist und wann der Vermieter erhöhen darf.",
      titelKurz: "Nachzahlung nicht zahlen?",
      titel: "Nebenkosten-Nachzahlung nicht zahlen: Wann Sie dürfen und wann es riskant wird",
      teaser: "Eine hohe Nachforderung ist noch kein Grund, die Zahlung zu verweigern. Wann ein Zurückbehaltungsrecht besteht, warum die Zahlung unter Vorbehalt fast immer der bessere Weg ist und ab wann eine Kündigung droht.",
      datum: "September 2026",
      lesezeit: "6 Min.",
      bild: "/artikelbilder/nebenkosten-nachzahlung-nicht-zahlen.jpg",
      bildAlt: "Person am Laptop mit Bankkarte in der Hand",
      kategorie: "Mietrecht",
      keywords: ["Nachzahlung verweigern", "Zahlung unter Vorbehalt", "Nebenkosten nicht zahlen", "§ 273 BGB"],
      inhalt: [
        { typ: "intro", text: "Der häufigste Reflex bei einer überraschend hohen Nachforderung ist: erst mal nicht zahlen. Verständlich, aber in den meisten Fällen der teuerste Weg. Wer die Zahlung zu Unrecht verweigert, gerät in Verzug, schuldet Zinsen und riskiert im Extremfall die Wohnung. Es gibt einen deutlich besseren Weg, der Sie nichts kostet und alle Rechte erhält." },
        { typ: "h2", text: "Wie viel Nachzahlung ist normal?" },
        { typ: "text", text: "Einen festen „normalen“ Betrag gibt es nicht. Eine Nachzahlung zeigt zunächst nur, dass Ihre Vorauszahlungen niedriger waren als die tatsächlichen Kosten, etwa wegen gestiegener Energiepreise oder eines kalten Winters. Aussagekräftiger ist der Blick auf die Gesamtkosten: Laut Betriebskostenspiegel des Deutschen Mieterbundes liegen die Betriebskosten im Schnitt bei " + GESAMT_QM + " pro m² und Monat, für 70 m² also rund " + GESAMT_70_JAHR + " im Jahr. Liegen Ihre Gesamtkosten deutlich darüber, lohnt der Blick auf die einzelnen Positionen." },
        { typ: "text", text: "Nach einer Abrechnung dürfen beide Seiten die Vorauszahlungen auf eine angemessene Höhe anpassen (§ 560 Abs. 4 BGB). Eine hohe Nachzahlung führt deshalb oft auch zu höheren monatlichen Abschlägen. Umgekehrt können Sie nach einem Guthaben eine Senkung verlangen." },
        { typ: "h2", text: "Der sichere Standardweg: Zahlung unter Vorbehalt" },
        { typ: "text", text: "Sie überweisen die Nachforderung fristgerecht und schreiben in den Verwendungszweck: „Zahlung unter Vorbehalt der Überprüfung“. Damit erklären Sie ausdrücklich, dass die Zahlung kein Anerkenntnis der Forderung ist. Sie kommen nicht in Verzug, es entstehen keine Zinsen, und Sie können zu viel gezahlte Beträge weiterhin zurückfordern." },
        { typ: "hinweis", text: "Der umgekehrte Fall ist der gefährliche: Wer vorbehaltlos zahlt, erschwert eine spätere Rückforderung erheblich, weil die Zahlung als Anerkenntnis gewertet werden kann. Der eine Satz im Verwendungszweck kostet nichts und macht den Unterschied." },
        { typ: "h2", text: "Wann Sie tatsächlich zurückhalten dürfen" },
        { typ: "text", text: "Ein echtes Zurückbehaltungsrecht nach § 273 Abs. 1 BGB besteht, solange der Vermieter eine berechtigte Bitte um Belegeinsicht nicht erfüllt. Das hat der Bundesgerichtshof mit Urteil vom 8. März 2006 (Az. VIII ZR 78/05) entschieden. Sobald die Einsicht gewährt wird, entfällt das Recht und der Betrag wird fällig." },
        { typ: "text", text: "Daneben gibt es Fälle, in denen die Forderung von vornherein nicht besteht, etwa wenn die Abrechnung formell unwirksam ist oder die Abrechnungsfrist des § 556 Abs. 3 BGB abgelaufen ist. Dann geht es nicht um Zurückhalten, sondern darum, dass gar kein Anspruch entstanden ist. Das ist aber eine rechtliche Bewertung, die man nicht auf Verdacht treffen sollte." },
        { typ: "h2", text: "Ab wann es gefährlich wird" },
        { typ: "liste", items: [
          "Verzugszinsen: Ab Fälligkeit und Verzug entstehen Zinsen auf den offenen Betrag.",
          "Mahn- und Rechtsverfolgungskosten: Der Vermieter kann berechtigte Kosten weiterreichen.",
          "Kündigung: Ein Zahlungsrückstand kann eine Kündigung tragen. Das ist kein theoretisches Risiko, sondern der Hauptgrund, warum die Zahlung unter Vorbehalt der bessere Weg ist.",
          "Beweislast: Wer nicht zahlt, muss im Streitfall begründen, warum er nicht zahlen musste.",
        ]},
        { typ: "h2", text: "Die pragmatische Reihenfolge" },
        { typ: "schritte", items: [
          "Zustelldatum der Abrechnung notieren, davon hängen alle Fristen ab.",
          "Nachforderung fristgerecht unter Vorbehalt überweisen.",
          "Abrechnung prüfen oder prüfen lassen.",
          "Bei Auffälligkeiten schriftlich Einwendungen erheben und Belegeinsicht verlangen.",
          "Zu viel gezahlte Beträge zurückfordern, dafür haben Sie deutlich länger Zeit als für die Einwendungen selbst.",
        ]},
        { typ: "verweis", ziel: "belegeinsicht-nebenkostenabrechnung-verlangen", text: "Wie Sie die Belegeinsicht konkret anfordern und was der Vermieter vorlegen muss, steht im Ratgeber zur Belegeinsicht." },
        { typ: "cta", text: "NebenkostenRadar sagt Ihnen in wenigen Minuten, ob sich ein Widerspruch bei Ihrer Abrechnung überhaupt lohnt, bevor Sie eine Auseinandersetzung beginnen." },
      ],
    },
    {
      id: "keine-nebenkostenabrechnung-erhalten",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Nebenkostenabrechnung für 2024 erst 2026 erhalten: Muss ich nachzahlen?", antwort: "In der Regel nein. Die Abrechnung für 2024 hätte Ihnen bis zum 31. Dezember 2025 zugehen müssen. Danach ist eine Nachforderung ausgeschlossen, es sei denn, der Vermieter hat die Verspätung nicht zu vertreten (§ 556 Abs. 3 Satz 3 BGB). Ein Guthaben steht Ihnen trotzdem zu." },
        { frage: "Reicht es, wenn der Vermieter die Abrechnung am 31. Dezember abschickt?", antwort: "Nein. Das Gesetz verlangt, dass die Abrechnung dem Mieter bis zum Ablauf der Frist mitgeteilt ist (§ 556 Abs. 3 Satz 2 BGB). Maßgeblich ist der Zugang bei Ihnen, nicht das Absenden. Kommt sie erst im Januar an, ist die Frist versäumt." },
        { frage: "Kann ich die Abrechnung vom Vermieter einfordern?", antwort: "Ja. Der Vermieter muss über die Vorauszahlungen jährlich abrechnen (§ 556 Abs. 3 Satz 1 BGB), auch dann, wenn er nichts mehr nachfordern kann. Fordern Sie die Abrechnung schriftlich mit einer Frist an, besonders wenn Sie ein Guthaben erwarten." },
      ],
      metaBeschreibung: "Abrechnung für 2024 erst 2026 bekommen oder gar keine? Nach zwölf Monaten entfällt die Nachzahlung meist, ein Guthaben steht Ihnen trotzdem zu.",
      seoTitel: "Nebenkostenabrechnung zu spät oder gar nicht erhalten?",
      titelKurz: "Keine Nebenkostenabrechnung erhalten",
      titel: "Keine Nebenkostenabrechnung erhalten: Was Mieter jetzt tun können",
      teaser: "Bleibt die Abrechnung aus, verliert der Vermieter nach Ablauf der Frist in der Regel seinen Anspruch auf eine Nachzahlung. Ihr Anspruch auf ein Guthaben bleibt dagegen bestehen. Was das genau bedeutet und wie Sie vorgehen.",
      datum: "September 2026",
      lesezeit: "5 Min.",
      bild: "/artikelbilder/keine-nebenkostenabrechnung-erhalten.jpg",
      bildAlt: "Reihe von Briefkästen an einer Hauswand",
      kategorie: "Mietrecht",
      keywords: ["keine Nebenkostenabrechnung", "Abrechnungsfrist versäumt", "§ 556 Abs. 3 BGB", "Guthaben einfordern"],
      inhalt: [
        { typ: "intro", text: "Es klingt nach einem Problem, ist aber oft ein Vorteil: Wenn Ihr Vermieter die Nebenkostenabrechnung nicht rechtzeitig erstellt, kann er eine Nachforderung in der Regel nicht mehr durchsetzen. Ihr eigener Anspruch auf ein mögliches Guthaben bleibt davon unberührt." },
        { typ: "h2", text: "Die Frist, auf die es ankommt" },
        { typ: "text", text: "Nach § 556 Abs. 3 Satz 2 BGB ist dem Mieter die Abrechnung spätestens bis zum Ablauf des zwölften Monats nach Ende des Abrechnungszeitraums mitzuteilen. Für ein Kalenderjahr als Abrechnungszeitraum heißt das: Die Abrechnung für {VORJAHR} muss Ihnen bis zum 31. Dezember {JAHR} zugegangen sein." },
        { typ: "text", text: "Versäumt der Vermieter diese Frist, ist die Geltendmachung einer Nachforderung nach § 556 Abs. 3 Satz 3 BGB ausgeschlossen, es sei denn, er hat die verspätete Geltendmachung nicht zu vertreten. Diese Ausnahme ist eng: Personalmangel oder Überlastung der Verwaltung genügen dafür regelmäßig nicht." },
        { typ: "hinweis", text: "Wichtig ist die Unterscheidung: Ausgeschlossen ist die NACHFORDERUNG. Ergibt die verspätete Abrechnung ein Guthaben zu Ihren Gunsten, können Sie es weiterhin verlangen. Der Vermieter bleibt zur Abrechnung verpflichtet, auch wenn er nichts mehr nachfordern kann." },
        { typ: "h2", text: "Abrechnung erst nach über einem Jahr erhalten?" },
        { typ: "text", text: "Ein häufiger Fall: Die Abrechnung für 2024 kommt erst im Jahr 2026. Sie hätte Ihnen bis zum 31. Dezember 2025 zugehen müssen. Eine Nachforderung kann der Vermieter dann in der Regel nicht mehr verlangen. Weist die verspätete Abrechnung ein Guthaben aus, müssen Sie es trotzdem erhalten. Prüfen Sie deshalb auch eine verspätete Abrechnung, statt sie zu ignorieren." },
        { typ: "h2", text: "Was Sie tun sollten" },
        { typ: "schritte", items: [
          "Abrechnungszeitraum aus dem Mietvertrag ermitteln, meist das Kalenderjahr, es sind aber auch abweichende Zeiträume möglich.",
          "Frist berechnen: Ende des Abrechnungszeitraums plus zwölf Monate.",
          "Den Vermieter schriftlich zur Abrechnung auffordern und dabei eine Frist setzen. Das ist auch dann sinnvoll, wenn Sie ein Guthaben erwarten.",
          "Zugang dokumentieren: Einschreiben oder Zeuge. Im Streitfall muss der Vermieter den rechtzeitigen Zugang seiner Abrechnung beweisen. Ihre eigene Dokumentation hilft aber, den Sachverhalt sauber darzustellen.",
          "Kommt die Abrechnung verspätet und enthält eine Nachforderung: schriftlich auf § 556 Abs. 3 Satz 3 BGB hinweisen.",
        ]},
        { typ: "h2", text: "Und wenn gar nicht abgerechnet wird?" },
        { typ: "text", text: "Der Anspruch auf Abrechnung besteht unabhängig davon fort. Rechnet der Vermieter dauerhaft nicht ab, obwohl Sie Vorauszahlungen leisten, kann das auch ein Zurückbehaltungsrecht an künftigen Vorauszahlungen begründen. Das ist allerdings eine Einzelfallfrage, hier lohnt sich die Rücksprache mit einem Mieterverein oder einem Anwalt, bevor Sie laufende Zahlungen kürzen." },
        { typ: "verweis", ziel: "betriebskostenabrechnung-fristen-und-verjaehrung-2026", text: "Alle Fristen im Zusammenhang. Abrechnungsfrist, Einwendungsfrist und Verjährung, stehen im Ratgeber zu Fristen und Verjährung." },
        { typ: "cta", text: "Sobald die Abrechnung da ist, prüft NebenkostenRadar sie in wenigen Minuten, inklusive der Frage, ob die Fristen eingehalten wurden." },
      ],
    },
    {
      id: "nicht-umlagefaehige-nebenkosten",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 1 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__1.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 159/05 vom 31.05.2006 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20159%2F05%22" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Welche Nebenkosten darf der Vermieter nicht umlegen?", antwort: "Keine Betriebskosten sind nach § 1 Abs. 2 BetrKV die Verwaltungskosten und die Instandhaltungs- und Instandsetzungskosten. Dazu kommen unter anderem Rücklagen, Kosten leerstehender Wohnungen, Versicherungen, die nur den Vermieter schützen, Bank- und Kontogebühren sowie seit Juli 2024 Kabel-TV-Gebühren." },
        { frage: "Darf die Hausverwaltung in der Nebenkostenabrechnung stehen?", antwort: "Bei der Wohnungsmiete nein. Verwaltungskosten sind keine Betriebskosten (§ 1 Abs. 2 Nr. 1 BetrKV), auch nicht als „Verwaltungspauschale“ oder bei einer Eigentumswohnung, deren Eigentümer selbst ein Verwalterhonorar zahlt." },
        { frage: "Was mache ich, wenn nicht umlagefähige Kosten abgerechnet wurden?", antwort: "Innerhalb von zwölf Monaten nach Zugang der Abrechnung schriftlich Einwendungen erheben (§ 556 Abs. 3 Satz 5 BGB) und die Streichung verlangen. Bereits gezahlte Beträge können Sie zurückfordern." },
      ],
      seoTitel: "Nicht umlagefähige Nebenkosten: Liste mit Rechtsgrundlage",
      metaBeschreibung: "Verwaltung, Reparaturen, Rücklagen: Diese Posten haben in keiner Nebenkostenabrechnung etwas zu suchen, egal was im Mietvertrag steht.",
      titelKurz: "Nicht umlagefähige Nebenkosten",
      titel: "Nicht umlagefähige Nebenkosten: Was Ihr Vermieter nicht abrechnen darf",
      teaser: "Verwaltungskosten, Reparaturen, Rücklagen: Es gibt Positionen, die in keiner Nebenkostenabrechnung etwas zu suchen haben, unabhängig davon, was im Mietvertrag steht. Die vollständige Übersicht mit Rechtsgrundlage.",
      datum: "September 2026",
      lesezeit: "7 Min.",
      bild: "/artikelbilder/nicht-umlagefaehige-nebenkosten.jpg",
      bildAlt: "Person hakt Punkte auf einer Liste ab",
      kategorie: "Mietrecht",
      keywords: ["nicht umlagefähige Nebenkosten", "Verwaltungskosten Nebenkosten", "Instandhaltung", "§ 1 BetrKV"],
      inhalt: [
        { typ: "intro", text: "Die meisten Streitfälle bei der Nebenkostenabrechnung drehen sich um die Höhe einzelner Posten. Die klareren Fälle liegen woanders: bei Positionen, die überhaupt nicht auf die Abrechnung gehören. Hier braucht es keinen Vergleichswert und keine Belegeinsicht: die Rechtslage ist eindeutig." },
        { typ: "h2", text: "Der Grundsatz: § 1 Abs. 2 BetrKV" },
        { typ: "text", text: "Die Betriebskostenverordnung nennt in § 1 Abs. 2 ausdrücklich zwei Kostenarten, die keine Betriebskosten sind: die Verwaltungskosten und die Instandhaltungs- und Instandsetzungskosten. Beide dürfen im Wohnraummietverhältnis nicht auf den Mieter umgelegt werden, auch dann nicht, wenn der Mietvertrag es vorsieht. Eine entgegenstehende Klausel ist unwirksam." },
        { typ: "h2", text: "Verwaltungskosten" },
        { typ: "text", text: "Dazu zählen die Kosten der Hausverwaltung, die Erstellung der Abrechnung selbst, Kontoführung, Porto und der Aufwand für die Geschäftsführung. Der Posten taucht in Abrechnungen unter verschiedenen Namen auf, „Verwaltungspauschale“, „Verwaltungshonorar“, „Verwaltergebühr“ oder als Prozentsatz auf die übrigen Kosten. Entscheidend ist nicht der Name, sondern die Sache." },
        { typ: "hinweis", text: "Achtung, häufige Verwechslung: Bei Eigentumswohnungen zahlt der Eigentümer sehr wohl ein Verwalterhonorar an die WEG-Verwaltung. Er darf es nur nicht an seinen Mieter weiterreichen. Steht es trotzdem auf Ihrer Abrechnung, wurde die Eigentümerabrechnung unbesehen durchgereicht: ein sehr verbreiteter Fehler." },
        { typ: "h2", text: "Instandhaltung und Instandsetzung" },
        { typ: "text", text: "Reparaturen sind keine Betriebskosten. Betriebskosten sind laufende Kosten des bestimmungsgemäßen Gebrauchs; die Erhaltung der Bausubstanz ist Sache des Vermieters. Die Abgrenzung ist im Einzelfall nicht immer trivial: Die Wartung einer Heizungsanlage ist umlagefähig, ihre Reparatur nicht. Die regelmäßige Prüfung eines Aufzugs ist umlagefähig, der Austausch eines defekten Teils nicht." },
        { typ: "h2", text: "Weitere Positionen, die nicht umlagefähig sind" },
        { typ: "liste", items: [
          "Rücklagen für künftige Arbeiten: Betriebskosten müssen tatsächlich angefallen sein. Eine Ansparung ist keine angefallene Kostenposition.",
          "Mietausfallwagnis und Leerstandskosten: Der Vermieter trägt die auf leerstehende Wohnungen entfallenden Anteile selbst (BGH, Urteil vom 31.05.2006, Az. VIII ZR 159/05).",
          "Rechtsschutz- und Mietausfallversicherung: § 2 Nr. 13 BetrKV erfasst die Sach- und Haftpflichtversicherung des Gebäudes, nicht Versicherungen, die allein das wirtschaftliche Interesse des Vermieters schützen.",
          "Kabelanschluss für Zeiträume ab dem 01.07.2024: Das Nebenkostenprivileg ist entfallen.",
          "Kosten der Wohnungseigentümerversammlung: Verwaltungsaufwand, kein Betriebskostenposten.",
          "Bankgebühren und Kontoführung: gehören zu den Verwaltungskosten.",
        ]},
        { typ: "h2", text: "Und die „sonstigen Betriebskosten“?" },
        { typ: "text", text: "Der Auffangposten des § 2 Nr. 17 BetrKV ist die häufigste Grauzone. Er ist nicht per se unzulässig, er ist aber an eine strenge Bedingung geknüpft, die viele Abrechnungen nicht erfüllen. Dazu gibt es einen eigenen Ratgeber." },
        { typ: "verweis", ziel: "sonstige-betriebskosten-nr-17-betrkv", text: "Warum „sonstige Betriebskosten“ nur bei einzelner Benennung im Mietvertrag umlagefähig sind, lesen Sie im Ratgeber dazu." },
        { typ: "cta", text: "NebenkostenRadar erkennt nicht umlagefähige Positionen automatisch und weist sie mit der zugehörigen Rechtsgrundlage aus, getrennt von bloßen Richtwertabweichungen." },
      ],
    },
    {
      id: "sonstige-betriebskosten-nr-17-betrkv",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 1 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__1.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 167/03 vom 07.04.2004 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20167%2F03%22" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Was fällt unter § 2 Nr. 17 BetrKV?", antwort: "Betriebskosten im Sinne von § 1 BetrKV, die von den Nummern 1 bis 16 nicht erfasst sind. Es muss sich um laufend entstehende Kosten des Gebäudes handeln, zum Beispiel die Wartung von Rauchwarnmeldern oder die Reinigung einer Dachrinne. Reparaturen und Verwaltung gehören nie dazu." },
        { frage: "Reicht im Mietvertrag ein Verweis auf die Betriebskostenverordnung?", antwort: "Für die Nummern 1 bis 16 ja (BGH, Urteil vom 7. April 2004, Az. VIII ZR 167/03). Für die sonstigen Betriebskosten nach Nummer 17 nicht: Jede einzelne Kostenart muss im Mietvertrag konkret benannt sein." },
        { frage: "Was tun, wenn „Sonstiges“ ohne Aufschlüsselung in der Abrechnung steht?", antwort: "Verlangen Sie schriftlich die Aufschlüsselung und Einsicht in die Belege (§ 556 Abs. 4 BGB) und erheben Sie innerhalb von zwölf Monaten nach Zugang Einwendungen gegen den Posten (§ 556 Abs. 3 Satz 5 BGB)." },
      ],
      seoTitel: "§ 2 Nr. 17 BetrKV: sonstige Betriebskosten erklärt",
      metaBeschreibung: "Was unter „sonstige Betriebskosten“ fällt, typische Beispiele und warum der Posten nur zulässig ist, wenn er im Mietvertrag einzeln genannt ist.",
      titelKurz: "Sonstige Betriebskosten (§ 2 Nr. 17)",
      titel: "„Sonstige Betriebskosten“ (§ 2 Nr. 17 BetrKV): Wann sie zulässig sind",
      teaser: "Der Auffangposten ist der häufigste Sammelplatz für Kosten, die nirgends sonst hineinpassen. Umlagefähig ist er nur unter einer klaren Bedingung und die erfüllen viele Mietverträge nicht.",
      datum: "September 2026",
      lesezeit: "5 Min.",
      bild: "/artikelbilder/sonstige-betriebskosten-nr-17-betrkv.jpg",
      bildAlt: "Lupe auf einem bedruckten Blatt Papier",
      kategorie: "Mietrecht",
      keywords: ["sonstige Betriebskosten", "§ 2 Nr. 17 BetrKV", "Sammelposition Nebenkosten"],
      inhalt: [
        { typ: "intro", text: "Wenn auf einer Abrechnung ein Posten „Sonstige Betriebskosten“ mit einem dreistelligen Betrag steht und sonst nichts, ist das kein Detail, sondern der wahrscheinlichste Angriffspunkt der ganzen Abrechnung." },
        { typ: "h2", text: "Was der Gesetzgeber gemeint hat" },
        { typ: "text", text: "§ 2 BetrKV listet sechzehn konkret benannte Betriebskostenarten auf, von der Grundsteuer bis zur Gemeinschaftsantenne. Nummer 17 ist ein Auffangtatbestand für Kosten, die sachlich Betriebskosten sind, aber in keine der sechzehn Kategorien passen: etwa die Wartung von Rauchwarnmeldern, die Reinigung einer Dachrinne oder die Pflege einer Zisterne." },
        { typ: "h2", text: "Die entscheidende Bedingung" },
        { typ: "text", text: "Für die sechzehn benannten Positionen genügt ein pauschaler Verweis auf § 2 BetrKV im Mietvertrag. Der Bundesgerichtshof hat dies mit Urteil vom 7. April 2004 (Az. VIII ZR 167/03) bestätigt: Ein solcher Verweis reicht aus, damit die dort aufgeführten Kosten als vereinbart gelten." },
        { typ: "hinweis", text: "Für die „sonstigen Betriebskosten“ nach Nummer 17 gilt das gerade nicht. Sie sind nur umlagefähig, wenn sie im Mietvertrag einzeln und konkret benannt sind. Ein allgemeiner Verweis auf die BetrKV oder die bloße Formulierung „sonstige Betriebskosten“ genügt dafür nicht, sonst könnte der Vermieter über diesen Posten beliebige Kosten nachschieben, die der Mieter bei Vertragsschluss nicht absehen konnte." },
        { typ: "h2", text: "So prüfen Sie den Posten" },
        { typ: "schritte", items: [
          "In der Abrechnung nachsehen, ob der Betrag aufgeschlüsselt ist. Eine reine Summe ohne Einzelaufstellung ist bereits ein Mangel. Sie können die Aufschlüsselung verlangen.",
          "Jede genannte Einzelposition daraufhin prüfen, ob sie nicht doch unter eine der Nummern 1 bis 16 fällt. Dann gehört sie dorthin und nicht in den Auffangposten.",
          "Den Mietvertrag prüfen: Ist genau diese Kostenart dort einzeln aufgeführt? Wenn nein, fehlt die Umlagevereinbarung.",
          "Prüfen, ob es sich in Wahrheit um Instandhaltung oder Verwaltung handelt, beides ist nach § 1 Abs. 2 BetrKV nie umlagefähig.",
          "Schriftlich Einwendungen erheben und die Streichung oder Aufschlüsselung verlangen.",
        ]},
        { typ: "h2", text: "Was typischerweise darin versteckt wird" },
        { typ: "liste", items: [
          "Reparaturen, als „Wartung“ oder „Instandhaltung Allgemein“ bezeichnet.",
          "Verwaltungsanteile, die in den benannten Positionen aufgefallen wären.",
          "Kosten, die erst nach Vertragsschluss neu entstanden sind und nie vereinbart wurden.",
          "Positionen aus der Eigentümerabrechnung, die unbesehen übernommen wurden.",
        ]},
        { typ: "verweis", ziel: "nicht-umlagefaehige-nebenkosten", text: "Welche Kostenarten grundsätzlich nie auf eine Nebenkostenabrechnung gehören, steht in der Übersicht zu nicht umlagefähigen Kosten." },
        { typ: "cta", text: "NebenkostenRadar weist Sammelpositionen ohne Aufschlüsselung gesondert aus, mit der Formulierung, mit der Sie die Aufschlüsselung anfordern können." },
      ],
    },
    {
      id: "aufzugskosten-nebenkostenabrechnung",
      quellen: [
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 103/06 vom 20.09.2006 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20103%2F06%22" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 128/08 vom 08.04.2009 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20128%2F08%22" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Muss ich im Erdgeschoss Aufzugskosten zahlen?", antwort: "In der Regel ja. Der Bundesgerichtshof hat entschieden, dass auch Mieter im Erdgeschoss an den Aufzugskosten beteiligt werden dürfen (Urteil vom 20. September 2006, Az. VIII ZR 103/06). Anders kann es sein, wenn Ihre Wohnung in einem Gebäudeteil liegt, von dem aus der Aufzug gar nicht erreichbar ist." },
        { frage: "Welche Fahrstuhlkosten sind umlagefähig?", antwort: "Nach § 2 Nr. 7 BetrKV der Betriebsstrom, die Beaufsichtigung, Bedienung, Überwachung und Pflege der Anlage, die regelmäßige Prüfung der Betriebssicherheit einschließlich der Einstellung durch eine Fachkraft sowie die Reinigung. Reparaturen und Modernisierung gehören nicht dazu." },
        { frage: "Was ist bei einem Vollwartungsvertrag zu beachten?", antwort: "Ein Vollwartungsvertrag deckt auch Reparaturen ab. Dieser Reparaturanteil ist nicht umlagefähig und muss herausgerechnet werden. Ob das geschehen ist, zeigt der Vertrag, den Sie im Rahmen der Belegeinsicht anfordern können." },
      ],
      seoTitel: "Aufzugskosten und Fahrstuhl: Muss das Erdgeschoss zahlen?",
      metaBeschreibung: "Ja, sagt der BGH. Es gibt aber eine Ausnahme, die viele nicht kennen, und eine klare Grenze zwischen umlagefähigem Betrieb und Reparatur.",
      titelKurz: "Aufzugskosten: zahlt das Erdgeschoss?",
      titel: "Aufzugskosten in der Nebenkostenabrechnung: Muss auch das Erdgeschoss zahlen?",
      teaser: "Ja: der Bundesgerichtshof hat das entschieden. Es gibt aber eine Ausnahme, die viele nicht kennen, und eine klare Grenze zwischen umlagefähigem Betrieb und nicht umlagefähiger Reparatur.",
      datum: "September 2026",
      lesezeit: "5 Min.",
      bild: "/artikelbilder/aufzugskosten-nebenkostenabrechnung.jpg",
      bildAlt: "Aufzugstür aus Edelstahl mit Bedienknöpfen",
      kategorie: "Mietrecht",
      keywords: ["Aufzugskosten", "Erdgeschoss Aufzug zahlen", "§ 2 Nr. 7 BetrKV", "VIII ZR 103/06"],
      inhalt: [
        { typ: "intro", text: "Kaum eine Position sorgt für so viel Unverständnis wie der Aufzug in der Abrechnung einer Erdgeschosswohnung. Die rechtliche Antwort ist eindeutig, sie fällt nur anders aus, als die meisten erwarten." },
        { typ: "h2", text: "Die Rechtslage" },
        { typ: "text", text: "§ 2 Nr. 7 BetrKV nennt die Kosten des Betriebs des Personen- oder Lastenaufzugs ausdrücklich als umlagefähige Betriebskosten. Eine Ausnahme für Erdgeschosswohnungen sieht die Verordnung nicht vor." },
        { typ: "text", text: "Der Bundesgerichtshof hat das mit Urteil vom 20. September 2006 (Az. VIII ZR 103/06) bestätigt: Die formularvertragliche Beteiligung des Mieters einer Erdgeschosswohnung an den Aufzugskosten benachteiligt diesen nicht unangemessen. Ob der Aufzug tatsächlich genutzt wird, spielt dabei keine Rolle, maßgeblich ist die Nutzungsmöglichkeit, etwa um Nachbarn zu besuchen oder in einen Keller im Untergeschoss zu gelangen." },
        { typ: "h2", text: "Die Ausnahme, die viele übersehen" },
        { typ: "hinweis", text: "Anders liegt der Fall, wenn der Mieter in einem anderen Gebäudeteil wohnt und den Aufzug gar nicht nutzen kann. Dazu hat der Bundesgerichtshof mit Urteil vom 8. April 2009 (Az. VIII ZR 128/08) entschieden. Wenn Ihr Hauseingang keinen Zugang zum Aufzug hat, lohnt sich der genaue Blick auf diese Position." },
        { typ: "h2", text: "Was zum Betrieb gehört und was nicht" },
        { typ: "liste", items: [
          "Umlagefähig: Betriebsstrom, regelmäßige Wartung, die vorgeschriebene Prüfung durch eine zugelassene Überwachungsstelle, Notrufbereitschaft, Reinigung der Kabine.",
          "Nicht umlagefähig: Reparaturen, Austausch von Bauteilen, Modernisierung der Anlage, Rücklagen für eine spätere Erneuerung.",
          "Grauzone: Ein Wartungsvertrag, der ausdrücklich auch Reparaturen abdeckt (Vollwartungsvertrag). Der darin enthaltene Reparaturanteil muss herausgerechnet werden.",
        ]},
        { typ: "text", text: "Gerade der letzte Punkt lohnt die Prüfung. Vollwartungsverträge sind verbreitet, und der Reparaturanteil wird häufig nicht abgezogen. Da der Anteil aus dem Vertrag hervorgeht, ist hier die Belegeinsicht der richtige Hebel." },
        { typ: "verweis", ziel: "belegeinsicht-nebenkostenabrechnung-verlangen", text: "So fordern Sie den Wartungsvertrag zur Einsicht an: die Anleitung steht im Ratgeber zur Belegeinsicht." },
        { typ: "cta", text: "NebenkostenRadar vergleicht Ihre Aufzugskosten mit dem Richtwert des Deutschen Mieterbundes und weist auffällige Abweichungen aus." },
      ],
    },
    {
      id: "gartenpflege-nebenkostenabrechnung",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
        { titel: "§ 1 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__1.html" },
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "§ 35a EStG, Einkommensteuergesetz (EStG) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/estg/__35a.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 107/20 vom 10.11.2021 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20107%2F20%22" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 33/15 vom 10.02.2016 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%2033%2F15%22" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 6/24 vom 20.05.2026 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%206%2F24%22" },
      ],
      // SEO-LAUF 04.12.2026: 487 Impressionen in 28 Tagen bei Ø Position 59
      // (7 Tage: 241, Position 74), verteilt auf viele Varianten wie
      // "nebenkosten gartenpflege", "kosten gartenpflege pro qm nebenkosten",
      // "überhöhte nebenkosten gartenpflege", "gartenpflege auf mieter
      // umlegen". Die vorderen Treffer bei google.de (04.12.2026) nennen den
      // Durchschnitt pro m² und erklären, was bei zu hohen Kosten zu tun ist;
      // der Artikel hatte beides nicht. Außerdem war die Baumfällung als
      // "umstritten" beschrieben, obwohl der BGH sie seit 2021 als
      // umlagefähig ansieht (VIII ZR 107/20). Quellen: DMB-Betriebskosten-
      // spiegel (Grafik "BKS-2024-Deutschland", abgerufen 04.12.2026),
      // BGH-Urteile VIII ZR 107/20 und VIII ZR 33/15 (bundesgerichtshof.de,
      // abgerufen 04.12.2026). URL unverändert.
      seoTitel: "Gartenpflege Nebenkosten: Schnitt " + GARTEN_QM + "/m² im Monat",
      metaBeschreibung: "Im Schnitt " + GARTEN_QM + " pro m² und Monat (DMB). Was umlagefähig ist, was der BGH zu Baumfällung und öffentlichen Flächen sagt und was bei zu hohen Kosten hilft.",
      titelKurz: "Gartenpflege in der Abrechnung",
      titel: "Gartenpflege in der Nebenkostenabrechnung: Was umlagefähig ist und was sie im Schnitt kostet",
      teaser: "Rasenmähen ja, neue Bäume nein: Bei der Gartenpflege verläuft die Grenze zwischen laufender Pflege und einmaliger Neuanlage. Mit Durchschnittskosten pro m², den wichtigsten BGH-Urteilen und dem Vorgehen bei zu hohen Kosten.",
      datum: "September 2026",
      aktualisiert: "Dezember 2026",
      lesezeit: "7 Min.",
      bild: "/artikelbilder/gartenpflege-nebenkostenabrechnung.jpg",
      bildAlt: "Gepflegter Rasen mit Hecke vor einem Wohngebäude",
      kategorie: "Mietrecht",
      keywords: ["Gartenpflege Nebenkosten", "§ 2 Nr. 10 BetrKV", "Gartenkosten umlagefähig", "Gartenpflege pro qm", "Gartenpflege zu hoch"],
      inhalt: [
        { typ: "intro", text: "Die Gartenpflege ist einer der Posten, bei denen sich zwei Fragen überlagern: Darf sie überhaupt umgelegt werden und ist der Betrag angemessen? Die erste Frage ist rechtlich meist schnell beantwortet, die zweite lohnt den genaueren Blick." },
        { typ: "h2", text: "Kurz beantwortet" },
        { typ: "liste", items: [
          "Umlagefähig, wenn der Mietvertrag die Umlage der Betriebskosten vereinbart: § 2 Nr. 10 BetrKV nennt die Gartenpflege ausdrücklich.",
          "Im Schnitt " + GARTEN_QM + " pro Quadratmeter Wohnfläche und Monat, bei 70 m² also rund " + GARTEN_70_JAHR + " im Jahr (Betriebskostenspiegel des Deutschen Mieterbunds, Abrechnungsjahr " + DMB_JAHR + ").",
          "Laufende Pflege ja, Neuanlage und Umgestaltung nein.",
          "Das Fällen eines morschen, nicht mehr standsicheren Baums ist grundsätzlich umlagefähig (BGH, Urteil vom 10. November 2021, VIII ZR 107/20).",
          "Flächen, die für die Öffentlichkeit gewidmet sind, gehören nicht dazu (BGH, Urteil vom 10. Februar 2016, VIII ZR 33/15).",
          "Bei auffällig hohen Kosten: Belege einsehen (§ 556 Abs. 4 BGB) und innerhalb von zwölf Monaten nach Zugang widersprechen (§ 556 Abs. 3 Satz 5 BGB).",
        ]},
        { typ: "h2", text: "Grundsätzlich umlagefähig" },
        { typ: "text", text: "§ 2 Nr. 10 BetrKV nennt die Kosten der Gartenpflege ausdrücklich: die Pflege gärtnerisch angelegter Flächen einschließlich der Erneuerung von Pflanzen und Gehölzen, die Pflege von Spielplätzen einschließlich der Erneuerung von Sand sowie die Pflege von Plätzen, Zugängen und Zufahrten, die dem nicht öffentlichen Verkehr dienen." },
        { typ: "text", text: "Bemerkenswert ist der Zusatz „einschließlich der Erneuerung von Pflanzen und Gehölzen“. Das Ersetzen einer eingegangenen Hecke ist also umlagefähig, obwohl es einer Reparatur ähnelt. Der Verordnungsgeber hat das bewusst so geregelt." },
        { typ: "h2", text: "Was kostet Gartenpflege im Schnitt pro m²?" },
        { typ: "text", text: "Laut Betriebskostenspiegel des Deutschen Mieterbunds zahlten Mieterinnen und Mieter für die Gartenpflege im Abrechnungsjahr " + DMB_JAHR + " durchschnittlich " + GARTEN_QM + " pro Quadratmeter Wohnfläche und Monat. Daraus ergeben sich diese Beträge:" },
        { typ: "tabelle", zeilen: gartenTabelle() },
        { typ: "hinweis", text: "Der Durchschnitt ist eine Orientierung, keine Obergrenze. Große Gartenflächen, wenige Wohnungen im Haus oder ein Spielplatz treiben die Kosten nach oben. Liegt Ihr Betrag deutlich darüber, ist das ein Anlass, die Belege anzusehen, aber noch kein Beweis für einen Fehler." },
        { typ: "verweis", ziel: "betriebskostenspiegel-2024", text: "Die Durchschnittswerte für alle anderen Kostenarten stehen im Ratgeber zum Betriebskostenspiegel {JAHR}." },
        { typ: "h2", text: "Wo die Grenze verläuft" },
        { typ: "liste", items: [
          "Umlagefähig: Rasenmähen, Heckenschnitt, Laubentfernung, Bewässerung, Düngung, Ersatz einzelner abgestorbener Pflanzen, Sand im Sandkasten.",
          "Umlagefähig: das Fällen eines morschen, nicht mehr standsicheren Baums. Der Bundesgerichtshof ordnet diese Kosten grundsätzlich der Gartenpflege zu (Urteil vom 10. November 2021, VIII ZR 107/20).",
          "Umlagefähig: das Beseitigen von Verunreinigungen auf den Außenanlagen, auch wenn Mieter oder Dritte sie verursacht haben (BGH, Urteil vom 10. Februar 2016, VIII ZR 33/15).",
          "Nicht umlagefähig: die erstmalige Anlage eines Gartens, die Umgestaltung einer Fläche, das Anlegen neuer Wege oder Beete. Das ist Investition, nicht laufende Pflege.",
          "Nicht umlagefähig: Reparaturen an Zäunen, Wegen oder Spielgeräten. Sie sind Instandhaltung (§ 1 Abs. 2 Nr. 2 BetrKV).",
        ]},
        { typ: "h2", text: "Öffentlich zugängliche Grünflächen" },
        { typ: "text", text: "Ist eine Garten- oder Parkfläche durch den Bebauungsplan oder durch den Vermieter selbst für die Öffentlichkeit gewidmet, darf also jeder sie nutzen, ob er im Haus wohnt oder nicht, fehlt nach dem Bundesgerichtshof der Bezug zur Mietsache. Die Pflegekosten dieser Flächen dürfen dann nicht als Betriebskosten auf die Mieter umgelegt werden (Urteil vom 10. Februar 2016, VIII ZR 33/15)." },
        { typ: "h2", text: "Muss ich zahlen, wenn ich den Garten nicht nutzen darf?" },
        { typ: "text", text: "In der Regel ja. Maßgeblich ist, ob die Fläche zum gemeinschaftlichen Gebrauch bestimmt ist, nicht, ob Sie sie tatsächlich nutzen. Etwas anderes gilt, wenn eine Fläche einem einzelnen Mieter zur alleinigen Nutzung überlassen ist: Deren Pflegekosten dürfen dann nicht auf die übrigen Mieter umgelegt werden." },
        { typ: "h2", text: "Gartenpflege zu hoch: was Sie tun können" },
        { typ: "schritte", items: [
          "Mit dem Durchschnitt vergleichen: Teilen Sie Ihren Jahresbetrag durch Ihre Wohnfläche und durch zwölf. Das Ergebnis lässt sich mit den " + GARTEN_QM + " pro m² und Monat vergleichen.",
          "Doppelabrechnung prüfen: Übernimmt der Hausmeister auch die Gartenpflege, darf derselbe Aufwand nicht zusätzlich unter „Gartenpflege“ stehen.",
          "Belege verlangen: Sie haben ein Recht auf Einsicht in die Rechnungen (§ 556 Abs. 4 BGB). Daraus geht hervor, ob Neuanlagen, Reparaturen oder Arbeiten an öffentlichen Flächen enthalten sind.",
          "Wirtschaftlichkeit ansprechen: Der Vermieter muss den Grundsatz der Wirtschaftlichkeit beachten (§ 556 Abs. 3 Satz 1 BGB). Dass er keine Vergleichsangebote eingeholt hat, ist nach dem BGH allein aber noch kein Verstoß (Urteil vom 20. Mai 2026, VIII ZR 6/24).",
          "Frist wahren: Einwände müssen spätestens zwölf Monate nach Zugang der Abrechnung beim Vermieter sein (§ 556 Abs. 3 Satz 5 BGB).",
        ]},
        { typ: "hinweis", text: "Häufiger Prüfpunkt: Wenn der Hausmeister auch die Gartenpflege übernimmt, darf derselbe Aufwand nicht zweimal abgerechnet werden, einmal unter „Hausmeister“ und einmal unter „Gartenpflege“. Eine Doppelabrechnung lässt sich nur über die Belegeinsicht ausschließen." },
        { typ: "verweis", ziel: "hausmeisterkosten-in-der-nebenkostenabrechnung-was-ist-umlagefaehig", text: "Welche Tätigkeiten unter die Hausmeisterkosten fallen und welche nicht, steht im Ratgeber zu Hausmeisterkosten." },
        { typ: "verweis", ziel: "bgh-urteile-mietrecht-nebenkosten-2026", text: "Was der Bundesgerichtshof 2026 zum Wirtschaftlichkeitsgebot entschieden hat, steht in der Übersicht der BGH-Urteile." },
        { typ: "cta", text: "NebenkostenRadar prüft Gartenpflege und Hausmeister getrennt gegen die jeweiligen Richtwerte, auffällige Kombinationen fallen dabei auf." },
      ],
      // Fragenblock (SEO-LAUF 04.12.2026): Fragen 1 bis 3 aus "Weitere
      // Fragen" bei google.de für "gartenpflege nebenkosten" (abgerufen
      // 04.12.2026), Frage 4 greift den Steuerhinweis der KI-Übersicht auf
      // (Rechtsgrundlage § 35a EStG, Arbeitskosten ohne Material).
      faq: [
        { frage: "Wie hoch darf Gartenpflege in den Nebenkosten sein?", antwort: "Eine feste Obergrenze gibt es nicht. Der Vermieter muss aber wirtschaftlich handeln (§ 556 Abs. 3 Satz 1 BGB). Zur Orientierung: Im Schnitt zahlten Mieter laut Betriebskostenspiegel des Deutschen Mieterbunds im Abrechnungsjahr " + DMB_JAHR + " " + GARTEN_QM + " pro Quadratmeter und Monat. Liegt Ihr Betrag deutlich darüber, lohnt die Belegeinsicht." },
        { frage: "Welche Gartenarbeiten dürfen auf den Mieter umgelegt werden?", antwort: "Die laufende Pflege: Rasenmähen, Heckenschnitt, Laubentfernung, Bewässerung, Düngung, der Ersatz abgestorbener Pflanzen und Gehölze sowie die Pflege von Spielplätzen, Zugängen und Zufahrten (§ 2 Nr. 10 BetrKV). Auch das Fällen eines morschen, nicht mehr standsicheren Baums gehört grundsätzlich dazu (BGH, VIII ZR 107/20). Neuanlagen, Umgestaltungen und Reparaturen gehören nicht dazu." },
        { frage: "Muss ich als Mieter die Gartenpflege bezahlen?", antwort: "Ja, wenn der Mietvertrag die Umlage der Betriebskosten vereinbart (§ 556 Abs. 1 BGB) und die Fläche zum gemeinschaftlichen Gebrauch bestimmt ist, auch wenn Sie den Garten selbst nicht nutzen. Nein für Flächen, die einem anderen Mieter allein überlassen sind, und für Flächen, die für die Öffentlichkeit gewidmet sind (BGH, VIII ZR 33/15)." },
        { frage: "Kann ich Gartenpflegekosten von der Steuer absetzen?", antwort: "Der Arbeitskostenanteil kann als haushaltsnahe Dienstleistung nach § 35a EStG berücksichtigt werden, auch wenn Sie ihn über die Nebenkosten zahlen. Dafür brauchen Sie eine Aufstellung, aus der der Lohnanteil hervorgeht. Materialkosten zählen nicht. Ob und in welcher Höhe es sich für Sie auswirkt, klärt im Zweifel eine Steuerberatung." },
      ],
    },
    {
      id: "versicherungen-nebenkostenabrechnung",
      quellen: [
        { titel: "§ 2 BetrKV, Betriebskostenverordnung (BetrKV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/betrkv/__2.html" },
        { titel: "Deutscher Mieterbund: Betriebskostenspiegel für Deutschland", url: "https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Welche Versicherungen darf der Vermieter auf Mieter umlegen?", antwort: "Nach § 2 Nr. 13 BetrKV die Sach- und Haftpflichtversicherung des Gebäudes: die Versicherung gegen Feuer-, Sturm-, Wasser- und sonstige Elementarschäden, die Glasversicherung sowie die Haftpflichtversicherung für das Gebäude, den Öltank und den Aufzug." },
        { frage: "Ist die Haftpflichtversicherung des Vermieters umlagefähig?", antwort: "Die Haftpflichtversicherung für das Gebäude ja, sie ist in § 2 Nr. 13 BetrKV ausdrücklich genannt. Nicht umlagefähig sind Versicherungen, die nur das wirtschaftliche Interesse des Vermieters schützen, etwa eine Rechtsschutz- oder Mietausfallversicherung." },
        { frage: "Wie viel kosten Versicherungen in den Nebenkosten im Schnitt?", antwort: "Laut Betriebskostenspiegel des Deutschen Mieterbundes durchschnittlich " + VERS_QM + " pro m² und Monat. Für eine 70-m²-Wohnung sind das rund " + VERS_70_JAHR + " im Jahr. Liegt Ihr Betrag deutlich darüber, lohnt es sich, die Versicherungsscheine einzusehen." },
      ],
      metaBeschreibung: "Gebäude- und Haftpflichtversicherung ja, Rechtsschutz und Mietausfall nein: was § 2 Nr. 13 BetrKV erlaubt und was Versicherungen im Schnitt kosten.",
      seoTitel: "Versicherung in den Nebenkosten: welche umlagefähig ist",
      titelKurz: "Versicherungen in der Abrechnung",
      titel: "Versicherungen in der Nebenkostenabrechnung: Welche der Vermieter umlegen darf",
      teaser: "Gebäude- und Haftpflichtversicherung ja, Rechtsschutz und Mietausfall nein. Die Unterscheidung ist einfach, sie wird in Abrechnungen aber regelmäßig übergangen.",
      datum: "September 2026",
      lesezeit: "4 Min.",
      bild: "/artikelbilder/versicherungen-nebenkostenabrechnung.jpg",
      bildAlt: "Aufgespannter Regenschirm als Sinnbild für Absicherung",
      kategorie: "Mietrecht",
      keywords: ["Versicherung Nebenkosten", "§ 2 Nr. 13 BetrKV", "Rechtsschutzversicherung umlagefähig"],
      inhalt: [
        { typ: "intro", text: "„Versicherungen“ steht auf fast jeder Abrechnung, meist als eine einzige Summe. Dahinter können sich sehr unterschiedliche Verträge verbergen und nicht alle davon dürfen auf Sie umgelegt werden." },
        { typ: "h2", text: "Was § 2 Nr. 13 BetrKV erlaubt" },
        { typ: "text", text: "Umlagefähig sind die Kosten der Sach- und Haftpflichtversicherung. Die Verordnung nennt dazu beispielhaft die Versicherung des Gebäudes gegen Feuer-, Sturm-, Wasser- sowie sonstige Elementarschäden, die Glasversicherung, die Haftpflichtversicherung für das Gebäude, den Öltank und den Aufzug." },
        { typ: "text", text: "Der gemeinsame Nenner: Diese Versicherungen schützen das Gebäude und schützen davor, dass aus dem Gebäude heraus Schäden bei Dritten entstehen. Sie dienen damit auch dem Mieter." },
        { typ: "h2", text: "Was nicht umlagefähig ist" },
        { typ: "liste", items: [
          "Rechtsschutzversicherung des Vermieters, sie schützt allein sein Interesse, unter Umständen sogar gegen Sie.",
          "Mietausfallversicherung, sichert das wirtschaftliche Risiko des Vermieters ab, nicht das Gebäude.",
          "Hausratversicherung: die betrifft das Eigentum in der Wohnung und ist Sache des jeweiligen Bewohners.",
          "Betriebsunterbrechungs- und Vermögensschadenversicherungen des Vermieters.",
        ]},
        { typ: "hinweis", text: "Weil auf der Abrechnung meist nur eine Summe steht, lässt sich von außen nicht erkennen, welche Verträge enthalten sind. Genau deshalb ist die Position ein guter Kandidat für eine Aufschlüsselungsanfrage: Verlangen Sie die Vorlage der Versicherungsscheine oder eine Aufstellung der enthaltenen Policen." },
        { typ: "h2", text: "Zwei weitere Prüfpunkte" },
        { typ: "text", text: "Erstens der Selbstbehalt: Trägt der Vermieter einen Selbstbehalt selbst, ist dieser Betrag eine Schadensposition und keine Versicherungsprämie, er gehört nicht in die Abrechnung. Zweitens die Höhe: Der Versicherungsposten ist verhältnismäßig gut mit dem Richtwert des Betriebskostenspiegels vergleichbar, weil er kaum von individuellem Verhalten abhängt. Eine deutliche Abweichung nach oben ist deshalb aussagekräftiger als bei verbrauchsabhängigen Positionen." },
        { typ: "verweis", ziel: "betriebskostenspiegel-2024", text: "Welcher Durchschnittswert für Versicherungen gilt, steht in der Übersicht zum DMB-Betriebskostenspiegel." },
        { typ: "cta", text: "NebenkostenRadar vergleicht Ihre Versicherungskosten mit dem bundesweiten Richtwert und nennt die Rechtsgrundlage für Ihre Nachfrage." },
      ],
    },
    {
      id: "leerstand-nebenkosten-wer-zahlt",
      quellen: [
        { titel: "§ 7 HeizkostenV, Heizkostenverordnung (HeizkostenV) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/heizkostenv/__7.html" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 159/05 vom 31.05.2006 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%20159%2F05%22" },
        { titel: "Bundesgerichtshof, Az. VIII ZR 9/14 vom 10.12.2014 (bundesgerichtshof.de)", url: "https://www.bundesgerichtshof.de/SiteGlobals/Forms/Suche/EntscheidungssucheBGH_Formular.html?nn=373178&Aktenzeichen=true&templateQueryString=%22VIII%20ZR%209%2F14%22" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Müssen Mieter die Nebenkosten leerstehender Wohnungen mitzahlen?", antwort: "Nein, wenn nach Wohnfläche abgerechnet wird. Der Vermieter trägt die Kosten, die auf leerstehende Wohnungen entfallen, grundsätzlich selbst (BGH, Urteil vom 31. Mai 2006, Az. VIII ZR 159/05). Die Gesamtfläche in der Abrechnung bleibt die Fläche des ganzen Hauses." },
        { frage: "Woran erkenne ich, dass Leerstand auf mich umgelegt wurde?", antwort: "Vergleichen Sie die Gesamtwohnfläche in der Abrechnung mit der des Vorjahres. Ist sie gesunken, obwohl am Haus nichts verändert wurde, oder ist Ihr Anteil gestiegen, obwohl Ihre Wohnung gleich groß ist, sollten Sie nachfragen und die Flächenaufstellung einsehen." },
        { frage: "Gilt das auch für Heiz- und Warmwasserkosten?", antwort: "Hier gilt zusätzlich die Heizkostenverordnung: Mindestens 50 und höchstens 70 Prozent der Kosten werden nach erfasstem Verbrauch verteilt (§ 7 HeizkostenV). Diese Vorgaben gelten auch bei Leerstand weiter." },
      ],
      seoTitel: "Leerstand im Haus: Wer zahlt die Nebenkosten? (BGH)",
      metaBeschreibung: "Nicht die verbliebenen Mieter: Laut BGH trägt der Vermieter die Betriebskosten leerstehender Wohnungen selbst und darf den Schlüssel dafür nicht ändern.",
      titelKurz: "Leerstand: wer zahlt die Nebenkosten?",
      titel: "Leerstand und Nebenkosten: Wer zahlt für leerstehende Wohnungen?",
      teaser: "Nicht die verbliebenen Mieter. Der Bundesgerichtshof hat klargestellt, dass der Vermieter die auf leerstehende Wohnungen entfallenden Betriebskosten selbst trägt und den Verteilerschlüssel dafür nicht ändern darf.",
      datum: "September 2026",
      lesezeit: "5 Min.",
      bild: "/artikelbilder/leerstand-nebenkosten-wer-zahlt.jpg",
      bildAlt: "Leerer Raum mit Holzboden und weißen Wänden",
      kategorie: "Mietrecht",
      keywords: ["Leerstand Nebenkosten", "VIII ZR 159/05", "leerstehende Wohnung Betriebskosten"],
      inhalt: [
        { typ: "intro", text: "Wenn im Haus mehrere Wohnungen leer stehen, stellt sich eine naheliegende Frage: Steigen dadurch die Nebenkosten für alle anderen? Die Antwort des Bundesgerichtshofs ist klar und sie fällt zugunsten der Mieter aus." },
        { typ: "h2", text: "Die Grundregel" },
        { typ: "text", text: "Ist vereinbart, dass die Betriebskosten nach der Wohnfläche umgelegt werden, muss der Vermieter die auf leerstehende Wohnungen entfallenden Kosten grundsätzlich selbst tragen. Der Bundesgerichtshof hat das mit Urteil vom 31. Mai 2006 (Az. VIII ZR 159/05) entschieden." },
        { typ: "text", text: "Praktisch heißt das: Die Gesamtfläche in der Berechnung bleibt die Gesamtfläche des Hauses, auch dann, wenn ein Teil davon nicht vermietet ist. Ihr Anteil bemisst sich weiterhin an Ihrer Fläche im Verhältnis zur Gesamtfläche, nicht im Verhältnis zur vermieteten Fläche." },
        { typ: "hinweis", text: "Der Bundesgerichtshof hat in derselben Entscheidung auch klargestellt, dass der Vermieter den Verteilerschlüssel nicht einfach umstellen darf, um die Leerstandsflächen herauszurechnen. Genau das ist der typische Weg, auf dem Leerstandskosten doch bei den Mietern landen und er ist unzulässig." },
        { typ: "h2", text: "So erkennen Sie es in Ihrer Abrechnung" },
        { typ: "schritte", items: [
          "Die in der Abrechnung genannte Gesamtwohnfläche notieren.",
          "Mit der Gesamtfläche aus der Vorjahresabrechnung vergleichen. Ist sie gesunken, obwohl am Gebäude nichts verändert wurde, ist das ein deutliches Warnzeichen.",
          "Ihren eigenen Anteil nachrechnen: eigene Fläche geteilt durch Gesamtfläche. Weicht der in der Abrechnung angesetzte Prozentsatz davon ab, nachfragen.",
          "Bei Verdacht die Flächenaufstellung des Hauses zur Belegeinsicht anfordern.",
        ]},
        { typ: "h2", text: "Sonderfall Heizung und Warmwasser" },
        { typ: "text", text: "Bei erheblichem Leerstand entsteht ein zusätzliches Problem: Der Verbrauch der bewohnten Wohnungen steigt rechnerisch, weil die Grundkosten auf weniger Verbraucher entfallen. Der Bundesgerichtshof hat mit Urteil vom 10. Dezember 2014 (Az. VIII ZR 9/14) entschieden, dass auch bei erheblichem Leerstand grundsätzlich mindestens 50 Prozent der Warmwasserkosten nach dem erfassten Verbrauch umzulegen sind. Die Vorgaben der Heizkostenverordnung gelten also weiter." },
        { typ: "verweis", ziel: "umlageschluessel-nebenkostenabrechnung-pruefen", text: "Was ein zulässiger Umlageschlüssel ist und wann er geändert werden darf, steht im Ratgeber zum Umlageschlüssel." },
        { typ: "cta", text: "NebenkostenRadar rechnet Ihren Flächenanteil nach und weist aus, wenn die Verteilung nicht zu den angegebenen Flächen passt." },
      ],
    },
    {
      id: "nebenkostenabrechnung-bei-auszug",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Wie lange nach dem Auszug darf die Nebenkostenabrechnung kommen?", antwort: "Die Frist richtet sich nach dem Ende des Abrechnungszeitraums, nicht nach dem Auszug: zwölf Monate (§ 556 Abs. 3 Satz 2 BGB). Bei Abrechnung nach Kalenderjahr kann die Abrechnung also mehr als ein Jahr nach dem Auszug kommen." },
        { frage: "Darf der Vermieter wegen der Nebenkosten die Kaution einbehalten?", antwort: "Einen angemessenen Teil, bis die Abrechnung vorliegt, orientiert an der zu erwartenden Nachzahlung. Die gesamte Kaution auf unbestimmte Zeit einzubehalten, ist nicht angemessen. Fordern Sie den Rest schriftlich mit Frist zurück." },
        { frage: "Wer bekommt das Guthaben nach dem Auszug?", antwort: "Sie, für den Zeitraum, in dem Sie die Wohnung gemietet hatten. Teilen Sie dem Vermieter Ihre neue Anschrift und Bankverbindung schriftlich mit, damit Abrechnung und Guthaben Sie erreichen." },
      ],
      seoTitel: "Nebenkostenabrechnung nach Auszug: Frist und Kaution",
      metaBeschreibung: "Auch nach dem Auszug kommt noch eine Abrechnung, und der Vermieter hat länger Zeit, als viele denken. Was gilt, wenn er deshalb die Kaution einbehält.",
      titelKurz: "Nebenkostenabrechnung nach Auszug",
      titel: "Nebenkostenabrechnung nach dem Auszug: Fristen, Kaution und Rückforderung",
      teaser: "Auch nach dem Auszug bekommen Sie noch eine Abrechnung und der Vermieter hat dafür deutlich länger Zeit, als die meisten annehmen. Was gilt, wenn er die Kaution deshalb einbehält.",
      datum: "September 2026",
      lesezeit: "5 Min.",
      bild: "/artikelbilder/nebenkostenabrechnung-bei-auszug.jpg",
      bildAlt: "Umzugskartons in einer Wohnung",
      kategorie: "Mietrecht",
      keywords: ["Nebenkostenabrechnung nach Auszug", "Kaution einbehalten Nebenkosten", "Abrechnung Mieterwechsel"],
      inhalt: [
        { typ: "intro", text: "Der Mietvertrag ist beendet, die Wohnung übergeben und Monate später liegt eine Nebenkostenabrechnung im Briefkasten. Das ist kein Versehen, sondern der Normalfall. Die Frist des Vermieters richtet sich nämlich nicht nach Ihrem Auszug." },
        { typ: "h2", text: "Wie lange der Vermieter Zeit hat" },
        { typ: "text", text: "Die Frist des § 556 Abs. 3 Satz 2 BGB knüpft an das Ende des Abrechnungszeitraums an, nicht an das Ende des Mietverhältnisses. Wer im März 2025 auszieht und dessen Abrechnungszeitraum das Kalenderjahr ist, kann die Abrechnung für 2025 noch bis zum 31. Dezember 2026 erhalten, also mehr als anderthalb Jahre nach dem Auszug." },
        { typ: "text", text: "Abgerechnet wird dabei zeitanteilig für die Monate, in denen Sie die Wohnung noch gemietet hatten. Prüfen Sie deshalb als Erstes, ob der zugrunde gelegte Zeitraum stimmt." },
        { typ: "hinweis", text: "Vergessen Sie nicht, dem Vermieter Ihre neue Anschrift mitzuteilen, schriftlich und nachweisbar. Erreicht Sie die Abrechnung nicht, weil die Adresse fehlt, hilft Ihnen das nicht: Sie bekommen dann möglicherweise ein Guthaben nicht ausgezahlt, das Ihnen zusteht." },
        { typ: "h2", text: "Darf die Kaution einbehalten werden?" },
        { typ: "text", text: "Der Vermieter darf einen angemessenen Teil der Kaution zurückbehalten, bis über die noch offene Nebenkostenabrechnung entschieden ist. Angemessen ist dabei ein Betrag in der Größenordnung einer zu erwartenden Nachforderung, nicht die gesamte Kaution auf unbestimmte Zeit." },
        { typ: "text", text: "Als Orientierung dient meist die Nachzahlung des Vorjahres. Wird deutlich mehr einbehalten oder liegt die Abrechnung längst vor, ohne dass abgerechnet wurde, sollten Sie die Auszahlung schriftlich unter Fristsetzung verlangen." },
        { typ: "h2", text: "Ihre Prüfpunkte nach dem Auszug" },
        { typ: "liste", items: [
          "Stimmt der abgerechnete Zeitraum mit Ihrer tatsächlichen Mietzeit überein?",
          "Wurden Ihre geleisteten Vorauszahlungen vollständig angerechnet, auch die des letzten Monats?",
          "Sind bei verbrauchsabhängigen Kosten die Zählerstände zum Auszugstag zugrunde gelegt worden? Eine Zwischenablesung ist der saubere Weg.",
          "Wurde die Abrechnung innerhalb der Frist zugestellt? Sonst ist eine Nachforderung in der Regel ausgeschlossen.",
          "Wurde ein Guthaben tatsächlich ausgezahlt oder nur mit der Kaution verrechnet?",
        ]},
        { typ: "verweis", ziel: "keine-nebenkostenabrechnung-erhalten", text: "Bleibt die Abrechnung ganz aus, gelten eigene Regeln, nachzulesen im Ratgeber dazu." },
        { typ: "cta", text: "NebenkostenRadar prüft auch Abrechnungen für Teilzeiträume und rechnet die anteiligen Richtwerte entsprechend um." },
      ],
    },
    {
      id: "nebenkostenabrechnung-formell-unwirksam",
      quellen: [
        { titel: "§ 556 BGB, Bürgerliches Gesetzbuch (BGB) (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/bgb/__556.html" },
      ],
      aktualisiert: "Dezember 2026",
      faq: [
        { frage: "Wann ist eine Nebenkostenabrechnung formell unwirksam?", antwort: "Wenn eine der Mindestangaben fehlt: die Gesamtkosten je Kostenart, der Verteilerschlüssel, die Berechnung Ihres Anteils oder der Abzug Ihrer Vorauszahlungen. Die Abrechnung muss für einen durchschnittlichen Mieter gedanklich und rechnerisch nachvollziehbar sein." },
        { frage: "Was ist der Unterschied zwischen formellen und inhaltlichen Fehlern?", antwort: "Ein formeller Fehler betrifft den Aufbau, die Abrechnung ist dann nicht nachvollziehbar. Ein inhaltlicher Fehler betrifft einzelne Beträge, etwa einen zu hohen Posten oder eine nicht umlagefähige Position. Inhaltliche Fehler führen zur Korrektur, formelle können die ganze Abrechnung angreifbar machen." },
        { frage: "Muss ich bei einer formell unwirksamen Abrechnung nachzahlen?", antwort: "Eine Nachforderung aus einer formell unwirksamen Abrechnung wird nicht fällig. Liegt bis zum Ende der Zwölfmonatsfrist (§ 556 Abs. 3 BGB) keine formell ordnungsgemäße Abrechnung vor, kann der Vermieter in der Regel nichts mehr nachfordern. Ein Guthaben können Sie weiter verlangen." },
      ],
      seoTitel: "Nebenkostenabrechnung formell unwirksam? 4 Pflichtangaben",
      metaBeschreibung: "Fehlt eine der vier Mindestangaben, ist die ganze Abrechnung angreifbar, egal ob die Zahlen stimmen. So prüfen Sie die Form in fünf Minuten.",
      titelKurz: "Abrechnung formell unwirksam?",
      titel: "Nebenkostenabrechnung formell unwirksam: Diese vier Angaben müssen drinstehen",
      teaser: "Bevor Sie einzelne Beträge prüfen, lohnt der Blick auf die Form. Fehlt eine der vier Mindestangaben, ist die Abrechnung insgesamt angreifbar, unabhängig davon, ob die Zahlen stimmen.",
      datum: "September 2026",
      lesezeit: "5 Min.",
      bild: "/artikelbilder/nebenkostenabrechnung-formell-unwirksam.jpg",
      bildAlt: "Stapel von Dokumenten und Aktenordnern",
      kategorie: "Mietrecht",
      keywords: ["Nebenkostenabrechnung formell unwirksam", "Mindestangaben Betriebskostenabrechnung", "Abrechnung fehlerhaft"],
      inhalt: [
        { typ: "intro", text: "Es gibt zwei Arten von Fehlern in einer Nebenkostenabrechnung. Inhaltliche Fehler betreffen einzelne Beträge, sie führen dazu, dass die Abrechnung korrigiert wird. Formelle Fehler betreffen den Aufbau der Abrechnung selbst und können dazu führen, dass sie insgesamt keine wirksame Abrechnung ist. Deshalb sollte die Formprüfung immer am Anfang stehen." },
        { typ: "h2", text: "Die vier Mindestangaben" },
        { typ: "text", text: "Nach der ständigen Rechtsprechung des Bundesgerichtshofs muss eine Betriebskostenabrechnung für einen durchschnittlichen Mieter ohne besondere Vorkenntnisse gedanklich und rechnerisch nachvollziehbar sein. Daraus ergeben sich vier Bestandteile, die eine Abrechnung enthalten muss:" },
        { typ: "schritte", items: [
          "Eine Zusammenstellung der Gesamtkosten je Kostenart, also nicht nur Ihr Anteil, sondern der Gesamtbetrag für das ganze Haus.",
          "Die Angabe und Erläuterung des Verteilerschlüssels, nach dem umgelegt wird.",
          "Die Berechnung Ihres Anteils, sodass der Weg von den Gesamtkosten zu Ihrem Betrag nachvollziehbar ist.",
          "Der Abzug Ihrer geleisteten Vorauszahlungen.",
        ]},
        { typ: "hinweis", text: "Fehlen die Gesamtkosten und steht nur Ihr Anteil da, ist die Abrechnung nicht überprüfbar. Sie können weder den Schlüssel noch die Rechnung nachvollziehen. Das ist der mit Abstand häufigste Formfehler in der Praxis." },
        { typ: "h2", text: "Was ein Formfehler bewirkt" },
        { typ: "text", text: "Eine formell unwirksame Abrechnung setzt die Abrechnungsfrist des § 556 Abs. 3 BGB nicht wirksam in Gang. Läuft die Zwölfmonatsfrist ab, ohne dass eine formell ordnungsgemäße Abrechnung vorliegt, kann der Vermieter eine Nachforderung in der Regel nicht mehr durchsetzen. Ein Guthaben zu Ihren Gunsten können Sie dagegen weiterhin verlangen." },
        { typ: "text", text: "Davon zu unterscheiden sind inhaltliche Fehler, etwa ein zu hoher Betrag oder eine nicht umlagefähige Position. Diese kann der Vermieter auch nach Fristablauf noch zu Ihren Gunsten korrigieren; eine Erhöhung ist ihm dann aber verwehrt." },
        { typ: "h2", text: "Ihre Formprüfung in fünf Minuten" },
        { typ: "liste", items: [
          "Sind für jede Position die Gesamtkosten des Hauses angegeben?",
          "Steht der Verteilerschlüssel für jede Position dabei und ist er verständlich?",
          "Lässt sich Ihr Anteil aus Gesamtkosten und Schlüssel nachrechnen?",
          "Sind Ihre Vorauszahlungen aufgeführt und abgezogen?",
          "Sind Abrechnungszeitraum, Wohnung und Mieter eindeutig bezeichnet?",
        ]},
        { typ: "verweis", ziel: "betriebskostenabrechnung-fristen-und-verjaehrung-2026", text: "Warum die Frist bei Formfehlern so entscheidend ist, erklärt der Ratgeber zu Fristen und Verjährung." },
        { typ: "cta", text: "NebenkostenRadar prüft neben den Beträgen auch, ob Zeitraum und Fristen stimmen und weist fehlende Angaben aus." },
      ],
    },
];

// Ersetzt {JAHR} in allen Texten durch das laufende Kalenderjahr.
//
// Rekursiv über Strings, Arrays und Objekte, damit auch Überschriften und
// Absätze tief im "inhalt"-Array erfasst werden und niemand daran denken muss,
// diese Funktion zu erweitern, wenn ein Artikel ein neues Feld bekommt.
//
// Wird beim Laden des Moduls genau einmal ausgeführt, also im Browser beim
// Seitenaufruf und in scripts/prerender.mjs beim Bauen.
// Seit 17.10.2026 gemeinsame Funktion in src/lib/jahr.js, die zusätzlich
// {VORJAHR} und {FOLGEJAHR} kennt (für Fristen-Texte).
export const ARTIKEL = ARTIKEL_ROH.map(jahrEinsetzenTief);

// Welche Artikel hängen am laufenden Jahr? Braucht der Jahreswechsel-Workflow,
// um hinterher gezielt die Neuindexierung dieser Seiten anzustoßen, statt
// blind alle 22 einzureichen.
export const ARTIKEL_MIT_JAHR = ARTIKEL_ROH
  .filter(a => enthaeltJahrPlatzhalter(a))
  .map(a => a.id);
