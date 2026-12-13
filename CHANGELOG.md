# CHANGELOG — NebenkostenRadar

Alle wesentlichen Änderungen an diesem Projekt, mit Datum und Begründung. Dient der Nachvollziehbarkeit, damit auch ohne KI-Unterstützung verstanden werden kann, warum etwas so ist, wie es ist.

## 13.12.2026 — BGH-Quellen geprüft und verlinkt, Indexierung beantragt

Alle 11 in den Ratgeber-Artikeln zitierten BGH-Aktenzeichen in der Entscheidungsdatenbank des Bundesgerichtshofs (bundesgerichtshof.de, Filter „Aktenzeichen“) nachgeschlagen: VIII ZR 78/05 (08.03.2006), VIII ZR 167/03 (07.04.2004), VIII ZR 112/10 (17.11.2010), VIII ZR 107/08 (21.01.2009), VIII ZR 159/05 (31.05.2006), VIII ZR 103/06 (20.09.2006), VIII ZR 128/08 (08.04.2009), VIII ZR 107/20 (10.11.2021), VIII ZR 33/15 (10.02.2016), VIII ZR 6/24 (20.05.2026), VIII ZR 9/14 (10.12.2014). Alle existieren, alle im Text genannten Daten stimmen mit der Datenbank überein. Geprüft wurden Existenz und Datum, nicht der Volltext der Entscheidungen.

Die BGH-Einträge im Feld `quellen` tragen jetzt das Datum und verlinken auf die Trefferseite der BGH-Datenbank (die direkten PDF-Adressen sind ohne Sitzungsparameter nicht stabil abrufbar).

In der Search Console wurde am 13.12.2026 die Indexierung für 11 überarbeitete Artikel beantragt (Tageskontingent danach erschöpft); /ratgeber/kabelanschluss-nicht-umlagefaehig war bis dahin „gecrawlt – zurzeit nicht indexiert“.

## 13.12.2026 — SEO/GEO-Wochenlauf: neuer Ratgeber „Heizkostenabrechnung prüfen“

### Anlass (Daten vom 13.12.2026)

Search Console, 28 Tage (Daten bis 11.12.): 113 Klicks, 20.000 Impressionen, CTR 0,6 %, Ø Position 12 (12.12.: 116 / 20.200 / 0,6 % / 11,9; Referenz 11.12.: 115 / 20.200 / 0,6 % / 11,8). 3 Monate: 291 / 45.900 / 0,6 % / 10,3 (12.12.: 286 / 45.100 / 0,6 % / 10,4). Der Datenstand liegt nur einen Tag nach dem letzten Lauf; die Änderungen vom 11. und 12.12. sind noch nicht messbar, Titel und Beschreibungen wurden deshalb nicht angefasst.

| Seite (28 Tage) | Klicks | Impr. | CTR | Ø Pos. |
|---|---|---|---|---|
| Müllgebühren | 25 | 5.176 | 0,5 % | 7,1 |
| Fristen | 23 | 4.538 | 0,5 % | 7,1 |
| Belegeinsicht | 19 | 1.775 | 1,1 % | 8,3 |
| Betriebskostenspiegel | 8 | 2.542 | 0,3 % | 23,3 |
| Widerspruch | 8 | 2.211 | 0,4 % | 9,3 |
| Gartenpflege | 2 | 654 | 0,3 % | 51,9 |
| Heizkosten-Kürzungs-Check | 3 | 283 | 1,1 % | 6,9 |
| Heizkosten-Leitfaden (Fehler) | 0 | 133 | 0 % | 8,1 |
| /nebenkostenabrechnung-pruefen | 3 | 123 | 2,4 % | 27,3 |

Auffällig: Betriebskostenspiegel-Artikel weiter rückläufig (Ø Position 20.11.: 12,4; 04.12.: 19,0; jetzt 23,3), vor allem durch Varianten wie „nebenkosten pro qm 2024/2025“ (Position 50–60) und regionale Anfragen. Neue DMB-Ausgabe steht noch aus (mieterbund.de am 13.12.2026: weiter Abrechnungsjahr 2024, 2,67 €/m²); sie ist der naheliegende Hebel. Kaufabsicht unverändert weit hinten: „nebenkostenabrechnung prüfen“ 65,4, „… prüfen lassen“ 58,3, „… prüfen lassen online“ 56,3, „… prüfen lassen kostenlos“ 52,5. Funnel: keine neue Monatsauswertung seit Issue #16 (November).

### Neuer Artikel: Heizkostenabrechnung prüfen (`/ratgeber/heizkostenabrechnung-pruefen`)

- **Lücke:** Search Console, 3 Monate: „heizkostenabrechnung prüfen“ Ø Position 89, „heizkostenabrechnung prüfen kostenlos“ 82, „widerspruch heizkostenabrechnung“ 5 Impressionen bei Position 55,4; „wann kommt heizkostenabrechnung 2025“ 4 Impressionen. Es gab keine eigene Seite, nur den Fehler-Leitfaden. google.de am 13.12.2026 für „heizkostenabrechnung prüfen“: KI-Übersicht (Quellen co2online, nebenkostenpro.de, Verbraucherzentrale); organisch vorn verbraucherzentrale.de, heizspiegel.de, nebenkostenpro.de, adac.de, die-linke.de, dmb-hannover.de, senercon.de, mieterbund.de, heizkostenchecker.de, alle mit eigener Anleitung; Anzeigen mineko.de, co2online.de. Wir nicht auf Seite 1. Saison: Heizkosten (Dezember bis Februar).
- **Abgrenzung:** Der Fehler-Leitfaden behandelt typische Fehler und Kürzungsrechte. Der neue Artikel führt in der Reihenfolge der Abrechnung durch die Prüfung: Geltungsbereich (§§ 1, 11 HeizkostenV), Frist (§ 556 Abs. 3 BGB), erlaubte Kosten der Anlage (§ 7 Abs. 2, 4 HeizkostenV; § 1 Abs. 2 BetrKV), Aufteilung Heizung/Warmwasser (§ 9), Verteilung 50–70 % und Änderung des Schlüssels (§§ 6 Abs. 4, 7, 8, 10, 12 Abs. 1 Satz 1), Schätzung und Nutzerwechsel (§§ 9a, 9b), Pflichtangaben und CO₂ (§ 6a Abs. 3, § 12 Abs. 1 Satz 3 HeizkostenV; § 7 Abs. 3, 4 CO2KostAufG), Vergleich mit dem DMB-Durchschnitt (Tabelle aus `BUSINESS.RICHTWERTE`, `heizTabelle()`), Vorgehen bei Fehlern (§ 556 Abs. 3 Satz 5, Abs. 4; § 560 Abs. 4 BGB). Für Kürzungen und CO₂ verweist er auf den Leitfaden.
- Fragenblock mit 5 Fragen aus „Weitere Fragen“ bei google.de und den Suchanfragen oben (FAQPage-Markup). Rund 1.850 Wörter einschließlich Fragen. Alle Vorschriften am 13.12.2026 auf gesetze-im-internet.de gelesen. Keine BGH-Aktenzeichen, keine eigenen Zahlen außer den DMB-Werten.
- Titelbild selbst erzeugt: eigene SVG-Grafik (Farben aus `theme.js`, keine Personen, keine Marken), im Cloud-Workspace mit Playwright geprüft, für das Hochladen im Browser als JPEG gerendert (1200 × 630, 29 KB, SHA-256 vor und nach dem Hochladen gleich).

### Weitere Änderungen

1. **Interne Verlinkung auf den neuen Artikel** aus dem Heizkosten-Leitfaden (nach dem Einleitungsteil), dem Betriebskostenspiegel-Artikel (bei den Detailartikeln) und dem Heizkosten-Kürzungs-Check (`src/config/werkzeuge.js`, neuer Abschnitt „Die ganze Heizkostenabrechnung prüfen“). Grund: Der Kürzungs-Check steht auf Ø Position 6,9 und ist die stärkste Heizkosten-Seite; ein neuer Artikel ohne interne Links wird langsamer gefunden. Titel und Beschreibungen dieser Seiten unverändert.

### Rechtslage

Keine offenen Issues des Rechtsmonitors (letzter Lauf 12.12.2026: 21/21 Vorschriften, 0 Treffer). BGH: letzte Pressemitteilung 248/2026 (11.12.2026, Strafsache), 249/2026 noch nicht veröffentlicht. DMB-Betriebskostenspiegel unverändert.

### Reddit

Nicht erreichbar: Der eingebaute Browser sperrt reddit.com („Claude cannot access this site“). Keine Spiegelseiten oder Umwege genutzt. Keine Reddit-Befunde.

### Geprüft

`npm run check` grün (34 Seiten, 0 Verstöße; PDF-Konsistenz grün; 31 Eingaben, 0 Abweichungen). Lokal (vite preview, Playwright): neuer Artikel und Kürzungs-Check 200, Titel und Beschreibung korrekt, Bild lädt, bei 390 px kein Seitenüberlauf, keine Konsolenfehler; Artikel in /ratgeber und in der Sitemap.

## 12.12.2026 (4) — Rechtsmonitor neu: überwacht jetzt wirklich Gesetze und BGH

### Anlass

Stefan (12.12.2026): „Rechtsmonitor soll weiterhin Workflow haben.“ Der alte „Rechtsmonitor“ war trotz des Namens ein reiner Artikel-Generator und hat nie Recht überwacht (siehe Eintrag davor). Für Mietrecht, BetrKV, HeizkostenV, CO2KostAufG und BGH-Entscheidungen gab es keine automatische Prüfung; nur § 35a EStG (Steuerrecht-Monitor) und der DMB-Betriebskostenspiegel (Richtwerte-Monitor) wurden überwacht. Vorgabe Stefan: Automatismen müssen auch laufen, wenn sein MacBook nicht erreichbar ist; der Monitor läuft deshalb als GitHub-Workflow.

### Änderungen

- `scripts/rechtsmonitor.mjs` neu (alter Generator-Code in der Git-Historie, Commit 9bfa620):
  - **Gesetze:** 21 Vorschriften (§§ 556, 556a, 556b, 556c, 560 BGB; §§ 1, 2 BetrKV; §§ 1, 4, 5, 6, 6a, 7, 8, 9, 12 HeizkostenV; §§ 5–8 CO2KostAufG und Anlage). Je Vorschrift werden Normtext (Fingerabdruck) und die Angabe „Text in der Fassung … m.W.v. …“ von buzer.de mit dem gespeicherten Stand verglichen. buzer.de, weil gesetze-im-internet.de Abrufe aus Rechenzentren abweist (Erfahrung Steuerrecht-Monitor, 13.09.2026); gemeldete Änderungen sind am amtlichen Text gegenzuprüfen. Lese-Logik am 12.12.2026 an den echten Seiten getestet (u. a. § 556 BGB, § 2 BetrKV, § 12 HeizkostenV, Anlage CO2KostAufG).
  - **BGH:** alle Pressemitteilungen seit der zuletzt geprüften Nummer (Start: 248/2026) über die fortlaufende Adresse `/SharedDocs/Pressemitteilungen/DE/<Jahr>/<Jahr><Nr>.html`; Treffer bei Betriebskosten, Heizkosten, CO₂-Kosten, Grundsteuer, § 556/§ 560 (wichtig) bzw. Wohnraummiete allgemein (zur Einordnung).
  - Meldung als GitHub-Issue (Labels `rechtsmonitor`, bei wichtigen Funden zusätzlich `manuelle-pruefung-noetig`); gleichlautende offene Meldungen werden kommentiert statt doppelt angelegt. Nicht erreichbare Quellen werden ebenfalls gemeldet, nicht still übergangen. Ändert nichts, ruft keine KI auf.
  - Neue Stand-Datei `scripts/rechtsmonitor-stand.json` (legt der erste Lauf an).
- `.github/workflows/rechtsmonitor.yml`: wöchentlich montags 05:23 UTC und von Hand; schreibt die Stand-Datei zurück (`contents: write`). Die Stand-Datei löst keinen IndexNow-Lauf aus (Pfadfilter), aber einen Vercel-Build.
- Nachtrag (Commit e65a86a): Der erste Lauf erreichte bundesgerichtshof.de nicht (aus GitHub Actions „fetch failed“, Ursache laut zweitem Lauf ECONNRESET; Issue #25). Ausweichquelle ergänzt: RSS-Feed der BGH-Entscheidungen auf rechtsprechung-im-internet.de; gemeldet werden dort neue Entscheidungen des VIII. Zivilsenats, weil der Feed kein Thema nennt. Fehlermeldungen enthalten jetzt die technische Ursache. Manueller Lauf #20 (12.12.2026) erfolgreich: Gesetze 21/21, BGH über Ausweichquelle (274 Einträge als Ausgangsstand), 0 Treffer. Issue #25 geschlossen.

## 12.12.2026 (3) — Alter Artikel-Generator stillgelegt; neue Artikel ab jetzt im SEO/GEO-Lauf

### Anlass

Stefan (12.12.2026): „Warum werden keine regelmäßigen Artikel generiert? Die letzten sind aus September.“ Befund im Code und in den Actions-Logs:

- `scripts/rechtsmonitor.mjs` (Workflow `rechtsmonitor.yml`, am 1. des Monats) fügt neue Artikel bei der Zeile `const ARTIKEL = [` in `src/artikel.js` ein. Seit der Umstellung auf mitwandernde Jahreszahlen (Commit f927461, 19.09.2026) heißt die Zeile `const ARTIKEL_ROH = [`. Die Ersetzung findet nichts, die Datei bleibt unverändert, das Skript meldet trotzdem Erfolg, der Commit-Schritt hat nichts zu committen, der Workflow endet grün.
- Actions-Logs: Lauf vom 02.12.2026 „2 neue Artikel erstellt“ (Versicherungskosten, Modernisierungsumlage), gespeichert wurde nichts. Lauf vom 01.10.2026: ein Artikel erzeugt (Versicherungskosten), einer mit JSON-Fehler abgebrochen (stop_reason max_tokens); gespeichert wurde nichts. Lauf vom 01.11.2026 ebenfalls grün ohne Commit (Log nicht einzeln geöffnet). Bei diesen Läufen wurde die Claude-API aufgerufen, ohne dass ein Ergebnis veröffentlicht wurde.
- Die Themenliste prüft per id, ob ein Thema existiert. Nach den Umbenennungen im September hätte sie Dubletten erzeugt (Versicherung, Leerstand, Gartenpflege, Aufzug, Auszug existieren unter anderen ids).

### Änderungen

- `.github/workflows/rechtsmonitor.yml`: Zeitplan entfernt, nur noch manueller Start; Kommentar mit Grund.
- `scripts/rechtsmonitor.mjs`: bricht am Anfang von `main()` mit Exit-Code 1 ab, vor jedem API-Aufruf.
- Neue Artikel entstehen seit 12.12.2026 in den geplanten SEO/GEO-Läufen (Entscheidung Stefan): bis Ende Februar 2027 wöchentlich (mittwochs) und am 1. des Monats je ein Artikel, ab März 2027 monatlich einer. Jeder Artikel schließt eine belegte Lücke (Search Console, google.de), hat Primärquellen, Fragenblock, Platzhalter-Jahreszahlen, ein selbst erzeugtes Titelbild auf dem eigenen Server und läuft über einen Pull Request.

## 12.12.2026 (2) — Freigaben umgesetzt: Startseiten-Hinweis zur Nachrüstfrist, Musterbriefe, Betriebskostenspiegel vorbereitet

### Anlass

Stefan (12.12.2026) zu den Vorschlägen aus dem SEO/GEO-Lauf desselben Tages: „ok, alles umsetzen“. Rhythmus des SEO/GEO-Laufs bis Ende Februar 2027 wöchentlich (Antwort Stefan, 12.12.2026), danach wieder monatlich.

### Änderungen

1. **Startseite** (`src/pages/Welcome.jsx`, Freigabe Stefan): schmaler Hinweis unter der Navigation „Frist 31.12.2026: Alte Heizkostenzähler müssen bis Jahresende fernablesbar sein“ mit Link auf den Heizkosten-Kürzungs-Check. Zeitlich begrenzt: wird ab 1.1.2027 (MEZ) nicht mehr angezeigt (`FRIST_HINWEIS_BIS`). Gegenstück im vorgerenderten Text (`scripts/prerender.mjs`, `fristHinweis()`), nur in Builds vor dem 1.1.2027; der Jahreswechsel-Build am 2.1. entfernt ihn. Grund: interne Verlinkung von der stärksten Seite auf den Kürzungs-Check in der Saisonspitze (Medienwelle zur Frist, siehe Eintrag davor). Rechtsgrundlage: § 5 Abs. 3 HeizkostenV.
2. **Heizkosten-Ratgeber** (`src/artikel.js`): zwei kostenlose Musterbriefe mit Kopierknopf, (a) Anfrage an den Vermieter, ob die Zähler fernablesbar sind oder rechtzeitig umgerüstet werden, mit Anforderung der monatlichen Verbrauchsinformation (§ 5 Abs. 3, § 6a Abs. 1 Nr. 2, § 12 Abs. 1 Satz 2 und 3 HeizkostenV); (b) Widerspruch gegen die Anmietung von Messgeräten (§ 4 Abs. 2 Satz 2 HeizkostenV), mit dem Hinweis, dass er nur wirkt, wenn die Mehrheit der Nutzer innerhalb eines Monats widerspricht. Vorbild: brief-wechsel.de rankt bei „heizkosten 3 prozent kürzen“ mit einer Vorlage (google.de, 12.12.2026). Keine Aussage zur Kumulierung mehrerer 3-%-Kürzungen (nicht abschließend geklärt).
3. **Betriebskostenspiegel vorbereitet**: Neue Konstante `RICHTWERTE_AUSGABE` in `src/config/business.js` (Abrechnungsjahr, Veröffentlichungsdatum, Höchstwert 3,68 €, 80-m²-Beispiel 3.532,80 €, Mehrbetrag 508,80 €, Anstieg „um mehr als sechs Prozent“; Werte der DMB-Meldung vom 18.12.2025). Alle bisher fest geschriebenen DMB-Zahlen und Jahresangaben in den Artikeln Betriebskostenspiegel, Müll, Wasser, Gartenpflege und Kabelanschluss werden jetzt daraus und aus `RICHTWERTE` berechnet (Suchtitel, Beschreibung, Teaser, Rechenbeispiele, Fragenblock). Vorher/nachher-Vergleich der gebauten Seiten: Texte unverändert bis auf das Prüfdatum der Frage „Gibt es schon einen Betriebskostenspiegel …?“ (04.12. → 12.12.2026) und die Datumsform „18.12.2025“ statt „18. Dezember 2025“. Neue Anleitung `docs/betriebskostenspiegel-update.md`; das Issue des Richtwerte-Monitors verweist darauf. Grund: Die neue DMB-Ausgabe erschien zuletzt am 18.12.; eine Aktualisierung am selben Tag kann früher als aktuelle Quelle erscheinen (Annahme, nicht belegt).
4. **Kurzvideo** (nicht im Repo): 45 Sekunden, Hochformat 1080 × 1920, ohne Ton, zur Nachrüstfrist und zur 3-%-Kürzung mit Paragrafenangaben und Hinweis „keine Rechtsberatung im Einzelfall“. Veröffentlichung durch Stefan.

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße; 72 Konstellationen, 0 Verletzungen; 31 Eingaben).

## 12.12.2026 — SEO/GEO-Lauf: Heizkosten-Kürzungs-Check und Heizkosten-Ratgeber zur Nachrüstfrist 31.12.2026, Rechtsfehler korrigiert

### Anlass (Daten vom 12.12.2026)

Search Console, 28 Tage (bis 10.12.): 116 Klicks, 20.200 Impressionen, CTR 0,6 %, Ø Position 11,9 (11.12.: 115 / 20.200 / 0,6 % / 11,8). 3 Monate: 286 / 45.100 / 0,6 % / 10,4. Die Änderungen vom 11.12. sind in diesen Daten noch nicht enthalten; Titel und Beschreibungen aus diesem Lauf wurden deshalb nicht erneut angefasst.

- Saisonplan Mitte Dezember bis Februar: Heizkosten. Am 31.12.2026 endet die Frist, alte, nicht fernablesbare Heizkostenverteiler, Wärme- und Warmwasserzähler nachzurüsten (§ 5 Abs. 3 HeizkostenV). google.de am 12.12.2026 für „heizkosten 3 prozent kürzen“: KI-Übersicht (Quellen u. a. Berliner Mieterverein, fr.de, anwalt.de), vorn merkur.de (30.11.), fr.de, academycon.de, berliner-mieterverein.de, brief-wechsel.de, nebify.de, hausundgrund.de, anwalt.de; wir nicht auf Seite 1. „fernablesbare zähler 2027“: Anzeigen ista.com, techem.com, ditech-haustechnik.de; vorn br.de, merkur.de, kalo.de, mein-nebenkostenrechner.de; wir nicht auf Seite 1.
- Unsere Seiten dazu: /heizkosten-kuerzen-3-prozent 292 Impressionen, Ø Position 6,9, CTR 1 %; Heizkosten-Ratgeber 125 Impressionen, Ø Position 8,5, 0 Klicks. Der Titel des Kürzungs-Checks enthielt weder „fernablesbar“ noch die Frist.
- Viele Medienberichte schreiben „ab 2027 dürfen Mieter kürzen“. Nach § 12 Abs. 1 Satz 2 i. V. m. § 5 Abs. 3 HeizkostenV betrifft das bei alten Geräten erst Abrechnungszeiträume nach dem Stichtag, bei Kalenderjahr also die Abrechnung über 2027 (Zugang bis 31.12.2028). Diese Klarstellung fehlte bei den vorderen Ergebnissen weitgehend; die KI-Übersicht nennt sie.
- Prüfung des Heizkosten-Ratgebers ergab Rechtsfehler: (1) „Die Aufteilung muss … ausgewiesen werden (§ 8 CO2KostAufG)“: § 8 betrifft Nichtwohngebäude; richtig ist § 7 Abs. 3, das 3-%-Kürzungsrecht steht in § 7 Abs. 4. (2) „Eine reine Verbrauchsabrechnung … ist unzulässig und kann auch nicht per Mietvertrag ausgeschlossen werden“: Nach § 10 HeizkostenV darf ein höherer Verbrauchsanteil als 70 % vereinbart werden. (3) Die 15-%-Kürzung wurde für jeden Verstoß gegen die Verordnung genannt; § 12 Abs. 1 Satz 1 knüpft an eine nicht verbrauchsabhängige Abrechnung an. (4) Monatliche Verbrauchsinformation „seit Dezember 2021 … für Wasserzähler“: § 6a Abs. 1 Nr. 2 verlangt sie ab 1.1.2022 für Heizung und Warmwasser; das Fehlen löst selbst das 3-%-Kürzungsrecht aus (§ 12 Abs. 1 Satz 3), nicht nur „zusätzliche Ansprüche“. (5) „Häufigster Schlüssel 70/30“ und „Studien und Verbraucherzentralen gehen davon aus …“ ohne Beleg.

### Rechtslage (Primärquellen, gesetze-im-internet.de, abgerufen 12.12.2026)

§§ 4, 5, 6a, 7, 10, 12 HeizkostenV; §§ 5, 7, 8 CO2KostAufG und Anlage (Stufenmodell: Vermieteranteil 0 % unter 12 kg CO₂/m²/a bis 95 % ab 52 kg). § 4 Abs. 2 Satz 2 HeizkostenV: Will der Vermieter Messgeräte mieten, muss er das vorher mit den Kosten mitteilen; widerspricht die Mehrheit der Nutzer innerhalb eines Monats, ist die Anmietung unzulässig. DMB-Betriebskostenspiegel unverändert (2,67 €/m², Abrechnungsjahr 2024; mieterbund.de, abgerufen 12.12.2026). BGH-Pressemitteilungen 241/2026 bis 248/2026 (04.–11.12.2026): nichts zu Betriebskosten.

### Änderungen

1. **Heizkosten-Kürzungs-Check** (`src/config/werkzeuge.js`, URL unverändert): Suchtitel „Heizkosten 3 % kürzen? Fernablesbare Zähler ab 2027“, neue Beschreibung mit Frist 31.12.2026 und 15 %. Abschnitt „Ab 2027 wird es strenger“ um die Angabe ergänzt, ab welcher Abrechnung das gilt. Neue Abschnitte: „Woran du erkennst, ob deine Zähler fernablesbar sind“ (§ 5 Abs. 2 Satz 2, § 6a Abs. 1 Nr. 2), „Rechenbeispiel: 3 Prozent wovon?“ (mit ausdrücklich angenommenen Werten), „Muss ich den Zählertausch dulden, und wer zahlt?“ (§ 4 Abs. 2, § 7 Abs. 2). Zwei neue Fragen mit FAQPage-Markup.
2. **Heizkosten-Ratgeber** (`src/artikel.js`, URL unverändert): Korrekturen (1) bis (5) oben; neuer Abschnitt „Fernablesbare Zähler: Frist 31. Dezember 2026 und 3 Prozent Kürzung“; Fragenblock mit 3 Fragen (FAQPage-Markup); Überschrift mit {JAHR} statt fester 2026; Teaser ohne unbelegte Häufigkeitsaussage; `aktualisiert: "Dezember 2026"`. Quellen ergänzt: §§ 4, 5, 6a, 7, 10 HeizkostenV, § 7 CO2KostAufG und Anlage; § 8 CO2KostAufG entfernt (nicht mehr zitiert). Suchtitel unverändert.

### Nicht geändert / offen

Startseite, Preise, Rechtstexte, Kaufablauf unverändert. Reddit war nicht erreichbar (der eingebaute Browser sperrt reddit.com, die Websuche mit Beschränkung auf reddit.com wurde abgelehnt); keine Spiegelseiten genutzt. Die Jahresauswahl im Kürzungs-Check endet bei 2027; vor dem Jahreswechsel 2027/28 erweitern.

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße; 72 Konstellationen, 0 Verletzungen; 31 Eingaben).

## 11.12.2026 — Ratgeber: Quellen verlinkt, dünne Artikel ausgebaut, Titel nach Suchanfragen

### Anlass (Daten vom 11.12.2026)

Search Console, 28 Tage: 115 Klicks, 20.200 Impressionen, CTR 0,6 %, Ø Position 11,8 (Referenz 17.10.: 31 / 3.430 / 0,9 % / 11,6). Die stärksten Seiten stehen um Position 7, werden aber selten geklickt (Fristen 4.841 Impressionen / CTR 0,5 %, Müll 5.185 / 0,5 %). Prüfung aller 23 Artikel: technisch in Ordnung, aber kein Artikel verlinkte eine Primärquelle, 11 Artikel unter 550 Wörtern ohne Fragenblock, Belegeinsicht-Beschreibung 177 Zeichen. Häufige Suchanfragen (3 Monate) u. a.: „wann kommt die nebenkostenabrechnung 2026“ (605 Impr.), „betriebskostenspiegel 2026“ (393), „§ 556 abs. 4 bgb“ (253), „müllgebühren pro person oder qm“ (235), „§ 2 nr. 17 betrkv“ (103), „betriebskostenspiegel deutscher mieterbund“ (100), „wie viel nebenkosten nachzahlung sind normal 2026“ (47), „nebenkostenabrechnung von 2024 erst 2026 erhalten“ (30), „wasserkostenabrechnung“ (47), „mietnebenkosten versicherungen“ (31), „betriebskostenabrechnung fahrstuhl“ (20). Leitlinie Stefan (11.12.2026): oft gesuchte Schlagwörter in Titel und Beschreibung, ohne reißerisch zu wirken.

### Änderungen

- **Quellen je Artikel** (neues Feld `quellen` in `src/artikel.js`): alle zitierten Paragrafen verlinkt auf gesetze-im-internet.de (BGB, BetrKV, HeizkostenV, CO2KostAufG, EStG, RVG; Adressen am 11.12.2026 einzeln geprüft), DMB-Betriebskostenspiegel auf mieterbund.de, BGH-Aktenzeichen als Text. Sichtbar unter jedem Artikel (`Artikel.jsx`, `prerender.mjs`) und als `citation` im Article-Schema. `seo-check.mjs` lässt nur diese Quellen-Domains zu.
- **Fragenblöcke** (je 3 Fragen, mit FAQPage-Markup) für 11 Artikel: Kabelanschluss, keine Abrechnung erhalten, Versicherungen, Leerstand, Auszug, formell unwirksam, sonstige Betriebskosten, Aufzug, Nachzahlung, nicht umlagefähige Kosten, Umlageschlüssel. Formulierungen nach den tatsächlichen Suchanfragen.
- **Neue Abschnitte**: „Wie viel Nachzahlung ist normal?“ (mit DMB-Durchschnitt aus `BUSINESS.RICHTWERTE` und § 560 Abs. 4 BGB), „Abrechnung erst nach über einem Jahr erhalten?“, „Sonderfall vermietete Eigentumswohnung“ (§ 556a Abs. 3 BGB, fehlte bisher).
- **Korrekturen Kabelanschluss**: Rechtsgrundlage ist § 2 Nr. 15 BetrKV (geändert durch das TKModG), nicht „das TKG“; der Betriebsstrom der Anlage bleibt umlagefähig; Rückforderung nur innerhalb der Einwendungsfrist. Die bisherige Aussage „jeder Betrag … kann vollständig zurückgefordert werden“ war zu weit.
- **Feste Jahreszahlen** im Artikel „Keine Abrechnung erhalten“ durch {VORJAHR}/{JAHR} ersetzt.
- **Titel/Beschreibungen** für 17 Artikel nach den Suchanfragen oben (z. B. „§ 2 Nr. 17 BetrKV: sonstige Betriebskosten erklärt“, „Aufzugskosten und Fahrstuhl: …“, „Wasserabrechnung prüfen: …“, „Betriebskostenspiegel {JAHR}: 2,67 €/m² Nebenkosten (DMB)“). Alle Titel ≤ 60 Zeichen, nur Aussagen, die der Artikel einlöst.
- `aktualisiert: "Dezember 2026"` für die inhaltlich überarbeiteten Artikel.

### Nicht geändert / offen

Startseite, Preise, Rechtstexte, Kaufablauf: unverändert. Der DMB hat am 11.12.2026 noch keinen neuen Betriebskostenspiegel veröffentlicht (aktuell Abrechnungsjahr 2024); die Aktualisierung folgt, sobald er erscheint. BGH-Aktenzeichen wurden nicht einzeln gegen die BGH-Datenbank geprüft (die Suche dort war nicht per Adresse abfragbar), sie stehen unverändert wie bisher im Text. Reddit war nicht direkt erreichbar; keine Spiegelseiten genutzt.

## 20.11.2026 — Testkäufe aus Auswertung und Mails herausfiltern; Wartungsmodus

### Anlass

Stefan (20.11.2026): Alle bis dahin in `nkr_purchases` erfassten Käufe waren Testkäufe, zuletzt über einen 100-%-Gutschein im Live-Modus. Erster echter Kauf laut Stefan: 30.11.2026. Die Monatsauswertung November (Issue #16) zählte 2 Käufe und „27 von 30“ bezahlte Prüfungen, davon nach Stefans Angabe höchstens einer echt. Die Monatsauswertung Oktober (Issue #14) zählte trotzdem 1 Kauf und 25 „bezahlte Prüfungen“; die Mindestfallzahl für Pressetext-Kennzahlen (30) wäre mit Testdaten erreichbar gewesen. Eine Veröffentlichung solcher Zahlen wäre irreführend (§ 5 UWG). Rabatt-Mails und Bewertungsbitten konnten ebenfalls an Testkäufe gehen.

### Änderungen

- `src/lib/testkauf.js` (neu): Testkauf = Stripe-Testmodus (`livemode === false`) oder 0 € bezahlt (`amount_total === 0`).
- `api/webhook.js`: speichert `test` in `nkr_purchases`. Fehlt die Spalte noch, wird wie bisher ohne sie gespeichert; Protokoll und Vertragsbestätigung (§ 312f BGB) bleiben unverändert.
- `scripts/monatsauswertung.mjs`, `scripts/marketing-rabatt-versand.mjs`, `scripts/bewertung-versand.mjs`: lesen nur Käufe mit `test = false`. Ohne Spalte laufen sie wie bisher; die Monatsauswertung weist dann ausdrücklich darauf hin.
- `supabase/2026-11-20-testkaeufe.sql` (neu): Spalte anlegen, alle Käufe vor dem 30.11.2026 als Test markieren, Käufe ab 30.11. zur Kontrolle auflisten. **Vor dem Merge ausführen.**

Nicht geändert: Kaufablauf, Preise, Rechtstexte, Startseite.

### Wartungsmodus (Entscheidung Stefan, 20.11.2026)

Bewertung vom 20.11.2026: Bis dahin seit Live-Gang (28.06.2026) kein echter Kauf; Trichter 18.–31.10.: 25 gestartete Prüfungen → 6 Ergebnisse → 0 Kaufklicks. Mehrere Anbieter bieten KI-Prüfungen kostenlos oder unter 8 € an (u. a. mister-check.com, nebenkostencheck24.de, nebenkostencheck.app 4,99 €, Mietchecker.app 7,99 €; Quellen: Anbieterseiten, ki-syndikat.de Stand 06.11.2026, finanztip.de 29.10.2026). Folge: SEO/GEO-Aufgabe nur noch monatlich (1.), Search-Console-Check monatlich (2.). Entscheidungstermin über Fortführung: 31.03.2027.

## 04.12.2026 — SEO/GEO-Lauf: Gartenpflege-Artikel (Durchschnitt pro m², BGH zur Baumfällung), interne Verlinkung

### Anlass (Daten vom 04.12.2026)

Search Console, letzte 28 Tage: 146 Klicks, 22.000 Impressionen, CTR 0,7 %, Ø Position 10,3 (20.11.: 155 / 23.500 / 0,7 % / 8,2; Referenz 17.10.: 31 / 3.430 / 0,9 % / 11,6). Letzte 7 Tage gegen die 7 Tage davor: 28 statt 23 Klicks, CTR 0,6 statt 0,5 %.

- Fristen-Artikel (Titel seit 29.11. mit dem laufenden Jahr): 7 Tage 7 Klicks bei 1.105 Impressionen (CTR 0,6 %), davor 3 Klicks bei 1.161 (0,3 %). Kleine Fallzahl, Richtung passt.
- Gartenpflege-Artikel: 487 Impressionen in 28 Tagen bei Ø Position 59; in den letzten 7 Tagen 241 (davor 104) bei Position 74. Die Impressionen verteilen sich auf viele Varianten („nebenkosten gartenpflege“ 52, Pos. 77; „kosten gartenpflege pro qm nebenkosten“ 46, Pos. 58; „gartenpflege nebenkosten“ 42, Pos. 72; „überhöhte nebenkosten gartenpflege“ 30, Pos. 81; „gartenpflege auf mieter umlegen“ 28, Pos. 85).
- Betriebskostenspiegel-Artikel: Ø Position 19,0 (20.11.: 12,4), 7 Tage 24,2. Bei google.de am 04.12. für „betriebskostenspiegel“ und „betriebskostenspiegel 2026“ weiter Platz 4; der Rückgang im Durchschnitt kommt vor allem aus regionalen Varianten („… bayern 2025“ Pos. 43, „… sachsen 2024“ Pos. 22), für die die Seite keine Daten hat.
- Kaufabsicht weiter hinten: „nebenkostenabrechnung prüfen lassen online“ 54,9, „… prüfen lassen kostenlos“ 49,9, „wo kann man kostenlos die nebenkostenabrechnung prüfen lassen“ 73,2.

Funnel (Issue #16, Monatsauswertung November 2026): 44 Prüfungen gestartet, 18 Ergebnisse angezeigt, 3 Kaufklicks, 2 Käufe (je 12,99 €), keine Partnerbesuche. Der Kaufklick-Zähler zählt wieder (Oktober: 0 Klicks bei 1 Kauf). Abschnitt 4 nennt „27 von 30 bezahlten Prüfungen“; das passt nicht zu 1 + 2 Käufen in Oktober und November und zählt vermutlich auch frühere Test- oder Gutscheinkäufe mit (nicht geprüft).

google.de am 04.12.2026:
- „gartenpflege nebenkosten“: KI-Übersicht nennt 0,10 bis 0,15 € pro m² und Monat und das Fällen morscher Bäume als umlagefähig (Quellen u. a. MieterEngel, mietrechtsiegen.de, Mineko). Vorn: mietrechtsiegen.de, mieterengel.de, fachanwalt.de, anwaltonline.com, nebenkostenpro.de, heizkostenchecker.de („im Schnitt 0,15 € pro m² und Monat“). Unser Artikel nannte keine Zahl und beschrieb die Baumfällung als „umstritten“.
- „nebenkostenabrechnung prüfen“ / „… prüfen lassen“: Anzeigen mineko.de, ista.com, arag.de, rueden.de, ergo.de, mieterhilfeverein.de, yourxpert.de (neu gegenüber 20.11.: ista, ARAG, Rueden). Wir nicht unter den ersten 9.
- „widerspruch nebenkostenabrechnung“: Anzeigen mineko.de, aboalarm.de, mieterverein-hamburg.de, finanztip.de, mieterhilfeverein.de. Wir nicht unter den ersten 7.

### Rechtslage (Primärquellen)

- DMB-Betriebskostenspiegel (Grafik „BKS-2024-Deutschland“, mieterbund.de, abgerufen 04.12.2026): Gartenpflege 0,15 € pro m² und Monat, Abrechnungsjahr 2024; entspricht `BUSINESS.RICHTWERTE.gartenpflege`. Noch keine neue Ausgabe; die letzte erschien am 18.12.2025.
- BGH, Urteil vom 10.11.2021, VIII ZR 107/20 (bundesgerichtshof.de, Leitsatz): Kosten der Fällung eines morschen, nicht mehr standsicheren Baums sind grundsätzlich umlagefähige Kosten der Gartenpflege (§ 2 Nr. 10 BetrKV).
- BGH, Urteil vom 10.02.2016, VIII ZR 33/15 (bundesgerichtshof.de, Leitsatz): Pflegekosten für Garten- oder Parkflächen, die für die Öffentlichkeit gewidmet sind, sind nicht umlagefähig; die Beseitigung von Verunreinigungen durch Mieter oder Dritte gehört zur ordnungsgemäßen Pflege.
- BGH-Pressemitteilungen 223/2026 bis 240/2026 (24.11.–03.12.2026): nichts zu Betriebskosten (226/2026 betrifft Balkonkraftwerke).

### Änderungen

1. **Gartenpflege-Artikel** (URL unverändert): Suchtitel „Gartenpflege Nebenkosten: Schnitt 0,15 €/m² im Monat“, neue Beschreibung, Block „Kurz beantwortet“, Abschnitt „Was kostet Gartenpflege im Schnitt pro m²?“ mit Tabelle für 50 bis 110 m² (berechnet aus `BUSINESS.RICHTWERTE.gartenpflege`, `gartenTabelle()`), Abschnitt zu öffentlich gewidmeten Flächen, Schritte „Gartenpflege zu hoch“, vier Fragen mit FAQPage-Markup. **Korrektur:** Die Baumfällung stand als „umstritten“ im Text; nach BGH VIII ZR 107/20 ist sie bei morschen, nicht mehr standsicheren Bäumen grundsätzlich umlagefähig.
2. **Interne Verlinkung:** Kein Artikel verwies bisher auf den Gartenpflege-Artikel. Verweise ergänzt im Hausmeister-Artikel (Doppelabrechnung) und im Betriebskostenspiegel-Artikel (dort zusätzlich auf den Müll-Artikel).
3. **Betriebskostenspiegel-Frage** „Gibt es schon einen Betriebskostenspiegel für 2025?“: Prüfdatum auf 04.12.2026. Bei der nächsten DMB-Ausgabe (die letzte erschien am 18.12.2025) Werte in `business.js` und die Texte mit festen Zahlen anpassen.

### Reddit

Nicht erreichbar: Der eingebaute Browser sperrt reddit.com, die Websuche mit `site:reddit.com` lieferte keine Reddit-Treffer. Keine Spiegelseiten genutzt. Keine Reddit-Befunde in diesem Lauf.

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße; 72 Konstellationen, 0 Verletzungen; 31 Eingaben). Playwright 390 px: drei Seiten 200, Tabelle ohne Seitenüberlauf, keine Konsolenfehler.

## 20.11.2026 — SEO/GEO-Lauf: Fristen-Titel auf das laufende Jahr, Fragenblöcke „prüfen lassen“ und Widerspruch

### Anlass (Daten vom 20.11.2026)

Search Console, letzte 28 Tage: 155 Klicks, 23.500 Impressionen, CTR 0,7 %, Ø Position 8,2 (29.10.: 51 / 7.680 / 0,7 % / 10,7; Referenz 17.10.: 31 / 3.430 / 0,9 % / 11,6). 3 Monate: 214 / 30.300 / 0,7 % / 9,1.

| Seite | Klicks | Impr. 28 T | CTR | Ø Pos. |
|---|---|---|---|---|
| /ratgeber/muellgebuehren-und-abfallentsorgung-als-betriebskosten-2026 | 30 | 5.597 | 0,5 % | 6,1 |
| /ratgeber/betriebskostenabrechnung-fristen-und-verjaehrung-2026 | 27 | 7.029 | 0,4 % | 6,7 |
| /ratgeber/belegeinsicht-nebenkostenabrechnung-verlangen | 26 | 1.686 | 1,5 % | 5,6 |
| /ratgeber/betriebskostenspiegel-2024 | 21 | 2.484 | 0,8 % | 12,4 |
| /ratgeber/widerspruch-nebenkostenabrechnung | 20 | 2.800 | 0,7 % | 9,1 |
| /nebenkostenabrechnung-pruefen | 5 | 119 | 4,2 % | 23,9 |
| /ratgeber/nebenkostenabrechnung-pruefen-lassen | 0 | 177 | 0 % | 20,1 |

Suchanfragen: „wann kommt die nebenkostenabrechnung 2026“ 333 Impressionen (Pos. 6,0), Varianten mit dem laufenden Jahr zusammen rund 300 weitere, mit dem Vorjahr rund 60. „widerspruch nebenkostenabrechnung“ Pos. 48,8. Kaufabsicht: „… prüfen lassen online“ 54,5, „… prüfen online kostenlos“ 18,7, „… prüfen lassen kostenlos“ 59,6, „wo kann man kostenlos die nebenkostenabrechnung prüfen lassen“ 75,8.

Funnel (Issue #14, Monatsauswertung Oktober 2026): 25 Prüfungen gestartet, 6 Ergebnisse angezeigt, 0 Kaufklicks gezählt, 1 Kauf (Auswertung + Brief, 12,99 €), keine Partnerbesuche. Mindestfallzahl für Kennzahlen nicht erreicht. Auffällig: 1 Kauf bei 0 gezählten Kaufklicks, der Kaufklick-Zähler sollte geprüft werden.

google.de am 20.11.2026:
- „wann kommt die nebenkostenabrechnung 2026“: KI-Übersicht nennt nebenkostenradar.com als eine von drei Quellen; die Quellenkarte zeigt unsere Überschrift „Wann kommt die Nebenkostenabrechnung 2025 …“, gesucht wird mit 2026. Organisch vorn: nebenkostenpro.de, anwalt.de, mineko.de, nebify.de, hortus-haus.de, prentha.de.
- „betriebskostenspiegel 2026“: wir Platz 4 (vor uns nebenkostenpro.de, mieterbund.de, mein-nebenkostenrechner.de).
- „nebenkostenabrechnung prüfen“ / „… prüfen lassen“: Anzeigen mineko.de, nebenkostenprofi.de (nur Gewerbe), mister-check.com, mieterhilfeverein.de, yourxpert.de, ergo.de. KI-Übersicht nennt NebenkostenPro als Online-Tool. Wir nicht unter den ersten 9.
- „widerspruch nebenkostenabrechnung“: Anzeige mieterverein-hamburg.de; vorn mieterengel.de, fachanwalt.de, mein-nebenkostenrechner.de („… 2026: Muster & …“). Die KI-Übersicht nennt den Widerspruch weiter „schriftlich“; § 556 Abs. 3 Satz 5 BGB verlangt nur, die Einwendungen mitzuteilen.

### Rechtslage

BGH-Pressemitteilungen 207/2026 bis 222/2026 (29.10.–19.11.2026): nichts zu Betriebskosten. DMB-Betriebskostenspiegel unverändert (2,67 €/m², Abrechnungsjahr 2024; mieterbund.de, abgerufen 20.11.2026). Hinweis ohne Primärquelle: Sekundärquellen (gegen-hartz.de) berichten über eine Heizkosten-Beteiligung von Vermietern ab 2028; nicht übernommen, im nächsten Lauf mit Gesetzestext prüfen.

### Änderungen

1. **Fristen-Artikel**: Suchtitel „Wann kommt die Nebenkostenabrechnung {JAHR}? Frist 31.12.{JAHR}“ und Überschrift mit {JAHR} statt {VORJAHR}; Beschreibung nennt, dass für {VORJAHR} abgerechnet wird. Neue Frage „Für welches Jahr kommt jetzt die Nebenkostenabrechnung?“ (aus „Weitere Fragen“). Begründung: stärkste Seite nach Impressionen, CTR 0,4 %, Titel passte nicht zur Wortwahl der Suchenden. Rechtsgrundlage unverändert § 556 Abs. 3 Satz 2 BGB.
2. **Ratgeber „prüfen lassen“**: eigener Suchtitel „Nebenkostenabrechnung prüfen lassen: Was es {JAHR} kostet“ und Beschreibung mit den Beträgen aus dem Text (Stand September 2026). Fragenliste in einen Fragenblock mit FAQPage-Markup umgewandelt, ergänzt um „Wie viel Prozent der Nebenkostenabrechnungen sind falsch?“: Antwort trennt Werbequoten von Prüfdiensten (bezogen auf geprüfte, also meist strittige Abrechnungen) von belegten Zahlen; eine unabhängige repräsentative Erhebung wurde nicht gefunden. Saisonplan Oktober bis Dezember: „prüfen lassen“ ist Schwerpunkt.
3. **Widerspruch-Artikel**: Jahr im Suchtitel („Widerspruch Nebenkostenabrechnung {JAHR}: Frist + Muster“), zwei Fragen aus „Weitere Fragen“: „Wie schreibe ich einen Widerspruch …?“ und „Was macht eine Nebenkostenabrechnung ungültig?“ (formelle Mindestangaben nach ständiger BGH-Rechtsprechung, wie im Artikel zur formell unwirksamen Abrechnung; Abgrenzung zu inhaltlichen Fehlern und Fristversäumnis).

### Reddit

Nicht erreichbar: Der eingebaute Browser sperrt reddit.com („not allowed due to safety restrictions“), die Websuche mit `site:reddit.com` lieferte keine Reddit-Treffer. Keine Spiegelseiten genutzt. Keine Reddit-Befunde in diesem Lauf.

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße; 72 Konstellationen, 0 Verletzungen; 31 Eingaben). Playwright 390 px: drei Seiten 200, Titel korrekt, neue Fragen sichtbar, kein Seitenüberlauf, keine Konsolenfehler.

### Ausrollen

Am 20.11.2026 nicht möglich: GitHub war im eingebauten Browser abgemeldet, und das Repository ist für den geplanten Task nicht freigegeben (Git-Push abgelehnt). Nach Stefans Anmeldung am 29.11.2026 über den Webeditor eingespielt (Inhalt per SHA-256 gegen den geprüften Stand abgeglichen); `main` war seit dem 20.11. unverändert.

## 29.10.2026 (zweiter Schritt) — Brief, Ergebnis, Startseite und AGB: Belegeinsicht nach § 556 Abs. 4 BGB

### Anlass

Im SEO/GEO-Lauf vom selben Tag fiel auf, dass das Einsichtsrecht seit 01.01.2025 ausdrücklich in § 556 Abs. 4 BGB steht (Satz 2: Der Vermieter darf die Belege elektronisch bereitstellen). Die Ratgeber wurden dort umgestellt; verkaufter Brief, Ergebnistexte, Startseite und AGB brauchten Stefans Freigabe. Freigabe Stefan am 29.10.2026, für die AGB ausdrücklich.

### Geändert

1. **Brief** (`src/pdf/BriefPDF.jsx`): § 259 BGB → § 556 Abs. 4 BGB in allen drei Fassungen (Einwendungen, Auskunft, Belegeinsicht). Statt „Übersendung der Originalbelege“, auf die das Gesetz keinen Anspruch gibt, bittet der Brief um Belegeinsicht „gern per E-Mail“ bzw. um elektronische Bereitstellung oder einen Termin. Die Sätze sind bewusst nicht länger als vorher: Eine erste, längere Fassung schob im Probedruck ohne Heizkosten-Angaben die Grußformel auf eine fast leere Seite (`npm run probedruck` meldete es).
2. **Ergebnistexte** (`src/lib/analyse.js`): drei Hinweise auf § 556 Abs. 4 BGB umgestellt.
3. **Startseite** (`Welcome.jsx`), **Werkzeug-Text** (`werkzeuge.js`), **FAQ** (`faq.js`), **Beispielbrief** (`beispiel.js`): § 556 Abs. 4 BGB.
4. **AGB § 2 und Leistungsbeschreibung in der Vertragsmail** (`vertrag.js`): § 556 Abs. 4 BGB; `AGB_STAND` 29.10.2026. Inhaltlich ändert sich die Leistung nicht, nur die genannte Rechtsgrundlage.

Quelle: § 556 Abs. 4 BGB (gesetze-im-internet.de, 29.10.2026), Art. 14 Nr. 5 Viertes Bürokratieentlastungsgesetz, BGBl. 2024 I Nr. 323.

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße; 72 Konstellationen, 0 Verletzungen; 31 Eingaben). `npm run probedruck`: keine Satzfehler, Brief einseitig. Zusätzlich Brief in den Fassungen „Auskunft“ und „Belegeinsicht“ gerendert: Text korrekt, keine leeren Seiten.

Ausgerollt am 29.11.2026 nach PR #15 (Konflikt nur in CHANGELOG.md, beide Einträge übernommen).

## 29.10.2026 — SEO/GEO-Lauf: Belegeinsicht nach § 556 Abs. 4 BGB, Kurzantwort Widerspruch, Tabelle nach Wohnungsgröße, Überschrift Fristen-Artikel

### Anlass (Daten vom 29.10.2026)

Search Console, letzte 28 Tage (bis 26.10.): 51 Klicks, 7.680 Impressionen, CTR 0,7 %, Ø Position 10,7 (23.10.: 36 / 5.300 / 0,7 % / 10,9; Referenz 17.10.: 31 / 3.430 / 0,9 % / 11,6). 3 Monate: 90 / 9.780 / 0,9 % / 11,7. Bericht „Generative KI“ (3 Monate): 1.570 Impressionen, davon Betriebskostenspiegel 560, Widerspruch 451, Fristen 235. Funnel-Zahlen: noch keine Monatsauswertung (erste am 01.11.2026).

| Seite | Impr. 28 T | Ø Pos. | CTR |
|---|---|---|---|
| /ratgeber/betriebskostenabrechnung-fristen-und-verjaehrung-2026 | 2.277 | 7,2 | 0,3 % |
| /ratgeber/betriebskostenspiegel-2024 | 1.459 | 16,9 | 0,8 % |
| /ratgeber/muellgebuehren-und-abfallentsorgung-als-betriebskosten-2026 | 1.187 | 7,4 | 0,5 % |
| /ratgeber/widerspruch-nebenkostenabrechnung | 1.128 | 11,3 | 0,9 % |
| /ratgeber/wasserkosten-und-kaltwasserzaehler-in-der-nebenkostenabrechnung | 460 | 8,0 | 0 % |
| /nebenkostenabrechnung-pruefen | 0 | – | – |

Kaufabsicht-Suchen weiter weit hinten: „nebenkostenabrechnung prüfen lassen“ Pos. 65, „… online prüfen lassen“ 45, „… prüfen online kostenlos“ 31, „… prüfen lassen rechtsschutzversicherung“ 47.

google.de am 29.10.2026:
- „wann kommt die nebenkostenabrechnung 2026“: KI-Übersicht zitiert nebenkostenradar.com zweimal (erste beiden Sätze); organisch Platz 3. Google zeigt als Titel aber die Überschrift („Betriebskostenabrechnung 2026: Fristen und Verjährung“), nicht den `<title>` vom 23.10.
- „betriebskostenspiegel 2026“: wir Platz 5 (vor uns nebenkostenpro.de, mieterbund.de, mein-nebenkostenrechner.de, mieterverein-bochum.de). Die KI-Übersicht zitiert für „Durchschnittskosten nach Wohnungsgröße“ nebenkostenpro.de und mein-nebenkostenrechner.de; unsere Seite hatte nur ein Rechenbeispiel für 75 m².
- „widerspruch nebenkostenabrechnung“: KI-Übersicht behauptet, der Widerspruch müsse „schriftlich und eigenhändig unterschrieben“ sein. § 556 Abs. 3 Satz 5 BGB verlangt nur, die Einwendungen „mitzuteilen“.
- „nebenkostenabrechnung prüfen“ / „… prüfen lassen“: Anzeigen von mineko.de, mietchecker.app, nebify.de, yourxpert.de, arag.de (neu gegenüber 18.10.: nebify, yourxpert, ARAG; sedicogroup nicht mehr gesehen). Wir nicht unter den ersten 9.

### Rechtslage (Primärquelle)

§ 556 BGB (gesetze-im-internet.de, abgerufen 29.10.2026) enthält einen Absatz 4: „Der Vermieter hat dem Mieter auf Verlangen Einsicht in die der Abrechnung zugrundeliegenden Belege zu gewähren. Der Vermieter ist berechtigt, die Belege elektronisch bereitzustellen.“ Eingefügt durch Art. 14 Nr. 5 des Vierten Bürokratieentlastungsgesetzes vom 23.10.2024 (BGBl. 2024 I Nr. 323); der bisherige Absatz 4 wurde Absatz 5. Inkrafttreten 01.01.2025 laut Änderungstabelle bei buzer.de und GdW-Kommentar (wohwi.online); den Wortlaut von Art. 74 (Inkrafttreten) konnte ich im BGBl.-PDF nicht auslesen (Lücke). Die Website stützte die Belegeinsicht bisher nur auf § 259 BGB und nannte im Fristenrechner „§ 556 Abs. 4 BGB“ für das Verbot abweichender Vereinbarungen (seit 2025 Abs. 5).

BGH-Pressemitteilungen 202/2026 bis 206/2026 (26.–28.10.2026): nichts zu Betriebskosten. DMB-Meldungen bis 27.10.2026: kein neuer Betriebskostenspiegel.

### Änderungen

1. **Belegeinsicht-Artikel**: Rechtsgrundlage § 556 Abs. 4 BGB mit Wortlaut, elektronische Bereitstellung (Satz 2), neuer Block „Kurz beantwortet“, vier Fragen mit FAQPage-Markup, eigener Suchtitel und Beschreibung, `aktualisiert: Oktober 2026`. § 259 BGB bleibt als frühere Herleitung erwähnt. Saisonplan Oktober bis Dezember: Belegeinsicht ist Schwerpunkt.
2. **Weitere Ratgeber-Stellen**: § 259 BGB → § 556 Abs. 4 BGB (prüfen lassen, Widerspruch-Schritte und -Brief, FAQ Widerspruch und Betriebskostenspiegel). Im Musterbrief des Widerspruchs-Artikels jetzt die Bitte um elektronische Bereitstellung statt „Kopien“. **Fristenrechner** (`Werkzeug.jsx`): § 556 Abs. 4 → Abs. 5.
3. **Widerspruch-Artikel**: Block „Kurz beantwortet“ direkt unter der Einleitung (Frist, Form ohne Schriftformzwang, Inhalt, Zahlung, Belege, verspätete Abrechnung), zitierfähig für KI-Übersichten. Begründung: zweitstärkste Seite im Bericht „Generative KI“ und falsche Formaussage in der KI-Übersicht. Google Search Central („AI features and your website“) nennt keine Sonderanforderungen; klare, belegte Aussagen im sichtbaren Text sind der normale Weg.
4. **Betriebskostenspiegel-Artikel**: Abschnitt „Nebenkosten pro m²: Durchschnitt nach Wohnungsgröße“ mit Tabelle für 40 bis 100 m² (Monat, Jahr, davon Heizung/Warmwasser), berechnet aus `BUSINESS.RICHTWERTE` (`groessenTabelle()` in `artikel.js`), zwei neue Fragen („Nebenkosten pro m² im Durchschnitt“, „Gibt es schon einen Betriebskostenspiegel für 2025?“). Die zweite Antwort nennt den Prüfstand 29.10.2026 und muss bei der nächsten DMB-Ausgabe angepasst werden.
5. **Fristen-Artikel**: Überschrift „Wann kommt die Nebenkostenabrechnung {VORJAHR}? Fristen und Verjährung“, passend zum Suchtitel. Begründung: Google ersetzt Titel teils durch die Hauptüberschrift (Google Search Central, „Influencing your title links in search results“). URL unverändert.

### Nicht geändert, braucht Stefans Freigabe

Der verkaufte Brief (`src/pdf/BriefPDF.jsx`), die Ergebnistexte (`src/lib/analyse.js`), Startseite (`Welcome.jsx`), Vertrags-/Leistungstexte (`vertrag.js`), Werkzeug-Beschreibung (`werkzeuge.js`) und `faq.js` nennen weiter § 259 BGB. Der Brief verlangt außerdem „Übersendung der Originalbelege“; einen Anspruch darauf sieht das Gesetz nicht vor, der Vermieter darf zwischen Einsicht und elektronischer Bereitstellung wählen. Vorschlag: auf § 556 Abs. 4 BGB umstellen und um elektronische Bereitstellung bitten.

### Reddit

Nicht erreichbar: Der eingebaute Browser sperrt reddit.com („not allowed due to safety restrictions“), WebFetch meldet „SITE_BLOCKED“. Die Websuche lieferte nur Spiegelseiten (reddit.sentinel-team.org), die laut Auftrag nicht genutzt werden. Keine Reddit-Befunde in diesem Lauf.

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße; 72 Brief-Konstellationen, 0 Verletzungen; 31 Eingaben). Playwright 390 px: Tabelle ohne Seitenüberlauf, neue Blöcke und Fragen sichtbar, Fristenrechner zeigt Abs. 5, keine Konsolenfehler.

## 23.10.2026 (zweiter Lauf) — IndexNow für Bing und KI-Assistenten; Korrektur zu NebenkostenPro

### Anlass

Stefan: „Alles daran setzen, dass wir sichtbarer werden, sowohl in Suchmaschinen als auch in KI. Ich möchte, dass man an uns verweist, wenn in einer KI nach einem nützlichen Tool gefragt wird.“

### Befund (23.10.2026)

- **Google KI-Modus**, Frage „Welches Online-Tool prüft meine Nebenkostenabrechnung günstig oder kostenlos?“: genannt werden NebenkostenPro, Mein-Nebenkostenrechner, die Check24-App (Quelle chip.de), nebenkosten.guru, Mineko, MieterEngel, nebenkostenrechneronline.de. Frage „Nebenkostenabrechnung mit KI prüfen lassen, welche Anbieter gibt es“: zusätzlich nebenkostenprüfen.de, mietnebenkostenchecker.de, Mister Check; Quellen u. a. ki-syndikat.de, immobilienscout24.de, anwalt.org. NebenkostenRadar wird in keiner der beiden Antworten genannt.
- **Bing**: „nebenkostenradar“ zeigt die Startseite und einen Ratgeber; „"nebenkostenradar.com"“ liefert 0 Treffer. Bing ist die Grundlage von Microsoft Copilot und den KI-Zusammenfassungen in Bing.
- **robots.txt** sperrt keine Crawler (`User-agent: * Allow: /`). Ob die Vercel-Firewall KI-Crawler blockiert, ließ sich ohne Vercel-Anmeldung nicht prüfen (Lücke).
- **Korrektur zum ersten Lauf**: Im Bericht an Stefan stand, NebenkostenPro sei ein „neuer“ Wettbewerber. Das war falsch. StartingUp berichtete bereits am 17.04.2026 über NebenkostenPro, der erste Commit von NebenkostenRadar ist vom 11.06.2026, und dieses Repository führt NebenkostenPro seit August 2026 als direkten Wettbewerber (`planung/businessplan-umsatzprognose.md`). Ein genaues Startdatum war nicht belegbar (Webarchiv nicht abrufbar).

### Was die Plattformen selbst sagen (Primärquellen)

- Google (Search Central, „AI features and your website“): keine zusätzlichen Anforderungen für AI Overviews und KI-Modus, kein besonderes Markup, keine KI-Textdateien nötig; es gelten die normalen Grundlagen (crawlbar, indexiert, Text, strukturierte Daten passend zum sichtbaren Inhalt).
- OpenAI (developers.openai.com, „Overview of OpenAI Crawlers“): Seiten, die OAI-SearchBot aussperren, erscheinen nicht in ChatGPT-Suchantworten. Bei uns nicht gesperrt.
- Bing (Webmaster Blog, Februar 2026): IndexNow, klare Überschriften, Tabellen, FAQ, Belege, Aktualität; neuer Bericht „AI Performance“ in Bing Webmaster Tools zeigt Zitate in Copilot.
- llms.txt: laut John Mueller (Google, 17.06.2025) nutzt kein KI-System die Datei. Deshalb nicht angelegt.

### Umgesetzt

1. **IndexNow**: Schlüsseldatei `public/6064b033007c4f8e55f387d9124b8290.txt` und Workflow `.github/workflows/indexnow.yml`. Nach jedem Push auf main mit Inhaltsänderungen wartet er, bis Vercel ausgeliefert hat, und meldet alle Adressen der Sitemap an api.indexnow.org (Bing, Yandex, Seznam, Naver u. a.). Google nimmt an IndexNow nicht teil. Manuell startbar über Actions → IndexNow → „Run workflow“.

### Offen, braucht Stefan

- Bing Webmaster Tools einrichten (Anmeldung mit eigenem Konto, Import aus der Search Console). Erst dann gibt es den Bericht „AI Performance“.
- Erwähnungen auf Seiten, die KI-Antworten als Quelle nutzen (Tool-Verzeichnisse, Vergleichsartikel, Gründerportale). Kandidaten stehen in `marketing/partner-kandidaten.md`.

## 23.10.2026 — SEO/GEO-Lauf: Fristen-Seite beantwortet „Wann kommt die Nebenkostenabrechnung?“, Müll-Fragen, Links auf die Prüfseite

### Anlass (Daten vom 23.10.2026)

Search Console, letzte 28 Tage (bis 21.10.): 36 Klicks, 5.300 Impressionen, CTR 0,7 %, Ø Position 10,9 (18.10.: 34 / 3.570 / 1,0 % / 11,5; Referenz 17.10.: 31 / 3.430 / 0,9 % / 11,6). Letzte 7 Tage: 11 Klicks, 2.640 Impressionen. Der Zuwachs kommt fast ganz aus zwei Seiten, die kaum Klicks bekommen:

| Seite | Impr. 28 T | Impr. 7 T | Ø Pos. | CTR |
|---|---|---|---|---|
| /ratgeber/betriebskostenabrechnung-fristen-und-verjaehrung-2026 | 1.247 | 829 | 7,5 | 0,1 % |
| /ratgeber/muellgebuehren-und-abfallentsorgung-als-betriebskosten-2026 | 813 | 689 | 7,5 | 0,6 % |
| /nebenkostenabrechnung-pruefen | 0 | 0 | – | – |

Die Fristen-Seite trägt den Titel vom 18.10. seit dem Crawl am 18.10. (URL-Prüfung); die CTR blieb bei 0,1 %. Häufigste sichtbare Suchanfrage: „wann kommt die nebenkostenabrechnung 2026“ (36 Impr., Pos. 8,1) und Varianten. Müll: „müllgebühren pro person oder qm“, „wer zahlt müllgebühren mieter oder vermieter“, „berechnung müllgebühren nebenkostenabrechnung“. Die Prüfseite ist seit 17.10. indexiert, hatte aber 0 Impressionen; die URL-Prüfung fand keine verweisende Seite. Kaufabsicht-Suchen weiter weit hinten („nebenkostenabrechnung prüfen lassen“ Pos. 65, „… online prüfen lassen“ 45, „… prüfen online kostenlos“ 31).

google.de am 23.10.2026: Für „wann kommt die nebenkostenabrechnung 2026“ steht nebenkostenpro.de auf Platz 1 (liest „2026“ als Abrechnungsjahr 2026), wir auf Platz 7. Die KI-Übersicht beantwortet beide Lesarten und zitiert nebenkostenpro.de, vermieterwelt.de, hf-hf.de, mineko.de. „Wird auch oft gesucht“: „Nebenkostenabrechnung Zahlungsfrist 14 Tage“, „… zu spät“. Die KI-Übersicht zu „nebenkostenabrechnung frist“ behauptet, der Vermieter verliere den Anspruch, wenn er die Frist „ohne eigenes Verschulden“ verpasst; das Gesetz sagt das Gegenteil (§ 556 Abs. 3 Satz 3 BGB).

### Änderungen

1. **Fristen-Artikel**: Suchtitel als Frage mit Antwort („Wann kommt die Nebenkostenabrechnung {VORJAHR}? Bis 31.12.{JAHR}“), neue Beschreibung. Neuer Block „Kurz beantwortet“ direkt unter der Einleitung (beide Lesarten, abweichender Abrechnungszeitraum, kein früherer Termin, Zugang statt Absendung, Folge der Verspätung). Neuer Abschnitt „Zugang zählt, nicht der Poststempel“. Drei neue Fragen: „Wann kommt die Nebenkostenabrechnung {JAHR}?“, „Reicht es, wenn der Vermieter die Abrechnung am 31. Dezember abschickt?“, „Wie lange habe ich Zeit, die Nachzahlung zu bezahlen?“ (keine gesetzliche 14- oder 30-Tage-Frist; Verzug nach § 286 Abs. 1 bzw. 3 BGB, wie im Widerspruchs-Artikel vom 18.10.).
   Quellen: § 556 Abs. 3 BGB (gesetze-im-internet.de, 23.10.2026); BGH, Urteil vom 21.01.2009, VIII ZR 107/08, Pressemitteilung Nr. 016/2009 (bundesgerichtshof.de, 23.10.2026): Absendung genügt nicht, kein Anscheinsbeweis für den Zugang eines einfachen Briefs, Post ist Erfüllungsgehilfin (§ 278 BGB), Zurechnung je nach Einzelfall.
2. **Müll-Artikel**: Suchtitel „Müllgebühren: pro Person oder m²? Schnitt 0,16 €/m²“, Beschreibung angepasst, Fragenblock mit vier Fragen (Verteilung nach Personen oder Fläche, wer zahlt, normaler Betrag, was umlagefähig ist). Quellen: § 556 Abs. 1, § 556a Abs. 1 und 2 BGB, § 1 Abs. 1 und § 2 Nr. 8 BetrKV (gesetze-im-internet.de, 23.10.2026), DMB-Betriebskostenspiegel (Meldung 18.12.2025, Wert schon in `business.js`).
3. **Interne Verlinkung der Prüfseite**: Jeder CTA-Block in den Ratgeber-Artikeln hat zusätzlich einen Textlink „So funktioniert die kostenlose Online-Prüfung der Nebenkostenabrechnung“ auf `/nebenkostenabrechnung-pruefen` (React und Vorab-HTML). Der Knopf „Kostenlos prüfen“ führt unverändert zu `/pruefen/wohnung`. Begründung: Google empfiehlt beschreibende Ankertexte für interne Links (Google Search Central, „Link best practices“); bisher stand die Prüfseite nur in der Werkzeug-Leiste am Artikelende.

### Rechtslage geprüft, ohne Handlungsbedarf

- BGH-Pressemitteilungen 192/2026 bis 201/2026 (13.–23.10.2026): nichts zu Betriebskosten oder Wohnraummiete.
- Neuer DMB-Betriebskostenspiegel: noch nicht erschienen (letzte Meldung 18.12.2025).

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße; 72 Brief-Konstellationen; 31 Eingaben). Titel 57 bzw. 51 Zeichen, Beschreibungen 144 bzw. 152 Zeichen, keine offenen Jahres-Platzhalter, FAQPage-Markup auf beiden Artikeln. Lokal (390 px): neue Blöcke sichtbar, Textlink führt auf die Prüfseite, keine Konsolenfehler.

## 18.10.2026 — Redesign „Vorschlag A · klar & digital“ und nur noch ein Paket (12,99 €)

### Anlass

Stefan: „die grafische Optik der Website in Frage stellen und recherchieren, was gerade optisch State of the Art ist (Symbole, Typo, Farbkombination), das Logo muss bleiben.“ Dazu: „die 9,99-Variante einstellen. Nur die Premium, keine Auswahl.“ Zwei Entwürfe (A klar & digital, B warm & redaktionell) als Vorschau gezeigt, Stefan hat A gewählt.

### Befund vorher (gemessen am Stand e5d2569)

| Punkt | Messwert |
|---|---|
| H1 mobil | „Nebenkostenabrechnung“ brach bei 360 und 390 px mitten im Wort um (Wortbreite 327 px bei 326 px Platz) |
| Schriftgrößen | Fließtext überwiegend 11–14 px, Ratgeber 14 px |
| Kontrast | 25 (Start) bzw. 43 (Artikel) Textstellen unter WCAG AA 4,5:1, v. a. `#8A7A5C` mit 4,18:1 |
| Zeilenlänge Ratgeber | bis ca. 1.200 px |
| Symbole | Emojis (📱💻📎📄✅📐 u. a.) |
| Cookie-Banner | „Akzeptieren“ farbig, „Nur notwendige“ blass (Lenkung zur Zustimmung) |

Wettbewerb (google.de „nebenkostenabrechnung prüfen“, 18.10.2026): mietchecker.app (Bricolage Grotesque/Hanken Grotesk, Fließtext 18 px, Beispielabrechnung im Hero), nebenkostenpro.de (Plus Jakarta Sans, 16 px, Symbole je Schritt), mein-nebenkostenrechner.de (Fraunces/DM Sans), conny.de (Public Sans), mineko.de (PT Sans/Open Sans 14 px). Quellen für Richtwerte: U.S. Web Design System, Typography (Fließtext ≥ 16 px, 45–90 Zeichen je Zeile, Zeilenhöhe ≥ 1,5); WCAG 2.2 (1.4.3 Kontrast 4,5:1, 1.4.11 Kontrast von Bedienelementen 3:1, 1.4.1 Farbe nicht allein); Baymard Institute zu wahrgenommener Sicherheit (visuelle Fehler kosten Vertrauen). Die „Designtrends 2026“-Artikel von Agenturen enthalten keine Daten und wurden nur als Meinung berücksichtigt. Rechtlich: Das BFSG gilt nach § 3 Abs. 3 BFSG nicht für Kleinstunternehmen, die Dienstleistungen anbieten; Barrierefreiheit hier also freiwillig.

### Umgesetzt

1. **Schrift**: Inter für die ganze Website (400/500/600/700, Zeichensatz latin), selbst gehostet über das bereits vorhandene Paket `@fontsource/inter` (Import in `src/main.jsx`, kein Google-Abruf). Poppins/Work Sans bleiben nur für das Logo und die PDFs.
2. **Farben** (`src/config/theme.js`): neutrale Töne mit leichtem Grünstich statt Beige; Text 15,9 / 8,1 / 5,7 : 1 auf Weiß; neues `inputBorder` (3,07:1) für Eingabefelder; `amber` für „auffällig“ getrennt von Rot für „nicht umlagefähig“. Grün (Logo) und Terrakotta (nur Buttons) unverändert.
3. **Größen**: alle Schriftgrößen der Webseiten angehoben (Fließtext 16–18 px, nie unter 12 px). PDFs unverändert.
4. **Symbole**: `src/components/ui/Icon.jsx` mit rund 30 Lucide-Symbolen (ISC-Lizenz, fest eingebettet, kein neues Paket) statt Emojis.
5. **Startseite** (`Welcome.jsx`): zweispaltiger Hero mit sichtbarem Beispielergebnis, Vertrauenszeile mit Prüfgrundlagen, Schritte mit Symbolen, ein Preisblock. H1-Größe hängt an der Spaltenbreite (`7.9cqi`, „Nebenkostenabrechnung“ ist in Inter 700 das 12,25-Fache der Schriftgröße breit), dazu ein weiches Trennzeichen als Rückfall. Geprüft: einzeilig bei 320, 360, 375, 390, 430 und 1.440 px.
6. **Ratgeber**: Textspalte max. 760 px, Text 18 px, „Weiterführender Artikel“ als neutrale Karte, CTA-Block mit Terrakotta-Knopf.
7. **Formulare**: Felder mit sichtbarem Rand (3:1), Fokusring, Beschriftung nicht mehr auf Feldbreite gequetscht; Fortschrittsbalken grün.
8. **Cookie-Banner**: beide Knöpfe gleich gestaltet (DSK-Orientierungshilfe Telemedien: Ablehnen darf nicht schwerer sein als Zustimmen).
9. **Nur noch ein Paket**: „Auswertung + Brief + Steuer-Bonus“ für 12,99 €. Geändert: Startseite, Ergebnisseite (keine Auswahl mehr), Kaufseite (immer Stufe `voll`, immer Payment Link „voll“), AGB § 2 und § 4 (Stand 18.10.2026), Datenschutz Abschnitt 6, FAQ, Über uns, Werkzeug-Seite, Ratgeber „prüfen lassen“, Vorab-HTML (`prerender.mjs`), JSON-LD (ein Angebot) und `seo-check.mjs`. **Bestandskäufe** der 9,99-€-Stufe funktionieren weiter (Download, Vertragsmail, Webhook-Zuordnung, Monatsauswertung), deshalb bleiben `PREIS_AUSWERTUNG` und `STRIPE_LINK_AUSWERTUNG` als „nicht mehr verkauft“ markiert stehen.
10. `body { margin: 0 }`: Vorher endeten Linien und Flächen 8 px vor dem Rand.

### Stripe

Der 9,99-€-Payment-Link ist im Stripe-Dashboard deaktiviert bzw. archiviert (Stefan, 18.10.2026, schon vor dem Mergen). Bis zum Mergen dieser Änderung lief die Auswahl „Nur Auswertung“ auf der Live-Seite deshalb ins Leere; daher zügig mergen.

## 18.10.2026 — Messen, Partnerlinks, Bewertungsbitte, Monatsauswertung

### Anlass

Stefan: Die Maßnahmen „Partner gewinnen“, „echte Bewertungen“ und „eigene Auswertungen“ sollen automatisch laufen. Dazu die Frage, ob sich das Projekt mittel- bis langfristig lohnt. Befund dabei: Die Seite misst nicht, wie viele Besucher die kostenlose Prüfung starten und wie viele davon kaufen (GA4 läuft nur mit Einwilligung, Funnel-Ereignisse gab es keine). Ohne diese Zahl lässt sich die Frage nicht beantworten. Prüftermin für die Entscheidung: 31.03.2027.

### Umgesetzt

1. **Anonyme Zähler** (`src/lib/messung.js`, `api/zaehler.js`): Tagessummen für „Partnerbesuch“, „Prüfung gestartet“, „Ergebnis angezeigt“, „Jetzt kaufen geklickt“. Kein Cookie, kein Storage, keine IP, keine Kennung; Bots grob gefiltert. Käufe kommen weiterhin aus den echten Zahlungen. Vercel-Functions: jetzt 11 von 12.
2. **Partnerlinks**: `nebenkostenradar.com/?p=<kürzel>` (auf jeder Seite). Das Kürzel wird aus der Adresszeile entfernt, im Arbeitsspeicher gehalten und beim Kauf in `nkr_reports.partner` gespeichert. Keine Provision, kein Rabatt (Ausgabengrundsatz 25.09.2026). Anleitung: `marketing/partner-kandidaten.md`.
3. **Bewertungsbitte** (`scripts/bewertung-versand.mjs`, täglich im Workflow der Rabatt-Mail): einmalig 5 bis 30 Tage nach dem Kauf, NUR mit eigener Einwilligung (zweite Checkbox auf der Kaufseite, nicht vorausgewählt). Begründung: Bewertungsbitten per E-Mail sind Werbung (BGH, 10.07.2018, VI ZR 225/17), die Rabatt-Einwilligung deckt diesen Zweck nicht ab. Bittet um ehrliche Bewertung, auch kritische, ohne Gegenleistung. Ziel: `BUSINESS.BEWERTUNG_URL` (Google-Bewertungslink aus dem Unternehmensprofil, von Stefan vorgegeben). Abmeldelink stoppt Rabatt-Mail und Bewertungsbitte.
4. **Monatsauswertung** (`scripts/monatsauswertung.mjs`, `.github/workflows/monatsauswertung.yml`, am 1. um 05:00 UTC): GitHub-Issue mit Label `auswertung`: Trichter, Kaufquoten, Käufe nach Stufe, Partner, und ab 30 bezahlten Prüfungen eine anonyme Befundstatistik (Anteil mit auffälligen Posten, häufigste Posten, Median der möglichen Rückforderung) mit Einschränkungshinweis für Pressetexte.
5. **Datenschutzerklärung**: neue Abschnitte 3b (Bewertungsbitte) und 3c (anonyme Zählung, Partnerlinks, anonyme Statistik nach Art. 6 Abs. 4 DSGVO), Stand 18.10.2026.
6. **Geplante SEO/GEO-Aufgabe** erweitert: Saisonplan, monatliche Partnersuche (5 Kandidaten mit Anschreiben-Entwurf, Stefan verschickt selbst), Pressetext-Entwurf aus der Monatsauswertung.

### Einmaliger Schritt vor dem Mergen

`supabase/2026-10-18-wachstum.sql` im Supabase-SQL-Editor ausführen (Tabelle `nkr_zaehler`, Funktion `nkr_zaehler_plus`, drei Spalten in `nkr_reports`). Ohne das Skript funktioniert der Kauf weiter (`save-report.js` speichert dann ohne die neuen Felder), aber Zähler, Partnerzuordnung und Bewertungsbitte bleiben leer.

### Geprüft

`npm run check` grün (33 Seiten 0 Verstöße, 72 Konstellationen 0 Verletzungen). SQL mit pglast geparst (8 Anweisungen). Mock-Tests: Zähler-API (Whitelist, Bereinigung, Fehler unsichtbar), save-report mit und ohne neue Spalten, Bewertungsbitte nur mit Einwilligung und nur einmal, Monatsauswertung (Vormonat über Jahreswechsel, Quoten, Partner, Mindestfallzahl). Playwright (390 px): Partnercode aus URL entfernt und nicht gespeichert, Zähler mit Code, beide Checkboxen nicht vorausgewählt, save-report erhält Partner und Einwilligungen, Datenschutz 3b/3c, keine JS-Fehler.

## 18.10.2026 — SEO/GEO-Lauf: Titel mit konkreten Zahlen, Musterbrief, Fragenblöcke, inhaltliche Korrekturen

### Anlass (Daten vom 18.10.2026)

Search Console, letzte 28 Tage (bis 16.10.): 34 Klicks, 3.570 Impressionen, CTR 1,0 %, Ø Position 11,5 (Referenz 17.10.: 31 / 3.430 / 0,9 % / 11,6). Bericht „Generative KI“: 668 Impressionen, davon Betriebskostenspiegel 322 und Widerspruch 260. Größte Hebel (viele Impressionen, Position 5–20, kaum Klicks):

| Seite | Impr. | Ø Pos. | CTR |
|---|---|---|---|
| /ratgeber/betriebskostenspiegel-2024 | 1.086 | 14,5 | 0,7 % |
| /ratgeber/widerspruch-nebenkostenabrechnung | 992 | 10,2 | 0,8 % |
| /ratgeber/betriebskostenabrechnung-fristen-und-verjaehrung-2026 | 491 | 8,0 | 0 % |
| /ratgeber/wasserkosten-und-kaltwasserzaehler-in-der-nebenkostenabrechnung | 249 | 7,4 | 0 % |

google.de am 18.10.2026: Vorne rankende Seiten (u. a. mein-nebenkostenrechner.de, conny.de, mineko.de) führen konkrete Zahlen im Titel („2,67 €/m² im Schnitt“, „12 Monate“) und bieten zum Widerspruch einen Musterbrief. Unsere Widerspruchs-Seite versprach im Titel ein „Muster“, enthielt aber keins.

### Änderungen

1. **Suchtitel und Beschreibungen** der vier Seiten oben: konkrete Frist bzw. Kernzahl im Titel („12 Monate Frist + Muster“, „bis 31.12.{JAHR}“, „2,67 €/m²“, „Schnitt 0,29 €/m²“). Zahlen aus der DMB-Meldung vom 18.12.2025 (mieterbund.de) bzw. `business.js`; Jahreszahlen über {JAHR}/{VORJAHR}. Bei einer neuen DMB-Ausgabe müssen 2,67 und 0,29 mitgezogen werden (Kommentar am jeweiligen Artikel).
2. **Musterbrief** im Widerspruchs-Artikel (neuer Block-Typ `muster`, sichtbar, mit „Text kopieren“), allgemeine Vorlage mit Platzhaltern und Hinweis „keine Rechtsberatung im Einzelfall“.
3. **Fragenblöcke** (neues Feld `faq` je Artikel) für Widerspruch, Fristen und Betriebskostenspiegel: sichtbar als „Häufige Fragen“ mit Frage-Überschriften und als FAQPage-Markup. Fragen aus „Ähnliche Fragen“ bei google.de. Hinweis: FAQ-Rich-Results zeigt Google seit 2023 nur für ausgewählte Behörden-/Gesundheitsseiten; Ziel ist die klare Frage-Antwort-Struktur für Suche und KI-Übersichten, nicht ein Rich Result. `seo-check.mjs` erlaubt FAQPage jetzt auch auf Artikeln mit `faq` und prüft, dass jede Frage sichtbar ist.
4. **Feld `aktualisiert`**: sichtbar („aktualisiert Oktober 2026“), als `dateModified` im Article-Schema und als `lastmod` in der Sitemap. Nur bei tatsächlicher inhaltlicher Überarbeitung setzen.
5. **Inhaltliche Korrekturen** (geprüft am Gesetzestext, gesetze-im-internet.de, 18.10.2026):
   - Widerspruch: „30 Tage Zahlungsfrist (§ 286 BGB)“ war ungenau. § 286 Abs. 3 BGB regelt den Verzugseintritt, gegenüber Verbrauchern nur bei ausdrücklichem Hinweis in der Rechnung; Mahnung nach Abs. 1 auch früher. Verspätete Abrechnung macht sie nicht „unwirksam“, sondern schließt die Nachforderung aus (§ 556 Abs. 3 Satz 3); formelle Fehler separat. „Mündlich gilt rechtlich nicht“ war falsch: § 556 Abs. 3 Satz 5 verlangt nur, die Einwendungen „mitzuteilen“; Schriftform ist eine Beweisfrage. „Nur Einschreiben mit Rückschein ist beweisbar“ entschärft.
   - Wasserkosten: „Bei abgelaufener Eichfrist dürfen Sie kürzen“ war falsch. Laut BGH, Urteil vom 17.11.2010, VIII ZR 112/10 (Kommentierung vhw.de) darf der Vermieter die Werte verwenden, muss aber ihre Richtigkeit beweisen. Unbelegte Orientierungswerte (125 l/Tag, 2,20 €/m³) durch den DMB-Wert ersetzt. Wechsel des Verteilerschlüssels jetzt nach § 556a Abs. 2 BGB beschrieben.
   - Betriebskostenspiegel: Antwort „Muss ich zahlen?“ um das Zurückbehaltungsrecht bei verweigerter Belegeinsicht ergänzt (§ 273 BGB, VIII ZR 78/05, bereits in anderen Artikeln verifiziert).
6. **Nachtrag (zweiter Lauf am selben Tag):** Müllgebühren-Artikel (3 Monate 246 Impressionen, Ø Position 8,0) bekommt eigenen Suchtitel und Beschreibung mit DMB-Wert 0,16 €/m² und Monat, den Vergleichswert im Abschnitt „normaler Betrag“ (vorher ohne Zahl) und eine korrigierte Aussage zum Verteilerschlüssel: „Das Gesetz schreibt keinen festen Maßstab vor“ war falsch, ohne Vereinbarung gilt die Wohnfläche, bei erfasster Verursachung ein verursachungsgerechter Maßstab (§ 556a Abs. 1 BGB).

### Rechtslage geprüft, ohne Handlungsbedarf in diesem Lauf

- BGH 20.05.2026, VIII ZR 6/24 (Wirtschaftlichkeitsgebot ohne Vergleichsangebote) und VIII ZR 46/25, 47/25 (Wärmelieferung bei Umstellung von Einzelöfen, PM 090/2026 bundesgerichtshof.de): bereits im Artikel „BGH-Urteile 2026“ enthalten.
- Gebäudemodernisierungsgesetz (Bundestag 10.07.2026, laut haufe.de verkündet 28.07.2026, BGBl. I 2026 Nr. 226): neue §§ 5a, 5b CO2KostAufG zur hälftigen Teilung von CO2-Preis und Netzentgelten bei neu eingebauten Gas-/Ölheizungen. Noch nicht auf der Seite. Vor einem Artikel den Gesetzestext im BGBl. prüfen (Lücke: Inkrafttreten der Kostenteilung nicht primär belegt).

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße; PDF 72 Konstellationen; Eingaben 31). Playwright 390 px: Fragen und Musterbrief sichtbar, Kopier-Button vorhanden, keine Konsolenfehler.

## 17.10.2026 — PDF aus Stefans Testkauf korrigiert, Jahreszahlen wandern automatisch mit

### PDF (Befunde aus dem echten Testkauf)

1. **Text lief in die Fußzeile (Seite 1).** Unterer Seitenrand war 28 pt, die Fußzeile steht absolut bei 24 pt und ist rund 16 pt hoch. Jetzt 62 pt (Bericht), 58 pt (Brief), 70 pt (Steuerseite, zweizeilige Fußzeile). Begründungskästen werden nicht mehr über den Seitenumbruch zerrissen (`wrap={false}`).
2. **Fast leere fünfte Seite.** Die Datumszeile am Ende der Steuerseite rutschte allein auf eine neue Seite. Datum steht jetzt im Untertitel oben, Abstände leicht verdichtet, Überschrift und Kasten „Ein Punkt, den du vorher prüfen solltest“ bleiben zusammen.
3. **Bericht und Brief passten nicht zusammen.** Kopfzahl „456,87 € möglicherweise zu viel“ enthielt Grundsteuer (+43 %) und Müllbeseitigung (+53 %), der Brief nannte nur die Versicherungen (300,88 €). Positionen 41 bis 80 % über Richtwert stehen jetzt im Brief als „Über dem DMB-Durchschnitt, bitte um Belegeinsicht“ (§ 259 BGB), nicht als förmliche Einwendung.
4. **„davon“-Zeilen zeigten „Unauffällig“,** obwohl die Summe darüber „Stark erhöht“ war (Versicherungen). Jetzt „in Summe“ (PDF) bzw. „in Summe geprüft“ (Ergebnisseite).
5. **Brief:** Gruß und Name bleiben zusammen; bei sehr vielen Befunden darf der Brief zweiseitig werden, aber die zweite Seite besteht nie nur aus Gruß und Name.

`scripts/pdf-probedruck.mjs` prüft jetzt zusätzlich einen zweiten Fall (ohne Heizkosten-Angaben, wie der Testkauf), Text im Fußbereich und fast leere Seiten. Vorher: 4 Befunde, jetzt 0. `npm run check` (72 Brief-Konstellationen) grün.

### Jahreszahlen

Stefans Vorgabe: Zum Jahreswechsel muss alles automatisch auf das neue Jahr gehen. Neue Datei `src/lib/jahr.js` mit den Platzhaltern `{JAHR}`, `{VORJAHR}` (= das Abrechnungsjahr, um das es gerade geht) und `{FOLGEJAHR}`. Umgestellt: Titel der Werkzeug-Seiten („… (2026)“), Fristen-Texte und FAQ im Fristenrechner und auf der Prüfen-Seite, Snippets der Artikel „Fristen“ und „Betriebskostenspiegel“, Menüpunkt „Alle Fristen 2026“. Gesetzliche Stichtage (z. B. Kabelanschluss 01.07.2024, Nachrüstfrist 31.12.2026) bleiben bewusst fest; der Abschnitt „Ab 2027 wird es strenger“ schaltet 2027 automatisch auf „Seit 2027 gilt es …“ um. Mit simuliertem Datum 02.01.2027 geprüft. Der Jahreswechsel-Workflow (Neubau am 2. Januar) listet jetzt auch die Werkzeug-Seiten zur Neuindexierung.

Bewusst NICHT geändert: Jahreszahlen in Adressen (URLs) wie `/ratgeber/betriebskostenspiegel-2024`. Eine neue Adresse würde die bisherigen Rankings kosten.

## 17.10.2026 — Compliance: Vertragsbestätigung, Widerrufsbutton, AGB-Haftung, Datenschutz-Lücken

### Anlass

Compliance-Check auf Stefans Auftrag (17.10.2026), anhand des Codes und der Live-Seite. Stand: noch keine echten Verkäufe, deshalb jetzt beheben, bevor der erste Kauf kommt.

### Befunde und Korrekturen

1. **Vertragsbestätigung fehlte (hoch).** Bei digitalen Inhalten erlischt das Widerrufsrecht nur, wenn der Kunde zugestimmt hat, sein Wissen um den Verlust bestätigt hat UND eine Vertragsbestätigung mit dieser Zustimmung auf einem dauerhaften Datenträger bekommen hat (§ 356 Abs. 5 Nr. 3 i. V. m. § 312f Abs. 3 BGB). Die Kaufmail enthielt nur „Dein Prüfbericht ist fertig“ und das PDF. Folge: 14 Tage Widerrufsrecht trotz geliefertem Bericht, außerdem abmahnfähig (auch § 312f Abs. 2: Vertragsinhalt inkl. AGB). **Jetzt:** `api/webhook.js` schickt nach jeder bezahlten Bestellung genau einmal eine Vertragsbestätigung (Anbieter, Leistung, bezahlter Betrag, Zeitpunkt, Bestellnummer, Bestätigung der Zustimmung, vollständige AGB). Text in `src/lib/vertragsmail.js`. Einmaligkeit über `nkr_purchases` (Upsert mit `ignore-duplicates`, Stripe-Wiederholungen lösen keine zweite Mail aus). Fehlt `widerruf_ok`, nennt die Mail das volle Widerrufsrecht statt etwas zu bestätigen, das nicht belegt ist.
2. **Widerrufsbutton fehlte (hoch).** Seit 19.06.2026 müssen Online-Verträge über eine elektronische Widerrufsfunktion widerrufen werden können (§ 356a BGB). **Jetzt:** Link „Vertrag widerrufen“ in der Fußzeile jeder Seite → `/widerruf` (`src/pages/Widerruf.jsx`) mit Name, Bestellung, E-Mail und Schaltfläche „Widerruf bestätigen“; `api/contact.js` (Typ `widerruf`, keine neue Function wegen Hobby-Limit 12) schickt die Erklärung an support@ und sofort eine Eingangsbestätigung mit Inhalt, Datum und Uhrzeit an den Kunden.
3. **Haftungsausschluss in den AGB unwirksam (mittel).** „Eine Haftung für rechtliche Richtigkeit oder Vollständigkeit … wird ausgeschlossen“ ist gegenüber Verbrauchern nach § 309 Nr. 7 BGB unwirksam und abmahnfähig. **Jetzt:** übliche Klausel (unbeschränkt bei Vorsatz, grober Fahrlässigkeit, Leben/Körper/Gesundheit, ProdHaftG; bei leichter Fahrlässigkeit nur Kardinalpflichten, begrenzt auf den vorhersehbaren Schaden) plus Hinweis auf die gesetzliche Gewährleistung für digitale Produkte (§§ 327 ff. BGB).
4. **Weitere AGB-Punkte.** Leistungsbeschreibung präzisiert (ein Brief, Inhalt je nach Ergebnis; automatisierte Prüfung, keine Rechtsberatung). § 3 ergänzt um Korrektur von Eingabefehlern und Speicherung des Vertragstexts (Art. 246c EGBGB; die Überschrift versprach das, der Inhalt fehlte). Rechtswahl mit Vorbehalt zugunsten von Verbrauchern aus anderen Staaten (Art. 6 Abs. 2 Rom-I-VO). Gerichtsstand-Satz gestrichen (gegenüber Verbrauchern ohnehin unwirksam). AGB-Text liegt jetzt an EINER Stelle (`src/config/vertrag.js`) für Webseite und Vertragsbestätigung.
5. **Datenschutzerklärung (mittel).** (a) „Später fortsetzen“ speichert seit 30.08.2026 Zwischenstände in `nkr_drafts` (30 Tage) und war nicht beschrieben → neuer Abschnitt 2b. (b) Angaben werden schon beim Klick auf „Jetzt kaufen“ gespeichert, nicht erst beim Kauf; bei Kaufabbruch blieben sie 365 Tage → Text korrigiert und `scripts/datenloeschung.mjs` löscht unbezahlte Zeilen jetzt nach 30 Tagen. (c) Vertragsbestätigung und Widerrufsfunktion ergänzt (Art. 6 Abs. 1 lit. c DSGVO). (d) Hinweis auf das Widerspruchsrecht nach Art. 21 DSGVO (muss gesondert erfolgen). (e) Serverstandort Supabase Frankfurt genannt.
6. **Kleinigkeiten im Kaufablauf (`Result.jsx`).** „§ 18 VRRL“ war falsch zitiert (die Richtlinie hat Artikel, und die Ausnahme steht in Art. 16 lit. m) → gestrichen. „Mit dem Kauf akzeptierst du unsere AGB und Datenschutzerklärung“ → „Es gelten unsere AGB · Infos zum Datenschutz“ (eine Datenschutzerklärung ist eine Information, keine Vertragsbedingung).

7. **Anthropic-Speicherdauer (Datenschutzerklärung 2a).** Dort stand, Anthropic speichere hochgeladene Abrechnungsfotos nicht über die Anfrage hinaus. Laut Anthropic (privacy.claude.com, abgerufen 17.10.2026) werden API-Ein- und -Ausgaben standardmäßig bis zu 30 Tage aufbewahrt, länger nur zur Durchsetzung der Nutzungsrichtlinien oder aus gesetzlichen Gründen. Text korrigiert.
8. **KI-Hinweis in den Ratgeber-Artikeln.** Die Artikel entstehen per KI und werden nicht redaktionell gegengelesen (Stefans Angabe). Art. 50 Abs. 4 KI-VO (seit 02.08.2026) verlangt für KI-erzeugte Texte zur Information der Öffentlichkeit eine Offenlegung, außer bei menschlicher Prüfung und redaktioneller Verantwortung. Jetzt steht unter jeder Artikelüberschrift „Mit Unterstützung künstlicher Intelligenz erstellt. Kein Ersatz für eine Rechtsberatung.“ (`Artikel.jsx`, `prerender.mjs`).
9. **Widerrufsbutton gegen den Gesetzestext geprüft** (§ 356a BGB, gesetze-im-internet.de, 17.10.2026): Beschriftungen „Vertrag widerrufen“ und „Widerruf bestätigen“, Angaben Name, Vertrag, elektronischer Weg für die Bestätigung, Eingangsbestätigung mit Inhalt, Datum und Uhrzeit auf dauerhaftem Datenträger. Alles erfüllt.

### Offen, nicht im Code lösbar

**Vercel-Tarif.** Laut Vercel Fair Use Guidelines (abgerufen 17.10.2026) ist der Hobby-Tarif auf „non-commercial personal use only“ beschränkt; jede Seite, die Zahlungen abwickelt, gilt als kommerziell. NebenkostenRadar läuft auf Hobby und verkauft Berichte über Stripe. Entweder auf Pro wechseln oder zu einem Anbieter ziehen, dessen kostenloser Tarif kommerzielle Nutzung erlaubt. Entscheidung bei Stefan.

### Geprüft

`npm run check` grün. Mock-Tests (`fetch` nachgebaut) für Vertragsbestätigung, Einmaligkeit bei Stripe-Wiederholung, Stufe/Preis mit Gutschein, fehlende Zustimmung, Mailfehler, Widerruf (zwei Mails, Validierung, Maskierung, Fehlerfall), Kontaktformular unverändert, Löschung nur unbezahlter Berichte. Playwright (390 px): Fußzeilen-Link, Widerrufsformular inkl. Validierung und Erfolgsmeldung, AGB und Datenschutz neu, keine JS-Fehler.

### Nach dem Deploy

Testkauf mit NKR20: Es müssen jetzt ZWEI Mails ankommen, die Vertragsbestätigung (mit AGB) und die Mail mit dem PDF. Einmal das Widerrufsformular mit eigener Adresse ausprobieren.

## 17.10.2026 — Startseite entschlackt, Menü mit Untermenüs

Von Stefan am 17.10.2026 nach Ansicht der Vorschau freigegeben (Pull Request #4).

- **Menü mit Untermenüs** (`Nav.jsx`): „Prüfen ▾“ (die drei Werkzeuge), „Ratgeber ▾“ (Alle Artikel + fünf meistgesuchte Themen laut Search Console), FAQ, Über uns. Mobil als gegliederte Liste. Alle Links stehen als echtes `<a href>` immer im DOM (nur eingeklappt) — übliches Menü, kein versteckter Text.
- **Startseite** (`Welcome.jsx`): H1-Zeile 2 „kostenlos online prüfen“ statt „in 3 Schritten prüfen“ (Suchbegriffe sichtbar im Text). Block „Mehr erfahren“ entfällt (steht jetzt im Menü). Beispielergebnis eingeklappt. Preisblock beschreibt den Brief der 12,99-€-Stufe konkret: ein Brief, je nach Ergebnis Widerspruch oder Aufforderung zur Belegeinsicht nach § 259 BGB. **Korrektur im Compliance-Check (17.10.2026):** Ein früherer Entwurf und die bereits live geschaltete Seite `/nebenkostenabrechnung-pruefen` sprachen von „zwei fertigen Schreiben“. Laut `src/pdf/BriefPDF.jsx` enthält das PDF aber genau einen Brief, dessen Modus vom Ergebnis abhängt. Die Aussage wäre irreführende Werbung (§ 5 UWG) gewesen und ist überall korrigiert (`Welcome.jsx`, `werkzeuge.js`, `prerender.mjs`). Badge ohne doppeltes „Für Mieter“. Vorgerenderter Text in `prerender.mjs` angeglichen.
- **Versteckter Text (weiße Schrift auf weißem Grund) bewusst NICHT umgesetzt:** Verstößt gegen Googles Spam-Richtlinien („Hidden text“) und kann zu einer manuellen Maßnahme bis zur Entfernung aus dem Index führen. Siehe auch den Kommentar zu `.vorab` in `index.html`.

## 17.10.2026 — Suchergebnis-Snippets: neue Titel und Beschreibungen für 17 Artikel

### Anlass

Search Console (28 Tage bis 14.10.2026): Klickrate 0,9 %. Mehrere Artikel standen auf Position 7 bis 9 und bekamen keinen Klick (Heizkosten-Fehler 86 Impressionen/Position 7,8; Hausmeister Position 7,0; Aufzug 8,6). Die beiden stärksten Seiten (Widerspruch 995, Betriebskostenspiegel 1.053 Impressionen) hatten nur 8 bzw. 7 Klicks. 15 von 27 Beschreibungen waren länger als 160 Zeichen und wurden in der Suche abgeschnitten.

### Änderungen

- Zwei neue, optionale Felder je Artikel in `src/artikel.js`: `seoTitel` (ersetzt den kompletten `<title>`, ohne Markenzusatz, max. 60 Zeichen) und `metaBeschreibung` (max. 155 Zeichen). `artikelTitel()`/`artikelBeschreibung()` in `seo.js` nutzen sie, sonst greift die bisherige Logik.
- Leitlinie „seriöse Neugier“ (Stefan, 17.10.2026): Zahl, Frage oder konkreter Nutzen im Titel, aber nur, was der Artikel einlöst. Beispiel: „Heizkostenabrechnung: 6 Fehler, die Mieter Geld kosten“ (der Artikel hat genau sechs Fehler-Abschnitte). Die frühere Beschreibung „Nach Schätzung des Deutschen Mieterbunds enthält ein erheblicher Teil …“ ist ersetzt (unbelegte Schätzung).
- Betriebskostenspiegel: URL bleibt (`…-2024`, hat Rankings), Titel jetzt „Betriebskostenspiegel 2026: alle DMB-Werte je Kostenart“, die Beschreibung nennt ausdrücklich das Abrechnungsjahr 2024. Bewusst keine zweite Seite „…-2026“ (doppelter Inhalt).
- Jeder Artikel verlinkt am Ende die drei kostenlosen Werkzeuge (React und vorgerendert).

### Geprüft

`npm run check` grün. Alle neuen Titel ≤ 60 Zeichen (auch nach HTML-Maskierung, deshalb „Frist, Muster, Anleitung“ statt „&“), alle Beschreibungen ≤ 155 Zeichen.

### Nachkontrolle

In 4 Wochen in der Search Console Klickrate je Seite mit dem Stand vom 14.10.2026 vergleichen.

## 17.10.2026 — Drei kostenlose Werkzeug-Seiten: Prüfen, Fristenrechner, Heizkosten-Kürzungs-Check

### Anlass

Marktrecherche vom 17.10.2026 mit echten Google-Suchen (google.de, nicht personalisiert): Bei „Nebenkostenabrechnung prüfen kostenlos“ und „… online prüfen“ stehen NebenkostenPro und mein-nebenkostenrechner auf Platz 1 und 2, jeweils mit einer eigenen Werkzeug-Seite, deren Adresse und Überschrift den Suchbegriff enthalten. NebenkostenRadar kam laut Search Console in 28 Tagen bei allen Suchanfragen mit „prüf“ auf 4 Impressionen (Ø Position 52,5). Fristenrechner sind außerdem verlinkenswert (Mineko-Rechner wird von web.de zitiert); einen eigenen Check zu den 3-Prozent-Kürzungsrechten hatte keiner der geprüften Wettbewerber.

### Neu

- `/nebenkostenabrechnung-pruefen`: Einstiegsseite mit den 7 Fehlern, die die Prüfung tatsächlich automatisch erkennt (abgeglichen mit `src/lib/analyse.js`), Ablauf, Preisen, Grenzen und FAQ.
- `/fristenrechner-nebenkostenabrechnung`: Rechner für Abrechnungsfrist (§ 556 Abs. 3 S. 2/3 BGB) und Einwendungsfrist (S. 5). Gibt bei der Einwendungsfrist bewusst das früheste vertretbare Ende an (Zugang + 12 Monate nach §§ 187, 188 BGB) — die sichere Seite für Mieter. Bei Zeitraumende mitten im Monat Hinweis auf die Lesart.
- `/heizkosten-kuerzen-3-prozent`: Fragen-Check zu 15 % (§ 12 Abs. 1 S. 1 HeizkostenV), 3 % fehlender Vorjahresvergleich (§ 6a, § 12 Abs. 1 S. 3), 3 % fehlende Fernablesbarkeit (§ 5 Abs. 2/3, § 12 Abs. 1 S. 2 — für Jahre vor 2027 nur bei Einbau nach dem 01.12.2021, gleiche Linie wie `HKV_NACHRUEST_FRIST` in analyse.js) und 3 % fehlende CO₂-Aufteilung (§ 7 Abs. 3/4 CO2KostAufG, ab Abrechnungsjahr 2023). 15 % und 3 % Vorjahresvergleich werden nicht kombiniert (gleiche Linie wie analyse.js).
- Beide Rechner laufen nur im Browser, ohne Serveranfrage und ohne Speicherung.
- Inhalte an einer Stelle: `src/config/werkzeuge.js` speist React-Seite (`src/pages/Werkzeug.jsx`), Vorrendern und FAQPage-Markup. Titel/Beschreibung über `seo.js`, Routen in `routen.js`, Sitemap (jetzt 30 URLs), Rewrites als Sicherheitsnetz in `vercel.json`.
- Fußzeile hat eine zweite Zeile „Kostenlos: …“ mit den drei Werkzeugen (interne Verlinkung von jeder Seite aus).
- `scripts/seo-check.mjs`: FAQPage-Markup ist jetzt auch auf den Werkzeug-Seiten erlaubt, aber nur, wenn jede Frage aus dem Markup auch im sichtbaren Text steht.

### Gesetzestexte geprüft am 17.10.2026

§ 556 Abs. 3 BGB; § 5 Abs. 2 und 3, § 12 Abs. 1 HeizkostenV (gesetze.legal); § 7 Abs. 3 und 4 CO2KostAufG (gesetze.legal).

### Geprüft

`npm run check` grün (33 Seiten, 0 Verstöße). Playwright bei 390 px Breite: alle drei Seiten Status 200 mit eigenem Titel; Fristenrechner liefert für Zeitraumende 31.12.2025 und Zugang 05.01.2027 „zu spät“, für Zugang 15.11.2026 „rechtzeitig“ und Widerspruch bis 15.11.2027, für Zeitraumende 30.06.2025 die Frist 30.06.2026; Kürzungs-Check rechnet 3 % von 1.170,00 € = 35,10 €. Keine JavaScript-Fehler.

## 17.10.2026 — Technisches SEO und Datenschutz: echte Links, echte 404, www-Weiterleitung, Cookie-Widerruf

### Anlass

Technischer Gesamttest vom 17.10.2026 und Search-Console-Check (in den Seitenberichten tauchten `https://www.nebenkostenradar.com/login`, `http://nebenkostenradar.com/` und eine Tippfehler-URL `…-as-betriebskosten-2026` auf).

### Änderungen

1. **www → ohne www (308).** `vercel.json` leitet jede Anfrage an `www.nebenkostenradar.com` dauerhaft auf `https://nebenkostenradar.com/…` um. Vorher lieferte www dieselben Seiten mit Status 200 aus: doppelte Inhalte, verteilte Signale.
2. **Echte 404 statt Soft-404.** Rewrite `/ratgeber/(.*)` entfernt (alle Artikel liegen vorgerendert als statische Datei vor). Neue `dist/404.html` aus `scripts/prerender.mjs` (noindex, ohne React, mit Links zu Startseite/Ratgeber/beliebten Artikeln). Innerhalb der App setzt `App.jsx` bei unbekanntem Artikel `noindex`. Die Rewrites der festen Seiten (/ratgeber, /faq, …) bleiben als Sicherheitsnetz stehen.
3. **Prerender-Fehler bricht jetzt den Build ab** (`process.exit(1)`). Ohne Artikel-Rewrite wären bei einem stillen Prerender-Fehler alle Artikel 404; ein abgebrochener Build lässt dagegen die letzte funktionierende Version online.
4. **Echte Links (`<a href>`) statt Buttons/`div onClick`.** Neue Komponente `src/components/ui/Verweis.jsx` (normaler Klick ohne Neuladen, Strg/Cmd-Klick öffnet neuen Tab). Umgestellt: Menü inkl. Logo und „Kostenlos prüfen“, Fußzeile, Ratgeber-Karten, „← Startseite/Ratgeber“, Querverweise und „Weitere Artikel“ im Artikel. Gemessen im gerenderten DOM: Ratgeber-Übersicht 0 → 34 Links, Artikel 0 → 37. Routen-Tabelle dafür aus `App.jsx` nach `src/config/routen.js` verschoben.
5. **Article-Schema in den `<head>`.** Stand bisher in `#root` und wurde von React beim Start gelöscht. Zusätzlich absolute Bild-URL, `datePublished/dateModified`, `author/publisher` als Verweis auf die Organization, `mainEntityOfPage`, `inLanguage`.
6. **Sicherheits-Header für alle Seiten:** `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, minimale CSP (`frame-ancestors 'none'; base-uri 'self'; object-src 'none'`). Bewusst keine strenge `script-src`-CSP: Die Seite nutzt Inline-Skripte (Consent-Default) und Inline-Styles; eine falsch gesetzte CSP würde die Seite still lahmlegen. `/assets/*` (Dateinamen mit Hash) jetzt ein Jahr im Browser-Cache.
7. **Cookie-Widerruf (Art. 7 Abs. 3 DSGVO).** Neuer Link „Cookie-Einstellungen“ in der Fußzeile öffnet den Banner erneut; „Nur notwendige“ setzt Consent auf `denied`, schaltet GA4 per `ga-disable-…` ab und löscht die `_ga`-Cookies. „Mehr erfahren“ im Banner zeigte auf `#datenschutz` (ohne Wirkung), jetzt `/datenschutz`. Fußzeile jetzt auch auf Impressum, AGB, Datenschutz. Datenschutzerklärung Abschnitt 4 um den Widerrufsweg ergänzt.
8. **Rechtstexte:** Impressum „§ 55 Abs. 2 RStV“ → „§ 18 Abs. 2 MStV“ (RStV seit 2020 abgelöst). AGB „Stand“ und Datenschutz „gilt ab“ zeigten immer das heutige Datum; jetzt feste Daten (AGB 13.09.2026 = letzte inhaltliche Änderung laut Git, Datenschutz 17.10.2026 wegen der Ergänzung oben).

### Geprüft

`npm run check` grün (30 Seiten SEO-Check, 0 Verstöße). Playwright gegen einen lokalen Server, der die `vercel.json`-Regeln nachbildet: Startseite, Ratgeber, Artikel, FAQ, Über uns, Impressum mit Status 200, Links im gerenderten DOM vorhanden, Article-Schema nach dem React-Start noch im Head; `/ratgeber/gibt-es-nicht` → 404 mit noindex; Klick auf eine Ratgeber-Karte navigiert ohne Neuladen; Cookie-Widerruf löscht `_ga`-Cookies.

### Nach dem Deploy live prüfen

`https://www.nebenkostenradar.com/faq` muss auf `https://nebenkostenradar.com/faq` umleiten; `/ratgeber/gibt-es-nicht` muss 404 liefern.

## 17.10.2026 — Sicherheit: Mailversand, Stufe, Kundenkonto und Webhook abgesichert

### Anlass

Technischer Gesamttest vom 17.10.2026 (Code gelesen, nichts ausgelöst). Vier Lücken, die alle denselben Kern hatten: Der Server hat Angaben aus dem Browser geglaubt, die er selbst hätte prüfen können.

### Befunde und Korrekturen

1. **`api/send-email.js` war ein offenes Mail-Relay (kritisch).** Empfänger, PDF-Anhang, Vorname und Stufe kamen ungeprüft aus dem Request. Per curl hätte jeder über `noreply@nebenkostenradar.com` beliebige PDFs an beliebige Adressen schicken können (Phishing unter unserem Namen, Sperre des Resend-Kontos, Domain auf Spam-Listen). **Jetzt:** Zahlung wird in der Funktion selbst bei Stripe geprüft, Empfänger/Stufe/Vorname kommen nur aus `nkr_reports`, Anhang muss mit `%PDF` beginnen und ist größenbegrenzt, Dateiname wird bereinigt. Download.jsx schickt nur noch `{ stripeSession, pdfBase64, pdfFilename }`.
2. **Kundenkonto zeigte unbezahlte Berichte (hoch).** Die Zeile in `nkr_reports` entsteht VOR der Zahlung. Wer den Stripe-Checkout abbrach und sich dann per Magic-Link anmeldete, konnte das volle PDF samt Musterbrief kostenlos laden. **Jetzt:** `api/my-reports.js` liefert nur Berichte mit protokolliertem Kauf in `nkr_purchases` (vom signaturgeprüften Webhook geschrieben).
3. **Stufe aus dem Browser (mittel).** "voll" ließ sich speichern und dann über den 9,99-€-Link bezahlen. **Jetzt:** `get-report.js`, `send-email.js` und `webhook.js` leiten die Stufe aus `amount_subtotal` der Stripe-Session ab (Betrag vor Gutschein, Grenze 11,49 €). Der Webhook korrigiert die Stufe zusätzlich in `nkr_reports`, damit auch das Kundenkonto stimmt. **Bei Preisänderungen `STUFE_VOLL_AB_CENT` in allen drei Dateien anpassen.**
4. **Webhook "fail-open" (mittel).** Ohne `STRIPE_WEBHOOK_SECRET` wurde jede Anfrage ungeprüft verarbeitet, kein Replay-Schutz. **Jetzt:** ohne Secret 500, Zeitstempel max. 5 Minuten, zeitkonstanter Vergleich, mehrere `v1`-Signaturen. Vorab live geprüft: Das Secret ist gesetzt (falsche Signatur → 400).
5. Nebenbei: `save-report.js` (PATCH) kann die gespeicherte E-Mail-Adresse nicht mehr ändern; `get-report.js` und `my-reports.js` geben keine internen Fehlertexte mehr nach außen; Stripe-Session-ID wird URL-kodiert.

### Geprüft

`npm run check` grün. Zusätzlich ein lokaler Test mit nachgebautem `fetch` (Stripe/Supabase/Resend) für 19 Fälle: falsches Session-Format, kein PDF, unbekannte/unbezahlte Session, Empfänger aus DB statt Request, Stufen-Herabstufung bei 9,99 €, "voll" mit NKR20-Gutschein bleibt "voll", Doppelversand, nur bezahlte Berichte im Konto, Webhook mit gültiger/falscher/alter Signatur und ohne Secret. Alle bestanden.

### Nicht testbar ohne echte Zahlung

Ob die Kundenmail nach einem echten Kauf ankommt. Nach dem Deploy einmal mit NKR20 testkaufen (wie am 25.09.2026).

## 30.09.2026 — GEO: Organization-Schema ergänzt, Ratgeber-Audit ohne Befund

### Anlass

ChatGPT hat NebenkostenRadar bei einem Testkauf-Query korrekt genannt (Name, Preise, Funktionen), mit einem selbst angehängten `?utm_source=chatgpt.com`. Kein Beleg für echten Nutzer-Traffic, aber Anlass zu prüfen, was sich für generative Suchsysteme (ChatGPT, Google AI Overviews, Perplexity) gezielt verbessern lässt, zusätzlich zu klassischem SEO.

### Audit vor der Umsetzung, zwei Befunde

1. **`index.html` enthielt nur ein WebApplication-Schema mit zwei Offers, keine Organization-Entität.** Bestätigt durch Auszählen der `@type`-Vorkommen vor der Änderung.
2. **Alle 23 Ratgeber-Artikel in `src/artikel.js` beginnen bereits mit einem `typ: "intro"`-Block**, einem direkten, 2-4 Sätze langen Antwort-Absatz auf die vermutete Suchfrage. Das ist geprüft, nicht angenommen: für jeden Artikel wurde die erste `inhalt`-Zeile ausgelesen. Die ursprünglich vermutete Lücke ("Direktantwort-Absatz ergänzen") bestand nicht — hier ist keine weitere Arbeit nötig.

### Was geändert wurde

- Neuer, separater `Organization`-JSON-LD-Block in `index.html` (`@id: https://nebenkostenradar.com/#organisation`): Name, URL, Logo (`logo-email.png`), E-Mail, Gründer, Postadresse — wortgleich mit Impressum.jsx und AGB.jsx, bewusst keine abweichenden Angaben.
- Das bestehende `WebApplication`-Schema um `description`, `operatingSystem` und `inLanguage` ergänzt und per `provider`-Referenz mit der neuen Organization verknüpft.
- Bewusst **kein** `Product`-Schema zusätzlich zu `WebApplication` angelegt: beide gleichzeitig für dasselbe Angebot gilt als Duplizierung derselben Entität und wurde vermieden.
- Bewusst **keine** `aggregateRating` ergänzt: Es gibt noch keine echten, vorzeigbaren Bewertungen (Trustpilot-Profil steht laut Plan erst in Woche 9-11 an). Erfundene oder verfrühte Bewertungsdaten in Schema.org verstoßen gegen Googles Richtlinien und wären unbelegt.

### Offener Punkt

`logo-email.png` ist 96×96 Pixel. Google empfiehlt für das `logo`-Feld mindestens 112×112. Funktioniert, ist aber unterhalb der Empfehlung — bei Gelegenheit ein größeres quadratisches Logo nachreichen.

### Geprüft

Beide JSON-LD-Blöcke nach der Änderung mit `json.loads()` auf syntaktische Gültigkeit geprüft, Commit direkt über die GitHub-Weboberfläche.

## 25.09.2026 — Zielseite „Nebenkostenabrechnung prüfen lassen" und Grundsatz zu Ausgaben

### Grundsatzentscheidung von Stefan

**Wachstum ausschließlich organisch.** Geld wird nur noch ausgegeben, wenn unterm Strich mindestens 50 % Marge bleiben. Damit sind Google Ads und bezahlte Affiliate-Netzwerke beim heutigen Preis ausgeschlossen (Rechnung in `planung/q4-sichtbarkeit.md`, Abschnitt 1). Ein eigenes Partnerprogramm über Stripe-Codes wurde besprochen und vorerst nicht verfolgt.

### Warum diese Seite

„Nebenkostenabrechnung prüfen lassen" ist die Suchanfrage mit der klarsten Kaufabsicht. Die Startseite stand dafür laut Search Console auf Position 87 (Zeitraum 24.06. bis 23.09.2026). Für das bloße Wort „Nebenkostenabrechnung" tauchte die Seite in drei Monaten kein einziges Mal auf. Am 25.09.2026 geprüft: Alle Treffer auf Seite 1 haben eine eigene, ausführliche Seite zu genau dieser Frage. NebenkostenRadar hatte keine.

### Was neu ist

- Neuer Artikel `/ratgeber/nebenkostenabrechnung-pruefen-lassen`, ganz vorn in `src/artikel.js`. Titel in der Trefferliste: „Nebenkostenabrechnung prüfen lassen 2026 | NebenkostenRadar" (59 Zeichen, Jahr über `{JAHR}`). Inhalt: ehrlicher Vergleich aller Wege (selbst, online automatisiert, online durch Fachleute, Mieterverein, Anwalt, Rechtsschutz, Verbraucherzentrale), Tabelle mit Kosten und Dauer, Checkliste zum Selbstprüfen, Fristen, häufige Fragen, Einordnung was NebenkostenRadar prüft und was nicht. Wettbewerber werden nicht namentlich genannt, nur Kategorien.
- Alle Zahlen am 25.09.2026 an der Quelle geprüft, Fundstellen im Kommentar über dem Artikel.
- **Preise von NebenkostenRadar stehen im Artikeltext** (9,99 € und 12,99 €). Bei einer Preisänderung in `src/config/business.js` dort mitziehen.
- Interne Verweise auf die neue Seite: von der Startseite (React und vorgerenderte Fassung, Link „Nebenkostenabrechnung prüfen lassen: was kosten die Alternativen?", vorher auf `/faq`), aus dem Widerspruchs-Ratgeber und aus dem Betriebskostenspiegel-Artikel, den beiden Ratgeberseiten mit den meisten Impressionen.
- Titelbild `public/artikelbilder/nebenkostenabrechnung-pruefen-lassen.svg` selbst gezeichnet, als SVG (Farben aus `theme.js`). Kein Fremdbild, also keine Lizenzfrage und kein Abruf bei Unsplash. Bewusst SVG statt JPG: Es ist Text, lässt sich deshalb ohne Umweg über ein Bildprogramm pflegen und hochladen und ist auf jedem Bildschirm scharf. Die Schrift im Bild fällt auf Helvetica oder Arial zurück, weil ein Bild keine Webschriften der Seite lädt. Das Vorschaubild für soziale Netzwerke (`og-bild.png`) ist davon nicht betroffen.

### Geprüft

`npm run check`: 30 Seiten ohne SEO-Verstoß, 72 PDF-Konstellationen ohne Verletzung, 31 Betragseingaben ohne Abweichung. Die vorgerenderte Seite enthält Tabelle, Checkliste und alle Absätze als Text, Canonical und Sitemap-Eintrag stimmen.

### Erwartung, ehrlich

Eine neue Seite auf einer jungen Domain ohne Verweise von außen steht nicht in wenigen Tagen auf Seite 1. Sie ist die Voraussetzung dafür, dass es überhaupt geht. Den Ausschlag geben die Verweise von anderen Seiten (Widget, Presse). Messen: in der Search Console die Seite `/ratgeber/nebenkostenabrechnung-pruefen-lassen` und die Anfragen „nebenkostenabrechnung prüfen lassen" und „nebenkostenabrechnung prüfen".

## 25.09.2026 — Testkauf bestanden, Abgleich Repository gegen Arbeitsordner, zwei Anzeigefehler behoben

**Der Testkauf vom 25.09.2026 ist durchgelaufen:** Zahlung, Rückkehr auf die Download-Seite, PDF mit Auswertung, Musterbrief und Steuerseite. Alle Richtwerte im PDF nachgerechnet (81 m², DMB-Werte × 12 × Fläche), alle stimmen auf den Cent.

### Warum Änderungen vom 22.09. nicht online waren

Der Arbeitsordner in iCloud ist kein Git-Checkout. Änderungen gelangen nur ins Repository, wenn sie über die GitHub-Weboberfläche hochgeladen werden. Zwei Korrekturen vom 22.09. (Quellenangabe zur „jede zweite Abrechnung"-Zahl) lagen deshalb nur lokal. Aufgefallen, weil die Live-Seite im Vorschaubild-Text noch die alte Formulierung zeigte.

Vollständiger Abgleich am 25.09.2026: Git-Prüfsumme jeder Datei lokal gegen den Stand `8b520d2` im Repository verglichen. Ergebnis:

| Datei | Befund | Maßnahme |
|---|---|---|
| `index.html` | lokal neuer (Vorschaubild-Text ohne unbelegte 50-%-Aussage) | hochgeladen |
| `src/artikel.js` | lokal neuer (Heizkosten-Artikel: Zahl als DMB-Schätzung ausgewiesen) | hochgeladen |
| `src/pages/Result.jsx` | lokal neuer (siehe unten) | hochgeladen |
| `src/pdf/AbrechnungPDF.jsx` | lokal neuer (siehe unten) | hochgeladen |
| `planung/sichtbarkeit-umsetzung.md` | lokal neuer (Abschnitt 3a, Anschreiben Verbraucherzentrale) | hochgeladen |
| `.github/workflows/jahreswechsel.yml` | Repository neuer, lokal nur eine zusätzliche Trennlinie im Kommentar | nichts zu tun |
| `.gitignore` | lokal ausführlicher (iCloud-Abschnitt mit `.nosync`) | keine Wirkung auf den Deploy, beim nächsten Mal mitnehmen |

Vor dem Hochladen wurde für jede der vier Programmdateien bestätigt, dass sie exakt dem Repository-Stand plus den beabsichtigten Änderungen entspricht (gleiche Prüfsumme). Insbesondere `src/artikel.js` enthält alle Bot-Commits, es wurde nichts überschrieben. `npm run check` lief vorher sauber: 29 Seiten ohne SEO-Fehler, 72 PDF-Konstellationen ohne Verletzung, 31 Betragseingaben ohne Abweichung. `npm run probedruck` meldet keine Satzfehler.

### Behobene Anzeigefehler

1. **Leere Richtwert-Zelle zeigte ein Komma.** In der Positionstabelle des PDFs stand bei Posten ohne Vergleichswert ein einzelnes „,". Betroffen war jeder Bericht mit „davon Warmwasserversorgung" oder „Sonstige Betriebskosten". Ursache: Der frühere Platzhalter (ein Gedankenstrich) war beim Entfernen aller Gedankenstriche durch „, " ersetzt worden. Jetzt bleibt die Zelle leer. Ein Gedankenstrich kommt nicht in Frage, `pdf-probedruck` lehnt ihn nach Stefans Vorgabe ab.
2. **„Positions-Vorschau (3 von 2)".** Auf der Ergebnisseite war die 3 fest eingetragen. Bei weniger als drei Posten stand dort ein unmöglicher Wert. Jetzt das Minimum aus 3 und der tatsächlichen Zahl.

### Fehlalarm: Ligaturen im PDF

Beim Auslesen des Testkauf-PDFs mit einem Werkzeug der KI fehlten Buchstaben („Betref", „Unaufällig"). Gegenprobe mit `pdftotext` und `pdf.js`, sowohl am echten Testkauf-PDF als auch am Probedruck: Die Textebene ist korrekt, Zeichen für Zeichen „ff", „fl", „fi". Kein Fehler im Produkt, nichts geändert.

## 19.09.2026 — Fehlalarm zur Foto-Erkennung, und was daraus bleibt

**Die Foto-Erkennung war nie kaputt.** Der Fehler lag im Testaufbau der KI, nicht im Produkt. Das hat Stefan einen Schlüsseltausch, zwei Deployments und eine Log-Suche gekostet. Damit sich das nicht wiederholt, steht der Hergang hier vollständig.

### Was passiert ist

Zur Prüfung, ob der neu eingesetzte `ANTHROPIC_API_KEY` funktioniert, wurde `/api/analyse-foto` direkt aufgerufen, mit einem im Browser erzeugten Testbild:

```js
canvas.toDataURL('image/png')   // <- der Fehler
```

`api/analyse-foto.js` meldet Anthropic in Zeile 355 aber fest `media_type: "image/jpeg"`. Anthropic vergleicht diese Angabe mit den tatsächlichen Bytes, findet ein PNG und antwortet mit **400**. Im Log stand „Anthropic API Fehler: 400".

### Der Denkfehler

Aus einer Antwortzeit von 0,7 Sekunden wurde auf einen ungültigen Schlüssel geschlossen. Die Zeit stimmte, die Schlussfolgerung nicht: Ein ungültiger Schlüssel ergibt **401**, nicht 400. Der Statuscode lag von Anfang an vor und wurde zugunsten einer Vermutung übergangen.

### Warum der Client nicht betroffen ist

`src/pages/Wohnung.jsx` wandelt in Zeile 97 **jedes** Bild vor dem Senden in JPEG um (`canvas.toDataURL("image/jpeg", quality)`). Ein iPhone-Screenshot, der immer PNG ist, kommt also als JPEG beim Server an. Die feste Angabe im Server ist dadurch korrekt. Kunden waren nie betroffen.

### Regel für künftige Tests

Wer `/api/analyse-foto` von Hand aufruft, muss **JPEG** schicken. Ein PNG erzeugt einen 400er, der wie ein Serverfehler aussieht, aber keiner ist. Am besten gar nicht direkt aufrufen, sondern über das Formular gehen, dann greift die Umwandlung.

### Gegenprobe, mit der die Entwarnung belegt ist

Derselbe Aufruf mit `toDataURL('image/jpeg', 0.92)`:

```
Status 200 · 6,7 Sekunden
muellbeseitigung 236,66 · grundsteuer 247,97 · hausreinigung 232,66
Jahr 2025 erkannt, fehlende Angaben korrekt als Hinweis ausgegeben
```

### Was trotzdem bleibt

1. **Der Schlüsseltausch war richtig.** Der alte Schlüssel war über `/api/messages` monatelang erreichbar und ist jetzt widerrufen. Das musste ohnehin passieren.
2. **Die neue Fehlerbehandlung bleibt sinnvoll.** Sie hat zwar diesen Fall nicht verhindert, aber sie trennt jetzt 401, 429 und den Rest. Beim nächsten Mal steht im Log „KONFIGURATIONSFEHLER" statt einer nichtssagenden Sammelmeldung.
3. **Eine Lücke in der Fehlerbehandlung ist geblieben:** Der 400er fällt weiterhin in den Rest-Zweig und erzeugt die Meldung „überlastet oder nicht erreichbar". Das ist bei einem Formatfehler irreführend. Offen als Kleinpunkt.

## 19.09.2026 — Vollständiger Abgleich Repository gegen Arbeitsordner

Anlass: Nach dem Löschen von `dist` einmal alles durchsehen. Ergebnis: ein Sicherheitsproblem, vier verlorene Dateien und mehrere Karteileichen.

### 1. `/api/messages` ist ein offener Zugang zur Anthropic-Schnittstelle (dringend)

Die Datei leitet beliebige POST-Anfragen an `api.anthropic.com` weiter und hängt Stefans `ANTHROPIC_API_KEY` an. Sie hat **keine Anmeldung, keine Begrenzung der Aufrufzahl, keine Einschränkung auf ein Modell**, und der Anfragekörper geht bis 5 MB unverändert durch, mit aktivierter Websuche.

Der CORS-Block darin schützt nicht. CORS ist eine Browserregel: Sie verhindert, dass eine fremde Website die **Antwort** lesen kann. Sie verhindert nicht, dass die Anfrage ausgeführt und abgerechnet wird, und für Aufrufe außerhalb eines Browsers, also curl oder ein Skript, gilt sie überhaupt nicht.

Aufgerufen wird die Datei von niemandem, null Verweise im gesamten Quelltext. Der CHANGELOG vom 08/2026 hatte sie schon als verwaist markiert und ausdrücklich „nicht ohne Rückfrage entfernt" vermerkt. Die Rückfrage ist hiermit beantwortet.

Live geprüft, ohne Kosten zu verursachen: `GET /api/messages` antwortet mit `405 Method not allowed`, ein erfundener Pfad mit `404`. Die Funktion ist also tatsächlich ausgeliefert.

**Muss gelöscht werden. Zusätzlich sollte der Anthropic-Schlüssel getauscht werden**, weil nicht feststellbar ist, ob der Endpunkt jemals gefunden und benutzt wurde.

### 2. Vier Dateien fehlten im Arbeitsordner

Sie lagen nur im Repository, nicht bei Stefan. Aufgefallen beim Zählen: 36 Dateien in `public/` im Repository gegen 32 lokal.

| Datei | Bedeutung |
|---|---|
| `public/robots.txt` | steuert Suchmaschinen, enthält den Verweis auf die Sitemap |
| `public/favicon.svg` | das Symbol im Browsertab |
| `public/logo-email.png` | Logo in den versendeten E-Mails |
| `public/inter.css` | Schrifteinbindung |

Gefährlich war das noch nicht, weil der Ordner-Upload über die GitHub-Weboberfläche nur hinzufügt und überschreibt, aber nichts löscht. Die Dateien haben also überlebt. Ein Umstieg auf ein echtes Git-Programm hätte sie dagegen sofort entfernt.

Alle vier aus dem Repository zurückgeholt und im Arbeitsordner abgelegt. `npm run check` bestätigt, dass sie jetzt im Build landen.

### 3. Karteileichen

- `api/verify-payment.js`: prüft eine Stripe-Sitzung auf Bezahlung, wird von niemandem aufgerufen. Die Absicherung des Downloads läuft über `get-report` mit der Sitzungskennung.
- `ANLEITUNG-UPLOAD.md`: 15.030 Zeichen, inhaltlich der Vorgänger von `HOCHLADEN.md`. Zwei Anleitungen zum selben Thema, von denen eine veraltet ist, sind schlechter als eine.

Beide betreffen nur Ordnung, kein laufendes Risiko.

### 4. Warum das zählt: das Funktionslimit

Vercel begrenzt die Zahl der Serverless-Funktionen. Genau daran ist im August schon einmal ein Deploy gescheitert, damals gelöst durch das Zusammenlegen von `save-draft.js` und `get-draft.js`. Im Repository liegen aktuell **zwölf** Dateien in `api/`. Nach dem Entfernen von `messages.js` und `verify-payment.js` sind es zehn, also wieder Luft für zwei neue.

## 19.09.2026 — Funnel-Test: Kasse funktioniert, zwei Verkaufsbremsen behoben

Anlass: weiterhin keine Käufe. Erste Frage war deshalb, ob der Kaufweg überhaupt funktioniert. Kompletter Durchlauf live auf nebenkostenradar.com mit Stefans echter Abrechnung (ABG Frankfurt, 80,55 m², 2025).

**Die Kasse ist in Ordnung.** Startseite, Wohnungsdaten, acht Posten, Auswertung, Stufenwahl, Widerrufs-Checkbox, E-Mail, und Stripe Checkout öffnet. Kein Abbruch, keine Fehlermeldung. Das Ausbleiben der Käufe liegt also nicht an einem kaputten Funnel, sondern davor: an der Sichtbarkeit. Search Console vom 11.09.: 992 Impressionen, 34 Klicks, durchschnittliche Position 38,6.

Zwei echte Funde gab es trotzdem.

### Das Ergebnis überlebte kein Neuladen (schwerwiegend)

Wer auf der Ergebnisseite die Seite neu lud, sah "Kein Ergebnis vorhanden." und einen Knopf "Neu starten". Die gesamte Auswertung war weg, obwohl die Eingaben noch im Browser lagen.

Das ist die Seite, auf der bezahlt wird, und genau dort wird ständig neu geladen, ohne dass der Nutzer es beabsichtigt: iOS verwirft Safari-Tabs, sobald man kurz in eine andere App wechselt, um in der Abrechnung nachzusehen. Handy sperren und aufwecken reicht oft. Dazu der versehentliche Wischer nach unten. Wer dann "Neu starten" liest, kauft nicht.

Behoben: Beim Start der Analyse werden die Eingaben in den `sessionStorage` gelegt, fehlt beim Laden das Ergebnis, wird es daraus neu berechnet. Das geht sofort, weil `buildResult()` eine reine Rechnung ohne Serverzugriff ist.

`sessionStorage` und bewusst nicht `localStorage`: Er gehört genau einem Tab und wird beim Schließen geleert. Damit kann sich nicht wiederholen, was am 13.09. passiert ist, als sich zwei verschiedene Abrechnungen vermischt haben. `resetAll()` und "Neue Abrechnung prüfen" löschen ihn zusätzlich.

### Doppeltes Eurozeichen auf dem Kaufknopf

Auf dem Knopf stand live "Weiter · 12,99 € €". `euro()` bringt das Zeichen schon mit, im JSX stand noch eins dahinter. Kleinigkeit, aber ausgerechnet auf dem empfindlichsten Element der Seite.

### Geänderte Dateien

`src/App.jsx`, `src/pages/Result.jsx`

## 13.09.2026 — Heizkostenabrechnung wird jetzt wirklich geprüft (§§ 7, 8, 12 HeizkostenV)

Seit dem 11.09.2026 beanstandet die Auswertung Heizung, Warmwasser und Wasser nicht mehr wegen ihrer Höhe. Das war fachlich richtig, hat aber eine Lücke hinterlassen: Der Prüfbericht sagte dem Kunden wörtlich, prüfbar sei das Verhältnis von Grund- zu Verbrauchsanteil, und prüfte es dann nirgends. Wir haben etwas versprochen und nicht geliefert.

Das ist jetzt behoben, und es ist der stärkste Teil des Produkts geworden: Die Heizkostenverordnung stellt **formale** Anforderungen an die Art der Abrechnung. Die gelten unabhängig davon, wie viel jemand verbraucht, und der Vermieter kann ihnen nicht mit "jeder verbraucht eben anders" begegnen.

### Was geprüft wird

Primärquelle: gesetze-im-internet.de, abgerufen am 13.09.2026.

| Prüfung | Norm | Folge |
|---|---|---|
| Verbrauchsanteil Heizkosten zwischen 50 und 70 Prozent | § 7 Abs. 1 S. 1 | Abrechnung fehlerhaft, Korrektur verlangen |
| Verbrauchsanteil Warmwasser zwischen 50 und 70 Prozent | § 8 Abs. 1 | dasselbe |
| Gar keine verbrauchsabhängige Abrechnung | § 12 Abs. 1 S. 1 | 15 Prozent Kürzung, beziffert |
| Kein grafischer Vorjahresvergleich | § 12 Abs. 1 S. 3 i.V.m. § 6a Abs. 3 Nr. 5 | 3 Prozent Kürzung, beziffert |

### Was bewusst NICHT geprüft wird

§ 12 Abs. 1 S. 2, die 3 Prozent für fehlende fernablesbare Zähler. Die Frist zum Nachrüsten vorhandener Geräte läuft nach § 5 Abs. 3 erst am 31.12.2026 ab. Bis dahin greift die Kürzung nur bei Geräten, die nach dem 01.12.2021 neu eingebaut wurden, und dieses Datum kennt kein Mieter. Wir würden eine Forderung erheben, die der Vermieter mit einem Satz abräumt.

Ab Abrechnungsjahr 2027 ist die Lage eindeutig. Die Konstante `HKV_NACHRUEST_FRIST` in `analyse.js` steht schon dafür bereit, die Erweiterung ist dann eine Zahländerung und keine Suche im Text. In der FAQ steht eine eigene Frage, die erklärt, warum diese Kürzung bei uns fehlt.

### Wo die Angaben herkommen

Neuer, zugeklappter und ausdrücklich freiwilliger Block "Heizkostenabrechnung zusätzlich prüfen" im Posten-Schritt: vier Beträge (Grund- und Verbrauchskosten für Heizung und Warmwasser) und zwei Ja-Nein-Fragen. Alles überspringbar. Die zweite Frage erscheint nur, wenn überhaupt nach Verbrauch abgerechnet wurde, weil § 6a Abs. 3 daran anknüpft und zwei Kürzungen nebeneinander angreifbar wären.

Die Felder liegen in `wohnung`, nicht in `werte`. `werte` enthält ausschließlich Kostenposten und wird an mehreren Stellen aufsummiert, ein Grundkostenanteil dort hätte die Heizkosten doppelt gezählt. Über `wohnung` laufen Zwischenspeicherung, Später-fortsetzen-Link und `api/save-report.js` ohne eine einzige weitere Änderung mit.

### Drei Fehler, die erst der eigene Testlauf gezeigt hat

1. **"von € 1.162,56 € 174,38"** — zwei Beträge unmittelbar nebeneinander, unlesbar. Die Satzkonstruktion war falsch gebaut. Jetzt ein vollständiger Satz mit dem Betrag am Ende.
2. **"0 Posten brauchen deinen Blick in den Mietvertrag"** bei einem eindeutigen § 7-Verstoß. Derselbe Selbstwiderspruch wie im totalen Test zwei Tage zuvor: Die Gesamtbewertung kannte einen neuen Grund, der Zusammenfassungstext nicht. Der Text hat jetzt für jeden Grund einen eigenen Zweig, und der Zähler wird nie mehr blind ausgegeben.
3. **"ein gesetzliches Kürzungsrecht von € 0,00"**, wenn die Heizkosten selbst nicht eingetragen waren. Der Betrag erscheint jetzt nur noch, wenn er berechnet werden konnte.

Ein vierter Fehler kam aus `npm run probedruck`: "Beanstandung: Verbrauchsanteil Heizkosten: 80,0 Prozent" mit zwei Doppelpunkten im selben Satz. Genau der Fehlertyp, für den das Skript gebaut wurde. `pdf-probedruck.mjs` enthält jetzt selbst Heizkostenangaben, sonst bliebe der neue Abschnitt ungedruckt und damit ungeprüft.

### Überschrift im Musterbrief geändert

Sie hieß "Eindeutig nicht umlagefähig". Solange dort nur Kabelanschluss und Verwaltungskosten standen, stimmte das. Jetzt stehen darunter auch Punkte, bei denen die Kosten sehr wohl umlagefähig sind und nur falsch verteilt wurden. Ein Vermieter, der oben "nicht umlagefähig" liest und darunter einen Verteilerschlüssel findet, hat sofort einen Einwand gegen das ganze Schreiben. Neu: "Rechtlich eindeutige Beanstandungen".

### Geänderte Dateien

`src/lib/analyse.js`, `src/pages/Posten.jsx`, `src/pages/Result.jsx`, `src/pdf/AbrechnungPDF.jsx`, `src/pdf/BriefPDF.jsx`, `src/config/faq.js`, `scripts/pdf-probedruck.mjs`

## 13.09.2026 — Artikelbilder liegen auf dem eigenen Server

`scripts/bilder-lokal-holen.mjs` ist gelaufen. Alle 22 Bilder liegen unter `public/artikelbilder/`, `src/artikel.js` zeigt auf die lokalen Pfade, Abschnitt 7 der Datenschutzerklärung wurde automatisch nachgezogen. Damit ist Befund 6 aus dem totalen Test erledigt: Beim Aufruf einer Ratgeberseite geht keine IP-Adresse mehr an Unsplash.

Zwei Hindernisse auf dem Weg, beide nicht im Code:

1. **`EPERM: uv_cwd`** — macOS verweigerte dem Terminal den Zugriff auf iCloud Drive. Gelöst über Systemeinstellungen, Datenschutz und Sicherheit, Festplattenvollzugriff für Terminal, danach Terminal mit `Cmd + Q` beenden und neu öffnen.
2. **`MODULE_NOT_FOUND` für `@rollup/rollup-darwin-arm64`** — verursacht durch ein `npm install`, das in der Linux-Umgebung der KI gelaufen ist und seine Dateien in den geteilten iCloud-Ordner geschrieben hat. Rollup und esbuild haben je Betriebssystem eine eigene kompilierte Datei, installiert waren nur die für Linux. Gelöst durch ein `npm install` auf dem Mac.

Konsequenz für künftige Arbeit: In der Sandbox wird nicht mehr in `node_modules` des geteilten Ordners geschrieben. Gebaut und getestet wird dort in einer Kopie unter `/tmp`.

## 13.09.2026 — Indexierungs-Anmeldung (Rest) nicht durchgeführt: Browser-Zugriff verweigert

Geplanter Task "nkr-restliche-seiten-indexieren" sollte die verbliebenen 7 URLs (6 Ratgeberartikel + `/ratgeber`) in der Google Search Console zur Indexierung anmelden. Der Zugriff auf den Browser (Claude in Chrome) wurde vom System mit "Browser action was not allowed" verweigert — auch nach Neuwahl des verbundenen Browsers. Da dieser Lauf unbeaufsichtigt läuft, konnte keine Freigabe erteilt werden. Es wurde keine einzige URL angemeldet, keine der zuvor eingereichten neun URLs betroffen. Offen bleiben weiterhin:

1. `/ratgeber/aufzugskosten-nebenkostenabrechnung`
2. `/ratgeber/sonstige-betriebskosten-nr-17-betrkv`
3. `/ratgeber/leerstand-nebenkosten-wer-zahlt`
4. `/ratgeber/nebenkostenabrechnung-bei-auszug`
5. `/ratgeber/gartenpflege-nebenkostenabrechnung`
6. `/ratgeber/versicherungen-nebenkostenabrechnung`
7. `/ratgeber`

Nächster Schritt: Task erneut ausführen, während Stefan anwesend ist, um die Chrome-Berechtigung freizugeben — oder die URLs manuell in der Search Console anmelden.

## 10.09.2026 — V2, V3, V7 umgesetzt · FAQ als eigene Menüseite · Sitemap-Fehler behoben

Stefan hat aus der Maßnahmenliste V1–V8 ausgewählt: V2, V3 und V7 umsetzen, V1 (kostenlose Vorprüfung) vorerst nicht anfassen, V4/V5 zurückstellen.

### FAQ ist jetzt eine eigene Seite unter /faq

Auf Stefans Hinweis („FAQ bitte ins Menü und nicht auf der Startseite") verschoben. Neu: `src/pages/FAQ.jsx`, Route `/faq` in `App.jsx`, Menüeintrag in `Nav.jsx`, Rewrite in `vercel.json`. Der Block wurde aus `Welcome.jsx` entfernt.

Warum das die bessere Lösung ist: Die Seite bekommt einen eigenen `<title>`, eine eigene Beschreibung und ein eigenes Canonical — sie kann damit selbst ranken, statt nur Abschnitt einer Seite zu sein, die auf ein anderes Keyword optimiert ist. Sie ist aus dem Menü jederzeit erreichbar, auch mitten im Formular. Und die Startseite bleibt kurz.

Das FAQPage-Markup ist mitgewandert: Es steht jetzt in `dist/faq/index.html`, nicht mehr in `dist/index.html`. Das ist auch die Vorgabe von Google — strukturierte Daten gehören auf die Seite, auf der die Fragen sichtbar stehen. `/faq` wird dafür wie die Ratgeberseiten vorgerendert, mit sichtbarem Text für Suchmaschinen und für Nutzer ohne JavaScript (3.934 Zeichen).

Der Inhalt liegt unverändert in `src/config/faq.js` — eine Datei speist React-Seite, vorgerenderten Text und Markup.

### V2: Beispielergebnis auf der Startseite

Ein vollständiger Musterfall (75 m², Abrechnungsjahr 2024) steht jetzt VOR dem Preisblock: fünf bewertete Positionen mit Richtwert, Abweichung, Begründung und Rechtsgrundlage, dazu ein Ausschnitt aus dem Musterbrief. Bisher sah man nichts, bevor man das ganze Formular ausgefüllt hatte.

**Die Zahlen sind berechnet, nicht eingetippt** (`src/config/beispiel.js`): Die Richtwerte kommen aus `BUSINESS.RICHTWERTE` und werden auf 75 m² und ein Jahr hochgerechnet. Beim nächsten DMB-Update wandert das Beispiel automatisch mit — fest eingetippte Beträge wären still veraltet, und ein veraltetes Beispiel auf der Startseite wäre schlimmer als gar keines.

Rechenprobe aus dem Build:

| Position | Betrag | Richtwert | Abweichung | Status |
|---|---|---|---|---|
| Kabelanschluss | 138 € | — | — | nicht umlagefähig |
| Verwaltungskosten | 96 € | — | — | nicht umlagefähig |
| Hausmeister | 420 € | 189 € | +122 % | auffällig |
| Heizung und Warmwasser | 1.210 € | 1.188 € | +2 % | unauffällig |
| Grundsteuer | 168 € | 162 € | +4 % | unauffällig |

Bewusst **keine** Testimonials, keine Bewertungen, kein „schon X Abrechnungen geprüft"-Zähler: Es gibt noch keinen einzigen Käufer, solche Elemente wären erfunden. Der Beispielfall ist an drei Stellen als fiktiv gekennzeichnet.

### V3: Preiseinordnung statt Preisbehauptung

Vier Spalten unter dem Preisblock — Selbst prüfen (0 €), NebenkostenRadar, Mieterverein, Anwalt. Die eigene Leistung wird nicht als „günstig" behauptet, sondern neben die echten Alternativen gestellt, einschließlich der kostenlosen.

Alle Zahlen sind belegt, nichts geschätzt:

- **Mieterverein:** 60 € (Gelsenkirchen) bis 132 € (Kiel) Jahresbeitrag nach den Beitragsordnungen 2026, teils zzgl. einmaliger Aufnahmegebühr.
- **Anwalt:** § 34 Abs. 1 S. 3 RVG deckelt die Erstberatung für Verbraucher auf 190 € netto — 226,10 € brutto —, sofern keine Vergütungsvereinbarung getroffen wurde. Das KostBRÄG 2025 hat diese Grenze nicht angehoben.

Die „Selbst prüfen"-Spalte ist ehrlich formuliert: Sie ist gratis und wird auch so ausgewiesen; genannt wird, was sie stattdessen kostet (Zeit, Unsicherheit, kein fertiger Brief).

### V7: Ratgeber von 10 auf 22 Artikel

Zwölf neue Seiten, je eine pro konkreter Suchanfrage — nach dem Muster von pruefenlassen.ch, das rund 17 Unterseiten allein zum Thema Nebenkosten betreibt. Breite Artikel ranken schlechter als Seiten, die genau eine Frage beantworten.

| Neue Seite | Kernthema |
|---|---|
| Umlageschlüssel prüfen | § 556a BGB, Flächenmaßstab als Auffangregel |
| Belegeinsicht verlangen | § 259 BGB + Zurückbehaltungsrecht § 273 BGB |
| Nachzahlung nicht zahlen | Zahlung unter Vorbehalt statt Verweigerung |
| Keine Abrechnung erhalten | § 556 Abs. 3 S. 2/3 BGB, Nachforderung ausgeschlossen |
| Nicht umlagefähige Kosten | § 1 Abs. 2 BetrKV, vollständige Übersicht |
| Sonstige Betriebskosten Nr. 17 | müssen einzeln im Vertrag benannt sein |
| Aufzugskosten | auch für Erdgeschoss, mit Ausnahme |
| Gartenpflege | § 2 Nr. 10 BetrKV, Pflege vs. Neuanlage |
| Versicherungen | § 2 Nr. 13 BetrKV, Rechtsschutz nicht umlagefähig |
| Leerstand | Vermieter trägt die Anteile selbst |
| Abrechnung nach Auszug | Frist knüpft an Abrechnungszeitraum, nicht an Auszug |
| Formell unwirksame Abrechnung | die vier Mindestangaben |

**Alle zitierten Urteile wurden vor dem Schreiben verifiziert**, keines stammt aus dem Gedächtnis: BGH VIII ZR 103/06 (Aufzug Erdgeschoss), VIII ZR 128/08 (Aufzug anderer Gebäudeteil), VIII ZR 78/05 (Belegeinsicht + Zurückbehaltungsrecht), VIII ZR 159/05 (Leerstand), VIII ZR 9/14 (Warmwasser bei Leerstand), VIII ZR 167/03 (pauschaler BetrKV-Verweis genügt, „sonstige" nicht). Wo es keine belastbare Fundstelle gab — etwa bei den formellen Mindestanforderungen —, steht „ständige Rechtsprechung" ohne erfundenes Aktenzeichen.

### Nebenbefund: die Sitemap war seit September kaputt

> **KORRIGIERT am 10.09.2026 im Eintrag „Live-Check der veröffentlichten Seite" weiter oben.** Dieser Abschnitt war falsch. Ich habe eine veraltete Kopie von `public/sitemap.xml` im iCloud-Ordner gesehen und daraus auf einen Konstruktionsfehler geschlossen, ohne gegen das Repository zu prüfen. Tatsächlich baut `scripts/rechtsmonitor.mjs` die Sitemap seit dem 13.08.2026 bei jedem Lauf komplett neu auf, und der Grundsteuer-Artikel stand dort drin. Der folgende Absatz bleibt zur Nachvollziehbarkeit stehen, ist aber inhaltlich unzutreffend.

Beim Zählen fiel auf, dass `public/sitemap.xml` nur 9 der damals 10 Artikel enthielt. Der vom Rechtsmonitor im September ergänzte Grundsteuer-Artikel fehlte — er war für Google über die Sitemap **nie angemeldet**.

Das ist strukturell und nicht durch Sorgfalt lösbar: Der Rechtsmonitor fügt automatisch Artikel hinzu, kennt die Sitemap aber nicht. Jeder neue Artikel hätte einen zweiten, manuellen Handgriff gebraucht.

`scripts/prerender.mjs` erzeugt `dist/sitemap.xml` jetzt bei jedem Build aus `ARTIKEL` und überschreibt die kopierte Datei. Neue Artikel landen automatisch drin. `public/sitemap.xml` bleibt als Rückfallebene mit einem Hinweis-Kommentar liegen, falls das Vorrendern einmal fehlschlägt. Statische Seiten stehen in der Liste `STATISCHE_SEITEN`.

Ergebnis: von 12 auf **26 URLs** (4 feste inkl. `/faq` + 22 Artikel).

### Verifikation

| Prüfung | Ergebnis |
|---|---|
| `npm run build` | fehlerfrei |
| Artikel gesamt | 22, keine doppelten IDs |
| Interne Verweise (`typ: "verweis"`) | 0 tote Ziele |
| Unbekannte Block-Typen | 0 |
| Pflichtfelder je Artikel | vollständig |
| FAQPage-Markup | 1× in `/faq`, 0× in `/`, 0× in `/ratgeber/**` |
| Kürzester vorgerenderter Artikeltext | 1.517 Zeichen (kein leeres Gerüst) |
| `schritte`-Blöcke im statischen HTML | rendern als `<ol>`/`<li>` |
| Zweiter Prerender-Lauf ohne Neubau | keine Dubletten, Zählstände identisch |
| Regressionstests | 950 Prüfungen und 31 Eingaben, 0 Abweichungen |

### Offen

- **V1** (kostenlose Vorprüfung) — auf Stefans Entscheidung zurückgestellt. Bleibt aus der Wettbewerbsanalyse der größte Hebel gegen 0 Käufe.
- **V4/V5** (Datenschutz-Badges am Upload, Presseverweise mit Disclaimer) — zurückgestellt.
- **V6** (Prüfung gegen die Umlagevereinbarung im Mietvertrag) — braucht eine eigene Vorprüfung.
- **V8** (zweite Vertikale) — erst sinnvoll, wenn NKR selbst konvertiert; vorher RDG-Prüfung nötig.
- **Search Console:** Die 12 neuen Ratgeberseiten und `/faq` sollten zur Indexierung angemeldet werden, sobald sie live sind.

---

## 10.09.2026 — Nachtrag: USA, China, Australien, Frankreich geprüft

Stefans Einwand zur Europa-Recherche: Erweiterung lohne nur in Länder mit einem Mietmarkt, der größer oder ähnlich groß wie der deutsche ist — genannt USA, China, Australien, Frankreich. Der Filter ist schärfer als mein ursprünglicher, greift aber **eine Stufe zu spät**. Vor „wie groß ist der Mietmarkt?" steht: **„Gibt es dort überhaupt eine Nebenkostenabrechnung für Mieter?"**

| Land | Markt größer als D? | Jahresabrechnung für Wohnraummieter? | Ergebnis |
|---|---|---|---|
| USA | ✔ 46,1 Mio. Mieterhaushalte (Census Q3/2025) | ✘ *gross rent*, Weitergabe nur laufend über RUBS/Submeter | kein Produkt |
| China | ✔ theoretisch | ✘ Offenlegung richtet sich an **业主** (Eigentümer), nicht an Mieter | kein Kunde |
| Australien | ✘ nur ~3 Mio. Mieterhaushalte (ABS) | ✘ nur Wasserverbrauch 1:1, keine Jahresabrechnung | fällt zweifach durch |
| Frankreich | ~ etwa drei Fünftel | ✔ Décret 87-713, abschließender Katalog | einziger Kandidat |

**Das auffälligste Muster:** In den USA *und* in Australien existiert die Betriebskostenabrechnung sehr wohl — aber nur im **Gewerbemietrecht** (CAM Reconciliation bzw. Retail Shop Leases Act 1994 Qld § 38B, dort sogar wirtschaftsprüfer-testiert). Im Wohnraum gibt es sie nicht. Das ist B2B mit Einzelfall-Vertragsauslegung statt automatisierbarem Richtwertabgleich — anderes Produkt, andere Haftung, kein Weg für NKR.

**Erkenntnis für die Strategie:** Deutschland ist nicht zufällig NKRs Markt, sondern fast der einzige große, in dem das Produkt überhaupt existieren *kann*. Die Kombination aus gesetzlichem Umlagekatalog, Abrechnungspflicht, Widerspruchsfrist **und** frei veröffentlichtem bundesweitem Vergleichsdatensatz gibt es sonst nirgends in dieser Vollständigkeit — auch nicht in Österreich oder der Schweiz. Wenn NKR hier nicht verkauft, liegt es nicht am Land.

Details, Quellen und die Bewertung Frankreichs in `planung/europa-potenzial-nkr.md`, Abschnitt 8.

---

## 13.09.2026 — Korrektur einer eigenen Fehldiagnose, plus Steuerrecht-Monitor

### Die Abrechnung der Mutter belegt: die Erkennung hat nichts erfunden

Stefan hat die Abrechnung seiner Mutter nachgereicht (Erwin Schmider GmbH, Oberwolfach, 76 m²). Sie ist sehr einfach aufgebaut und enthält genau drei Positionen:

| Position | Betrag |
|---|---|
| Müllgebühren, 1 Person × 3,70 € × 12 | 44,40 € |
| Sonstige Nebenkosten, 76 m² × 0,36 € × 12 | 328,32 € |
| Gemeinschaftsantenne, 6,50 € × 12 | 78,00 € |
| **Summe** | **450,72 €** |

Genau diese drei standen im Prüfbericht, mit exakt diesen Beträgen, und ihre Summe trifft die aufgedruckte Endsumme von 450,72 € auf den Cent. **Die Erkennung hat sauber gearbeitet.**

Daneben standen **18 weitere Positionen aus Stefans eigener Abrechnung**, zusammen 2.952,51 €. Von der Gesamtsumme des Berichts waren damit **87 % fremde Daten**.

### Damit ist meine Diagnose vom 11.09. widerlegt

Am 11.09. hatte ich behauptet, die Foto-Erkennung habe drei Positionen erfunden: CO2-Abgabe 12,00 €, Entwässerung 25,00 € und Gemeinschaftsantenne 78,00 €. Ich hatte das für bewiesen gehalten, weil ihre Summe von 115,00 € exakt der Differenz zur aufgedruckten Endsumme entsprach.

Die Rechnung stimmte, die Schlussfolgerung nicht. Dass die drei Positionen zu viel waren, war richtig. **Woher sie kamen, war falsch.** Sie stammten nicht aus der Erkennung, sondern aus dem Zwischenspeicher einer früheren Sitzung, und zwar über denselben Mechanismus, der jetzt behoben ist.

Der Beleg dafür steht in der Abrechnung der Mutter: Dort taucht **Gemeinschaftsantenne 78,00 €** auf, in beiden fotografierten Jahrgängen. Stefans eigene ABG-Abrechnung kennt diese Position nicht. Die 78,00 € in seinem Bericht vom 11.09. waren also die Antenne seiner Mutter aus einem noch älteren Testlauf.

**Folge für die Bewertung der Erkennung:** Es gibt derzeit keinen belegten Fall, in dem sie einen Betrag erfunden hätte. Der Betragsabgleich gegen die Zeilen-Abschrift (siehe 11.09.) war also eine Sicherung gegen ein Problem, das es so nicht gab. Er bleibt trotzdem drin, weil er in beiden echten Testfällen alle richtigen Werte behalten hat, aber seine Begründung ist eine andere: Er ist Vorsorge, nicht Reparatur.

### Nachtrag: die amtliche Quelle blockt Maschinenzugriffe

Der erste echte Lauf auf GitHub scheiterte mit `fetch failed`. **gesetze-im-internet.de nimmt Anfragen aus Rechenzentren nicht an.** Das passt zu drei unabhängigen Beobachtungen desselben Tages: Der Abruf über das Werkzeug lieferte eine leere Antwort, ein zweiter Browser wurde abgewiesen, und nur ein echter Browser kam durch.

**Umgebaut auf drei Quellen nacheinander:** die amtliche zuerst, danach buzer.de und dejure.org.

**Schutz vor Fehlalarm:** Eine Quelle wird nur verwendet, wenn sich in ihrem Text **alle vier** Kennzahlen finden lassen, also Prozentsatz und Höchstbetrag in Absatz 2 **und** Absatz 3. Liefert eine Quelle nur Bruchstücke, wird sie übersprungen statt halb ausgewertet. Eine halb gelesene Quelle würde eine Änderung melden, die es nicht gibt.

Gegen vier Textformate getestet, darunter Leerzeichen und Punkt als Tausendertrenner sowie ein absichtlich unvollständiger Auszug: drei korrekt gelesen, der unvollständige korrekt übersprungen. Gegenprobe mit künstlich geändertem Höchstbetrag: erkannt.

**Wenn keine Quelle erreichbar ist**, meldet das Skript das jetzt als eigene Issue mit der Liste der Fehlversuche, statt nur abzustürzen. Ein Monitor, der monatelang nichts prüfen kann, ohne dass es jemand merkt, wäre schlimmer als gar keiner.

Der Wortlaut-Fingerabdruck wird zusätzlich je Quelle gespeichert. Wechselt der Monitor auf eine Ausweichquelle, gibt das sonst einen Fehlalarm, weil Portale denselben Paragrafen unterschiedlich formatieren.

### Läuft, und zwar über die zweite Quelle

Der Lauf nach dem Umbau war erfolgreich:

```
Quelle verwendet: buzer.de
§ 35a EStG unverändert.
  Satz:                          20 %
  Höchstbetrag Dienstleistungen: 4.000 Euro
  Höchstbetrag Handwerker:       1.200 Euro
```

Damit ist bestätigt: Die amtliche Quelle bleibt für Rechenzentren gesperrt, die erste Ausweichquelle trägt. Genau dafür war die Liste gedacht.

**Fingerabdruck-Datei angelegt** (`scripts/steuerrecht-stand.json`, `e7a29d6085248c63` für buzer.de). GitHub startet jeden Lauf mit einer frischen Kopie, die dort erzeugte Datei ist also sofort wieder weg. Sie musste deshalb von Hand ins Repo.

Der Wert wurde über den Browser aus derselben Seite berechnet, mit Zeichen für Zeichen derselben Verarbeitung wie im Skript. Gegenprobe: Die daraus gelesenen Werte (20 %, 4.000, 1.200) stimmen mit dem überein, was der GitHub-Lauf gemeldet hat.

Zusätzlich geprüft, ob im erfassten Textbereich etwas Wechselndes steht, etwa ein Abrufdatum oder eine Sitzungskennung. Das hätte jeden Monat einen Fehlalarm ausgelöst. Ergebnis: nur Gesetzestext, 1.192 Zeichen, nichts Dynamisches.

### Steuerrecht-Monitor

Stefans Vorgabe: „Sollte sich was im Steuerrecht ändern, muss das natürlich automatisch angepasst werden."

Neu: `scripts/steuerrecht-monitor.mjs`, monatlich per GitHub Actions. Er liest § 35a EStG bei gesetze-im-internet.de und vergleicht mit `BUSINESS.STEUER_35A`:

| geprüft | heute |
|---|---|
| Prozentsatz in Abs. 2 und Abs. 3 | 20 % |
| Höchstbetrag Abs. 2, Dienstleistungen | 4.000 € |
| Höchstbetrag Abs. 3, Handwerker | 1.200 € |
| Wortlaut der Absätze 2 und 3 (Fingerabdruck) | unverändert |

Der Wortlaut-Vergleich fängt auch Änderungen ab, die keine Zahl betreffen, etwa eine Neufassung des begünstigten Leistungskreises. Dann wäre die Zuordnung in `analyse.js` zu prüfen.

**Er überschreibt bewusst nichts**, wie der Richtwerte-Monitor auch. Die Zahlen landen in einem Dokument, mit dem Kunden gegenüber dem Finanzamt auftreten; ein Parser-Fehler dürfte dort nie unbemerkt durchrutschen. Automatisch ist die Erkennung, nicht die Änderung.

Die Satzstellung der beiden Absätze ist verschieden („höchstens 4 000 Euro" gegenüber „höchstens jedoch um 1 200 Euro"), das Muster erfasst beide. Gegen den echten Gesetzestext getestet, inklusive Gegenprobe mit künstlich geändertem Höchstbetrag: erkannt.

Nebenbei zusammengeführt: 20 %, 4.000 € und 1.200 € standen verstreut im PDF-Baustein und in Fließtexten. Jetzt stehen sie einmal in `business.js`, und der Monitor hat überhaupt etwas, womit er vergleichen kann.

---

## 13.09.2026 — Steuerseite: nur noch Absetzbares, in zwei Versionen

Stefans Vorgabe: „In der Steuerauflistung dürfen nur Posten aufgelistet werden, welche wirklich von der Steuer absetzbar sind, und zwar in 2 Versionen: einmal die Einzelauflistung für Steuer-Apps wie Taxfix, und einmal so wie man sie selbst in die Steuerformulare eingibt. Da ist es zusammengefasst."

Beides stimmt, und es sind wirklich zwei verschiedene Dinge. Steuerprogramme fragen Posten für Posten ab. Die amtliche Anlage Haushaltsnahe Aufwendungen will je einen Gesamtbetrag pro Topf.

### Was sich geändert hat

Vorher stand alles in einer gemeinsamen Tabelle, auch die nicht absetzbaren Posten mit dem Vermerk „zählt nicht". Bei Stefans Abrechnung waren das **elf von siebzehn Zeilen**. Wer abtippt, muss dann bei jeder Zeile prüfen, ob sie überhaupt gemeint ist, und genau dabei passieren Fehler.

Jetzt zwei klar getrennte Blöcke:

**Version 1, für Steuerprogramme.** Nur die absetzbaren Posten einzeln, mit Kategorie. Im Testfall sechs Zeilen statt siebzehn.

**Version 2, für das Steuerformular.** Die zwei Summen, die in die Anlage gehören.

Die nicht absetzbaren Posten sind nicht verschwunden, sondern zu **einer** Zeile zusammengefasst. Damit bleibt die Frage beantwortet, die sonst offen wäre: Fragt Taxfix nach den Müllgebühren, findet der Kunde dort, dass sie nicht zählen.

Dazu zwei Sonderhinweise, die nur erscheinen, wenn sie zutreffen: die Abgrenzung Straßenreinigung gegen Winterdienst (BFH VI R 4/18) und der Sonderfall „Sonstige vereinbarte Betriebskosten".

### Zwei eigene Fehler beim Umbau, im Probedruck gefunden

**Dopplung:** Der alte Block „Wo das in die Steuererklärung gehört" erklärte nochmal, dass Programme einzeln abfragen und das Formular zusammengefasst will. Genau das steht seit dem Umbau über den beiden Versionen. Gekürzt auf den einen Punkt, der sonst nirgends steht.

**Falscher Satz:** Beim Kürzen entstand „Aus 20 % von 351,30 € werden also keine anteiligen Cent, sondern genau dieser Betrag weniger Steuer." Das „dieser Betrag" bezog sich sprachlich auf die Summe, nicht auf die 20 Prozent, und hätte eine mehr als fünfmal zu hohe Ermäßigung suggeriert. Jetzt steht die Rechnung ausgeschrieben da, mit beiden Töpfen einzeln und dem Ergebnis, und die Berechnung deckelt zusätzlich auf die gesetzlichen Höchstbeträge von 4.000 € und 1.200 €.

---

## 13.09.2026 — Schwerster Fehler bisher: Daten zweier Abrechnungen vermischt

Stefan hat seine eigene Abrechnung geprüft und **zwei Tage später die seiner Mutter**. Beide per Upload, keine Eingabe von Hand. Das Ergebnis war eine Mischung aus beiden.

Das ist die schwerste Fehlerart in diesem Produkt: Daten einer Person landen im Schreiben einer anderen, und niemand bemerkt es. Hier waren es zwei verschiedene Haushalte.

### Zwei Ursachen, die zusammenwirkten

**1. Der Zwischenspeicher wurde still geladen.** `App.jsx` holte einen gespeicherten Entwurf beim Start automatisch ins Formular, sofern er jünger als 30 Tage war. Zwei Tage liegen klar darunter. **Es gab dazu keinerlei Hinweis im Bildschirm**, der Nutzer konnte es nicht wissen.

`resetAll()` löscht den Entwurf zwar, ist aber nur über einen Knopf auf der Ergebnisseite erreichbar. Wer später neu von der Startseite anfängt, kommt dort nie vorbei.

**2. Die Erkennung mischte, statt zu ersetzen.** Ein Einzeiler in `Wohnung.jsx`:

```js
setWerte(p => ({ ...p, ...data.werte }))
```

Positionen, die in der neuen Abrechnung vorkamen, wurden korrekt überschrieben. Positionen, die es dort **nicht** gab, blieben mit dem alten Betrag stehen. Genau daraus entsteht eine Mischung statt eines vollständigen Austauschs.

Nachgestellt mit zwei Beispielabrechnungen:

| Posten | Abrechnung A | Abrechnung B | vorher im Bericht | jetzt |
|---|---|---|---|---|
| Grundsteuer | 247,97 | 198,40 | 198,40 | 198,40 |
| Müllbeseitigung | 236,66 | 151,20 | 151,20 | 151,20 |
| Hauswart | 48,60 | 62,10 | 62,10 | 62,10 |
| Gartenpflege | 41,40 | nicht vorhanden | **41,40** | entfällt |
| Schornsteinreinigung | 1,86 | nicht vorhanden | **1,86** | entfällt |
| Aufzug | 180,00 | nicht vorhanden | **180,00** | entfällt |

Drei fremde Posten über 223,26 € im Bericht, die in der geprüften Abrechnung nicht stehen.

### Behoben

**Der Entwurf wird nicht mehr angewendet, sondern angeboten.** Das Formular bleibt leer, bis der Nutzer entscheidet. Auf dem Wohnungs-Schritt erscheint ein Feld mit Datum und Abrechnungsjahr des gespeicherten Stands und zwei gleichberechtigten Knöpfen: „Dort weitermachen" oder „Neue Abrechnung prüfen". Keiner ist vorausgewählt, weil nur der Nutzer weiß, welcher Fall vorliegt.

Die 30-Tage-Frist zu verkürzen hätte den Fehler nur seltener gemacht, nicht beseitigt. Wer zwei Abrechnungen am selben Tag prüft, wäre weiter betroffen gewesen.

**Die Erkennung ersetzt jetzt.** Ein Analyselauf wertet immer alle hochgeladenen Dateien gemeinsam aus, sein Ergebnis ist also das vollständige Bild dieser einen Abrechnung. Was vorher im Formular stand, gehört zu einer anderen.

Preis dafür: Wer vor dem Upload schon von Hand Beträge eingetippt hat, verliert sie. Das ist der harmlosere Fall, weil ein leeres Feld sofort auffällt. Ein falsch gefüllter Betrag aus einer fremden Abrechnung fällt niemandem auf.

### Rückfallsicherung in der automatischen Prüfung

Der schuldige Einzeiler sieht harmlos aus und würde beim nächsten Umbau leicht wieder entstehen. `scripts/seo-check.mjs` verbietet das Muster deshalb jetzt im Quelltext.

Beim Einbauen lieferte die Prüfung prompt einen Fehlalarm: Sie meldete den **Kommentar**, der den alten Code als Beleg zitiert. Kommentarzeilen werden jetzt ausgenommen. Gegengeprüft in drei Schritten: sauber, Fehler künstlich wieder eingebaut → schlägt an, zurückgesetzt → wieder sauber.

---

## 11.09.2026 (zweiter Durchgang) — Reparaturen bestätigt, Steuerseite umgebaut, zwei weitere Fehler gefunden

Stefan hat mit derselben Abrechnung erneut getestet, inklusive der absichtlich doppelt hochgeladenen Seite.

### Die Reparaturen greifen

| | vorher | jetzt |
|---|---|---|
| Erkannte Positionen | 24 | **21** |
| CO2-Abgabe 12,00 € (erfunden) | im Bericht | **weg** |
| Entwässerung 25,00 € (erfunden) | im Bericht | **weg** |
| Gemeinschaftsantenne 78,00 € (erfunden) | im Bericht | **weg** |
| Wasserversorgung | „Stark erhöht", Doppelberechnung behauptet | **Unauffällig** |
| Heizkosten | Beanstandung | **Unauffällig** |
| Beanstandungen im Brief | 6 | **1** |

Der Erklärblock zu Verbrauchsposten steht wie vorgesehen auf Seite 2.

### Neuer Fehler 1: Die Summe im Brief enthielt Positionen, die im Brief nicht vorkamen

Der Brief führte **nur** die Versicherungen auf (300,88 € über dem Richtwert). Die Summenzeile darunter zeigte trotzdem **456,87 €**. Die Differenz von 155,98 € stammte aus Grundsteuer (73,98 €) und Müllbeseitigung (82,00 €). Beide stehen im Bericht als „Erhöht", erreichen aber die Schwelle für eine Beanstandung nicht und tauchen im Brief deshalb gar nicht auf.

Nach Stefans Maßstab („der Vermieter darf zu unseren Aussagen keine Rückfragen haben") ist das der schlimmste Fehlertyp: Der Vermieter fragt, wie die Zahl zustande kommt, und der Mieter kann es nicht erklären.

**Ursache:** Die Zeile benutzte `result.moegliche_ersparnis`, und das summiert alle Überschreitungen, auch die nicht beanstandeten. Für den Bericht richtig, für den Brief falsch.

**Behoben:** Jeder Beanstandungsgrund trägt jetzt seinen eigenen Betrag (`betrag` in `analyse.js`), und der Brief bildet die Summe aus genau den Gründen, die er auch auflistet. Fehlt bei einem Grund der Betrag, entfällt die Summenzeile ganz, statt eine unvollständige Zahl zu zeigen. Das betrifft die Prüfhinweise zu Kabelanschluss und CO2-Abgabe, die keinen Vergleichswert haben und deshalb bewusst keinen Betrag tragen.

Ergebnis im Testfall: **300,88 €**, exakt die eine aufgeführte Position.

### Neuer Fehler 2: „Seite 1/3" bei einem vierseitigen PDF

Der Kopf zählte die enthaltenen Teildokumente (Bericht, Brief, Steuerseite), nicht die gedruckten Seiten. Sobald die Postentabelle über eine Seite hinauslief, hatte das PDF vier Seiten und trug trotzdem „1/3". Jetzt kommt die Zahl über die `render`-Funktion von react-pdf, also aus dem tatsächlichen Satz.

### Steuerseite umgebaut

Stefans Vorgabe: „Der Steuertipp gefällt mir nicht. Hier nochmal den Vermieter anzuschreiben ist doch unnötig. Hier soll der Kunde nur sehen welche Posten er in seiner Steuererklärung [einträgt] und an welcher Stelle."

**Entfernt:** das zweite Musterschreiben an den Vermieter. Der Kunde hat auf der Seite davor bereits ein Schreiben; ein zweites in derselben Sache erzeugt Arbeit, die meist unnötig ist, weil viele Abrechnungen den Arbeitskostenanteil ohnehin gesondert ausweisen.

**Neu: die beiden Töpfe des § 35a EStG getrennt.** Bisher warf der Code alle Positionen in eine Summe. Das war für den Nutzer wertlos, weil das Gesetz zwei Töpfe mit verschiedenen Höchstbeträgen kennt, die auch getrennt eingetragen werden:

| Topf | Vorschrift | Höchstbetrag | im Testfall |
|---|---|---|---|
| Haushaltsnahe Dienstleistungen | § 35a Abs. 2 EStG | 4.000 €/Jahr | Hauswart, Schnee, Hausreinigung, Gartenpflege = **341,55 €** |
| Handwerkerleistungen | § 35a Abs. 3 EStG | 1.200 €/Jahr | Schornsteinreinigung, Rauchwarnmelder = **9,75 €** |

**Neu: wo es hingehört.** Beide Beträge gehören in die *Anlage Haushaltsnahe Aufwendungen*. Dazu der Hinweis, dass Steuerprogramme wie Taxfix, WISO, Check24 oder Elster ohnehin nach genau diesen zwei Zahlen fragen und die 20 Prozent samt Höchstbetragsprüfung selbst rechnen.

**Bewusst ohne Zeilennummer.** Die Formulare haben sich 2023 geändert, seitdem gibt es die eigene Anlage. Quellen nennen widersprüchliche Zeilennummern, je nach Bezugsjahr. Eine falsche Zeilennummer wäre schlimmer als keine.

### Nachtrag am selben Tag: Tabelle mit jedem einzelnen Posten

Stefans Korrektur: „Die ganzen Steuer-Apps fragen die einzelnen Posten ab wie Müll, Straßenreinigung, etc." und danach „Posten wie Winterdienst, Rauchmelder etc. werden einzeln abgefragt, zumindest bei den Apps und Steuerhelfern."

Damit reichen zwei Summen nicht. Fragt Taxfix nach den Müllgebühren und im Bericht steht nichts dazu, weiß der Kunde nicht, ob er sie übersehen hat oder ob sie nicht zählen.

**Neu:** eine Tabelle mit **jedem** Posten der Abrechnung und seiner Einordnung, auch den nicht begünstigten, jeweils mit Begründung. Vier Antworten sind möglich:

| Antwort | Bedeutung |
|---|---|
| haushaltsnahe Dienstleistung | § 35a Abs. 2 EStG |
| Handwerkerleistung | § 35a Abs. 3 EStG |
| zählt nicht | mit Begründung, siehe unten |
| kommt darauf an | nur „Sonstige vereinbarte Betriebskosten" |

#### Ausgerechnet Stefans Beispiele sind die nicht begünstigten, und die Abgrenzung ist feiner als gedacht

BFH, Urteil vom 13.05.2020, VI R 4/18, Leitsatz 1 im Wortlaut von bundesfinanzhof.de:

> „Die Reinigung der Fahrbahn einer öffentlichen Straße ist ‑‑anders als die Reinigung des öffentlichen Gehwegs vor dem Haus‑‑ nicht als haushaltsnahe Dienstleistung nach § 35a Abs. 2 EStG begünstigt."

Daraus folgt die Trennung, die jetzt im Code steht: **Straßenreinigung nein, Winterdienst und Gehwegreinigung vor dem Haus ja.** Beide stehen in der Abrechnung oft in einer Zeile und wurden bisher gemeinsam behandelt.

Leitsatz 2 desselben Urteils ist ebenfalls vermerkt: Arbeiten in der Werkstatt des Handwerkers sind nicht nach § 35a Abs. 3 EStG begünstigt.

**Müllgebühren:** nicht begünstigt, weil die eigentliche Leistung außerhalb des Haushalts stattfindet. Bisher nur Finanzgerichte, eine BFH-Entscheidung steht aus (die Revision ging verspätet ein). Der Bericht sagt genau das, statt ein sicheres Nein zu behaupten.

**„Sonstige vereinbarte Betriebskosten"** bekommt bewusst keine Ja-oder-Nein-Antwort. Was darunter abgerechnet wurde, steht nur im Mietvertrag: Dachrinnenreinigung wäre eine Handwerkerleistung, eine Gebühr wäre es nicht. Ein pauschales Urteil wäre in beide Richtungen falsch.

Nur die Sammelzeilen („Heizkosten & Warmwasser (kombiniert)", „Straßenreinigung & Winterdienst (kombiniert)", „Versicherungen (kombiniert)") tragen keine Einordnung. Das ist gewollt, sie mischen begünstigte und nicht begünstigte Anteile; ihre Einzelposten stehen darunter.

**Beibehalten, weil es sonst falsch würde:** der Hinweis, dass nur der Arbeits-, Fahrt- und Maschinenkostenanteil absetzbar ist, nicht das Material, und dass viele Abrechnungen diesen Anteil bereits in einem eigenen Abschnitt ausweisen. Wer den findet, soll diese Zahlen nehmen.

### Zwischenfall bei der Umsetzung

Das Skript, das den Beanstandungsgründen ihre Beträge angehängt hat, setzte `rw` auch dort ein, wo die Variable nicht existiert (Kabelanschluss, CO2-Abgabe). Die Konsistenzprüfung hat das sofort gemeldet: neun Abstürze in 824 Einzelprüfungen. Behoben, danach wieder 950 Prüfungen ohne Verletzung.

---

## 11.09.2026 — Echttest mit Stefans eigener Abrechnung: drei erfundene Positionen, Verbrauchsposten werden nicht mehr beanstandet

Der wichtigste Eintrag seit Projektbeginn. Stefan hat seine echte Abrechnung (ABG Frankfurt Holding, 80,55 m², Abrechnungsjahr 2025) durch den fertigen Funnel geschickt. Das Ergebnis war unbrauchbar, und die Ursachenanalyse hat zwei grundsätzliche Fehler freigelegt.

### Fehler 1: Die Erkennung hat drei Positionen erzeugt, die es nicht gibt

Im Prüfbericht standen:

| Position | Betrag | steht auf der Abrechnung? |
|---|---|---|
| CO2-Abgabe | 12,00 € | nein (echter Wert wäre 80,87 €) |
| Entwässerung | 25,00 € | nein |
| Gemeinschaftsantenne und SAT-Anlage | 78,00 € | nein |

**Der Beweis ist arithmetisch eindeutig:**

| | |
|---|---|
| Summe aller erkannten Posten | 3.279,84 € |
| Aufgedruckte Endsumme der Abrechnung | 3.164,84 € |
| Differenz | **115,00 €** |
| 12,00 + 25,00 + 78,00 | **115,00 €** |

Ohne die drei stimmt die Summe auf den Cent. Alle übrigen Werte hatte die Erkennung korrekt gelesen, auch die schwierigen Sammelposten (Kaltwasser aus fünf Zeilen, Versicherungen aus vier).

Aus dem Bericht wurde ein Schreiben an den Vermieter, das Positionen beanstandet, die nicht existieren.

#### Die Gegenmaßnahme: Betragsabgleich gegen die Zeilen-Abschrift

Im Prompt stand längst „Erfinde keine Werte". Das reicht nicht. Eine Anweisung an ein Sprachmodell ist eine Bitte, keine Garantie. Gebraucht wird eine Prüfung, die unabhängig vom Modell rechnet.

Das Modell liefert bereits ein Feld `zeilenErfasst`, eine reine Abschrift jeder gedruckten Kostenzeile. **Dieses Feld wurde angefordert und danach nie verwendet.** Genau dort saß die Lücke.

Neu in `api/analyse-foto.js`: Ein Betrag wird nur übernommen, wenn er sich aus **direkt aufeinanderfolgenden** Zeilen der Abschrift addieren lässt. Sonst fällt er weg und das Feld bleibt leer.

Warum zusammenhängende Blöcke und nicht beliebige Kombinationen: Ein erster Entwurf erlaubte bis zu sechs frei gewählte Zeilen. Der Test mit den echten Zahlen hat ihn sofort widerlegt. Die erfundenen 78,00 € galten als belegt, weil sich aus 26 Zeilen über 200.000 Kombinationen bilden lassen und darunter zufällig eine mit Summe 78,00 war. Echte Sammelposten stehen auf einer Abrechnung dagegen immer untereinander:

```
Heizung        = Grundanteil + Verbrauchsanteil            (2 Zeilen)
Warmwasser     = Grundanteil + Verbrauchsanteil            (2 Zeilen)
Versicherungen = Feuer + Haftpflicht + Sturm + Leitungswasser (4 Zeilen)
Kaltwasser     = Wasser + Legionellen + Miete + Kanal + Service (5 Zeilen)
```

Die Blockprüfung braucht rund 340 statt 200.000 Vergleiche, ist also schneller **und** strenger. Gegengeprüft an Stefans Fall: alle sieben echten Posten behalten, alle drei erfundenen verworfen, keine Fehlentscheidung.

#### Zusätzlich: doppelte Dateien werden aussortiert

Stefan hatte dieselbe Seite absichtlich zweimal hochgeladen, um zu sehen, ob das auffällt. Es fiel nicht auf. Zweimal dieselbe Seite bedeutet zweimal dieselben Kostenzeilen und damit die Gefahr der Doppelzählung. Byte-identische Uploads werden jetzt vor dem Senden verworfen.

Grenze, die man kennen muss: Zwei **Fotos** derselben Papierseite sind nie byte-identisch. Dafür ist der Betragsabgleich zuständig, der unabhängig davon arbeitet.

#### Und: der Summenabgleich sagt jetzt, in welche Richtung es abweicht

Die Prüfung in `Posten.jsx` existierte bereits und hätte bei 115 € anschlagen müssen. Ihr Text sprach aber ausschließlich von „möglicherweise fehlt ein Posten", also vom umgekehrten Fall. Die Richtungen sind fachlich völlig verschieden:

- Summe zu **niedrig** → ein Posten wurde übersehen, meist harmlos.
- Summe zu **hoch** → es ist etwas erfasst, das nicht auf der Abrechnung steht. Der gefährliche Fall.

### Fehler 2: Verbrauchsabhängige Posten wurden beanstandet

Stefans Vorgabe: „Verbrauchszahlen können nicht beanstandet werden, da sie vom Verbrauch abhängig sind. Jeder verbraucht anders."

Das ist fachlich richtig und war bisher verletzt. Der Bericht warf bei Wasser sogar „mögliche Doppelberechnung!" aus, allein weil der Betrag 84 % über dem DMB-Wert lag.

Der DMB-Wert ist ein Durchschnitt **pro Quadratmeter** (Primärquelle geprüft: „Alle Betriebskostenarten im Überblick", DMB, 18.12.2025, Wasser und Abwasser gemeinsam 0,29 €/m²/Monat). Wasserverbrauch hängt aber an der Personenzahl, nicht an der Fläche. Stefans Abrechnung weist 113,64 m³ im Jahr aus, bei etwa 45 m³ pro Person also zwei bis drei Personen. Die Abweichung ist vollständig durch den Verbrauch erklärt.

Wer einen hohen Verbrauch beanstandet, bekommt zu Recht die Antwort, dass die Zähler das eben anzeigen, und verliert Glaubwürdigkeit für die Positionen, bei denen er recht hat.

**Neu:** Heizung, Warmwasser und Wasser erzeugen keine Beanstandung mehr. Sie werden weiterhin angezeigt und eingeordnet, aber als Information. Bei Heizung bleibt ein echter Prüfpunkt erhalten, der nichts mit der Höhe zu tun hat: Der Verbrauchsanteil muss nach § 7 Abs. 1 HeizkostenV zwingend zwischen 50 und 70 Prozent liegen.

Der Flächenvergleich bleibt unverändert dort, wo er aussagekräftig ist: bei **fixen** Kosten wie Grundsteuer, Versicherungen, Müll, Hausreinigung, Gartenpflege, Hausmeister.

### Ergebnis desselben Falls nach den Änderungen

| | vorher | nachher |
|---|---|---|
| Erfasste Gesamtkosten | 3.279,84 € | **3.164,84 €** (= Abrechnung) |
| Beanstandungen im Brief | 6 | **1** |
| davon sachlich haltbar | 1 | 1 |
| „mögliche Doppelberechnung" | ja | nein |

Übrig bleibt die Beanstandung, die tatsächlich trägt: Die vier Gebäudeversicherungen summieren sich auf 600,53 € und liegen damit 100 % über dem DMB-Wert. Versicherung ist eine fixe Kostenart, hier ist der Vergleich zulässig und die Nachfrage berechtigt.

### Weitere Korrektur im Brief

„Summe der beanstandeten Positionen 684,43 €" war falsch beschriftet. Die beanstandeten Positionen summierten sich auf 1.584,79 €; die 684,43 € waren der Betrag oberhalb der Richtwerte. Wer den Brief so abschickt, nennt dem Vermieter eine Zahl, die er auf Nachfrage nicht herleiten kann. Beschriftung jetzt: „Betrag oberhalb der DMB-Vergleichswerte".

### Die Regel wird jetzt auch erklärt, statt nur angewendet

Stefans Vorgabe: „Das Verbrauchsposten nicht beanstandet werden und warum muss erklärt werden. In den FAQ und auch auf der Abrechnung selbst."

Der Grund ist zwingend: Seit der Änderung sieht der Kunde bei Heizung und Wasser den Status „unauffällig", obwohl der Betrag sichtbar über dem Richtwert liegt. Ohne Erklärung wirkt das wie ein Fehler im Bericht, und zwar genau an der Stelle, an der besonders sorgfältig gearbeitet wurde.

**Drei neue FAQ-Einträge** (`src/config/faq.js`, wandern automatisch ins FAQPage-Markup für Google, geprüft in `dist/faq/index.html`):

1. Warum Heizung, Warmwasser und Wasser nicht beanstandet werden.
2. Heißt das, bei Heizkosten kann man gar nichts prüfen? (Antwort: nein, siehe unten)
3. Wann wird ein Posten überhaupt auffällig genannt? (die drei Befundarten)

**Erklärblock im Prüfbericht selbst** (`src/pdf/AbrechnungPDF.jsx`), erscheint nur, wenn tatsächlich Verbrauchsposten erfasst sind.

### Korrektur an einer Annahme: bei Heizkosten ist sehr wohl etwas beanstandbar

Stefan hatte vermutet, man könne dem Kunden bei Verbrauchsposten „wenn überhaupt dazu raten, die Posten zu prüfen". Das stimmt für die **Höhe** des Verbrauchs, aber nicht für die **Art der Abrechnung**. Dort liegen sogar die stärksten Rechte, die Mieter überhaupt haben. Wortlaut an der Primärquelle geprüft (gesetze-im-internet.de):

| Vorschrift | Inhalt | Rechtsfolge |
|---|---|---|
| § 7 Abs. 1 Satz 1 HeizkostenV | mindestens 50, höchstens 70 Prozent nach erfasstem Verbrauch verteilen | feste Vorgabe, Verstoß eindeutig feststellbar |
| § 12 Abs. 1 Satz 1 HeizkostenV | nicht verbrauchsabhängig abgerechnet | **15 Prozent Kürzungsrecht** |
| § 12 Abs. 1 Satz 2 HeizkostenV | keine fernablesbare Ausstattung entgegen § 5 Abs. 2 oder 3 | **3 Prozent Kürzungsrecht** |
| § 12 Abs. 1 Satz 3 HeizkostenV | Informationen nach § 6a nicht oder unvollständig mitgeteilt | **3 Prozent Kürzungsrecht** |

Das sind binäre Prüfungen mit klarer Rechtsfolge. Ein Vermieter kann dagegen nichts einwenden, anders als gegen eine statistische Abweichung. Ein 15-Prozent-Kürzungsrecht ist außerdem betragsmäßig meist mehr wert als jeder statistische Befund.

Diese Prüfungen sind noch **nicht implementiert**, aber als Backlog-Punkt festgehalten, weil sie besser zum Anspruch passen als alles, was auf Durchschnittswerten beruht. Voraussetzung wäre, dass die Erkennung Grund- und Verbrauchsanteil getrennt ausliest, was sie bei Stefans Abrechnung bereits getan hat (251,88 + 448,93).

### Zur Frage nach der Personenanzahl

Stefan hat gefragt, ob eine Abfrage der Haushaltsgröße die Prüfung genauer machen würde. Einschätzung: Sie würde die **Einordnung** verbessern (Aussage „113,64 m³ bei drei Personen entspricht dem Üblichen" statt eines Flächenvergleichs), aber **keinen Beanstandungsgrund** schaffen. Der Vermieter rechnet ab, was der Zähler zeigt.

Dagegen sprechen ein zusätzliches Pflichtfeld im Formular und ein zusätzliches personenbezogenes Datum (Haushaltsgröße, Art. 5 Abs. 1 lit. c DSGVO, Datensparsamkeit). Dafür spricht wenig, was nicht auch ohne ginge: Der Verbrauch in Kubikmetern steht ohnehin auf der Abrechnung und ließe sich direkt auslesen. Empfehlung deshalb: nicht als Pflichtfeld.

### Offen

Die Vorauszahlung (3.360,00 €) wurde im Testlauf nicht erfasst, deshalb fehlte im Bericht der Hinweis auf das Guthaben von 195,16 €. Die Logik dafür existiert und funktioniert (geprüft: Saldo wird korrekt als Guthaben ausgewiesen, samt Hinweis „trotzdem inhaltlich prüfen"). Warum das Feld leer blieb, ist noch zu klären.

---

## 11.09.2026 — Gedankenstriche entfernt, Überschrift bricht nicht mehr um, Search-Console-Befund

### Keine Gedankenstriche mehr im sichtbaren Text

Stefans Vorgabe: „Ich mag generell keine Gedankenstriche. Das sieht sofort nach KI aus."

Gezählt: 525 Vorkommen von `—` und `–` im Projekt. Davon 259 in Code-Kommentaren, die niemand außer uns liest, und **330 in nutzersichtbarem Text**. Nur die 330 wurden ersetzt; Kommentare bleiben unangetastet.

Die Ersetzung lief regelbasiert, weil ein blindes Suchen-und-Ersetzen im Deutschen Unsinn produziert:

| Fall | Regel | Beispiel |
|---|---|---|
| Zahlenbereich | „bis" | „9,99 € – 12,99 €" wird „9,99 € bis 12,99 €" |
| vor „und" / „oder" | Strich ersatzlos weg | „für 2025 – und stoßen" wird „für 2025 und stoßen" |
| vor „z. B.", „etwa", „nicht" | Komma | |
| nach vollständigem Satz vor Großbuchstabe | Punkt | |
| vor Artikel („der", „die", „ein" …) | Doppelpunkt | leitet eine Erläuterung ein |
| sonst vor Kleinbuchstabe | Komma | |

Der erste Durchlauf mit einfacheren Regeln erzeugte holprige Stellen wie „für das Jahr 2025, und stoßen dort" und „Fristen und Verjährung, was Mieter wissen müssen". Deshalb wurde vom Sicherungsstand zurückgesetzt und mit den verfeinerten Regeln neu gelaufen, danach eine Stichprobe von zwölf zufälligen Änderungen gelesen. Ein Titel wurde von Hand auf einen Doppelpunkt korrigiert.

### Überschrift bricht auf dem Handy nicht mehr um, Schlagwörter bleiben drin

Erster Versuch an diesem Tag war falsch und wurde zurückgenommen: Um den Umbruch zu vermeiden, war „Nebenkostenabrechnung" durch „Deine Nebenkosten" ersetzt worden. Stefan hat widersprochen, zu Recht. Das Wort aus der H1 zu nehmen hätte genau das Ranking-Problem verschärft, das im Abschnitt darunter dokumentiert ist. Die H1 ist für Google das stärkste Einzelsignal einer Seite, und „Nebenkostenabrechnung" und „Mieter" sind die beiden Begriffe, um die es geht.

**Die Ursache war nie das Wort, sondern die feste Schriftgröße.** Gemessen im Browser mit der echten Schrift (Poppins 600):

| | |
|---|---|
| „Nebenkostenabrechnung" bei 30 px | **391 px breit** |
| verfügbar auf 360-px-Display (nach 48 px Seitenpolster) | **312 px** |

Das Wort passte also schlicht nicht und wurde mitten im Wort getrennt.

**Lösung:** `clamp(20px, 6.4vw, 30px)`, die Schriftgröße skaliert mit der Fensterbreite. Nachgerechnet:

| Gerätebreite | verfügbar | Schrift | Wortbreite | passt |
|---|---|---|---|---|
| 320 px | 272 px | 20,5 px | 267 px | ja |
| 360 px | 312 px | 23,0 px | 300 px | ja |
| 390 px | 342 px | 25,0 px | 326 px | ja |
| 430 px | 382 px | 27,5 px | 358 px | ja |
| ab 469 px | 421 px | 30,0 px | 391 px | ja |

**Endgültige Fassung, von Stefan ausgewählt.** Die Zwischenfassung „Nebenkostenabrechnung prüfen, für Mieter, in wenigen Minuten" las sich wie eine Aufzählung von Bruchstücken. Stefan hat außerdem „in 3 Schritten" statt „in wenigen Minuten" angeregt. Sechs Varianten wurden im Browser auf tatsächliche Textbreite vermessen; nur zwei passten auf Handy und Desktop ganz ohne Umbruch. Gewählt:

```
FÜR MIETER                 ← klein, gesperrt, Markenfarbe
Nebenkostenabrechnung
in 3 Schritten prüfen      ← Markenfarbe
```

Drei Punkte dazu:

1. Die Vorzeile steht **innerhalb** des `h1`-Elements. Dadurch zählt „Mieter" für Google zur Überschrift, obwohl es optisch kleiner gesetzt ist. Als eigenes Element darüber ginge das Signal verloren.
2. Die Dreiteilung macht Kommas überflüssig. Genau daran klang die Vorfassung unrund.
3. „in 3 Schritten" deckt sich mit dem Block „So läuft es ab" direkt darunter, der genau drei Schritte zeigt. Wer die Anzahl dort ändert, muss diese Zeile mitändern, sonst widerspricht sich die Seite.

Im vorgerenderten HTML wird daraus ein durchlaufender Satz („Für Mieter: Nebenkostenabrechnung in 3 Schritten prüfen"), weil HTML die Zeilen sonst zu „MieterNebenkosten" verschmelzen würde. Beide Stellen müssen bei Änderungen gleich bleiben, sonst sieht Google eine andere Überschrift als der Besucher. Als Hinweis im Vorrender-Skript vermerkt.

Ergänzend steht „Nebenkostenabrechnung" jetzt auch im ersten Satz des Fließtextes („Du hast als Mieter deine Nebenkostenabrechnung bekommen …"), zusammen mit dem Synonym „Betriebskostenabrechnung".

### Keine Schrägstriche mehr im sichtbaren Text

Stefans Vorgabe. 26 Stellen ersetzt, jede von Hand entschieden, weil je nach Bedeutung etwas anderes passt:

| Fall | Beispiel |
|---|---|
| Aufzählung | „Müllbeseitigung / Abfallentsorgung" wird „… und …" |
| Bindestrich-Verkürzung | „Gebäude-/Feuerversicherung" wird „Gebäude- und Feuerversicherung" |
| Synonyme (hier wäre „und" sachlich falsch) | „Hauswart / Hausmeister" wird „Hauswart (Hausmeister)" |
| Alternativen | „Vermieter / Hausverwaltung" wird „… oder …" |

Vorher geprüft, dass `label` nur zur Anzeige dient und nicht zum Erkennen von Posten. Das Erkennen läuft über die 33 `aliases`-Listen, die unangetastet blieben. Die Konsistenzprüfung über 68 Konstellationen bestätigt das.

### Gedankenstrich im Vorrender-Skript gefunden

`scripts/prerender.mjs` erzeugt den HTML-Text, **den Google sieht**, und setzte die beiden Überschriftzeilen mit einem Gedankenstrich zusammen. Vier weitere Stellen im vorgerenderten Startseitentext ebenfalls. Alle ersetzt. Kontrolliert durch `grep` im gebauten `dist/`: übrig bleibt genau ein Vorkommen, und das steht in einem HTML-Kommentar.

### Search-Console-Befund: es ist kein Produktproblem

Anlass war Stefans Satz „Mir gehen für NebenkostenRadar die Ideen aus." Die Leistungsdaten vom 13.06. bis 08.09.2026 zeigen die Ursache sehr genau:

| Kennzahl | Wert |
|---|---|
| Impressionen | 992 |
| Klicks | 34 |
| **Durchschnittliche Position** | **38,6** (Seite 4) |

Die **einzige** Suchanfrage mit Klicks ist der eigene Markenname („nebenkostenradar", 7 Klicks). Alle inhaltlichen Anfragen haben **null Klicks bei vorhandenen Impressionen**, darunter „nebenkostenabrechnung prüfen lassen online" mit 21 Impressionen: genau die Anfrage eines kaufbereiten Nutzers, 21-mal auf Seite 4 angezeigt.

Damit ist die Lage eindeutig: kein Produktproblem, kein Konversionsproblem, sondern ein Rangproblem. Und die größte Änderung an der Sichtbarkeit, die die Seite je erfahren hat (22 statt 10 Artikel plus die technischen Korrekturen), ist erst 24 Stunden alt und wirkt sich typischerweise nach vier bis zwölf Wochen aus.

Vollständige Auswertung mit Handlungsvorschlägen in `planung/wo-es-wirklich-klemmt.md`.

---

## 11.09.2026 — Aufblitzen beim Laden behoben: Startbundle von 1,72 MB auf 423 kB

Stefans Beobachtung: „Während die Seite lädt sieht man kurz für den Bruchteil einer Sekunde die Homepage ohne Gestaltung (praktisch der reine Text in schwarz auf weißem Hintergrund). Sehr kurz aber man registriert es als Anwender."

### Das war eine Nebenwirkung meiner eigenen Änderung vom Vortag

Bis zum 10.09.2026 lieferte die Startseite ein leeres `<div id="root"></div>` aus — es gab schlicht nichts, was hätte aufblitzen können. Mit dem Vorrendern steht dort jetzt echter Text. Den zeigt der Browser sofort an; die Gestaltung entsteht aber erst, wenn React gestartet ist, weil sämtliche Stile als JavaScript-Objekte in `theme.js` liegen und es gar kein Stylesheet gibt.

Je länger React zum Starten braucht, desto länger ist der ungestaltete Zustand sichtbar.

### Warum React so lange brauchte

Das Startbundle war **1,72 MB** groß. Der mit Abstand größte Brocken: `@react-pdf/renderer` samt pdfkit und fontkit — eine vollständige PDF-Maschine. Gebraucht wird sie ausschließlich **nach dem Kauf**, auf den Seiten Download und Konto. Jeder Besucher der Startseite hat sie mitgeladen, ohne sie je zu benutzen.

Beide Seiten werden jetzt per `lazy()` nachgeladen. Vite legt sie dadurch in eigene Dateien.

| Datei | Größe | wird geladen |
|---|---|---|
| `index-*.js` (Start) | **423 kB** (vorher 1.749 kB) | immer |
| `PruefberichtDocument-*.js` | 1.331 kB | erst auf Download/Konto |
| `Download-*.js` | 8 kB | erst auf Download |
| `Konto-*.js` | 3 kB | erst auf Konto |

Was jeder Besucher beim ersten Aufruf lädt, ist damit um **76 %** kleiner (gzip: 601 kB → 127 kB). Das verkürzt nicht nur das Aufblitzen, sondern verbessert auch die Ladezeit insgesamt — besonders auf dem Handy im Mobilfunknetz, wo ein großer Teil der Zielgruppe unterwegs ist.

### Zusätzlich: der Zwischenzustand ist jetzt gestaltet

Ein kurzer Moment bleibt technisch unvermeidbar. Damit er nicht nach einem Rohdokument aussieht, liegt in `index.html` jetzt ein kleines Stylesheet für die Klasse `.vorab`, mit der `scripts/prerender.mjs` den vorgerenderten Inhalt umschließt: Markenschrift, Markenfarben, Satzbreite, Tabellenrahmen.

Zwei bewusste Entscheidungen dabei:

- **Inline statt als Datei.** Ein externes Stylesheet wäre ein zusätzlicher Netzwerkabruf — und genau währenddessen wäre der ungestaltete Zustand wieder sichtbar.
- **Kein `display:none`.** Den vorgerenderten Text vor Nutzern zu verstecken und ihn Suchmaschinen zu zeigen, ist genau das Muster, das Google als Verschleierung wertet. Der Zwischenzustand zeigt denselben Inhalt wie die fertige Seite, nur schlichter.

Die Klasse `.vorab` verschwindet, sobald React den Inhalt von `#root` ersetzt — die Regeln können nicht in die fertige Seite hineinwirken.

### Neuer Fehlerfall, den das Nachladen mitbringt

Nachladen kann fehlschlagen: Netzaussetzer, Tunnel, oder ein Deploy, der die Datei ersetzt, während die Seite noch offen ist. React wirft dann einen Fehler und die Anwendung bleibt **weiß** — ausgerechnet auf der Download-Seite, also unmittelbar nach der Bezahlung.

Deshalb neu: `src/components/layout/NachladeFehler.jsx`, eine Fehlergrenze um die nachgeladenen Seiten. Sie zeigt einen ruhigen Hinweis mit Knopf zum Neuladen — und den entscheidenden Satz: *„Falls du bereits bezahlt hast: Deine Auswertung ist erstellt und wurde dir per E-Mail geschickt. Es ist nichts verloren gegangen."* Ohne diesen Satz müsste ein Kunde an dieser Stelle annehmen, sein Geld sei weg.

### Absicherung im Test

`scripts/seo-check.mjs` prüft jetzt zusätzlich die Größe des Startbundles (Grenze 600 kB). Ein einziger falsch platzierter Import einer schweren Bibliothek genügt, damit die PDF-Maschine wieder im Startbundle landet — und niemand merkt es, außer an einem Aufblitzen, das man leicht für eine Eigenheit des Browsers hält.

Gegenprobe: Grenze testweise auf 100 kB gesetzt → „Startbundle index-*.js ist 422 kB groß (Grenze 100 kB)". Zurückgesetzt → wieder fehlerfrei.

### Verifikation

| Prüfung | Ergebnis |
|---|---|
| `npm run check` | fehlerfrei |
| SEO-Check über 29 Seiten | 0 Verstöße |
| Startbundle | 423 kB (Grenze 600 kB) |
| `.vorab`-Klasse in `/`, `/faq`, `/ratgeber`, Artikelseiten | vorhanden |
| Regressionstests | 950 Prüfungen und 31 Eingaben, 0 Abweichungen |

### Nachtrag nach dem Deploy: Grenzwert war falsch kalibriert

Die Live-Messung hat einen Fehler in meiner eigenen Absicherung gezeigt. Ich hatte die Bundle-Grenze auf 600 kB gesetzt — kalibriert am **lokalen** Build (423 kB). Der Build auf Vercel ist mit denselben Quelldateien aber **638 kB** groß, vermutlich wegen frisch installierter, leicht abweichender Paketversionen.

Die Prüfung hätte beim echten Deploy also fälschlich angeschlagen. Grenze auf 900 kB angehoben: genug Luft für solche Schwankungen, aber weit unter den 1,7 MB des Ausgangsproblems — ein versehentlich eingebundenes `@react-pdf/renderer` (allein rund 1,3 MB) schlägt weiterhin sicher an.

Lehre daraus: Einen Schwellwert am lokalen Build zu eichen, wenn die Produktion woanders baut, ist genau die Art stiller Fehlkalibrierung, die später als „der Test spinnt" abgetan wird.

### Live-Messung nach dem Deploy

| Größe | vorher | jetzt |
|---|---|---|
| Startbundle übertragen (Brotli) | ~601 kB | **188 kB** |
| Startbundle entpackt | 1.749 kB | 638 kB |
| Enthält `@react-pdf`/pdfkit | ja | **nein** |

Der Zwischenzustand wurde nachgestellt, indem die Live-Seite ohne JavaScript gerendert wurde: Er zeigt jetzt Markenschrift, Markenfarben und eine gesetzte Satzbreite — ein schlichtes, aber gestaltetes Dokument statt schwarzem Text auf Weiß.

### Indexierung: Kontingent noch nicht zurückgesetzt

Der zweite Anlauf für die restlichen Artikel scheiterte erneut an „Kontingent überschritten" — Googles Grenze läuft über 24 Stunden ab Verbrauch, nicht bis Mitternacht.

Gute Nachricht dabei: Die Sitemap-Neueinreichung wirkt bereits. Der Aufzugskosten-Artikel stand vorher auf „URL ist Google nicht bekannt", jetzt auf **„Gefunden – zurzeit nicht indexiert"**, und Google nennt `sitemap.xml` als Fundquelle. Die Seiten sind also im System; die Einzelanmeldung beschleunigt nur noch.

---

## 10.09.2026 — Bild-Duplikate strukturell verhindert · Indexierung angestoßen

Stefans Vorgabe nach dem Deploy: „Bitte dafür sorgen, dass die Bilder immer einzigartig sind und sich nie wiederholen." Also nicht nur einmal aufräumen, sondern dauerhaft absichern.

### Der eigentliche Grund für die Duplikate: eine Sperre, die nie greifen konnte

`scripts/rechtsmonitor.mjs` hatte längst eine Duplikatsprüfung. Sie verglich so:

```js
bekannteBilder.some(url => url.includes(foto.id))
```

`foto.id` ist die Unsplash-Foto-ID, etwa `VZDzvfLnuBw`. In der Bild-URL kommt die aber **überhaupt nicht vor** — die sieht so aus:

```
https://images.unsplash.com/photo-1772588627342-5ec373e236d8
```

Der Vergleich war also immer `false`, die Sperre nie aktiv, und es wurde stets das erste Suchergebnis genommen. Genau dadurch teilten sich 22 Artikel acht Bilder. Der Code sah korrekt aus und tat nichts — die unangenehmste Sorte Fehler.

Verglichen wird jetzt über den Pfadbestandteil `photo-…`, der das Bild tatsächlich identifiziert. Query-Parameter (Breite, Qualität, UTM) bleiben außen vor, sonst gälten zwei Varianten desselben Bildes als verschieden.

### Drei weitere Schwachstellen, die dabei mit behoben wurden

1. **Premium-Bilder.** Die Unsplash-Suche liefert auch Unsplash+ Treffer (`plus.unsplash.com/premium_photo-…`). Die setzen ein kostenpflichtiges Abo voraus. Sie werden jetzt herausgefiltert.
2. **Feste Rückfallbilder.** Ohne API-Schlüssel gab es sechs fest verdrahtete URLs — bei mehreren Artikeln zum selben Thema also garantiert Dubletten. Ersetzt durch einen Pool von acht geprüften Bildern, aus dem nur unverbrauchte genommen werden.
3. **Stilles Aufgeben.** Fand die Suche kein freies Bild, nahm die alte Fassung trotzdem `kandidaten[0]` — also womöglich ein Duplikat. Jetzt wird mit zwei breiteren Suchbegriffen nachgefasst; bringt auch das nichts, gibt die Funktion `null` zurück und **der Artikel wird nicht eingefügt**, mit deutlicher Meldung im Log. Lieber ein Artikel weniger als ein wiederholtes Bild.

### Zusätzliche Absicherung im Test

Ein repariertes Skript allein genügt nicht — der Fehler war jahrelang unsichtbar. `scripts/seo-check.mjs` prüft jetzt zusätzlich alle Artikelbilder auf: doppelte Verwendung, Unsplash+ Premium-URLs, fehlende oder zu kurze Alt-Texte, und ob die Zahl der `bild`- und `bildAlt`-Einträge übereinstimmt.

Beide neuen Regeln wurden durch Gegenprobe verifiziert:

| Test | Ergebnis |
|---|---|
| Normalzustand | 0 Verstöße |
| Künstlich eingebautes Duplikat | erkannt: „Artikelbild doppelt verwendet: photo-1772588627342-… (Artikel 1 und 2)" |
| Künstlich eingebautes Premium-Bild | erkannt: „Unsplash+ Premium-Bild — kostenpflichtig, nicht zulässig" |
| Nach Zurücksetzen | wieder 0 Verstöße |

### Indexierung in der Search Console

Sitemap neu eingereicht (`https://nebenkostenradar.com/sitemap.xml`) — sie stand noch bei 13 erkannten Seiten, enthält jetzt 26.

Einzeln zur Indexierung angemeldet, bis Google das Tageskontingent gesperrt hat („Kontingent überschritten"):

| # | URL | Status vorher |
|---|---|---|
| 1 | `/faq` | URL war Google nicht bekannt |
| 2 | `/` | indexiert, wegen Umbau neu angemeldet |
| 3 | `/ueber-uns` | indexiert, wegen korrigiertem Canonical neu angemeldet |
| 4 | `/ratgeber/belegeinsicht-nebenkostenabrechnung-verlangen` | nicht bekannt |
| 5 | `/ratgeber/umlageschluessel-nebenkostenabrechnung-pruefen` | nicht bekannt |
| 6 | `/ratgeber/nicht-umlagefaehige-nebenkosten` | nicht bekannt |
| 7 | `/ratgeber/nebenkosten-nachzahlung-nicht-zahlen` | nicht bekannt |
| 8 | `/ratgeber/keine-nebenkostenabrechnung-erhalten` | nicht bekannt |
| 9 | `/ratgeber/nebenkostenabrechnung-formell-unwirksam` | nicht bekannt |

**Noch offen** (Kontingent erschöpft, frühestens am Folgetag möglich): `/ratgeber` sowie die Artikel zu Aufzugskosten, sonstigen Betriebskosten, Gartenpflege, Versicherungen, Leerstand und Abrechnung nach Auszug. Sie stehen alle in der neu eingereichten Sitemap und werden dadurch ohnehin gefunden — die Einzelanmeldung beschleunigt es nur.

Zum Stand: Die Property hatte vor dem Deploy 12 indexierte und 4 nicht indexierte Seiten.

### Live-Kontrolle nach dem Deploy

| Prüfung | Ergebnis |
|---|---|
| Alle 29 Seiten live: Canonical, og:url, Titel, twitter:title, og:image | 0 Probleme |
| `/og-bild.png` erreichbar | Status 200 |
| Ratgeber-Übersicht | 22 Karten, 22 Bilder, 22 eindeutig, 0 kaputt, 0 Premium |
| Startseite | Preise korrekt als „9,99 €", „Mieter" fünfmal im Quelltext |
| Sitemap live | 26 URLs |

---

## 10.09.2026 — Startseite entschlackt, Zielgruppe Mieter benannt, 22 eigene Artikelbilder

Drei Rückmeldungen von Stefan nach dem Durchsehen: wiederholte Bilder gehen nicht, die Startseite ist zu voll gepackt, und nirgends steht, dass es um die Nebenkostenabrechnung **für Mieter** geht.

### 1. Jeder Artikel hat jetzt ein eigenes Bild

Vorher teilten sich 22 Artikel acht Fotos — auf der Ratgeber-Übersicht standen dieselben Bilder zwei- bis dreimal direkt untereinander.

Über die Unsplash-Suche wurden 22 thematisch passende Bilder ermittelt, je eines pro Artikel: Wasserzähler an der Wand für den Wasserkosten-Artikel, Eimer und Besen im Hausflur für Hausmeisterkosten, Briefkästen an einer Hauswand für „keine Abrechnung erhalten", Umzugskartons für die Abrechnung nach Auszug, und so weiter.

**Lizenzrechtlich wichtig:** Ein großer Teil der Suchtreffer waren `plus.unsplash.com/premium_photo-*` — das sind **Unsplash+ Bilder, die ein kostenpflichtiges Abo voraussetzen**. Diese wurden gezielt herausgefiltert; verwendet werden ausschließlich `images.unsplash.com/photo-*` unter der kostenlosen Unsplash-Lizenz. Jede der 22 URLs wurde einzeln geladen und als funktionierend bestätigt. Alle Bilder haben einen beschreibenden Alt-Text.

Geprüft: 22 Artikel, 22 Bilder, 22 eindeutig, 0 Premium-Bilder, 0 ohne Alt-Text.

### 2. Startseite von acht auf fünf Blöcke

Die Startseite hatte rund 7.900 Zeichen und acht Abschnitte. Sie ist jetzt so aufgebaut, dass jeder Block genau eine Frage beantwortet:

| | Block | Beantwortet |
|---|---|---|
| 1 | Hero | Für wen ist das, und was bekomme ich? |
| 2 | Drei Schritte | Wie läuft das ab? |
| 3 | Beispielergebnis | Wie sieht das Ergebnis aus? |
| 4 | Preise | Was kostet es? |
| 5 | Weiterlesen | Wo erfahre ich mehr? |

**Nichts wurde gelöscht, alles verschoben** — und zwar dorthin, wo es inhaltlich hingehört:

| Block | Neuer Ort | Warum dort |
|---|---|---|
| „Was genau geprüft wird" | `/ueber-uns` | Wer wissen will, was geprüft wird, ist auf „Über uns" richtig |
| „Worauf die Prüfung beruht" | `/ueber-uns` | Quellen und Grundlagen gehören zur Vorstellung des Anbieters |
| „Was die Alternativen kosten" | `/faq` | Steht dort direkt unter der Frage „Warum sollte ich zahlen …?" |
| „Zahlung unter Vorbehalt" | `/faq` | Als eigene Frage: „Muss ich die Nachzahlung bezahlen, wenn ich widerspreche?" |

Der Beispielblock zeigt außerdem nur noch die drei beanstandeten Positionen statt aller fünf; die unauffälligen stehen als Zahl daneben. Das kürzt den Block, ohne das Ergebnis zu beschönigen. Der Briefausschnitt ist von der Startseite verschwunden — er bleibt in `src/config/beispiel.js` erhalten und ist dort als derzeit ungenutzt gekennzeichnet.

Nebeneffekt: `/ueber-uns` und `/faq` bekommen dadurch eigenständigen, substanziellen Inhalt statt dünner Seiten.

### 3. „Für Mieter" steht jetzt überall

Bisher stand nirgends, an wen sich das Angebot richtet — obwohl genau danach gesucht wird („nebenkostenabrechnung prüfen mieter"). Ergänzt an sieben Stellen:

- **Hero-Badge:** „Für Mieter · Unabhängig · Ohne Registrierung"
- **H1:** „Nebenkostenabrechnung prüfen — für Mieter, in wenigen Minuten"
- **Erster Satz:** „Du hast die Betriebskostenabrechnung für deine Mietwohnung bekommen …"
- **Seitentitel:** „Nebenkostenabrechnung für Mieter prüfen | NebenkostenRadar"
- **Meta-Beschreibung:** beginnt mit „Als Mieter …"
- **Untertitel im Kopfbereich:** „Nebenkosten prüfen — für Mieter"
- **Vorgerenderter Text** der Startseite

Dazu eine Abgrenzung, die vorher fehlte und rechtlich wichtig ist: „Für Wohnraummiete in Deutschland. Für Gewerbemietverträge und für Eigentümer gelten andere Regeln." Die geprüften Vorschriften — § 556 BGB, BetrKV, HeizkostenV — gelten so nur im Wohnraummietrecht; im Gewerbemietrecht ist vieles frei verhandelbar. Ohne diesen Hinweis hätte ein Gewerbemieter eine Auswertung bekommen können, die für seinen Vertrag nicht passt.

### Verifikation

| Prüfung | Ergebnis |
|---|---|
| `npm run check` | fehlerfrei |
| SEO-Check über 29 Seiten | 0 Verstöße |
| Artikelbilder | 22 eindeutig, 0 Premium, alle ladbar |
| Regressionstests | 950 Prüfungen und 31 Eingaben, 0 Abweichungen |
| Startseite Quelltext | 1.911 Zeichen (vorher 0), „Mieter" fünfmal enthalten |
| Ungenutzte Importe in Welcome.jsx | keine |

### Weiterhin offen

Die Ratgeber-Übersicht zeigt alle 22 Artikel ohne Filter oder Seitenaufteilung. Ab etwa 30 Artikeln wird das unübersichtlich — dann braucht es eine Aufteilung nach Kategorie.

---

## 10.09.2026 — Live-Check der veröffentlichten Seite: sieben Fehler gefunden und behoben

Auftrag von Stefan nach dem Deploy: „Seite bitte mal technisch und aus Anwendersicht komplett mit Plausibilitätsprüfungen durchchecken." Geprüft wurden alle 26 Sitemap-URLs plus die drei Rechtstexte, jeweils Quelltext und gerenderte Seite.

### Zuerst eine Korrektur an mir selbst

Im Eintrag weiter unten steht, die Sitemap sei „von Hand gepflegt" worden und habe den September-Artikel „nie bekommen". **Das war falsch.** `scripts/rechtsmonitor.mjs` baut die Sitemap seit dem 13.08.2026 bei jedem Lauf komplett neu auf; der Grundsteuer-Artikel stand dort sehr wohl drin. Was ich gesehen hatte, war eine veraltete Kopie von `public/sitemap.xml` im iCloud-Ordner, nicht der Stand im Repository. Ich habe aus einer lokalen Abweichung auf einen Konstruktionsfehler geschlossen, ohne das gegen die echte Quelle zu prüfen.

Die Umstellung auf Erzeugung beim Build bleibt trotzdem richtig — aber aus einem anderen Grund als angegeben: Der Rechtsmonitor läuft nur monatlich und kennt nur seine eigenen Artikel. Die zwölf am 10.09. von Hand ergänzten Artikel hätte er nicht erfasst. Um die Doppelpflege zu beenden, schreibt der Rechtsmonitor die Sitemap jetzt nicht mehr; die Funktion bleibt mit Begründung stillgelegt stehen.

### Fehler 1: JavaScript hat die vorgerenderten Titel wieder überschrieben

Der schwerwiegendste Befund. Ein `useEffect` in `App.jsx` setzte Titel und Beschreibung im Browser neu — kannte dabei aber nur zwei Fälle: Artikelseiten und „alles andere". „Alles andere" bekam den Startseitentitel.

Folge: Die am Vortag mühsam vorgerenderte FAQ-Seite hatte im Quelltext den richtigen Titel — und sobald React startete, stand dort wieder „Nebenkostenabrechnung prüfen — kostenlos". Da Google JavaScript ausführt, hat Google den falschen Titel gesehen. Die Vorrender-Arbeit für `/faq` und `/ratgeber` war damit wirkungslos.

**Behoben** durch `src/config/seo.js`: eine Datei mit Titel und Beschreibung je Seite, aus der sowohl `App.jsx` als auch `scripts/prerender.mjs` lesen. Ein Auseinanderlaufen ist strukturell nicht mehr möglich.

### Fehler 2: Alle Preise im englischen Zahlenformat

Auf der Startseite stand „9.99 €" und „12.99 €" — mit Punkt statt Komma. Dasselbe auf der Ergebnisseite (also an der Kaufentscheidung), in den AGB, in der Datenschutzerklärung und unter „Über uns".

Ursache: An jeder Stelle wurde einzeln `BUSINESS.PREIS_X.toFixed(2)` geschrieben. `toFixed` liefert immer englische Schreibweise.

Schlimmer: `fmt()` in `src/lib/format.js` hatte denselben Fehler — und `fmt()` formatiert die Beträge **im verkauften Prüfbericht und im Musterbrief**. Dort stand „€ 1234.56" statt „€ 1.234,56". Der Kommentar über der Funktion versprach seit jeher „€ 142,00"; der Code lieferte etwas anderes. Aufgefallen ist es nie, weil der Rückfallwert `"€ 0,00"` korrekt geschrieben war.

**Behoben:** `fmt()` nutzt jetzt den bereits vorhandenen deutschen Formatierer, neu dazu `euro()` für Preise („9,99 €"). Alle 18 Fundstellen umgestellt.

### Fehler 3: /ueber-uns hat sich selbst wegkanonisiert

`/ueber-uns` steht in der Sitemap, trug im Quelltext aber `<link rel="canonical" href="https://nebenkostenradar.com/">` — also die Aussage „ich bin eine Kopie der Startseite". So wird die Seite nie indexiert. Dasselbe galt für `/impressum`, `/agb` und `/datenschutz`.

Ursache: Diese Seiten wurden nicht vorgerendert und bekamen deshalb die Meta-Angaben der Vorlage.

**Behoben:** `/ueber-uns` wird jetzt mit eigenem Text vorgerendert, die drei Rechtstexte mit eigenem Titel und Canonical.

### Fehler 4: Kein Vorschaubild für geteilte Links

In `index.html` gab es **gar kein `og:image`**. Jeder auf WhatsApp, Facebook, LinkedIn oder Slack geteilte Link zeigte eine leere graue Vorschau — für ein Projekt, das über Social Media Reichweite aufbauen soll, ein direkter Verlust.

**Behoben:** `public/og-bild.png` (1200×630) aus dem vorhandenen Facebook-Titelbild erzeugt — zugeschnitten und mittig auf das Standardformat gesetzt, damit es in allen Netzwerken vollständig sichtbar ist. Dazu `og:image:width/height/alt`, `twitter:image` und `twitter:card` auf `summary_large_image`.

### Fehler 5: Startseite lieferte null Zeichen Text

`dist/index.html` enthielt nur `<div id="root"></div>`. Die wichtigste Seite der Domain hatte im Quelltext keinen einzigen Satz. **Behoben:** Die Startseite wird jetzt mit einer sachlichen Textfassung vorgerendert (Leistung, Preise, Grundlagen), die inhaltlich dem entspricht, was React anzeigt.

### Fehler 6: twitter:title zeigte den Startseitentitel

Auf `/faq` und `/ratgeber` stand im Twitter-Tag der Titel der Startseite: Beide Builder setzten `og:title`, aber nicht `twitter:title`. **Behoben** durch eine gemeinsame Funktion `setzeMeta()` — ein Tag kann jetzt nicht mehr an einer Stelle vergessen werden.

### Fehler 7: Alle 22 Artikeltitel zu lang

Zwischen 75 und 127 Zeichen, Google zeigt rund 60. Jeder Titel wurde mitten im Wort abgeschnitten. Der Zusatz „ | NebenkostenRadar Ratgeber" allein fraß 28 Zeichen.

**Behoben:** Zusatz auf „ | NebenkostenRadar" gekürzt, und jeder Artikel hat ein optionales Feld `titelKurz` für die Suchergebnisse bekommen. Die Überschrift auf der Seite bleibt unverändert lang — sie darf das, sie muss nur lesbar sein. Ergebnis: alle Titel zwischen 41 und 59 Zeichen.

### Nebenbefund: falscher Preis im Admin-Dashboard

`src/Admin.jsx` hatte als Standardwert `preis: 7.99` — ein Preis, den es seit der Umstellung auf zwei Stufen nicht mehr gibt. Solange keine Konfiguration gespeichert war, rechnete das Dashboard mit einem falschen Preis (Umsatz, Stripe-Gebühr, Netto pro Verkauf). Der Wert kommt jetzt aus `business.js`.

### Neu: scripts/seo-check.mjs

Alle sieben Fehler waren im Browser unsichtbar — man sieht sie der Seite nicht an, nur im Quelltext. Deshalb gibt es jetzt einen dritten Regressionstest nach dem Muster der beiden vorhandenen. Er prüft für alle 29 Seiten: Canonical, og:url, Titel- und Beschreibungslängen, Übereinstimmung von `og:title`/`twitter:title` mit dem `<title>`, Vorhandensein des Vorschaubilds, Mindestmenge an Text im Quelltext, doppelte Titel oder Beschreibungen, und dass das FAQPage-Markup genau auf `/faq` liegt.

Der Test hat bei seinem ersten Lauf sofort einen Fehler in meiner eigenen frischen Änderung gefunden: Zwei Artikel bekamen 30 bzw. 47 Zeichen kurze Beschreibungen, weil ihr Teaser mit einem sehr kurzen Satz beginnt („Nicht die verbliebenen Mieter."). Die Regel wurde daraufhin nachgebessert.

Ausführen mit `npm run check` — baut und lässt alle drei Tests laufen.

### Verifikation

| Prüfung | Ergebnis |
|---|---|
| `npm run check` | fehlerfrei |
| SEO-Check über 29 Seiten | 0 Verstöße |
| PDF-Konsistenztest | 950 Prüfungen, 0 Verletzungen |
| Eingabentest | 31 Eingaben, 0 Abweichungen |
| Titel-Längen | 41–59 Zeichen (vorher 75–127) |
| Beschreibungs-Längen | 123–216 Zeichen, keine unter 90 |
| Canonical korrekt | 29 von 29 |
| og:image ausgeliefert | ja, 1200×630 |
| Sitemap | 26 URLs |

### Was ich NICHT geändert habe

- **Bilder der Ratgeberseiten:** Acht Fotos werden je zwei- bis dreimal verwendet, auf der Übersichtsseite direkt untereinander sichtbar. Das ist kosmetisch, aber sichtbar. Es zu lösen hieße entweder neue Fotos zu suchen oder auf gestaltete Platzhalter umzustellen — eine Gestaltungsfrage, die Stefan entscheiden sollte.
- **Ratgeber-Übersicht:** 22 Artikel ohne Filter oder Seitenaufteilung auf einer Seite. Ab etwa 30 Artikeln wird das unübersichtlich.
- **Rechtstexte im Quelltext:** `/impressum`, `/agb` und `/datenschutz` liefern statisch nur einen Hinweis mit Link; der eigentliche Text entsteht erst im Browser. Bewusst so, um die Rechtstexte nicht in zwei Fassungen pflegen zu müssen. Sie stehen nicht in der Sitemap.

---

## 10.09.2026 — Europa-Recherche: Internationalisierung geprüft und begründet abgelehnt

Auftrag von Stefan: europäische Länder recherchieren, inkl. „Immo-Paradiese wie Zypern", und prüfen, ob sich das Produkt auf größere Mietermärkte erweitern lässt. Vollständige Auswertung in `planung/europa-potenzial-nkr.md`.

### Ergebnis in einem Satz

Kein geprüftes Land trägt das NKR-Modell besser als Deutschland — und der wertvollste Fund ist kein Land, sondern ein Wettbewerber.

Geprüft wurden Österreich, Schweiz, Frankreich, Niederlande und Zypern gegen fünf Kriterien (gesetzlicher Umlagekatalog, veröffentlichte Vergleichswerte, Frist- und Belegeinsichtsrecht, Marktgröße, keine kostenlose staatliche Prüfstelle):

| Land | Befund |
|---|---|
| Österreich | einziger realistischer Kandidat — aber § 21 MRG gilt nur im Vollanwendungsbereich, und der Markt ist ein Zehntel so groß |
| Schweiz | juristisch machbar (vertrags- statt katalogbasiert), aber **besetzt** |
| Frankreich | bester Katalog (Décret 87-713, abschließend), größter Markt nach D — aber **keine Richtwerte auf Positionsebene** |
| Niederlande | beste Datenlage — und **entwertet**, weil die staatliche Huurcommissie die Prüfung selbst übernimmt |
| Zypern | 0 von 4 relevanten Kriterien. Immobilien-Hotspots folgen einer Käuferlogik, nicht einer Mieterlogik |

Dazu die Rechnung, die alles andere schlägt: 42 Startseiten-Nutzer im Monat in Deutschland, 0 Käufe. Internationalisierung löst weder das Reichweiten- noch das Konversionsproblem, sie multipliziert beide mit der Zahl der Länder.

### Der eigentliche Fund: pruefenlassen.ch

Ein Einzelunternehmer in Bern betreibt exakt das NKR-Geschäftsmodell für die Schweiz, zu CHF 19.90. Zwei Dinge macht er strukturell anders:

1. **Kostenlose Vorprüfung, bezahlt wird erst der Detailbericht.** Der Nutzer sieht Anzahl auffälliger Positionen und geschätzte Größenordnung, *bevor* er zahlt. NKR verlangt Zahlung, bevor der Nutzer irgendein Ergebnis gesehen hat. Das ist die bislang plausibelste Erklärung für 42 Besucher bei 0 Käufen — plausibler als Preis, Design oder Vertrauen.
2. **Drei Dokumentarten in einem Land** (Nebenkosten, Inkasso, Arbeitszeugnis) statt eine Dokumentart in mehreren Ländern. Bei einer neuen Vertikale bleiben Domain-Autorität, Zielgruppe, Rechtsraum und Rechtstexte erhalten; bei einem neuen Land fällt all das weg. Zusätzlich entzerrt eine zweite Vertikale die Saisonalität — Österreich hat denselben Abrechnungszyklus und würde den Gipfel nur verstärken.

Daraus acht priorisierte Maßnahmen (V1–V8) für **Deutschland**, nicht für neue Länder. Details in `planung/europa-potenzial-nkr.md`, Abschnitt 7.

**Nicht empfohlen:** Markteintritt in Österreich, Schweiz, Frankreich, Niederlande oder Zypern zum jetzigen Zeitpunkt. Erneut zu bewerten, wenn NKR in Deutschland dauerhaft über etwa 30 Verkäufe im Monat liegt.

---

## 10.09.2026 — Startseite: Datenquellen, FAQ und Vorbehalts-Hinweis nachgereicht (Korrektur einer falschen Erledigt-Meldung)

### Was schiefgelaufen war

Im Dokument `planung/internationale-recherche-nkr.md` stand am 09.09.2026: „Umgesetzt in diesem Durchgang: 1, 2, 3 und 6." Stefan hat nachgesehen und die FAQ auf der Startseite nicht gefunden. Zu Recht: **Sie war dort nie.**

Die Maßnahmen 1, 2 und 3 waren ausdrücklich für die **Startseite** formuliert („prominent auf der Startseite", „dorthin holen, wo die Entscheidung fällt"). Umgesetzt hatte ich sie im **Ratgeberartikel** „Betriebskostenspiegel" (`src/artikel.js`) — eine Unterseite, die kaum jemand vor dem Kauf sieht. Ich habe abgehakt, was ich gebaut hatte, statt zu prüfen, ob es das war, was in der Zeile stand. Der Fehler liegt bei mir, nicht in einer Missverständlichkeit der Aufgabe.

### Was jetzt tatsächlich auf der Startseite steht

**1. Abschnitt „Worauf die Prüfung beruht" (`src/pages/Welcome.jsx`)**

Fünf Quellen als eigener Vertrauensbaustein statt als Fußnote, jede mit Beschreibung und Direktlink: DMB-Betriebskostenspiegel (Jahr kommt aus `BUSINESS.RICHTWERTE_JAHR`, wandert beim nächsten DMB-Update also automatisch mit), § 2 BetrKV, HeizkostenV, CO₂KostAufG, § 35a EStG.

Darunter der Einordnungssatz, dass der DMB-Spiegel ein bundesweiter Durchschnitt ohne regionale Aufschlüsselung ist und eine Abweichung nach oben deshalb ein Anlass zur Nachfrage bleibt, kein Fehlernachweis. Das ist Maßnahme 6 der internationalen Recherche (Japan-Vorbild: erklären, *warum* eine Position legitim abweichen darf) — bisher nur im Ratgeber, jetzt auch dort, wo entschieden wird.

**2. FAQ mit acht unbequemen Fragen (`src/config/faq.js` → `Welcome.jsx`)**

Bewusst die skeptischen Fragen: Unabhängigkeit von Vermieterseite, Genauigkeit der Vergleichswerte für die konkrete Wohnung, Abgrenzung zur Rechtsberatung, was passiert wenn nichts gefunden wird, Geld zurück, Datenschutz, „warum zahlen wenn ich selbst prüfen könnte", Fristen.

Zwei Architekturentscheidungen, beide auf Wartbarkeit ohne KI ausgelegt:

- **Eigene Datei `src/config/faq.js` statt Inline-Array in Welcome.jsx.** Die Liste wird an zwei Stellen gebraucht (sichtbarer Block + JSON-LD für Google). Aus einer Datei gespeist gibt es genau eine Stelle zum Ändern. Eine Frage ergänzen heißt: einen Eintrag `{ frage, antwort }` anhängen, `npm run build`, fertig.
- **Natives `<details>`/`<summary>` statt React-State.** Funktioniert ohne JavaScript, ist von Haus aus tastaturbedienbar und screenreader-tauglich, und braucht keinen zusätzlichen State, der später gepflegt werden müsste.

**3. Kasten „Wichtig: erst zahlen, dann widersprechen"**

Direkt unter den Preisstufen, also an der Entscheidungsstelle. Erklärt „Zahlung unter Vorbehalt der Überprüfung" als Verwendungszweck und die 12-Monats-Frist nach § 556 Abs. 3 BGB. Vorbild: der Kasten „Always Pay First, Fight Second" bei `servicechargeaudit.uk`.

### Warum die FAQ zusätzlich als JSON-LD ausgeliefert wird (`scripts/prerender.mjs`)

Die Startseite ist eine React-SPA — im ausgelieferten `dist/index.html` steht nur `<div id="root"></div>`. Der FAQ-Block entsteht erst im Browser. Google rendert JavaScript inzwischen zwar, tut es aber verzögert und nicht garantiert. Strukturierte Daten im HTML-Quelltext werden dagegen sofort gelesen und können als FAQ-Rich-Result in den Suchergebnissen erscheinen — ein Sichtbarkeitsgewinn ohne neue Inhalte.

Neu in `prerender.mjs`: `baueFaqJsonLd()` und `schreibeStartseitenFaq()`. Der Block wird zwischen Marker-Kommentaren (`<!-- faq-jsonld:start -->`) vor `</head>` geschrieben. Zwei Sicherungen:

- Ein vorhandener Block wird vor dem Schreiben entfernt — mehrfaches Ausführen erzeugt keine Dubletten.
- Die Vorlage für die Ratgeberseiten wird um den Block bereinigt, bevor die Artikel gebaut werden. Sonst erbten Unterseiten das FAQPage-Markup der Startseite: strukturierte Daten ohne passenden sichtbaren Inhalt, was Google abwertet.

### Verifikation

`npm run build` ausgeführt, danach im erzeugten `dist/` geprüft:

| Prüfung | Ergebnis |
|---|---|
| FAQPage in `dist/index.html` | 1× vorhanden |
| FAQPage in `dist/ratgeber/**` | 0× (korrekt) |
| JSON-LD-Blöcke gesamt auf `/` | 2 — WebApplication + FAQPage mit 8 Fragen |
| Beide Blöcke `JSON.parse`-bar | ja |
| Zwei zusätzliche Prerender-Läufe ohne Neubau | weiterhin genau 1× FAQPage, keine Dubletten |

### Was daraus als Regel folgt

Eine Maßnahme gilt erst als erledigt, wenn sie **an dem Ort** umgesetzt ist, der in der Maßnahme steht. „Auf der Startseite" heißt Startseite, nicht „irgendwo auf der Website". Bei den nächsten Erledigt-Meldungen prüfe ich das per `grep` gegen die konkrete Datei, statt aus dem Gedächtnis abzuhaken.

---

## 09.09.2026 — P3 + P5 + internationale Recherche: Betriebskostenspiegel-Seite ausgebaut, Einbett-Widget, Erkenntnisse aus UK/Korea/Japan

Auftrag von Stefan: international recherchieren, auch bewusst artfremde Angebote, und daraus echten Mehrwert ableiten. Vollständige Recherche in `planung/internationale-recherche-nkr.md`.

### Der wichtigste Befund

Drei Länder, drei unabhängige Systeme — und alle drei vergleichen gegen eine **Vergleichsgruppe**, nicht gegen einen Landesdurchschnitt:

| Land | Vergleichsbasis |
|---|---|
| UK (`servicechargeaudit.uk`) | Region + Objekttyp, Ausgabe als Perzentil |
| Südkorea (K-apt, staatlich) | ähnlich große Wohnanlagen, Position für Position |
| Japan (MLIT-Erhebung) | Einheitenzahl, Geschosszahl, Objekttyp |
| **NKR heute** | **ein bundesweiter Durchschnitt, ohne Segmentierung** |

Das ist NKRs analytische Kernschwäche, und sie ist am eigenen Testkauf belegbar: Die Grundsteuer wurde mit **648 % über dem Richtwert** ausgewiesen — versehen mit dem Hinweis, dass genau das in Großstädten oft ortsüblich ist. Eine Kennzahl, die man im selben Atemzug relativieren muss, taugt nicht als Kennzahl.

Der langfristige Ausweg (dokumentiert, bewusst noch nicht gebaut): eine eigene, anonymisierte Vergleichsdatenbasis aus den eigenen Prüfungen aufbauen, wie es `servicechargeaudit.uk` bereits tut („Regional benchmarks built from user-contributed anonymous data where sample size exceeds 100 properties"). NKR erzeugt diese Daten bei jeder Prüfung ohnehin. Bei aktuell 42 Nutzern im Monat dauert es lange bis zu belastbaren Fallzahlen — aber Daten, die man heute nicht erhebt, fehlen später unwiederbringlich.

### P3 — Betriebskostenspiegel-Artikel ausgebaut

Von ~11.000 auf **16.676 Zeichen**, von 3 auf **5 H2-Abschnitte**. Neu:

- **„Was sich gegenüber dem Vorjahr verändert hat"** — Steigerung von über 6 %, 3.532,80 € für 80 m² bei allen Kostenarten (508,80 € mehr als im Vorjahr), Höchstwert 3,68 €/m², und der gegenläufige Rückgang bei Antenne/Kabel um rund 42 % durch den Wegfall des Nebenkostenprivilegs. Alle Zahlen direkt von der DMB-Seite, nichts abgeleitet oder geschätzt.
- **„Die Grenzen des Betriebskostenspiegels — ehrlich betrachtet"** — nach japanischem Vorbild: erklärt, *warum* eine Position legitim abweichen darf (Region, Gebäudegröße, Ausstattung, energetischer Zustand, Witterung). Mit dem internationalen Vergleich als Beleg, dass anderswo gegen Vergleichsgruppen gerechnet wird.
- **FAQ mit sechs Fragen**, darunter bewusst die unbequemen: Warum gibt es keine Werte für meine Stadt? Ist eine Abweichung ein Beweis? Ist NebenkostenRadar unabhängig? (Vorbild UK, wo die FAQ ausdrücklich fragt „Are you affiliated with managing agents or landlords?")
- **„Zahlung unter Vorbehalt"** als Hinweiskasten direkt auf dieser Seite statt nur vergraben im Widerspruchs-Artikel — nach dem UK-Vorbild „Always Pay First, Fight Second".

**Bewusst NICHT übernommen:** Die Keyword-Dubletten des Wettbewerbers (`mein-nebenkostenrechner.de` hat 44 Überschriften auf 62.800 Zeichen, davon etliche inhaltsgleich mit variiertem Suchbegriff). Ebenso wenig Live-Zähler und Testimonials — NKR hat bislang keinen einzigen echten Käufer, solche Elemente wären schlicht erfunden.

### P5 — Einbett-Widget

Neu: `dist/widget.js`, erzeugt beim Build aus `business.js` (siehe `scripts/prerender.mjs`, `schreibeWidget()`). Fremde Websites — Mietervereine, Blogs, Verbraucherseiten — binden die Richtwerte-Tabelle mit zwei Zeilen ein:

```html
<div id="nkr-betriebskostenspiegel"></div>
<script src="https://nebenkostenradar.com/widget.js" async></script>
```

Unter der Tabelle steht eine Quellenangabe mit Rückverweis auf nebenkostenradar.com. Das ist der eigentliche Zweck: ein legitimer, in der Branche üblicher Weg zu Rückverlinkungen — im Gegensatz zu gekauften Links.

**Bewusst statische Datei, keine Serverless Function:** Vercel zählt jede Datei unter `api/` als eigene Function, der Hobby-Plan erlaubt 12 — daran ist schon ein Deploy gescheitert (siehe 31.08.2026). Eine statische Datei kostet keinen dieser Plätze und wird zusätzlich vom CDN ausgeliefert. Sie setzt keine Cookies und erhebt keine Besucherdaten.

Da sie beim Build aus `business.js` entsteht, kann sie nicht veralten: Werden die Richtwerte aktualisiert, aktualisiert sich jede Einbindung auf jeder fremden Website beim nächsten Deploy automatisch mit.

Eine Anleitung zum Einbinden steht als eigener Abschnitt im Betriebskostenspiegel-Artikel — sonst würde das Widget nie gefunden.

### Getestet

| Prüfung | Ergebnis |
|---|---|
| `scripts/eingaben-test.mjs` | 31 Eingaben, 0 Abweichungen |
| `scripts/pdf-konsistenz-test.mjs` | 68 Konstellationen, 950 Prüfungen, 0 Verletzungen |
| Artikel-Integrität | 10 Artikel, 0 tote Verweise unter 49 Querverweisen |
| `npm run build` inkl. Vorrendern | fehlerfrei, 10 Artikelseiten + widget.js |
| Widget gegen simuliertes DOM | rendert 11 Zeilen, Quellenangabe und Rückverweis vorhanden |
| `node --check dist/widget.js` | gültiges JavaScript |

## 09.09.2026 — P2: Nach dem Foto-Upload nur noch die erkannten Posten bestätigen

Priorität 2 aus `planung/werbeplan-nkr.md` Abschnitt 10. Größter Hebel im Funnel.

**Das Problem, in einem Satz:** Der Foto-/PDF-Upload liest Wohnfläche, Jahr, Vorauszahlung, Gesamtsumme *und* die Einzelposten aus — und danach landete der Nutzer trotzdem auf einer Seite mit **19 sofort sichtbaren Feldern in 16 Kategorien**, bei genau zwei echten Pflichtfeldern. Laut GA4 verliert der Funnel zwischen Wohnungs- und Posten-Schritt **61 %** der Nutzer. Wer ein Foto hochlädt, erwartet ein Ergebnis und bekam ein Formular.

**Die Lösung:** Kam der Nutzer über den Foto-Weg, zeigt `Posten.jsx` zunächst nur die Kategorien, in denen tatsächlich etwas erkannt wurde — plus die Kategorien mit Pflichtfeldern (Heizung/Warmwasser), ohne die keine Analyse möglich ist. Darüber ein Banner („✓ N Posten aus deinem Foto übernommen") mit einem Klick zu allen weiteren Posten, und von dort wieder zurück in die kompakte Ansicht.

**Bewusst NICHT umgesetzt: den Schritt ganz überspringen.** Die erkannten Werte müssen von einem Menschen bestätigt werden, bevor daraus ein Prüfbericht wird — das ist die Grundregel der Foto-Erkennung (siehe Kopfkommentar in `api/analyse-foto.js`, Punkt 1). Eine automatische Analyse ohne Zwischenprüfung würde dem Wertversprechen widersprechen. Das Ziel war nie „weniger Kontrolle", sondern „weniger Formular".

**Der rein manuelle Weg bleibt vollständig unverändert.** Ohne Foto (`fotoErkannt === 0`) greift der Kompaktmodus nicht. Auch die Suche hat Vorrang: Wer aktiv nach einem Posten sucht, findet ihn, auch wenn er nicht erkannt wurde.

**Technisch:** Neuer State `fotoErkannt` in `App.jsx` (Anzahl erkannter Posten), gesetzt von `Wohnung.jsx` nach erfolgreicher Analyse, gelesen von `Posten.jsx`. Bewusst in `App.jsx` statt lokal, weil beide Schritte den Wert brauchen.

**Gemessene Wirkung** (Wegwerf-Skript gegen die echte Gruppenstruktur, danach gelöscht):

| Fall | ohne Foto | mit Foto | Ersparnis |
|---|---|---|---|
| Stefans echte Abrechnung (16 Posten erkannt) | 21 Felder / 16 Kat. | 16 Felder / 12 Kat. | −24 % |
| Typische kleine Abrechnung (6 Posten) | 19 Felder / 16 Kat. | **6 Felder / 6 Kat.** | −68 % |
| Erkennung fand nur die Pflichtfelder | 19 Felder / 16 Kat. | **2 Felder / 2 Kat.** | −89 % |
| Erkennung fand nichts | 19 Felder / 16 Kat. | 2 Felder / 2 Kat. | −89 % |

Auch im letzten Fall (Erkennung schlägt fehl) bleiben die beiden Pflichtfelder sichtbar — die Analyse bleibt also immer möglich. Verifiziert.

`npm run build` inklusive Vorrendern fehlerfrei.

## 09.09.2026 — September-Artikel durch meinen Fehler gelöscht und wiederhergestellt + strukturelles Risiko benannt

**Was passiert ist, ungeschönt:** Stefan fiel auf, dass unter `/ratgeber` kein September-Artikel stand, obwohl der Rechtsmonitor monatlich neue Artikel erzeugt. Die Prüfung ergab: Der Bot hatte korrekt gearbeitet — Commit `2c7024a` vom 01.09.2026 („Automatisch: Neue Artikel 2026-09") fügte den Artikel *Grundsteuerreform 2026: Auswirkungen auf die Nebenkostenabrechnung für Mieter* hinzu.

Gelöscht habe ihn **ich**. Beim Übernehmen von `src/artikel.js` in den iCloud-Ordner (siehe Eintrag weiter unten) habe ich die Datei über `raw.githubusercontent.com` abgerufen. Dieser Abruf lieferte eine **zwischengespeicherte Fassung von vor dem 01.09.** — mit 9 statt 10 Artikeln. Meine Rekonstruktion war in sich fehlerfrei (Zeilenzahl und Zeichenzahl stimmten exakt), nur eben auf Basis eines veralteten Stands. Der anschließende Upload überschrieb damit den Bot-Commit.

Dass meine Verifikation das nicht auffing, liegt daran, dass ich gegen genau diese veraltete Quelle geprüft habe. Eine Prüfung, die ihre eigene Fehlerquelle als Referenz nimmt, kann den Fehler nicht finden — der Denkfehler lag bei mir, nicht im Verfahren.

**Wiederhergestellt:** Artikel aus Commit `2c7024a` geholt (`raw.githubusercontent.com/…/2c7024a/src/artikel.js`, Zeilen 19–186) und unverändert als neuesten Eintrag wieder eingesetzt. Verifiziert: 10 Artikel, alle 37+ internen Verweise gültig, `npm run build` inklusive Vorrendern erzeugt alle 10 Artikelseiten, Slug stimmt mit dem Eintrag in `public/sitemap.xml` überein (`grundsteuerreform-2026-auswirkungen-auf-die-nebenkostenabrechnung`).

### Das strukturelle Risiko dahinter — wichtiger als der Einzelfall

`scripts/rechtsmonitor.mjs` schreibt **zwei** Dateien direkt ins Repo:

| Datei | wird vom Bot geschrieben |
|---|---|
| `src/artikel.js` | Zeile 332 (`writeFileSync`) |
| `public/sitemap.xml` | Zeile 379 (`writeFileSync`) |

Stefan lädt Dateien über die GitHub-Weboberfläche aus seinem lokalen Checkout hoch. Dieses Checkout kennt die Bot-Commits nicht. **Jeder manuelle Upload einer dieser beiden Dateien macht die Arbeit des Bots rückgängig** — lautlos, ohne Fehlermeldung, und es fällt erst auf, wenn jemand die Artikelliste anschaut.

Genau das ist hier auch am zweiten Beweisstück sichtbar: `sitemap.xml` enthielt den Grundsteuer-Artikel noch, weil sie nie manuell hochgeladen wurde. `artikel.js` hatte ihn verloren.

**Regel für die Zukunft:** Diese beiden Dateien gehören dem Bot. Sie sollten nur hochgeladen werden, wenn sie bewusst geändert wurden — und dann ausschließlich auf Basis der **aktuellen** Fassung aus dem Repo, nicht aus einem älteren lokalen Stand. Beim Abrufen über `raw.githubusercontent.com` ist zusätzlich ein Cache-Umgehungsparameter nötig (`?nocache=…`), sonst kann eine veraltete Fassung zurückkommen — genau die Falle, in die ich gelaufen bin.

## 09.09.2026 — Richtwerte-Monitor gehärtet: erkennt jetzt neue DMB-Ausgaben zuverlässig

Anlass: Stefans Frage, ob die DMB-Richtwerte automatisch aktualisiert werden oder ob das durchrutschen kann — für ein Produkt, dessen Kern der Vergleich mit genau diesen Werten ist, eine existenzielle Frage.

### Befund: eine echte Lücke

Der Monitor verglich ausschließlich den **Gesamtwert** (2,67 €) und das Abrechnungsjahr. Ändert der DMB die Einzelpositionen — Grundsteuer, Müll, Hausmeister usw. —, während der Gesamtdurchschnitt zufällig gleich bleibt, meldete er **nichts**. Genau diese Einzelwerte steuern aber die Posten-Bewertung im Prüfbericht.

### Warum keine vollautomatische Aktualisierung

Geprüft und bewusst verworfen. Die Einzelwerte stehen auf der DMB-Seite **nicht als Text**. Im Fließtext finden sich nur drei Zahlen (Gesamt 2,67 €, Heizung/Warmwasser 1,32 € und Spitze 2,18 €). Alle übrigen Positionen existieren ausschließlich in einer Grafik (`BKS-2024-Deutschland.jpg`) und zwei verlinkten PDFs.

Zahlen per OCR aus einem Bild zu lesen und direkt in `business.js` zu schreiben, käme nicht in Frage: Ein Lesefehler (0,18 statt 0,13) würde still in jeden Prüfbericht und damit in Rückforderungen gegenüber Vermietern wandern. Der Werte-Eintrag bleibt Handarbeit — das ist keine Bequemlichkeitslücke, sondern die richtige Entscheidung.

### Was stattdessen umgesetzt wurde

Der Monitor prüft jetzt **drei unabhängige Auslöser**, einer genügt:

1. Gesamtwert weicht ab (wie bisher)
2. Abrechnungsjahr im Fließtext weicht ab (wie bisher)
3. **Neu:** Es liegt eine Jahresgrafik zu einem neueren Abrechnungsjahr vor als im Code hinterlegt

Punkt 3 nutzt das stabile Dateinamensmuster des DMB (`BKS-<Jahr>-Deutschland.jpg`, ältere Ausgaben auch `BKS_AJ<Jahr>_Deutschland.jpg` — beide Schreibweisen werden erkannt). Damit wird das eigentliche Ereignis erkannt, das zählt: *eine neue Ausgabe ist erschienen* — unabhängig davon, ob sich zufällig eine bestimmte Zahl geändert hat.

Das erzeugte GitHub-Issue enthält jetzt zusätzlich den Auslöser im Klartext, den Zeitpunkt der letzten Seitenänderung und eine 5-Schritte-Anleitung zum Übertragen der Werte.

**Getestet** (Wegwerf-Skript gegen echte Seitenbausteine, danach gelöscht):

| Fall | erwartet | Ergebnis |
|---|---|---|
| Heutiger Stand (2024/2024) | kein Alarm | ✓ |
| Neue Ausgabe 2025, Gesamtwert zufällig gleich | Alarm | ✓ (die alte Lücke) |
| Gesamtwert auf 2,81 geändert | Alarm | ✓ |
| Neues Jahr im Fließtext | Alarm | ✓ |
| Alte Dateinamens-Schreibweise `BKS_AJ2025_` | Alarm | ✓ |
| Seitenstruktur kaputt | sichtbarer Fehler | ✓ (Exit 1, Workflow schlägt fehl) |

### Bewusst NICHT umgesetzt: Keepalive-Commits

GitHub deaktiviert geplante Workflows nach 60 Tagen ohne Repo-Aktivität, und **nur neue Commits** setzen diese Frist zurück (Issues oder Tags nicht). Der übliche Gegenmittel — ein automatischer Dummy-Commit — hätte hier aber einen realen Preis: Jeder Commit auf `main` löst ein Vercel-Production-Deployment aus und bläht die Historie auf.

Dagegen steht ein kleineres Risiko als zunächst angenommen: Der DMB veröffentlicht konstant Mitte Dezember (2024er Ausgabe am 18.12.2025, 2023er im Dezember 2024) — also mitten in der Hauptsaison Okt–Dez, in der ohnehin regelmäßig committet wird. Der Workflow ist zu diesem Zeitpunkt mit hoher Wahrscheinlichkeit aktiv.

**Zweite Absicherung stattdessen:** Ein wiederkehrender Kontrolltermin jeden 12. Dezember, der die DMB-Seite gegen den Stand in `business.js` prüft und zusätzlich meldet, falls der automatische Monitor offenbar nicht gelaufen ist. Liegt außerhalb des Repos und kann deshalb nicht von GitHubs Inaktivitäts-Regel getroffen werden.

## 09.09.2026 — SEO: Die beiden sichtbarsten Ratgeber-Seiten zeigten ihren Hauptinhalt gar nicht an

Anlass: Entscheidung, vor der Okt–Dez-Hauptsaison die Reichweite anzugehen (Meta-Ads eingestellt, Begründung in `planung/werbeplan-nkr.md`). Beim Gegenlesen der sichtbarsten Google-Seite fiel auf, dass sie ihr eigenes Versprechen nicht einlöst.

### Der Fund

`src/pages/Artikel.jsx` unterstützte die Block-Typen `intro`, `h2`, `text`, `liste`, `hinweis`, `verweis`, `cta`. In `src/artikel.js` kommen aber zwei weitere Typen vor, die **beide stillschweigend verworfen wurden** — kein Fehler, keine Warnung, der Inhalt war einfach weg:

| Seite | Google-Impressionen (90 T.) | fehlender Block |
|---|---|---|
| `betriebskostenspiegel-2024` | **548** | `tabelle` — die komplette DMB-Richtwerte-Tabelle, 11 Zeilen |
| `widerspruch-nebenkostenabrechnung` | **113** | `schritte` — die 5-Schritte-Anleitung |

Zusammen sind das 661 von 974 Impressionen, also **68 % der gesamten Suchsichtbarkeit**. Auf beiden Seiten stand die Überschrift ("Die wichtigsten Richtwerte 2024 im Überblick", "Schritt-für-Schritt: So legen Sie wirksam Widerspruch ein") — und direkt darunter nichts. Live im Browser und im Roh-HTML gleichermaßen geprüft.

Dass die Seite mit dem Suchbegriff "betriebskostenspiegel" bei 548 Impressionen nur **1 Klick** und Position ~39 erreicht, ist damit gut erklärbar: Google bewertet eine Seite, die zum Thema nichts liefert.

### Zweiter Fund: die Tabellenwerte waren veraltet

Die im Artikel fest eingetippte Tabelle wich bei **8 von 10 Kostenarten** von den geprüften Werten in `src/config/business.js` ab:

| Kostenart | im Artikel | in business.js |
|---|---|---|
| Wasser + Abwasser | 0,26 € | 0,29 € |
| Grundsteuer | 0,21 € | 0,18 € |
| Müllbeseitigung | 0,20 € | 0,16 € |
| Hausmeister | 0,30 € | 0,21 € |
| Versicherungen | 0,28 € | 0,31 € |
| Aufzug | 0,18 € | 0,20 € |
| Gartenpflege | 0,11 € | 0,15 € |
| Allgemeinstrom | 0,08 € | 0,06 € |

Ein bloßes "Tabelle jetzt anzeigen" hätte also veraltete Zahlen veröffentlicht, die dem eigenen Prüfbericht widersprechen — bei einem Produkt, dessen ganzer Zweck der Vergleich mit genau diesen Werten ist, der denkbar schlechteste Widerspruch.

### Die Lösung

Neuer Block-Typ **`richtwerte`**, der die Tabelle direkt aus `BUSINESS.RICHTWERTE` erzeugt (14 Kostenarten plus Gesamtzeile, mit Jahresbeträgen für 75 m² und Quellenangabe). Damit können Ratgeber und Analyse nie wieder auseinanderlaufen — aktualisiert jemand `business.js`, zieht die Tabelle automatisch mit. Passt zum bereits vorhandenen `scripts/richtwerte-monitor.mjs`, der auf neue DMB-Ausgaben hinweist.

Zusätzlich ergänzt: generischer `tabelle`-Renderer und `schritte`-Renderer.

**An zwei Stellen umgesetzt, und das ist der eigentliche Knackpunkt:** `scripts/prerender.mjs` baut das HTML für Suchmaschinen **selbst**, ohne React. Es hatte deshalb eine eigene, zweite Liste von Block-Typen — mit demselben Loch. Da dieses vorgerenderte HTML das ist, was Google beim ersten Crawl liest, zählt es für die Bewertung mehr als das, was React später nachliefert. Beide Stellen sind jetzt gleichgezogen und mit gegenseitigen Verweisen kommentiert.

Bewusst echte `<table>`/`<th scope>`/`<ol>`-Elemente statt Divs: Eine Datentabelle als Tabelle auszuzeichnen ist für Google inhaltlich verwertbar und für Screenreader überhaupt erst navigierbar.

**Getestet:** Test-Artikel mit allen drei neuen Blocktypen angelegt, `npm run build` inklusive Vorrendern ausgeführt und das erzeugte HTML geprüft — 2 Tabellen und 1 `<ol>` vorhanden, Richtwerte mit den korrigierten Werten (0,29 / 0,18 / 0,16 / 0,21 …). Testdatei danach wieder entfernt.

### `src/artikel.js` in den iCloud-Ordner übernommen und angepasst

Die Datei fehlte im lokalen Ordner (nur im Git-Checkout vorhanden), weshalb bisher jeder lokale Testbau mit einer leeren Attrappe laufen musste. Sie wurde jetzt aus dem GitHub-Stand übernommen und liegt unter `src/artikel.js`. Einzige inhaltliche Änderung: Im Artikel `betriebskostenspiegel-2024` wurde der 14-zeilige `{ typ: "tabelle", zeilen: […] }`-Block mit den veralteten Werten durch die eine Zeile `{ typ: "richtwerte" },` ersetzt.

Damit laufen künftige Testbauten mit den echten Artikeln statt mit einem Platzhalter — Fehler wie der oben beschriebene fallen dadurch schon lokal auf.

**Verifiziert nach der Übernahme:**

| Prüfung | Ergebnis |
|---|---|
| Datei lädt (Syntax) | ✓ |
| Artikel | 9, IDs identisch zur Live-Seite |
| Zeilen | 988 = 1001 Original minus 13 (ersetzter Block) |
| Blocktypen | 62 text, 52 h2, 37 verweis, 20 liste, 13 hinweis, 9 intro, 9 cta, 1 schritte, 1 richtwerte |
| Interne Verweise | alle 37 Ziele existieren |
| Artikeltext | 46.709 Zeichen |
| `npm run build` inkl. Vorrendern | ✓, alle 9 Artikel |
| Richtwerte im vorgerenderten HTML | alle 8 zuvor veralteten Werte korrekt aktualisiert (Grundsteuer 0,21→0,18, Müll 0,20→0,16, Hausmeister 0,30→0,21, Versicherungen 0,28→0,31, Aufzug 0,18→0,20, Gartenpflege 0,11→0,15, Allgemeinstrom 0,08→0,06, Wasser+Abwasser 0,26→0,29) |
| Schritt-für-Schritt im Widerspruchs-Artikel | ✓ als `<ol>` im HTML |

**Hinweis zur Kontrolle beim Upload:** Die Datei wurde aus einem Abzug rekonstruiert. Die GitHub-Diff-Ansicht sollte beim Hochladen **ausschließlich** den ersetzten Tabellen-Block als Änderung zeigen. Erscheinen dort weitere geänderte Zeilen, bitte nicht committen und Bescheid geben.

## 09.09.2026 — Systematischer Durchtest aller Eingabekonstellationen: zwei neue Testskripte, drei behobene Fehler

Anlass: Drei aufeinanderfolgende Testkäufe haben jeweils erst NACH dem Kauf einen inhaltlichen Fehler im PDF offengelegt. Manuelles Durchklicken deckt immer nur die eine Konstellation ab, die man gerade eintippt. Stefans Auftrag deshalb: alle denkbaren Kundeneingaben durchspielen, Brief und Prüfbericht müssen in **jeder** Konstellation Sinn ergeben.

### Neue Dauer-Testskripte (bleiben im Projekt)

**`scripts/pdf-konsistenz-test.mjs`** — prüft 68 Eingabekonstellationen gegen 15 Regeln, die immer gelten müssen (950 Einzelprüfungen). Abgedeckt: leere Eingabe, nur Pflichtfelder, alle 34 Posten gleichzeitig, reine Befundlagen (nur harte Verstöße / nur statistische / nur "prüfen"), Kabelanschluss in allen drei Rechtsjahren (2023/2024/2025), CO2-Abgabe und Kabelanschluss als doppeldeutige Positionen, Extremwerte (Wohnfläche 0 bis 500 m², Cent-Beträge, Millionenbeträge), sechs Abrechnungsjahre, Fristvarianten mit und ohne Empfangsdatum, aufgeteilte Positionen ("davon"-Zeilen), sowie **jeder der 34 Posten einzeln**.

**`scripts/eingaben-test.mjs`** — prüft 31 reale Tastatureingaben in ein Geldfeld, inklusive des Eingabefilters aus `EuroInput.jsx`.

Beide sind mit `node scripts/…` ausführbar und geben Exit-Code 1 bei Verletzungen. Sie prüfen die LOGIK, nicht das Layout — Seitenumbrüche brauchen weiterhin einen Blick ins PDF.

### Fehler 1: Brief blieb leer, wenn ALLE Positionen unauffällig sind

Der Konsistenztest schlug in **27 von 68 Konstellationen** an. Der Fix von heute früh deckte nur den Fall ab, dass es Positionen ohne Vergleichswert gab. War dagegen schlicht jede Position im Rahmen — der häufigste Normalfall überhaupt — entstand weiterhin ein leerer Brief mit "Einwendungen gegen folgende Positionen:" und nichts darunter.

`BriefPDF.jsx` kennt jetzt **drei Modi** statt zwei:

| Modus | wann | Betreff |
|---|---|---|
| `einwendungen` | harte oder statistische Beanstandungen | "Einwendungen gegen die Betriebskostenabrechnung …" |
| `auskunft` | keine Beanstandung, aber Positionen ohne Vergleichswert | "Belegeinsicht und Rückfragen zur …" |
| `belegeinsicht` | **neu** — weder noch, alles im Rahmen | "Belegeinsicht zur Betriebskostenabrechnung …" |

Im neuen dritten Modus entfällt die Positionsliste samt Tabellenrahmen; stattdessen steht dort ein vollwertiges Belegeinsichts-Verlangen nach § 259 BGB. Das ist sachlich korrekt und für den Mieter wertvoll: Unsere Prüfung vergleicht mit Durchschnittswerten — ein unauffälliger Vergleich beweist nicht, dass die Kosten tatsächlich angefallen sind oder der Umlageschlüssel stimmt. Das zeigen nur die Originalbelege, auf deren Einsicht jeder Mieter ohne Angabe von Gründen Anspruch hat. Der Brief sagt das ausdrücklich ("nicht als Beanstandung zu verstehen") und fordert konsequenterweise weder Korrektur noch Rückerstattung.

### Fehler 2: Beträge wurden still um Faktor 1000 falsch gelesen

`lib/format.js`, `toNum()`: Die Vorversion kannte nur ein Sonderformat (deutsche Tausenderpunkte) und ersetzte sonst stur das **erste** Komma durch einen Punkt. Folge, ohne jede Fehlermeldung:

| eingetippt | vorher verstanden | jetzt |
|---|---|---|
| `1,234.56` (englisches Format) | 1,23 € | 1.234,56 € |
| `1,2,3` (Vertipper) | 1,20 € | 12,30 € |
| `1.2.3` (Vertipper) | 1,20 € | 12,30 € |

Der Eingabefilter in `EuroInput.jsx` lässt Punkt und Komma beide zu, beide Formate sind also erreichbar. Ein solcher Wert wäre unbemerkt in den gekauften Prüfbericht und in den Brief an den Vermieter gewandert.

Neue Regel: **das zuletzt stehende Trennzeichen ist das Dezimaltrennzeichen**, alle davor sind Gruppierung. Trifft deutsche und englische Schreibweise gleichzeitig, ohne die Sprache raten zu müssen. Sonderfall davor: ausschließlich Punkte in sauberen Dreiergruppen ("1.234", "12.345.678") sind Tausenderpunkte. Alle 31 Eingaben im Testskript bestehen, darunter jedes bisher korrekte Format — keine Regression.

### Fehler 3: angezeigter und gerechneter Wert konnten auseinanderlaufen

Die Eingabe "0,001" wurde als 0,001 gespeichert, das Feld zeigte aber "0,00" und galt zugleich als befüllt (grüner Rahmen). `EuroInput.jsx` rundet jetzt beim Verlassen des Feldes auf volle Cent und schreibt den bereinigten Wert zurück — was im Feld steht, ist exakt das, was in Auswertung und PDF geht.

### Bewusst NICHT umgesetzt

**Obergrenze für Beträge.** Eine Eingabe wie 99.999.999.999 € wird weiterhin angenommen. Begründung: Der realistische Tippfehler ist nicht die absurde Zahl (die sieht der Nutzer sofort im Feld), sondern die plausible — "12340" statt "1234". Dagegen hilft keine Obergrenze, sondern nur der bereits vorhandene Abgleich mit der Gesamtsumme laut Abrechnung. Eine zusätzliche Schwelle würde Sicherheit suggerieren, die sie nicht liefert.

**Getestet:** beide Skripte fehlerfrei (31 Eingaben, 950 Regelprüfungen), `npx vite build` fehlerfrei, alle drei Briefmodi zusätzlich im Klartext gegengelesen.

## 09.09.2026 — Nachbesserung nach zweitem Testkauf (echte Daten, Fall MIT Auffälligkeiten)

Stefan hat einen zweiten Testkauf mit seiner echten Abrechnung durchgespielt — diesmal ein Fall mit tatsächlichen Auffälligkeiten, wodurch erstmals auch der Einwendungs-Zweig des Briefs live zu sehen war. **Beide Korrekturen von heute früh greifen nachweislich:** Die Kopfzeile zählt jetzt korrekt "3 von 17 Positionen auffällig" (statt vorher fälschlich inklusive der "Prüfen"-Positionen), und der neue Fragen-Block steht im Brief.

Der Testkauf hat dabei drei weitere Punkte offengelegt, einer davon durch meine eigene Änderung von heute früh verursacht:

**1. CO2-Abgabe stand doppelt im Brief (durch meine Änderung verursacht).** Positionen können gleichzeitig Status `pruefen` haben UND einen Widerspruchsgrund erzeugen — konkret die CO2-Abgabe (`lib/analyse.js`: `status: "pruefen"` plus `widerspruch.push({typ:"statistisch"})`) und der Kabelanschluss im Übergangsjahr 2024. Mein neuer Fragen-Block filterte nur auf `status === "pruefen"` und nahm sie deshalb ein zweites Mal auf. Im Brief stand die CO2-Abgabe damit als Ziffer 1 (Beanstandung) **und** als Ziffer 4 (Rückfrage). Behoben in `BriefPDF.jsx`: Positionen, deren Name bereits in einem Widerspruchsgrund vorkommt, werden aus dem Fragen-Block ausgeschlossen. Abgleich über den Positionsnamen in Kleinschreibung per "enthält", weil die Gründe reine Textzeilen ohne ID sind — bewusst großzügig, damit z. B. "Kabelanschlusskosten …" die Position "Kabelanschluss" trifft.

**2. Summenzeile stand unter einer gemischten Liste.** "Summe der beanstandeten Positionen € 1212.56" stand ganz unten, also unterhalb der bloßen Rückfragen (Ziffern 4–7). Das las sich, als seien auch diese Positionen mitsummiert — sachlich falsch, da sie ausdrücklich keine Beanstandung sind. Die Zeile steht jetzt direkt unter den Beanstandungen und **vor** dem Fragen-Block.

**3. "davon "-Präfix im Steuer-Bonus-Anschreiben.** Im Brief an den Vermieter stand "… für folgende Positionen aus der Betriebskostenabrechnung 2025: davon Schnee-/Eisbeseitigung (€ 22.00), …". In der Haupttabelle (`AbrechnungPDF.jsx`) ist "davon …" korrekt, weil direkt darüber die zusammengefasste Elternzeile steht. In `SteuerbonusPDF.jsx` fehlt dieser Bezug — dort wirkt es wie ein Textbaustein-Fehler, in einem Dokument, das der Kunde unverändert weiterschickt. Neue Hilfsfunktion `ohneDavon()`, angewendet auf Tabelle und Anschreiben.

**Getestet:** Stefans Fall mit Wegwerf-Skript gegen `buildResult()` nachgestellt. Ergebnis: CO2-Abgabe kommt jetzt genau einmal vor (vorher zweimal), Fragen-Block enthält nur noch die drei Positionen ohne eigenen Widerspruchsgrund, `ohneDavon()` gegen alle vier im Code vorkommenden "davon "-Varianten geprüft. Skript danach gelöscht. `npx vite build` fehlerfrei.

**Kosmetisch, nicht angefasst:** Der Brief läuft jetzt über zwei Seiten, wobei auf Seite 2 nur noch Schlussformel und Unterschrift stehen. Bei Geschäftsbriefen üblich und unkritisch, aber verbesserbar, falls es stört.

## 09.09.2026 — Zwei echte Produktfehler im gekauften PDF behoben (Fund aus Stefans Testkauf)

Stefan hat den umgebauten Kaufweg mit einem echten Testkauf durchgespielt. **Der Umbau selbst funktioniert:** Die Adressdaten wurden nach der Zahlung erhoben und sind korrekt im PDF gelandet (alle drei Seiten). Das dabei erzeugte PDF hat aber zwei inhaltliche Fehler offengelegt, die vorher nie aufgefallen waren, weil ein Fall ohne jeden Widerspruchsgrund nie durchgetestet wurde.

**Fehler 1 — Selbstwiderspruch in der Kopfzeile von Seite 1.** Links stand groß "Keine Auffälligkeiten", rechts daneben "3 von 6 Positionen auffällig". Ursache in `src/pdf/AbrechnungPDF.jsx`: Der Zähler war `filter(p => p.status !== "ok")` und zählte damit auch den Status `pruefen` als auffällig. `pruefen` bedeutet aber das Gegenteil eines Befunds — es heißt "für diese Position gibt es keinen offiziellen DMB-Vergleichswert, wir können sie nicht bewerten" (siehe `lib/analyse.js`, Fallzweig ohne Richtwert). Behoben: `auffaelligeAnzahl` und `nichtBewertbarAnzahl` werden getrennt gezählt, die Kopfzeile rechts formuliert jetzt dreistufig ("… auffällig" / "… ohne Vergleichswert" / "alle … unauffällig").

**Fehler 2 — der gekaufte Musterbrief war inhaltlich leer.** Bei einer Abrechnung ohne harte und ohne statistische Widerspruchsgründe enthielt Seite 2 den Satz "… erhebe ich Einwendungen gegen folgende Positionen:", danach eine leere Tabelle und "Summe der beanstandeten Positionen 0,00 €". Für 12,99 € ein unbrauchbares Dokument — und der einzige Grund, warum jemand die teurere Stufe wählt.

Ursache: Positionen mit Status `pruefen` erzeugen bewusst keinen Widerspruchsgrund (wir wissen nicht, was im Mietvertrag steht), tauchten deshalb aber im Brief überhaupt nicht auf.

Behoben in `src/pdf/BriefPDF.jsx` — der Brief wechselt jetzt den Charakter, statt leer zu bleiben:

| | Brief mit Beanstandungen | Brief ohne Beanstandungen (neu) |
|---|---|---|
| Betreff | "Einwendungen gegen die Betriebskostenabrechnung …" | "Belegeinsicht und Rückfragen zur Betriebskostenabrechnung …" |
| Einleitung | "… erhebe ich gemäß § 556 Abs. 3 BGB Einwendungen …" | "… bitte ich um Belegeinsicht nach § 259 BGB sowie um Auskunft …" |
| Positionsliste | harte + statistische Gründe | Positionen ohne Vergleichswert, als **Frage** formuliert |
| Summenzeile | sichtbar | ausgeblendet |
| Schlussabsatz | fordert Korrektur und Rückerstattung | bittet um Belege und Umlageschlüssel, behält sich Rückkehr vor |

Die neue Formulierung ist bewusst eine Frage, keine Behauptung: Ob eine Position umlagefähig ist, hängt am Mietvertrag, den wir nicht kennen. Auf die Auskunft besteht aber ein Anspruch (§ 259 BGB). Wichtig auch rechtlich: Ein Brief ohne einzige Beanstandung darf keine Korrektur und keine Rückerstattung fordern — das wäre sachlich falsch und würde den Mieter angreifbar machen.

**Getestet:** Stefans Fall aus dem Testkauf-PDF (76 m², 2025, 6 Positionen davon 3 ohne Vergleichswert) mit einem Wegwerf-Skript gegen `buildResult()` nachgestellt. Ergebnis: Kopfzeile rechts vorher "3 von 6 auffällig" → jetzt "3 von 6 ohne Vergleichswert", passend zu "Keine Auffälligkeiten" links. Brief-Modus schaltet korrekt auf Auskunftsschreiben, Summenzeile ausgeblendet, alle drei offenen Positionen (SAT-Anlage 78 €, Rauchwarnmelder-Wartung 26,80 €, Sonstige 328,32 €) stehen jetzt im Brief. Skript nach dem Test wieder gelöscht. `npx vite build` fehlerfrei.

**Zurückgezogener Befund — angebliches Ligatur-Problem gab es nicht.** Ich hatte hier zunächst notiert, die PDF-Textebene sei fehlerhaft ("Unaufällig" statt "Unauffällig", "Betref" statt "Betreff", "ofzieller" statt "offizieller"), und auf eine fehlende ToUnicode-Zuordnung für ff/ffi getippt. Stefan hat denselben Text anschließend aus dem PDF kopiert und eingefügt — dort stehen alle Wörter korrekt. Die fehlerhaften Zeichenfolgen stammten aus meinem eigenen PDF-Auslesewerkzeug, nicht aus dem Dokument. **Kein Handlungsbedarf**, Eintrag hier nur zur Nachvollziehbarkeit belassen, damit dieselbe Fehlvermutung nicht erneut untersucht wird.

## 09.09.2026 — Kaufabschluss entschlackt: vor der Zahlung nur noch E-Mail, Adressdaten danach

**Anlass, datenbelegt (vollständige Auswertung in `planung/werbeplan-nkr.md` Abschnitt 8.5–8.7):** Die Aufschlüsselung von `nkr_reports` nach Tag zeigt, dass **alle 26 Zeilen** aus dem Zeitraum 08.–14.08.2026 stammen — exakt Stefans dokumentierter Test- und Entwicklungsphase (15 Vorgänge an einem einzigen Tag). Seit dem 14.08.2026 hat **kein einziger echter Nutzer** dieses Formular abgeschickt, obwohl laut GA4 im Zeitraum 12.08.–08.09. drei Nutzer die Seite geöffnet hatten. Drei von drei sind dort ausgestiegen. Kein echter Nutzer hat je die Stripe-Seite gesehen.

**Ursache:** `Adressen.jsx` verlangte bis zu **10 Pflichtfelder vor der Zahlung** — E-Mail, E-Mail-Wiederholung (mit aktiv blockiertem Einfügen), Name, Straße, PLZ, Ort und bei Stufe "voll" zusätzlich die komplette Vermieteranschrift. Für die Vermieteradresse muss man erst den Mietvertrag oder die Abrechnung heraussuchen — verlangt genau im Moment der größten Kaufbereitschaft.

**Umbau:**

- `src/pages/Adressen.jsx` komplett neu: **ein einziges Pflichtfeld** (E-Mail). Wiederholungsfeld und Paste-Sperre ersatzlos gestrichen; an ihre Stelle tritt eine sichtbare Rückmeldung ("Wir schicken es an: … — bitte kurz prüfen"), die denselben Zweck ohne Zusatzarbeit erfüllt. Zusätzliche Absicherung gegen Tippfehler: Das PDF liegt nach der Zahlung ohnehin direkt auf der Download-Seite bereit, eine vertippte Adresse führt nicht zum Totalverlust. Kaufbutton zeigt jetzt den Preis.
- `src/pages/Download.jsx`: erhebt die Adressdaten **nach** der Zahlung. Neue Hilfsfunktion `adressenVollstaendig()`, Formular erscheint nur solange Daten fehlen (Altbestellungen aus der Zeit davor sind vollständig und sehen es nie). Der automatische E-Mail-Versand ist jetzt gesperrt, bis die Adressen vollständig sind — sonst ginge ein PDF mit leerem Briefkopf raus, und der Doppelversand-Schutz in `api/send-email.js` würde einen späteren, korrekten Versand dauerhaft verhindern.
- `api/save-report.js`: neuer **PATCH-Zweig**, der ausschließlich das Feld `adressen` derselben Zeile nachträgt. Bewusst als zweiter Zweig in der bestehenden Datei statt als neue `api/`-Datei — Vercel zählt jede Datei dort als eigene Serverless Function, Hobby-Limit 12 (siehe Eintrag 31.08.2026, daran ist schon einmal ein Deploy gescheitert). Keine Zahlungsprüfung nötig: Die `sessionId` ist eine `crypto.randomUUID()` (122 Bit), überschrieben wird nur `adressen`, nichts Zahlungsrelevantes.
- `src/pages/Result.jsx`: überflüssige Fallunterscheidung in `weiterZumKauf()` entfernt (beide Stufen gingen ohnehin auf dieselbe Seite), Kommentar an den neuen Ablauf angepasst.

**Bewusst in Kauf genommene Einschränkung:** Wer nach der Zahlung den Tab schließt, ohne die Adressen einzutragen, hat bezahlt und bekommt zunächst weder PDF noch E-Mail. Die `nkr_reports`-Zeile existiert dann samt E-Mail-Adresse, ein manueller Nachversand durch Stefan ist also möglich. Bei der aktuellen Bestellmenge ist das vertretbar; ein automatischer Erinnerungsmechanismus wäre der nächste Ausbauschritt, falls es je auftritt.

**Nicht umgesetzt, aber empfohlen (Dashboard-Einstellung ohne Code):** Der Stripe-Checkout bietet aktuell nur Kreditkarte, Apple Pay, Link und Amazon Pay an — **kein PayPal, keine Rechnung, keine Lastschrift**. Laut EHI-Studie "Online-Payment 2026" deckt das rund 15 % der im deutschen E-Commerce bevorzugten Zahlungswege ab; auf PayPal (28,7 %), Rechnungskauf (26,1 %) und Lastschrift (14,4 %) hat NKR keine Antwort. Für ein 9,99-€-Produkt an Privatkunden ist das ein struktureller Nachteil. Relevant wird er, sobald wieder jemand die Kasse erreicht.

**Getestet:** `npx vite build` fehlerfrei (mit testweise gestubbtem `src/artikel.js`, danach entfernt). Ein Live-Test des vollständigen Kaufwegs ist ohne echte Zahlung nicht möglich — der Ablauf nach der Zahlung sollte von Stefan einmal mit einem Stripe-Testkauf oder einem 100-%-Gutscheincode durchgespielt werden.

## 31.08.2026 — Zweiter Nachtrag: "Später fortsetzen"-Link lud nie den gespeicherten Entwurf (Bug-Fix)

**Fakt (per Live-Test bestätigt):** Nach erfolgreichem Deploy wurde der komplette Funnel live durchgetestet (Startseite, Wohnung.jsx, Posten.jsx-Bugfix, Result.jsx — alle vier bestätigt korrekt live). Der "Später fortsetzen"-Link selbst funktionierte jedoch nicht: Link wurde erzeugt, die URL beim Öffnen korrekt aufgerufen, aber es wurde nachweislich (Netzwerk-Log geprüft) nie eine Anfrage an `api/draft.js` gestellt — die Formularfelder blieben leer statt mit den gespeicherten Werten befüllt zu werden.

**Ursache:** In `App.jsx` gab es zwei `useEffect`-Blöcke mit leerem Abhängigkeits-Array, die beide beim ersten Laden ausgeführt werden. Der erste (History-State-Sync, seit Längerem bestehend) rief `window.history.replaceState({step}, "", window.location.pathname)` auf — **ohne** den Query-String. Das hat `?fortsetzen=<id>` sofort aus der URL entfernt, bevor der zweite, neue `useEffect` (der den Entwurf lädt) `window.location.search` überhaupt lesen konnte. Ergebnis: keine Fehlermeldung, einfach stiller Datenverlust für den Nutzer — der zweite Effekt fand keinen `fortsetzen`-Parameter mehr vor und tat schlicht nichts.

**Fix:** `window.history.replaceState({step}, "", window.location.pathname + window.location.search)` — Query-String bleibt beim History-Sync erhalten. Das gezielte Entfernen von `?fortsetzen=…` nach erfolgreichem Laden übernimmt weiterhin ausschließlich der Lade-Effekt selbst (unverändert).

**Getestet:** `npm run build` lokal — fehlerfrei. Der eigentliche End-to-End-Test (Link öffnen → Felder befüllt) kann erst nach dem nächsten Deploy dieser Korrektur wiederholt werden.

## 31.08.2026 — Nachtrag: Vercel-Deployment-Fehler behoben (Serverless-Function-Limit Hobby-Plan)

**Fakt:** Der Deploy von Commit `8c03d9d` ("Add files via upload") schlug fehl mit der Vercel-Fehlermeldung "No more than 12 Serverless Functions can be added to a Deployment on the Hobby plan." Ursache: `api/save-draft.js` und `api/get-draft.js` (siehe Eintrag 30.08.2026) waren zwei zusätzliche Dateien unter `api/` — jede Datei dort zählt bei Vercel als eigene Serverless Function, und das Hobby-Plan-Limit liegt bei 12.

**Fix:** Beide Dateien zu einer einzigen `api/draft.js` zusammengeführt, die nach HTTP-Methode verzweigt (`POST` = speichern, `GET` = laden) — inhaltlich identisches Verhalten, aber nur noch eine neue Datei statt zwei. Aufrufe in `App.jsx` (`/api/get-draft?id=…` → `/api/draft?id=…`) und `Result.jsx` (`/api/save-draft` → `/api/draft`) entsprechend angepasst. `api/save-draft.js` und `api/get-draft.js` gelöscht.

**Wichtige Einschränkung, keine Annahme verschwiegen:** Der lokale iCloud-Ordner enthält *nicht* alle Dateien des echten, bei GitHub/Vercel deployten Repos — z.B. referenziert `vercel.json` eine Datei `api/admin-auth.js`, die hier lokal gar nicht existiert. Ich kann die tatsächliche Gesamtzahl der Dateien unter `api/` im echten Repo daher nicht exakt bestätigen, nur dass diese Änderung die Zahl der *neu hinzugekommenen* Dateien von 2 auf 1 reduziert. Falls der nächste Deploy immer noch am 12er-Limit scheitert, liegt es daran, dass bereits vor dieser Funktion mehr als 11 Dateien unter `api/` lagen — dann hilft nur noch, eine bestehende, selten genutzte Funktion ebenfalls zusammenzulegen, oder ein Vercel-Pro-Upgrade.

**Getestet:** `npm run build` lokal (mit testweise gestubbtem `src/artikel.js`, danach entfernt) — fehlerfrei, gleiche Warnung wie zuvor (Chunk-Größe, unabhängig von dieser Änderung).

## 30.08.2026 — Funnel-UX-Überarbeitung: Bug-Fix, Upload zum Standardweg, Zwischenspeichern, Startseite gestrafft

Anlass: Meta-Ads Flight 1 + Zusatz-Flight ausgewertet — 0 Käufe trotz ~520 Ad-Interaktionen. Eigener Live-Test des kompletten Funnels als Nutzer aufgedeckt: ein echter Bug im Posten-Schritt, ein sehr langes Formular als erste Begegnung, kein Zwischenspeichern. Vor Umsetzung Konkurrenz (Mineko, NebenkostenPro, nebify) live nachgetestet sowie externe UX-Research (Nielsen Norman Group, Baymard Institute, CXL) herangezogen — Quellen und Einzelbefunde in `planung/projektdokumentation-nkr.md` Abschnitt 9.

**Bug-Fix `src/pages/Posten.jsx`:** Der fixe "Weiter"-Button reagierte bei fehlendem Pflichtfeld scheinbar gar nicht — die Fehlermeldung erschien nur weit oben auf der Seite, außerhalb des sichtbaren Bereichs bei langem, herunter gescrolltem Formular. Fix: `validate()` scrollt bei Fehler aktiv nach oben (`window.scrollTo`), zusätzlich erscheint jetzt ein Kurzhinweis direkt am Button in der fixen Fußzeile.

**Foto-/PDF-Upload zum Standardweg gemacht (`src/pages/Wohnung.jsx`):** Upload-Karte startet jetzt aufgeklappt statt eingeklappt (`aufgeklappt`-State-Default `false` → `true`), umbenannt von "Keine Lust abzutippen? Mach Fotos!" (Neben-Feature-Framing) zu "Foto oder PDF hochladen" mit "Empfohlen"-Badge. Grund: alle drei geprüften Wettbewerber zeigen Dokument-Upload als ersten, direkt sichtbaren Schritt, nicht als Zusatzoption — NKR hatte das identische Feature bereits fertig gebaut (`api/analyse-foto.js`), nur UI-seitig versteckt. Manuelle Eingabe bleibt vollständig erhalten, jetzt als "oder ohne Foto: manuell eingeben" gerahmt.

**Startseite gestrafft (`src/pages/Welcome.jsx`):** Primärer Call-to-Action ("Jetzt kostenlos prüfen") direkt nach dem Einleitungstext platziert statt erst nach 5 Feature-Karten — auf dem Handy vorher oft erst nach mehreren Scrolls sichtbar. Landingpage-Research (siehe Quellen) ist eindeutig: möglichst wenig Inhalt zwischen Hero-Text und erstem Button, Details dürfen darunter folgen. Feature-Karten inhaltlich unverändert, nur als "Was genau geprüft wird"-Vertiefung unterhalb des Buttons neu einsortiert.

**Zwischenspeichern, zweistufig:**
1. Automatisches, unsichtbares Speichern im Browser (`localStorage`, Schlüssel `nkr-entwurf`) bei jeder Änderung in `App.jsx` — schützt gegen versehentliches Neuladen/Schließen, ohne Konto oder Server. 30 Tage clientseitige Gültigkeit, wird bei `resetAll()` gelöscht.
2. Neuer, optionaler "Später fortsetzen"-Link auf der Ergebnis-Seite (`Result.jsx`): erzeugt eine per `crypto.randomUUID()` unratbare ID, speichert Wohnung/Posten/Gesamtsumme über einen neuen Endpunkt `api/draft.js` (ursprünglich zwei Dateien `save-draft.js`/`get-draft.js`, am 31.08.2026 wegen des Vercel-Hobby-Function-Limits zusammengeführt — siehe Eintrag oben) in einer neuen, von den bezahlten Berichten (`nkr_reports`) bewusst getrennten Tabelle `nkr_drafts` — kein Zahlungsbezug, daher auch keine Zahlungsprüfung nötig, Sicherheit kommt allein aus der Unratbarkeit der ID (wie ein Cloud-Freigabelink). `scripts/datenloeschung.mjs` löscht `nkr_drafts` jetzt zusätzlich, mit kurzer 30-Tage-Frist statt der 365 Tage bei bezahlten Berichten (Grundsatz der Speicherbegrenzung, Art. 5 Abs. 1 lit. e DSGVO — ein unbezahlter Entwurf hat keinen Zweck, der eine längere Aufbewahrung rechtfertigt).

**Offener Punkt, von Stefan zu erledigen (analog zum bekannten Muster bei `nkr_reports`/`widerruf_ok`):** Tabelle `nkr_drafts` existiert noch nicht in Supabase — einmalig im Supabase-Dashboard → SQL Editor anlegen:
```sql
create table nkr_drafts (
  id text primary key,
  wohnung jsonb,
  werte jsonb,
  gesamtsumme_abrechnung text,
  created_at timestamptz default now()
);
```
Ohne diese Tabelle schlägt `api/draft.js` (POST-Zweig) fehl (Supabase lehnt unbekannte Tabellen ab) — der Rest der Seite ist davon nicht betroffen, das Feature scheitert dann nur mit der bereits eingebauten Fehlermeldung ("Konnte nicht gespeichert werden"), kein harter Absturz.

**Getestet:** Vollständiger `npm run build` nach jeder Änderung in einer Sandbox-Kopie (nicht im echten iCloud-Ordner, `src/artikel.js` dort testweise gestubbt und wieder entfernt) — fehlerfrei, keine Syntax-/Importfehler. Kein Live-Funktionstest des Zwischenspeicherns möglich, da die Supabase-Tabelle noch fehlt (siehe offener Punkt oben) — Stefan sollte nach dem Anlegen der Tabelle einmal den "Später fortsetzen"-Link selbst durchklicken.

## 22.08.2026 — Meta-Ads Flight 1 gestartet, Bildmaterial-Korrektur, Projekt-/Werbeplan-Dokumentation

**Meta-Ads Flight 1 live:** Kampagne "NKR – Traffic – Flight 1" mit drei Anzeigen (provokant-drauf, provokant-glaubnicht, vertrauen-mieter-fuer-mieter) im selben Ad Set veröffentlicht, 120 € Laufzeitbudget. FB-Seite hatte vorher bereits einen Post live (Vorbedingung erfüllt). Meta-eigene Vorschläge zur Anzeigengestaltung (automatische Musik/Animation, KI-generierte Bildvarianten) bewusst abgelehnt — Stilbruch zum Marken-Look, Metas eigene Performance-Zahlen dazu sind unverifizierte Eigenwerbung, keine für diese Nische validierte Evidenz.

**Korrektur einer falschen Aussage:** Ich hatte behauptet, in dieser Umgebung keine Bild-Grafiken (PNG-Karten) erzeugen zu können und dafür Canva/Figma vorgeschlagen — Stefan hat zu Recht widersprochen, das bestehende Bildmaterial sei ohne externe Programme entstanden. Geprüft: Playwright/Chromium scheitert im Sandbox ohne Root-Rechte an fehlenden Systembibliotheken, aber Python/Pillow mit lokal installierten Poppins-Schriftarten funktioniert und trifft den bestehenden Stil (Farben aus `theme.js`, Poppins Bold für Überschriften) sehr nah. Dabei außerdem entdeckt: von den als "unverändert bestehend" angenommenen Fakt-Karten war nur noch `post_5_fakt_heizkosten-50-70` tatsächlich im Ordner vorhanden — fünf weitere (post_4, 7, 8, 9, 10) fehlten ebenfalls. Alle fünf plus sechs neue Werbe-Karten plus zwei neue Steuer-Bonus/Verwaltungskosten-Karten (13 PNGs insgesamt) neu erzeugt, `content-kalender.md` mit den echten Dateinamen aktualisiert.

**Neue Dokumentation:** `planung/projektdokumentation-nkr.md` (Gesamtüberblick Produkt/Tech/Recht/Business) und `planung/werbeplan-nkr.md` (Kanäle, Budget, Saisonplan, KPIs, bewusst nicht verfolgte Ansätze) neu angelegt — beide bestanden noch nicht. `marketing/meta-kampagne/anleitung-instagram-reels.md` (drei fertige Skripte + Technik-Anleitung für Reel-Einsteiger) und ein neuer GA4-Auswertungs-Abschnitt in `anleitung-meta-ads-kampagne.md` ergänzt. `NebenkostenRadar_Steuerleitfaden_2026.docx` um Abschnitt "3.6 Marketing & Werbung (Meta-Ads)" erweitert (Flight 1 = 120 € tatsächlich gebucht, Flight 2 = ~80 € nur geplant, nicht mitgerechnet), Gesamtsumme auf ~€1.033 aktualisiert. `README.md` Zeile 3 hatte noch "rechtssicher" stehen (gleicher Fund wie 19.08. in `Welcome.jsx`) — korrigiert.

## 19.08.2026 — "Rechtssicher" aus Startseiten-Headline entfernt + Wettbewerber nebify recherchiert

**Wording-Fix:** `Welcome.jsx` Headline "Geprüft. Transparent. Rechtssicher." → "Geprüft. Transparent. Verständlich." NebenkostenRadar macht keine individuelle anwaltliche Prüfung — "rechtssicher" konnte als Zusicherung gelesen werden, die das automatisierte Tool nicht einlösen kann. Reiner Text-Swap, keine Logikänderung, kein Test nötig. Andere Fundstelle in `AGB.jsx` ("für rechtssichere Prüfung empfehlen wir den Deutschen Mieterbund oder einen Rechtsanwalt") bewusst unverändert gelassen — dort schon korrekt im Sinne von "das bieten wir nicht, das bietet ein Anwalt".

**Wettbewerber nebify:** Stefan hat nebify.de entdeckt, ein nahezu identisches Produkt (kostenloser Vorab-Check → kostenpflichtiger Report + Musterbrief), ähnlicher Bauzeitraum, Betreiber Kolibri eCommerce GbR. Direkt auf nebify.de recherchiert und in `planung/businessplan-umsatzprognose.md` Abschnitt 5 als dritten Wettbewerber (nach Mineko, NebenkostenPro) aufgenommen. Zentraler Unterschied: nebify wirbt mit expliziter Geld-zurück-Garantie und durchgehender "Geld zurückfordern"-Sprache — genau die Positionierung, gegen die hier am 10.08.2026 bewusst entschieden wurde. Einordnung: kein Grund zur Anpassung, eher Bestätigung der bisherigen, zurückhaltenderen Positionierung als bewusste Abgrenzung.

## 14.08.2026 — Presse-Einordnung + Wert-/Stunden-Aufrechnung (Businessplan Abschnitt 12+13)

Auf Stefans Frage geprüft: Kontaktaufnahme mit Medien wie Bild (aktueller Aufhänger: CO2-Preis-Umstellung 2026 treibt Heizkosten weiter, echt recherchiert) sowie eine Aufrechnung der bisher investierten Arbeit in Marktwert/Stunden. Ergebnis: Bild direkt aktuell nicht realistisch (keine Nutzerzahlen/Traktion als Aufhänger), Startup-Szene-Blogs und lokale Presse sind der realistischere erste Schritt. Wert-Aufrechnung: ≈ 256 marktübliche Freelancer-/Beratungsstunden (≈ 26.650 € Wiederbeschaffungswert) aus den ~60 CHANGELOG-Einträgen hergeleitet, klar getrennt vom aktuellen Verkaufswert (nahe null ohne Umsatzhistorie) und vom bereits dokumentierten Umsatzpotential (Abschnitt 4/9). Reine Recherche/Analyse, kein Code geändert.

## 14.08.2026 — Steuer-Bonus (§ 35a EStG) als neue PDF-Seite 3 eingebaut (nur Stufe "voll", kein Aufpreis)

Auf Basis der Recherche in `planung/businessplan-umsatzprognose.md` Abschnitt 10 und dem freigegebenen Rollout-Plan `planung/steuerbonus-35a-rollout.md` umgesetzt. On-top-Feature, keine Preisänderung, nur im 12,99-€-Paket.

**`src/lib/analyse.js`:** Neues Flag `steuerlich_35a: true` an den `posten_bewertung`-Einträgen für Positionen, die typischerweise unter § 35a EStG fallen können (Hausmeister, Gartenpflege, Hausreinigung, Winterdienst, Schornsteinreinigung, Aufzug- und Heizungswartung, Rauchwarnmelder-Wartung). Bewusst als Flag an bereits bestehenden, längst getesteten Einträgen — nicht als neue Datenstruktur, kein neues Feld in Supabase, kein zusätzlicher Datenfluss durch `save-report.js`/`get-report.js`. Explizit NICHT geflaggt: reine Straßenreinigung sowie die "(kombiniert)"-Sammelzeilen (Straßenreinigung+Winterdienst, Versicherungen) — dort würde eine pauschale Markierung nicht-begünstigte Kosten mit einschließen.

**`src/pdf/SteuerbonusPDF.jsx`** (neu): Dritte PDF-Seite, nur Stufe "voll". Listet die gefundenen § 35a-Positionen mit Beträgen, einen rechnerischen 20-%-Hinweis (mit klarer Kennzeichnung, dass nur der Arbeitskostenanteil zählt und die Abrechnung das meist nicht getrennt ausweist), sowie eine fertige Anfrage-Vorlage an den Vermieter um Aufschlüsselung des Arbeitskostenanteils. Durchgehender Disclaimer "reine Rechenhilfe, keine Steuerberatung" (§ 5/§ 6 Nr. 3 StBerG, Formulierung angelehnt an eine bei einem Wettbewerber beobachtete, in der Nische offenbar akzeptierte Praxis, siehe Businessplan 10.4). Leerfall (keine gefundenen Positionen) wird explizit abgefangen, keine leere Tabelle.

**`src/pdf/PruefberichtDocument.jsx`:** SteuerbonusPDF als dritte Seite eingebunden, `seitenGesamt` von 2 auf 3 erhöht.

**Textliche Anpassungen** (siehe Rollout-Plan für alle Einzelstellen): `Welcome.jsx` (Einleitungssatz stellt jetzt explizit klar, dass es nicht nur die Prüfung, sondern zusätzlich einen Steuervorteil gibt — Stefans ausdrückliche Vorgabe; neue Feature-Zeile; Preisteaser; Preisvergleichs-Karte), `Result.jsx` (Stufenwahl-Karte im eigentlichen Kaufmoment: neue Beschreibung + Badge "+ Steuer-Bonus"), `AGB.jsx` § 2 (Leistungsbeschreibung um die 3. PDF-Seite ergänzt — ohne diese Änderung hätte die AGB nicht mehr zur tatsächlichen Leistung gepasst). `Datenschutz.jsx` bewusst NICHT geändert — keine neue Datenverarbeitung (siehe Businessplan 10.1 Compliance-Check).

**Getestet, bevor als fertig gemeldet (Stefans ausdrückliche Vorgabe: kein Nachtesten seinerseits nötig):**
1. Vollständiger `npm run build` in einer Sandbox-Kopie (nicht im echten iCloud-Ordner) — 286 Module fehlerfrei gebündelt, keine Syntax-/Importfehler in den neuen/geänderten Dateien.
2. Gezielter Node-Test von `buildResult()` gegen 5 synthetische Fälle (u. a. der kritische Grenzfall: Straßenreinigung + Winterdienst kombiniert eingegeben — nur der Winterdienst-Anteil darf markiert werden, nicht die Sammelzeile; Versicherungen kombiniert darf gar nichts markieren) — alle 5 bestanden.
3. Echter PDF-Rendertest (nicht nur Syntax): das vollständige 3-seitige Dokument einmal mit mehreren § 35a-Positionen und einmal im Leerfall über `@react-pdf/renderer` tatsächlich zu einer gültigen PDF-Datei gerendert (Byte-Header `%PDF-` verifiziert) — beide erfolgreich, kein Laufzeitfehler.

**Noch offen, auf Stefans Wunsch bewusst zurückgestellt:** Marketing-Textdateien (Content-Kalender, LinkedIn-Logbuch) und neue Anzeigen-Grafiken folgen in einem separaten Schritt, sobald das Kernfeature live ist und sich bewährt hat.

## 14.08.2026 — Recherche: Steuer-Modul (§ 35a EStG) geprüft, Businessplan Abschnitt 10 ergänzt

Stefans Idee geprüft: Nebenkosten-Positionen (Hausmeister, Gartenpflege etc.) sind nach § 35a EStG steuerlich absetzbar, als Upsell-Modul zu NKR denkbar. Rechtsgrundlage verifiziert (§ 35a Abs. 2/3 EStG, BFH-Urteil VI R 24/20 zum Nachweis per Nebenkostenabrechnung). Zwei Annahmen korrigiert: (1) Der von Stefan mitgeschickte KPMG-Link behandelt österreichische Mietpreisbremse, nicht § 35a — falscher Link. (2) Die Annahme "kein Wettbewerber bietet das an" trifft nicht zu — NebenkostenPro hat bereits einen produktiven, interaktiven § 35a-Rechner mit KI-Positionserkennung live. Technische Prüfung von `api/analyse-foto.js`/`analyse.js`: Rohdaten-Feld `zeilenErfasst` und bestehende Kategorie-Keys (`hauswart`, `gartenpflege` etc.) decken die meisten § 35a-Positionen bereits ab, es fehlt aber die Trennung Arbeits-/Materialkosten — eine reine 20%-Automatik auf Kategorie-Summen würde den Steuervorteil überschätzen. Zusätzlich auf ein bisher nicht bedachtes Risiko hingewiesen: § 5 StBerG (unbefugte Hilfeleistung in Steuersachen) — NebenkostenPros Lösung ("reine Rechenhilfe, keine Steuerberatung") als Vorbild dokumentiert. Vollständige Analyse in `planung/businessplan-umsatzprognose.md`, Abschnitt 10. Kein Code geändert, reine Recherche.

## 13.08.2026 — LinkedIn-Logbuch angelegt, nachgeschärft und chronologisch sortiert

Neue Datei `marketing/linkedin-logbuch.md`: Post 1 (Auftakt) sprachlich geglättet und um die eigentliche Motivation ergänzt — keinerlei Vorerfahrung mit Programmieren/Recht/Marketing, Ziel ist herauszufinden, wie weit man mit KI kommt und wie wichtig gutes Prompten dabei ist. Diese "Lernen mit KI"-Schiene zieht sich jetzt durch die ganze Serie, nicht nur den ersten Post.

Dazu 6 weitere, sofort einsetzbare Posts über tatsächlich gemeisterte Hürden in diesem Projekt, jetzt **chronologisch nach dem realen Zeitpunkt der jeweiligen Geschichte sortiert** (nicht nach Post-Nummer-Belieben): der Kurswechsel kurz vor dem geplanten Start (Handeingabe erwies sich beim Testen mit echten Abrechnungen als unbrauchbar, da jeder Vermieter anders strukturiert — Umbau auf Foto-/PDF-Upload, früheste Geschichte, kein exaktes Datum im Repo dokumentiert), der zweimal gefixte CO2-Kosten-Doppelzählungs-Bug (12.–13.08.2026), der Live-Timeout-Bug bei der Foto-Erkennung (13.08.2026), die unterschätzte Widerrufsrecht-Pflicht samt Nachweispflicht (13.08.2026), die falsche erste Vermutung bei den Google-Indexierungsproblemen (13.08.2026, tote Sitemap-Links statt Duplikate) und zuletzt, als aktuellster Stand, konkrete Maßnahmen für organisches Wachstum ohne Werbebudget. Jeder Post endet jetzt außerdem mit einer themenbezogenen, offenen Frage zum Erfahrungsaustausch (auf Stefans Wunsch: "wer kennt das", "wie macht ihr das") statt rein einseitig zu senden.

Auf Stefans ausdrücklichen Wunsch bewusst KEIN Post zu Break-even-Rechnung/Werbebudget — passt nicht zur "Lernen mit KI"-Schiene. Inhaltlich alles bereits an anderer Stelle in diesem Repo dokumentiert (siehe jeweils verlinkte frühere CHANGELOG-Einträge) — hier nur in kurze, LinkedIn-taugliche Form gebracht. `planung/businessplan-umsatzprognose.md` Abschnitt 8 verweist jetzt auf diese Datei statt den Text einzubetten.

## 13.08.2026 — Richtwerte-Monitor: Fehlalarm-Bug behoben (echtes Beispiel: Issue #1)

Stefan zeigte das erste automatisch erstellte GitHub-Issue vom Richtwerte-Monitor: "Neue DMB-Richtwerte verfügbar: 2024 (aktuell im Code: 2024 (veröffentlicht 12/2025))". Geprüft: reiner Fehlalarm. Der Betrag stimmte exakt (2,67 €/m²/Monat = 2,67 €/m²/Monat), das Jahr war inhaltlich dasselbe (2024). Ursache: `RICHTWERTE_JAHR` in `business.js` ist ein Anzeigetext für die Website ("2024 (veröffentlicht 12/2025)"), kein reines Jahr — der String-Vergleich in `scripts/richtwerte-monitor.mjs` gegen die von der DMB-Seite gelesene reine Jahreszahl ("2024") schlug dadurch strukturell IMMER fehl, unabhängig davon, ob sich wirklich etwas geändert hat. Hätte jeden Monat einen unnötigen Fehlalarm erzeugt — bei einem Zeitbudget von 1–2 Std./Woche (siehe `planung/businessplan-umsatzprognose.md`) ein echtes Problem, nicht nur Kosmetik.

**Fix:** `richtwerte-monitor.mjs` zieht jetzt nur die vierstellige Jahreszahl aus dem Anzeigetext heraus, bevor verglichen wird. `business.js` bewusst nicht angefasst, der Anzeigetext wird vermutlich auf der Website gebraucht. Mit einem Testfall verifiziert (identischer Fall wie Issue #1 nachgestellt — Ergebnis jetzt korrekt "keine Abweichung").

**Offener Punkt, von Stefan zu erledigen:** GitHub-Issue #1 kann geschlossen werden (Fehlalarm, kein Handlungsbedarf) — das kann ich von hier aus nicht selbst tun, kein Schreibzugriff auf GitHub.

## 13.08.2026 — Vorrendern der Ratgeber-Artikel + Sitemap-Bug behoben

**Korrektur einer eigenen früheren Aussage:** Im Businessplan-Gespräch hatte ich zunächst vermutet, mehrere Ratgeber-Artikel seien inhaltlich fast identisch dupliziert (Themen-Pool-Bug). Beim genauen Nachschauen in `src/artikel.js` stimmte das nicht: Von den 5 verdächtig ähnlich klingenden Sitemap-Einträgen gehörten nur 2 zu tatsächlich existierenden, jeweils einzigartigen Artikeln. Die anderen 3 (`heizkostenabrechnung-haeufigste-fehler-vermieter-2026`, `heizkostenabrechnung-fehler-vermieter-checkliste-2026`, `bgh-urteile-mietrecht-nebenkosten-2026-ratgeber`) waren **verwaiste Sitemap-Einträge ohne zugehörigen Artikel** — vermutlich Reste aus manuellen Testläufen von `rechtsmonitor.mjs` während dessen Entwicklung am 25./26.07.2026 (siehe Kommentar-Verlauf in der Datei). Google listete sie als Seiten, bekam beim Aufruf aber nur "Artikel nicht gefunden" (`Artikel.jsx`) — das erklärt einen Teil der in der echten Google Search Console gefundenen Indexierungsprobleme direkter als meine ursprüngliche Duplikat-Theorie.

**Root-Cause:** `aktualisiereSitemap()` in `scripts/rechtsmonitor.mjs` hat bei jedem neuen Artikel nur eine `<url>`-Zeile angehängt, aber nie geprüft, ob bestehende Einträge noch zu echten Artikeln gehören. Ein einmal verwaister Eintrag blieb für immer stehen.

**Fix (`scripts/rechtsmonitor.mjs`):** Die Funktion heißt jetzt `baueSitemap()` und baut bei jedem Lauf die komplette `sitemap.xml` neu aus der aktuellen, echten Artikelliste auf (inkl. neuem Helfer `parseDatumZuISO()` für das `lastmod`-Datum aus dem `datum`-Feld jedes Artikels). Ein verwaister Eintrag kann dadurch strukturell nicht mehr entstehen, unabhängig davon, wie ein Artikel je entfernt wurde. `public/sitemap.xml` wurde außerdem einmalig von Hand korrigiert (die 3 verwaisten Einträge entfernt, 9 echte Artikel-URLs bestätigt) — das lokale iCloud-Verzeichnis hatte die Datei ohnehin nicht (bekannter Sync-Effekt bei automatisch generierten Dateien, siehe vorheriger CHANGELOG-Eintrag zu `artikel.js`).

**Vorrendern (`scripts/prerender.mjs`, neu):** Läuft jetzt als Teil von `npm run build` (`package.json`: `"build": "vite build && node scripts/prerender.mjs"`, bewusst direkt verkettet statt über npms "postbuild"-Konvention, da nicht verifizierbar war, ob Vercel exakt `npm run build` aufruft). Erzeugt für jeden Artikel aus `src/artikel.js` eine eigene statische Datei unter `dist/ratgeber/<id>/index.html` mit korrektem Titel/Beschreibung/OG-Tags/kanonischem Link, einem artikelspezifischen `Article`-JSON-LD-Block UND dem sichtbaren Artikeltext direkt im HTML (nicht nur Meta-Daten) — Google sieht den Inhalt damit auch ohne JavaScript-Ausführung. Kein Framework-Wechsel (kein Next.js/Astro), keine neue Infrastruktur, 0 € laufende Kosten. Getestet mit einer lokalen Testdatei (alle Block-Typen) gegen einen echten `vite build` — Ausgabe manuell geprüft, korrekt.

**Offener Punkt, von Stefan zu prüfen:** Nach dem nächsten Deploy in der Google Search Console unter "URL-Prüfung" ein paar Artikel-URLs erneut prüfen lassen, um zu bestätigen, dass die Indexierungsprobleme behoben sind — das dauert bei Google je nach Fall Tage bis Wochen.

## 13.08.2026 — Weiterer veralteter Preis gefunden: index.html JSON-LD

Beim Recherchieren für den Businessplan (`planung/`) aufgefallen: Das globale JSON-LD in `index.html` (Google-Rich-Snippet-Daten) zeigte noch 7,99 €/9,99 € statt der aktuellen 9,99 €/12,99 € — derselbe Fehler wie zuvor in `Datenschutz.jsx`, diesmal aber SEO-relevant (falscher Preis könnte in Google-Suchergebnissen erscheinen). Korrigiert. Diese Datei ist reines HTML, kann nicht wie die React-Seiten aus `business.js` gerendert werden — Kommentar im Code ergänzt, damit das bei der nächsten Preisänderung nicht wieder vergessen wird.

## 13.08.2026 — CO2-Abgabe: gleicher Bug wie 12.08. jetzt auch in Posten.jsx behoben

Stefan testete erneut mit seiner realen ABG-Abrechnung (Kupferhammer 35) und bekam wieder eine Abweichungs-Warnung: eingetragene Posten € 3.245,71 vs. Gesamtsumme laut Abrechnung € 3.164,84 — Differenz € 80,87, exakt der CO2-Kosten-Anteil auf Seite 14 der Abrechnung. Grund: Am 12.08.2026 wurde bereits erkannt und in `analyse.js` (`gesamt`-Berechnung) behoben, dass CO2-Kosten nach CO2KostAufG strukturell schon Teil der Heizkosten sind, kein zusätzlicher Posten — der Fix wurde aber nur dort gemacht, nicht in der `total`-Berechnung von `Posten.jsx`, die die "Eingegeben"-Anzeige und den Abgleich mit der Abrechnungs-Gesamtsumme speist. Jetzt konsistent: `co2_abgabe` in beiden Stellen ausgeschlossen.

## 13.08.2026 — Graue Beispielbeträge aus allen Eingabefeldern entfernt

Stefans Einschätzung: Auch als reiner Placeholder (kein echter Wert im `value`, wird beim Absenden nicht mitgeschickt, siehe EuroInput.jsx) wirkt eine konkrete Zahl wie "890,00" in einem Kostenfeld wie eine Vorgabe und kann Kunden in die Irre führen. Betroffen waren die ~25 `beispiel`-Werte je Kostenposten in `lib/analyse.js` (Placeholder in `EuroInput.jsx`, Posten.jsx) sowie das Feld "Geleistete Vorauszahlungen" in `Wohnung.jsx` (Placeholder "z. B. 2.400,00"). Alle jetzt einheitlich "0,00".

Bewusst NICHT angefasst: Wohnfläche ("z. B. 75"), Abrechnungsjahr ("z. B. 2025") sowie Name-/Adressfelder ("Max Mustermann" etc.) — das sind Format-/Größenordnungshinweise, keine Geldbeträge, daher nicht dieselbe Irreführungsgefahr. Falls Stefan das anders sieht, gesondert ansprechen.

Die zugrunde liegenden DMB-Richtwerte für den Auffälligkeits-Abgleich (RICHTWERTE in `analyse.js`) sind davon unberührt — nur die Anzeige im leeren Eingabefeld hat sich geändert, nicht die Analyselogik.

## 13.08.2026 — Rechtstexte: Preisfehler behoben, Drittlandtransfer und Widerrufsbelehrung ergänzt

Auf Stefans Nachfrage zu DSGVO-Konformität/Abmahnsicherheit geprüft (Code-Audit, keine Rechtsberatung). Drei konkrete Lücken gefunden und behoben:

**1. Falsche Preise in `Datenschutz.jsx` (Abschnitt 6):** Zeigte sichtbar "7,99 €/9,99 €" statt der aktuellen 9,99 €/12,99 € aus `business.js` — Irreführungsrisiko (§ 5 UWG). Fix: Preise werden jetzt aus `BUSINESS.PREIS_AUSWERTUNG`/`PREIS_VOLL` gerendert statt hartkodiert, damit das bei künftigen Preisänderungen nicht wieder auseinanderläuft.

**2. Fehlender Drittlandtransfer-Hinweis für Vercel und Resend** (`Datenschutz.jsx`, Abschnitte 5 und 8): Beide sind US-Unternehmen, hatten aber — anders als Supabase/Anthropic/Stripe im selben Dokument — keinen SCC-Hinweis (Art. 46 Abs. 2 lit. c DSGVO). Ergänzt, gleiches Muster wie die übrigen Abschnitte.

**3. AGB (`AGB.jsx` § 6) enthielt nur den Erlöschens-Hinweis, keine vollständige Widerrufsbelehrung.** Stefan hat die AGB von mineko.de als Referenz vorgelegt (§ 3.4, dortiges Geschäftsmodell: Forderungskauf/Inkasso, Widerruf-Ausschluss über § 356 Abs. 4 BGB "vollständige Erbringung"). Nicht 1:1 übernommen, sondern angepasst: NebenkostenRadar liefert ein automatisiert erzeugtes PDF ohne menschliche Prüfung und ohne Forderungsankauf — das ist rechtlich eher "digitaler Inhalt" (§ 356 Abs. 5 BGB) als "Dienstleistung" (§ 356 Abs. 4 BGB), was auch schon die bestehende Checkbox in `Result.jsx` so referenziert. § 6 jetzt um die vollständige Belehrung (14-Tage-Frist, Ausübung, Rechtsfolgen) ergänzt, konsistent mit § 356 Abs. 5 statt Abs. 4. Neuer § 6a mit Muster-Widerrufsformular (angelehnt an die amtliche Vorlage nach Art. 246a EGBGB, ohne Warenversand-Passagen, die bei uns nicht zutreffen).

**Offener Punkt, von Stefan zu prüfen:** § 6/§ 6a ist die inhaltlich vollständigste bisher im Projekt verwendete Widerrufsbelehrung, aber keine anwaltliche Prüfung. Fehlende/fehlerhafte Widerrufsbelehrungen sind einer der häufigsten Abmahngründe im deutschen Online-Handel — bevor mit den Ad-Flights spürbar mehr echter Traffic/Käufe reinkommen, lohnt sich ein kurzer Check durch einen Anwalt oder ein Tool wie IT-Recht Kanzlei/Trusted Shops. Ebenfalls offen: ob eine USt-IdNr im Impressum fehlt, weil nicht vorhanden, oder weil vergessen — das weiß nur Stefan.

## 13.08.2026 — Widerruf-Zustimmung jetzt nachweisbar gespeichert

Stefan wies zu Recht darauf hin: Wenn wir uns im Streitfall auf die vorzeitige Erlöschung des Widerrufsrechts (§ 356 Abs. 5 BGB) berufen, tragen wir die Beweislast dafür, dass der Kunde tatsächlich zugestimmt hat — wer sich auf eine Ausnahme vom gesetzlichen Regelfall beruft, muss sie belegen. Bei der Prüfung fiel auf: Die Checkbox-Zustimmung (`widerrufOk` in `Result.jsx`) war bis eben reiner Browser-State, der beim Seitenwechsel verpuffte — nirgends serverseitig gespeichert, weder in Supabase noch bei Stripe. Im Streitfall hätten wir nichts vorweisen können.

**Fix:** `widerrufOk` liegt jetzt zentral in `App.jsx` (analog zu `marketingOptIn`), wird über `Adressen.jsx` an `/api/save-report` mitgeschickt und dort als `widerruf_ok` in `nkr_reports` gespeichert — mit serverseitigem `created_at`-Zeitstempel (nicht vom Client übernommen, da sonst manipulierbar). Wird bei `resetAll()` zurückgesetzt, damit nicht versehentlich eine alte Zustimmung für einen neuen Kauf übernommen wird.

**Offener Punkt, von Stefan zu erledigen:** Die Spalte `widerruf_ok` (boolean) existiert noch nicht in der Supabase-Tabelle `nkr_reports` — muss einmalig per SQL angelegt werden, bevor der Code live geht: `ALTER TABLE nkr_reports ADD COLUMN widerruf_ok boolean DEFAULT false;` (im Supabase-Dashboard unter SQL Editor ausführen). Ohne diese Spalte schlägt der Insert in `save-report.js` fehl (Supabase lehnt unbekannte Spalten ab).

## 13.08.2026 — Foto-Erkennung: Timeout-Bug live gefunden und behoben

Stefan meldete drei fehlgeschlagene Live-Versuche mit einer eigenen, dicht befüllten Abrechnung (5 Seiten, weit innerhalb des beworbenen Limits "Bis zu 6 Seiten hochladen" in `Wohnung.jsx`) — beim vierten Versuch lief es durch. Ursache: `vercel.json` setzte `maxDuration: 60` für `api/analyse-foto.js`. Der zweistufige Prompt (erst jede Kostenzeile einzeln abschreiben, dann erst zuordnen — siehe Kommentar in `analyse-foto.js`) braucht bei einer Abrechnung mit vielen Einzelpositionen wie dieser (15+ Betriebskosten-Zeilen, Heiz-/Wasserkosten-Aufteilung, CO2-Berechnung) auch ohne Höchstwert an Seiten teils deutlich mehr als 60 Sekunden — ein früherer Testlauf mit demselben Beleg brauchte laut Code-Kommentar 2 Min. 18 Sek. Reine Varianz um die 60s-Grenze, kein deterministischer Logikfehler — passt zum Muster "3x fehlgeschlagen, beim 4. Versuch ohne Änderung erfolgreich".

**Fix:** `maxDuration` auf 180s erhöht. Das ist auf Stefans bestätigtem Vercel-Hobby-Plan möglich, aber NUR wenn Fluid Compute für das Projekt aktiv ist (Vercel-Doku, Stand 08/2026: Hobby ohne Fluid Compute vermutlich weiterhin bei 60s gedeckelt, mit Fluid Compute 300s Standard UND Maximum). **Offener Punkt, von Stefan zu prüfen:** Projekteinstellungen → Functions → Fluid Compute muss aktiviert sein, sonst greift der neue Wert nicht oder das Deployment wird von Vercel auf den alten Grenzwert zurückgestuft. Bei neueren Vercel-Projekten standardmäßig aktiv, bei älteren ggf. manuell nötig.

## 13.08.2026 — Hintergrundfarbe auf reines Weiß, Kampagnen-Finalisierung

**Design:** `THEME.color.bg` (`src/config/theme.js`) von Cream (#FBF7F0) auf reines Weiß (#FFFFFF) geändert — Stefans Vorgabe, per Mockup (Website-Hero + Anzeigen) vorab freigegeben. Da `surface` (Karten/Formulare) bereits Weiß war, sind `bg` und `surface` jetzt identisch — Karten grenzen sich nur noch über die 1px-Border ab, nicht mehr über einen Farbkontrast zur Seite. Bewusste, geprüfte Entscheidung, kein Bug. Alle Marketing-Bilder (3 Anzeigen, FB-Titelbild, 3 Insta-Content-Posts) parallel auf denselben weißen Hintergrund umgestellt und in `marketing/meta-kampagne/` ausgetauscht; Logos/Profilbild unverändert gelassen.

**Kampagne:** Anzeigen-Varianten D ("Zahlst du drauf – ohne es zu merken?") und F ("Glaub nicht alles, was da steht.") sowie eine dritte, von Stefan vorgeschlagene Vertrauens-Variante ("Von Mieter für Mieter") final freigegeben. Der Claim "Von Mieter für Mieter" ist verifiziert zutreffend (Stefan wohnt seit jeher zur Miete). Facebook-Seite und Instagram-Profil sind live (Insta: 3 Content-Posts veröffentlicht, Bio nutzt den Von-Mieter-für-Mieter-Claim).

## 12.08.2026 — Desktop-Formularbreite verbreitert, Meta-Kampagne vorbereitet

**Desktop-Layout:** `THEME.layout.formMax` (Wohnung.jsx/Posten.jsx/Adressen.jsx) von 560 auf 680 erhöht — auf breiten Desktop-Bildschirmen wirkte die Formular-Spalte ab Schritt 1 sehr schmal (Stefans Rückmeldung per Screenshot). Da `formMax` per inline `maxWidth` gesetzt wird (kein `width`, kein CSS-Media-Query), greift auf schmalen/mobilen Viewports automatisch die Bildschirmbreite selbst — die Änderung wirkt sich rein rechnerisch ausschließlich auf Bildschirme >680px aus, das bestätigt korrekte mobile Verhalten bleibt unverändert. Einzeiliger Fix an der zentralen Design-Token-Datei (Prinzip: eine Stelle ändern, alle Seiten ziehen nach).

**Meta-Ads/Facebook-Kampagne:** Fertiges Bildmaterial (2 Anzeigenformate, FB-Titelbild, FB-Profilbild, App-Icon) sowie Seitentexte für Facebook-Seite und Instagram-Bio unter `marketing/meta-kampagne/` abgelegt. Beim Bau der Assets ein Layout-Bug im FB-Titelbild gefunden und behoben (Headline überlappte ursprünglich die Wortmarke im zweispaltigen Entwurf — jetzt einspaltig/zentriert). Bekannte Einschränkung: Bilder nutzen die Ersatzschrift DejaVu Sans statt der echten Marken-Fonts Poppins/Work Sans (Google Fonts aus der Erstellungsumgebung nicht erreichbar) — Farben/Icon/Texte sind exakt nach `theme.js`, aber kein pixelgenauer Font-Abgleich; Details siehe `seitentexte_fb-instagram.md`.

## 12.08.2026 — Realtest mit Stefans Abrechnung 2025 deckt drei echte Bugs auf

Stefan hat den fertigen Prüfbericht/Musterbrief für seine eigene, echte Betriebskostenabrechnung 2025 (ABG Frankfurt Holding, Guthaben-Fall) hochgeladen. Abgleich gegen die Original-Abrechnung (per Foto zuvor selbst geprüft) deckte drei echte Fehler auf:

**1. CO2-Abgabe wurde doppelt gezählt.** Die Foto-Erkennung (`api/analyse-foto.js`) hat den auf einer Detail-Seite ausgewiesenen "Ihr Anteil an den CO2-Kosten" (80,87 €) korrekt als `co2_abgabe` erkannt — dieser Betrag steckt aber strukturell IMMER schon in den bereits erfassten Heizkosten (CO2KostAufG regelt nur die Aufteilung eines bereits abgerechneten Kostenbestandteils zwischen Vermieter/Mieter, keine zusätzliche Position). `buildResult()` in `src/lib/analyse.js` zählte `co2_abgabe` bisher trotzdem zusätzlich zur Gesamtsumme — Folge: Gesamtkosten um genau 80,87 € zu hoch (3.245,71 € statt 3.164,84 €), Guthaben-Anzeige entsprechend zu niedrig (114,29 € statt echter 195,16 €). Behoben: `co2_abgabe` fließt nicht mehr in `gesamt` ein, bleibt aber als Hinweiszeile/Posten "Prüfen" erhalten. Mit Node-Test gegen die echten Zahlen verifiziert (exakte Übereinstimmung nach Fix).

**2. Musterbrief enthielt zwei widersprüchliche Fristen.** `BriefPDF.jsx` forderte Rückerstattung "bis zum 30. September {Abrechnungsjahr+2}" (hier: 2027, über 13 Monate in der Zukunft) UND im selben Absatzblock eine schriftliche Stellungnahme "innerhalb von 4 Wochen". Die erste Formulierung war ein Rest der alten, groben Fristnäherung, die am 10./11.08.2026 bei der eigentlichen Einwendungsfrist in `analyse.js` bereits durch das echte Zustelldatum ersetzt wurde — dieser zweite Ort im Code wurde dabei übersehen. Auf Stefans Bestätigung hin ersatzlos gestrichen (`fristJahr`-Variable mitentfernt, da dadurch ungenutzt); die 4-Wochen-Frist ist jetzt die einzige im Brief genannte Frist.

**3. Kleinerer Darstellungsfehler:** Ein Leerzeichen im eingegebenen Ort-Feld erzeugte im Brief "Frankfurt , 12. August 2026" statt "Frankfurt, ...". Nutzereingabefehler, nicht durch die Formularvalidierung abgefangen — in `BriefPDF.jsx` jetzt mit `.trim()` defensiv abgesichert, unabhängig von der Eingabe.

**Nicht bestätigt/kein Bug:** Vermeintlich fehlerhafte Ligaturen im PDF-Textlayer ("aufällig" statt "auffällig" u.ä.) traten nur bei automatisierter Textextraktion auf — Stefan bestätigt, dass das PDF beim normalen Ansehen fehlerfrei ist. Kein sichtbarer Fehler, daher zurückgestellt (könnte bei Copy-Paste/Screenreadern/PDF-Textsuche relevant werden, siehe Kommentar in `AbrechnungPDF.jsx`/`BriefPDF.jsx` für künftige Prüfung der Font-Einbettung).

**Nachtrag, auf Stefans "ja, ergänzen":** Foto-/PDF-Erkennung erfasst jetzt zusätzlich das gedruckte Anschreiben-Datum (`ausstellungsdatumGedruckt`, neues Feld im Tool-Schema, `api/analyse-foto.js`) und übernimmt es in `Wohnung.jsx` als korrigierbaren Vorschlag für `erhaltenAm` — nur wenn das Feld noch leer ist, überschreibt also nie eine eigene Eingabe. Serverseitig streng validiert (Format YYYY-MM-DD UND echtes Kalenderdatum per Round-Trip-Check über `Date`/`toISOString`, nicht nur Regex) — verworfen statt übernommen bei deutschem Format, Kalenderfehlern (z.B. 30. Februar) oder Freitext, mit Node-Test gegen mehrere Fälle verifiziert. Tooltip beim Feld weist darauf hin, dass bei Postversand das tatsächliche Empfangsdatum abweichen kann und das Feld entsprechend angepasst werden sollte.

**Offen, Rückfrage an Stefan:** Die Foto-Erkennung könnte zusätzlich lernen, `co2_abgabe` nur zu befüllen, wenn CO2-Kosten als eigene ZUSÄTZLICHE Zeile auftauchen statt als reine Anteils-/Aufteilungserläuterung eines bereits erfassten Heizkosten-Postens — durch Fix 1 oben nicht mehr zahlenkritisch, nur noch eine unnötige "Prüfen"-Zeile im Bericht. Ebenfalls offen: `erhaltenAm` (Zustelldatum) wird von der Foto-/PDF-Erkennung bewusst nicht vorausgefüllt (nur der Mieter weiß i.d.R. das tatsächliche Empfangsdatum) — bei dieser konkreten Abrechnung war das gedruckte Anschreiben-Datum aber ein plausibler Vorschlagswert. Mögliche Erweiterung: gedrucktes Anschreiben-/Ausstellungsdatum zusätzlich erkennen und als korrigierbaren Vorschlag für `erhaltenAm` vorausfüllen.

## 08/2026 — Modularer Neuaufbau + Korrekturen

### Architektur
- Komplette Umstellung von einer einzigen `App.jsx` (ca. 1500 Zeilen) auf eine modulare Struktur (`config/`, `lib/`, `components/`, `pages/`, `pdf/`) — Ziel: Wiederverwendbarkeit als Vorlage für künftige Projekte, kleinere Änderungen ohne KI möglich.
- Jede Seite bekommt jetzt eine echte, eigene URL (vorher teilten sich Impressum/AGB/Datenschutz/Formular-Schritte alle dieselbe URL) — wichtig für SEO, Verlinkbarkeit, Zurück-Button.

### Design
- Neues Farbschema: Cream/Terrakotta/Grün statt vorherigem Gold/Weiß-Schema. Terrakotta ausschließlich für Buttons, Grün für Marke/Logo/positive Ergebnisse.
- Neue Schriften: Poppins (Überschriften) + Work Sans (Fließtext) — freie Alternativen zu den lizenzpflichtigen Vorbildern Euclid Circular B (museumsufershop.de) und abcRomFonts (taxfix.de).
- Mehrstufiges Formular mit Fortschrittsanzeige beibehalten und optisch überarbeitet.

### Korrigierte Fehler in der Berechnungslogik
- **Richtwerte falsch:** Fast alle Einzelwerte in `CONFIG.RICHTWERTE` wichen vom offiziellen DMB-Betriebskostenspiegel ab (teils 20-40%). Gegen die offizielle Quelle (mieterbund.de, Ausgabe Abrechnungsjahr 2024, veröffentlicht 18.12.2025) geprüft und korrigiert.
- **Heizkosten-Prozentfehler:** Angezeigte Abweichungsprozent bezog sich auf einen erfundenen 75/25-Split zwischen Heizung und Warmwasser, obwohl DMB nur einen kombinierten Wert ausweist. Jetzt ein gemeinsamer, korrekt nachrechenbarer Vergleichswert.
- **Versicherungs-Split-Fehler:** Die drei Versicherungs-Unterpositionen summierten sich auf 115% statt 100% des Gesamtwerts. Korrigiert auf 65/25/10%.
- **Erfundene Richtwerte entfernt:** Heizungsbetriebsstrom, Heizungswartung und Wasserzähler hatten Richtwerte ohne jede offizielle Quelle. Entfernt — diese Positionen fallen jetzt korrekt auf den "prüfen"-Status.
- **KI-Analyse-Pfad entfernt:** `runAnalyse()` rief zuvor `/api/v1/messages` auf. **Korrektur (08/2026, nach Einsicht in `vercel.json`):** Frühere Annahme in diesem Changelog war, dieser Endpoint sei tot (404) gewesen — das stimmt so nicht sicher: `vercel.json` leitete `/api/v1/messages` per Rewrite auf `api/messages.js` weiter, und diese Datei existiert im Projekt. Ob sie tatsächlich funktionierte, ist unbekannt (Dateiinhalt nie eingesehen). Unabhängig davon: Der Pfad wurde entfernt, die App nutzt jetzt ausschließlich die lokale, regelbasierte Engine (bewusste Entscheidung, nicht wegen vermuteter Fehlfunktion — kein KI-Rätselraten, echter Mehrwert ggü. ChatGPT). `api/messages.js` und die zugehörige Rewrite-Regel/Function-Konfiguration in `vercel.json` sind dadurch verwaist; nicht ohne Rückfrage entfernt, siehe Projekt-Chat.

### Preismodell
- Von einem Preis (9,99 €, Auswertung + Brief) auf zwei Preisstufen umgestellt: Auswertung allein (7,99 €), Auswertung + Musterbrief (9,99 €).
- **Wichtig:** Ein Stripe Payment Link ist fest an einen Preis gebunden. Für zwei Preisstufen sind zwei separate Payment Links im Stripe-Dashboard nötig (siehe `src/config/business.js`, `STRIPE_LINK_AUSWERTUNG` muss noch angelegt werden).

### PDF-Erzeugung
- Von reinem Klartext-Copy-Paste auf echte, client-seitig erzeugte Vektor-PDFs umgestellt (`@react-pdf/renderer`), im Website-Design, kein Screenshot. Läuft komplett im Browser — keine laufenden Serverkosten.
- Seite 1 (beide Preisstufen): Positionsübersicht mit Richtwerten und Begründungen.
- Seite 2 (nur Stufe "voll"): Musterbrief an den Vermieter, DIN-5008-Format, bewusst zurückhaltend gestaltet (kaum Farbe), damit er beim Vermieter seriös ankommt.

### Kundenkonto
- Automatischer, passwortloser Zugang per Magic-Link nach Kauf (kein separates Registrierungsformular vor dem Checkout, um die Conversion nicht zu gefährden). Nutzt die bereits vorhandene Supabase-Infrastruktur (`nkr_reports`-Tabelle).
- Geplante automatisierte Löschung gespeicherter Kundendaten nach 12 Monaten (Grundsatz der Speicherbegrenzung, Art. 5 Abs. 1 lit. e DSGVO) — noch umzusetzen als Cron-Job.

### Datenschutzerklärung
- Abschnitt "Keine Datenspeicherung" entfernt — inzwischen sachlich falsch, da Eingabedaten für die PDF-Erzeugung/das Kundenkonto bis zu 12 Monate gespeichert werden.
- Abschnitt "Analyse-Service (Anthropic)" entfernt — die Analyse läuft vollständig regelbasiert im Browser, es werden keine Nebenkosten-Daten mehr an Anthropic übermittelt.
- Neue Abschnitte zu Supabase-Speicherung und Kundenkonto/Magic-Link ergänzt.

### E-Mail-Versand korrigiert (echter Fehler behoben)
- **Gefunden:** `Download.jsx` behauptete bereits "wir haben es dir per E-Mail geschickt", obwohl `api/send-email.js` im gesamten Code nirgendwo aufgerufen wurde — es wurde also nie tatsächlich eine E-Mail verschickt. Leeres Versprechen an zahlende Kunden.
- **Behoben:** `api/send-email.js` verschickt jetzt das identische PDF (nicht mehr nur Text) als echten Anhang über Resend, wird tatsächlich aus `Download.jsx` heraus aufgerufen. Serverseitig per `email_sent`-Flag in Supabase gegen Doppelversand abgesichert (z. B. bei erneutem Laden der Download-Seite).
- **E-Mail-Adresse:** kommt nicht aus einem eigenen Formularfeld, sondern wird von Stripe übernommen (dort ohnehin beim Checkout Pflicht) — wird nicht zusätzlich in Supabase gespeichert (Datensparsamkeit). `api/get-report.js` liest sie aus der verifizierten Stripe-Session.
- Datenschutzerklärung entsprechend korrigiert (Abschnitt 2 und 8).
- Fehler-Text auf der Download-Seite entschärft: behauptet nicht mehr fälschlich, eine E-Mail sei bereits verschickt worden, wenn die Daten gar nicht erst geladen werden konnten.

### Automatischer Rabattcode-Versand (10 Monate nach Kauf)
- Neue Opt-in-Checkbox auf der Absender-Seite (`Adressen.jsx`, standardmäßig NICHT vorausgewählt): Kunde kann zustimmen, 10 Monate nach dem Kauf einen Rabattcode für die nächste Prüfung per E-Mail zu erhalten.
- **Rechtliche Einordnung (keine Rechtsberatung):** Bewusst als echtes Opt-in (Art. 6 Abs. 1 lit. a DSGVO) umgesetzt statt über die Ausnahme für Bestandskundenwerbung (§ 7 Abs. 3 UWG) ohne Einwilligung. Grund: Die Hinweispflicht nach § 7 Abs. 3 Nr. 4 UWG muss laut Rechtsprechung (LG Paderborn, 22.02.2024, 2 O 325/23) klar sichtbar direkt bei der Erhebung erfolgen — unsere E-Mail-Adresse wird aber auf der Stripe-Checkout-Seite erhoben, die wir nicht gestalten. Ein Verweis in der Datenschutzerklärung allein reicht laut diesem Urteil nicht aus. Empfehlung: vor Live-Gang einmal von einem Anwalt/Datenschutzbeauftragten gegenprüfen lassen.
- Neue Supabase-Tabelle `marketing_optins`, neuer Cron-Job `scripts/marketing-rabatt-versand.mjs` (täglich, GitHub Actions, $0 Zusatzkosten), neuer Abmelde-Endpoint `api/marketing-abmelden.js` (Pflicht-Abmeldelink in jeder Mail).
- Fester Rabattcode `DANKE10` (`BUSINESS.MARKETING_RABATT_CODE`), muss zusätzlich manuell im Stripe-Dashboard angelegt werden. Notiz für die geplante Preisanpassung 2028: dann eher fester Euro-Betrag statt Prozent-Rabatt verwenden, um zielgenau auf den heutigen Preis zu kommen (siehe Kommentar in `business.js`).
- **Nebenbefund:** Für `scripts/richtwerte-monitor.mjs` existierte bisher gar kein GitHub-Actions-Workflow — das Skript lag im Repo, wurde aber nie automatisch ausgeführt. Mit `.github/workflows/richtwerte-monitor.yml` jetzt nachgeholt (monatlich).

### Kundenkonto per Magic-Link (Supabase Auth)
- Neue Seiten `Login.jsx` (E-Mail eingeben) und `Konto.jsx` (frühere Berichte ansehen und PDF erneut herunterladen), verlinkt über "Schon dabei? Anmelden" auf der Startseite.
- Login läuft über Supabase Auth (bereits vorhandenes Supabase-Projekt, keine Zusatzkosten im Rahmen der üblichen Nutzung). Neue serverseitige Route `api/my-reports.js` verifiziert das Zugangs-Token direkt bei Supabase und liefert nur Berichte, deren E-Mail-Adresse zur bestätigten Login-E-Mail passt — die E-Mail-Adresse wird nicht ungeprüft vom Client übernommen.
- Wichtig für den Produktivbetrieb: Der eingebaute Supabase-Mailversand ist auf 2 E-Mails/Stunde limitiert, deshalb ist eine eigene SMTP-Anbindung über Resend im Supabase-Dashboard erforderlich (siehe ANLEITUNG-UPLOAD.md).

### Supabase Keep-Alive
- Kostenlose Supabase-Projekte pausieren automatisch nach 7 Tagen ohne echte Datenbank-Anfragen. Neues, eigenständiges Skript `scripts/supabase-keepalive.mjs` (täglich per GitHub Actions) stellt sicher, dass das nie passiert — unabhängig von anderen Jobs.

### Automatisierte Datenlöschung nach 12 Monaten
- Bisher nur in der Datenschutzerklärung versprochen, jetzt umgesetzt: `scripts/datenloeschung.mjs` (wöchentlich) löscht Zeilen älter als 365 Tage aus `nkr_reports` und `nkr_purchases`.

### Eingabefelder: Format, Breite und Plausibilität
- **Problem:** Kurze Werte (Wohnfläche, Abrechnungsjahr, Vorauszahlung) standen in voll breiten Feldern und wirkten dadurch wie Freitextfelder statt wie klar begrenzte Zahleneingaben. Große Beträge (z. B. Heizkosten über 1.000 €) hatten keine Tausendertrennung. Kostenposten-Felder zeigten immer nur "0,00" als Platzhalter, ohne Anhaltspunkt für die zu erwartende Größenordnung.
- **Behoben:** `Field.jsx` und `EuroInput.jsx` unterstützen jetzt `width="short"/"medium"` (kompaktere Feldbreite) und einen `money`-Modus (deutsche Tausenderpunkt-Anzeige, z. B. "2.400,00" — die Rechenlogik selbst war schon vorher tolerant gegenüber beiden Schreibweisen, siehe `toNum()` in `lib/format.js`). Jeder Kostenposten in `lib/analyse.js` hat jetzt einen `beispiel`-Wert als grauen Placeholder, hergeleitet aus den DMB-Richtwerten für eine 75m²-Referenzwohnung (bei Posten ohne offiziellen Richtwert: grobe, klar als Beispiel gekennzeichnete Hausnummer).
- **Plausibilitätsprüfung ergänzt** (`Wohnung.jsx`): Abrechnungsjahr muss zwischen 2000 und dem aktuellen Jahr liegen, Wohnfläche max. 500 m², Vorauszahlung max. 50.000 € — mit verständlicher Fehlermeldung statt stillem Akzeptieren offensichtlicher Tippfehler. E-Mail-Format-Prüfung (`@`, Punkt) und doppelte E-Mail-Eingabe bestanden bereits.

### Kundenkonto: Klarheit über jederzeitigen Zugriff + Spam-Hinweis
- **Problem:** Nirgends stand explizit, dass ein Kunde sich nach dem Kauf jederzeit anmelden kann, um seinen Bericht erneut herunterzuladen — das Kundenkonto existierte technisch, war aber kommunikativ unsichtbar. Die Magic-Link-Bestätigung erwähnte keinen Spam-Ordner, obwohl der Link nur eine Stunde gültig ist.
- **Behoben:** `Login.jsx` (Bestätigungstext nach Linkversand), `Download.jsx` (Hinweis direkt nach dem Kauf), `Konto.jsx` (Erklärsatz im Konto selbst), `api/send-email.js` und `scripts/marketing-rabatt-versand.mjs` (Fußzeile beider automatischer Mails) weisen jetzt konsistent auf den jederzeitigen Zugriff übers Kundenkonto hin. Spam-Ordner-Hinweis in `Login.jsx` ergänzt.
- **Offen, außerhalb unseres Codes:** Die eigentliche Magic-Link-Mail wird von Supabase selbst verschickt (Dashboard-Vorlage, kein Repo-Code). Empfohlener Text inkl. Spam-Hinweis liegt jetzt in `ANLEITUNG-UPLOAD.md` unter "Supabase — Auth", muss aber manuell im Supabase-Dashboard eingetragen werden.

### Magic-Link-Mail: Vertrauenswirkung geprüft (Scam-Eindruck vermeiden)
- **Recherchiert (Supabase-Doku, siehe Projekt-Chat 08/2026):** Absendername/-adresse lassen sich in denselben SMTP-Einstellungen setzen wie beim übrigen Mailversand — jetzt auf `NebenkostenRadar <noreply@nebenkostenradar.com>` festgelegt, identisch zu den beiden anderen Mails. Der Vorlagen-Editor akzeptiert vollständiges HTML — die empfohlene Vorlage in `ANLEITUNG-UPLOAD.md` übernimmt jetzt Logo, Farben und Fußzeile 1:1 aus `send-email.js`, plus einen Vertrauens-Absatz (Grund der Zustellung, Verhalten falls nicht angefordert, Spam-Hinweis).
- **Bewusste Grenze, offen kommuniziert:** Diese Maßnahmen ändern nichts an der tatsächlichen Link-Domain (`{{ .ConfirmationURL }}` zeigt standardmäßig auf `<projekt-id>.supabase.co`, nicht auf `nebenkostenradar.com`). Eine eigene Domain für die Supabase-Auth-API ("Custom Domain") würde das beheben, kostet laut aktueller Supabase-Preisseite aber 10 $/Monat zusätzlich zu einem kostenpflichtigen Plan (Pro ab 25 $/Monat) — bewusst nicht umgesetzt, da im Widerspruch zur Vorgabe "Supabase soll nichts kosten" (siehe Projekt-Chat, Entscheidung für Supabase Auth).
- **Stattdessen:** Magic-Link-Mail und `Login.jsx` erklären jetzt in einfacher Sprache, dass Supabase als etablierter Anbieter für Nutzerkonten genutzt wird, vertraglich abgesichert (Art. 28 DSGVO) und DSGVO-konform, mit Verweis auf die Datenschutzerklärung.
- **Dabei aufgefallene Lücke behoben:** In `Datenschutz.jsx`, Abschnitt 2, fehlte bislang der Hinweis auf die Standardvertragsklauseln bei der Datenübermittlung an Supabase Inc. (USA) — anders als bei Stripe und Vercel, wo dieser Passus bereits stand. Ergänzt: "Datenübermittlung in Drittländer … auf Basis von Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2 lit. c DSGVO)", recherchegestützt (Supabase bietet laut eigener Dokumentation einen Auftragsverarbeitungsvertrag mit SCCs an).

### Ladeanzeige: pulsierendes Logo
- `Loading.jsx` hatte bereits eine prozentuale Fortschrittsanzeige (7 Prüfschritte à 900 ms = 6,3 Sekunden Gesamtdauer, synchron zur künstlichen Verzögerung in `App.jsx`). Ergänzt: sanft pulsierende Animation auf dem Logo-Quadrat (CSS-Keyframes direkt in der Komponente, kein neues Asset/Datei nötig) — soll die Wertigkeit der Prüfung unterstreichen, ohne die Dauer zu verändern.

### Vor-Upload-Check (08/2026): Syntax- und Konsistenzprüfung aller Dateien
- Alle 46 JS/JSX/MJS-Dateien (`src/`, `api/`, `scripts/`) automatisiert auf Syntaxfehler geprüft (esbuild) — fehlerfrei.
- Alle `navigateTo(...)`-Ziele gegen die Routen-Liste in `App.jsx` abgeglichen — konsistent. Alle Einträge aus `ROUTES` haben eine passende Rewrite-Regel in `vercel.json`.
- **Echte Lücke gefunden und behoben:** `CookieBanner` wurde bisher ausschließlich in `Welcome.jsx` gerendert. Besucher, die über eine andere URL einsteigen (z. B. ein Ratgeber-Artikel über Google — genau der Traffic, für den die Ratgeber-Sektion gebaut ist — oder ein direkter Link zu `/pruefen/wohnung`), haben die Einwilligungsabfrage nie gesehen, GA4 wäre für diese Besuche nie geladen worden. Rechtlich unproblematisch (kein Opt-in = keine Ladung, fail-safe), aber ein echtes Analytics-Loch. Behoben: `CookieBanner` jetzt in `App.jsx` auf oberster Ebene gerendert, unabhängig von der Einstiegsseite.
- **Echte Lücke gefunden, in `ANLEITUNG-UPLOAD.md` ergänzt:** Der Stripe-Webhook-Endpunkt (`Developers → Webhooks`, Ziel-URL `/api/webhook`, Event `checkout.session.completed`) fehlte komplett in der bisherigen Checkliste — ohne diesen manuellen Schritt bei Stripe wird `api/webhook.js` nie aufgerufen, `nkr_purchases` bliebe leer, und die automatische Rabatt-Mail nach 10 Monaten hätte für niemanden eine Grundlage. Der PDF-Versand selbst ist davon nicht betroffen (unabhängiger Pfad über `get-report.js`). Zusätzlich fehlte `STRIPE_WEBHOOK_SECRET` in der Vercel-Umgebungsvariablen-Liste — ohne ihn läuft der Webhook ungeprüft (keine Signaturprüfung).
- **Vermeintliche Diskrepanz, geklärt:** `public/logo-email.png` fehlte im lokalen, synchronisierten Ordner — Stefan hat per Screenshot bestätigt, dass die Datei direkt im GitHub-Repo liegt (Upload vor 6 Stunden), nicht über diesen lokalen Ordner. Kein echtes Problem, nur unterschiedliche Ablageorte.
- GitHub-Secrets-Checkliste war ungenau ("werden von allen vier Workflows gebraucht", tatsächlich braucht nur `marketing-rabatt-versand.yml` alle drei; `richtwerte-monitor.yml` keins davon) — präzisiert.
- Neuer Testschritt in `ANLEITUNG-UPLOAD.md`: nach Testkauf prüfen, ob tatsächlich eine Zeile in `nkr_purchases` erscheint.

### Rechtsmonitor (unverändert, aber eingeordnet)
- `scripts/rechtsmonitor.mjs` (SEO-Artikel-Generator) deckt NICHT die Richtwerte-Aktualität ab — das ist ein separates System für Blog-/Ratgeber-Inhalte, keine strukturierte Zahlen-Datenbank.
- Neu gebaut: `scripts/richtwerte-monitor.mjs` — prüft monatlich, ob eine neue DMB-Ausgabe vorliegt, meldet Abweichungen als GitHub Issue, überschreibt nichts automatisch (Zahlen mit direkter finanzieller Wirkung erfordern menschliche Prüfung).

### `.github/workflows` — Bestandsaufnahme beim Hochladen der 4 neuen Workflow-Dateien (08/2026)
- Beim manuellen Anlegen von `datenloeschung.yml`, `marketing-rabatt-versand.yml`, `richtwerte-monitor.yml`, `supabase-keepalive.yml` im Repo zeigten sich zwei bereits vorhandene, ältere Dateien mit ähnlich klingenden Namen — Inhalt geprüft, nicht angenommen:
  - **`followup-email.yml` — gelöscht.** Alte, vor dieser Session gebaute Rabatt-Mail-Automatisierung mit drei konkreten Problemen: (1) Cron `0 8 1 * *` überschneidet sich mit `marketing-rabatt-versand.yml` (`0 8 * * *`) exakt am 1. jedes Monats um 08:00 UTC — beide Workflows hätten beim selben Lauf `nkr_purchases` mit `followup_sent=false` abfragen und potenziell doppelt an denselben Kunden senden können, da GitHub Actions keine Ausführungsreihenfolge zwischen Workflows garantiert. (2) Prüfte `marketing_opt_in` nicht — hätte an alle Käufer im 10-12-Monats-Fenster verschickt, unabhängig von Einwilligung; widerspricht dem in dieser Session bewusst auf Opt-in umgestellten Verfahren (siehe Abschnitt "Kundenkonto"/Adressen.jsx). (3) Enthielt einen hartkodierten Rabattcode `NKR20`, der nicht mit dem tatsächlich in Stripe angelegten Code `DANKE10` (`BUSINESS.MARKETING_RABATT_CODE`) übereinstimmt — wäre beim Einlösen fehlgeschlagen.
  - **`rechtsmonitor.yml` — behalten, kein Duplikat.** Ruft `scripts/rechtsmonitor.mjs` auf (SEO-Artikel-Generator, siehe Abschnitt oben), committet automatisch neue Artikel in `src/artikel.js` und `public/sitemap.xml`. Läuft unabhängig von `richtwerte-monitor.yml` trotz ähnlichem Namen. **Klarstellung zu einer offenen Frage aus dem Projekt-Chat:** `ANTHROPIC_API_KEY` und `UNSPLASH_ACCESS_KEY` sind entgegen einer früheren Vermutung NICHT verwaist — beide werden aktiv von diesem Workflow benötigt.

### Rechtsmonitor — Stil-Konsistenz der SEO-Artikel (08/2026)
- **Echte Inkonsistenz gefunden:** Der Artikel `bgh-urteile-mietrecht-nebenkosten-2026` duzt durchgehend ("für dich als Mieter"), alle anderen Artikel siezen. Ursache: Der Prompt in `scripts/rechtsmonitor.mjs` machte keine Vorgabe zur Anrede, die KI hat sie sich pro Lauf neu ausgesucht.
- Prompt in `generiereArtikel()` um einen STIL-Abschnitt ergänzt: verbindliche Sie-Form, zwei echte Satzbeispiele aus bestehenden Artikeln als Ton-Anker, Liste zu vermeidender KI-typischer Floskeln ("In der heutigen Zeit", "Zusammenfassend lässt sich sagen" u. Ä.), Pflicht zur konkreten §-Fundstelle bei jeder Rechtsbehauptung, Hinweis auf zu variierende Satz-/Absatzeinstiege. Rein stilistisch — JSON-Struktur, deterministische ID-Vergabe und Verweis-Logik unverändert.
- Datei liegt nicht im lokalen Ordner (wie `package.json`), Änderung wurde direkt als Ersetzungs-Block für GitHub bereitgestellt.

### Layout-Bug in Formular-Feldern behoben (08/2026)
- **Echter Bug, live entdeckt (Desktop und Mobil):** In `Field.jsx` standen Label und Tipp in einer `display:"flex"`-Zeile ohne Zeilenumbruch, der Tipp zusätzlich auf `maxWidth:160` rechtsbündig begrenzt. Folge: Auf breiten Bildschirmen quetschte sich längerer Tipptext in eine schmale, hohe Spalte (siehe Screenshot "Wohnfläche laut Mietvertrag"); auf schmalen Mobil-Viewports lief die Zeile ohne Umbruch aus dem Rahmen — Text rechts abgeschnitten. Behoben durch Stapeln: Label → Tipp (volle Breite) → Feld → Fehlermeldung (volle Breite, jetzt unter statt neben dem Feld).
- Zusätzlich fehlte den Formular-Schritten (`Wohnung.jsx`, `Posten.jsx`) die zentrierte Max-Breite, die der Rest der Seite (`Welcome.jsx`, `UeberUns.jsx`, `Artikel.jsx`, `Ratgeber.jsx`) über `THEME.layout.pageMax` bereits nutzt — auf Desktop lief der Inhalt dadurch randlos über die volle Fensterbreite ("katastrophal", O-Ton). `Adressen.jsx` hatte das bereits für den Content-Bereich (nicht aber die Kopfzeile) gelöst gehabt — jetzt einheitlich: neuer Token `THEME.layout.formMax` (560px, schmaler als das 1200px-`pageMax` der Marketing-Seiten, nach Vorbild Taxfix), angewendet auf Kopfzeile UND Content in allen drei Formular-Schritten.
- `width="short"/"medium"`-Feldbreiten in `Field.jsx` von 130/220px auf 220/320px erweitert — die ursprünglich sehr schmalen Werte wirkten trotz Label/Rahmen noch gedrungen; Taxfix-Referenz zeigt großzügiger bemessene Felder trotz kurzer erwarteter Eingabe.

### Zentrierung & Mobil-Absicherung Formular-Schritte (08/2026)
- Titel + Intro-Text auf `Wohnung.jsx`, `Posten.jsx`, `Adressen.jsx` zentriert (`textAlign: "center"`), analog zum bereits zentrierten Hero-Bereich der Startseite (`Welcome.jsx`). Felder/Karten darunter bleiben bewusst linksbündig — gleiches Muster wie auf der Startseite (zentrierter Hero-Text, linksbündige Feature-Karten darunter), entspricht auch dem Taxfix-Vorbild (zentrierte Frage oben, linksbündige Eingabefelder darunter).
- Grund für die vorherige Wahrnehmung "Seite 2 wirkt linksbündig, Seite 1 zentriert": Beide Container waren technisch bereits identisch zentriert (`maxWidth`+`margin:auto`, code-seitig geprüft, Zeile für Zeile gleich) — der Unterschied kam daher, dass Seite 1 schmalere Felder hatte, die den Container nicht ausfüllten, während Seite 2 randfüllende Karten hat. Titel-Zentrierung schafft jetzt eine einheitliche visuelle Anker-Linie oben auf allen Formular-Schritten, unabhängig von der Feldbreite darunter.
- **Kein horizontales Scrollen auf Mobil, global abgesichert:** `index.html` bekommt `html, body { max-width: 100%; overflow-x: hidden; }` als Sicherheitsnetz gegen jede Art von seitlichem Überlauf, unabhängig von der Ursache.
- **Wahrscheinlichster konkreter Auslöser behoben:** Die H1-Überschrift der Startseite nutzte einen harten `<br />` zwischen "Deine Nebenkostenabrechnung." und dem grünen Teil — auf sehr schmalen Viewports kann eine so lange erste Zeile (bei 30px Schrift ca. 490px Textbreite) knapp werden. Ersetzt durch zwei eigenständige Block-Elemente, die unabhängig voneinander sicher umbrechen, statt sich auf einen festen Umbruchpunkt zu verlassen.

### Echte Ursache des Mobil-Abschneidens gefunden (08/2026)
- Nach dem `overflow-x:hidden`-Fix änderte sich das Symptom von "Seite seitlich wegziehbar" zu "Text mitten im Wort abgeschnitten" (auf echtem iPhone verifiziert) — das bestätigte: der vorherige Fix (Block-Elemente statt `<br/>`) hatte die eigentliche Ursache nicht getroffen.
- Ursache: "Nebenkostenabrechnung." ist ein langes deutsches Kompositum ohne Leerzeichen. Browser brechen Wörter ohne Leerzeichen standardmäßig nicht um, selbst wenn sie breiter sind als der verfügbare Platz — auf einem 375px-Screen bei 30px Schrift war das Wort schlicht zu breit für eine Zeile.
- Fix: `overflow-wrap: break-word` global in `index.html` ergänzt (erlaubt als letzten Ausweg einen Umbruch mitten im Wort, nur wenn nötig). Betrifft nicht nur die Startseiten-Überschrift, sondern schützt vor demselben Problem bei jedem künftigen langen Wort (z.B. in Ratgeber-Artikeln, Fehlermeldungen).

### Silbentrennung statt hässlichem Wortabbruch (08/2026)
- `overflow-wrap: break-word` behob zwar das Abschneiden, brach aber mitten im Wort ohne Bindestrich und ohne Rücksicht auf Silbengrenzen ("Nebenkostenabrec-hnung") — technisch kein Überlauf mehr, optisch aber schlechter als vorher.
- Sauberer Fix: `hyphens: auto` auf `h1, h2, h3, p` ergänzt (nutzt `lang="de"` auf `<html>` für sprachbewusste, echte Silbentrennung mit Bindestrich an korrekter Stelle). `overflow-wrap` bleibt als reines Sicherheitsnetz für Extremfälle erhalten, greift aber im Normalfall nicht mehr vor `hyphens`.
- Zusätzlich: Hero-Überschrift auf der Startseite bekommt unter 420px Breite eine kleinere Schriftgröße (25px statt 30px, per `@media`-Query), damit "Nebenkostenabrechnung" auf den meisten Handys gar nicht erst getrennt werden muss.
- Punkt nach "Deine Nebenkostenabrechnung" entfernt (Kundenwunsch).
- Auf Kundenwunsch zusätzlich pragmatisch gelöst: Hero-Überschrift von "Deine Nebenkostenabrechnung" auf "Deine Abrechnung" gekürzt — vermeidet das lange Kompositum in der Überschrift von vornherein, unabhängig von CSS-Lösungen. `hyphens` in `index.html` bleibt trotzdem als generelle Absicherung für andere lange Wörter auf der Seite (Ratgeber-Artikel etc.).
- Die mobile Schriftgrößen-Reduzierung (30px→25px unter 420px) ist mit dem kürzeren Text nicht mehr nötig und wurde wieder entfernt — wirkte sonst kleiner als beabsichtigt, obwohl "Deine Abrechnung" auch bei voller Größe problemlos passt.

### Zusätzliche Absicherung gegen horizontales Scrollen (08/2026)
- Stefan meldete erneut seitliches Scrollen auf Mobil, obwohl `overflow-x:hidden` auf `html, body` bereits gesetzt war (Code lokal verifiziert, Regel war korrekt vorhanden). Wahrscheinlichste Ursache weiterhin: Deployment-Verzug wie zuvor bei diesem Projekt beobachtet (GitHub-Push und Vercel-Production-Deploy liefen zeitlich auseinander).
- Zusätzlich, unabhängig vom Deployment-Verdacht, eine bekannte iOS-Safari-Lücke geschlossen: `overflow-x:hidden` auf `body` allein verhindert bei elastischem Rubber-Band-Scrollen nicht immer zuverlässig das seitliche Wegziehen — jetzt zusätzlich auf `#root` (den eigentlichen React-App-Container) angewendet.

### hyphens:auto wieder entfernt — unerwünschte Trennung auf der Startseite (08/2026)
- Screenshot zeigte: "Transparent" wurde zu "Transpa-rent" getrennt, obwohl genug Platz vorhanden gewesen wäre — Browser trennen mit `hyphens:auto` teils schon vorsorglich bei knappem Zeilenumbruch, nicht nur im echten Notfall. Da der ursprüngliche Auslöser (lange Hero-Überschrift) längst durch die Kürzung auf "Deine Abrechnung" behoben ist, war die Regel nur noch Risiko ohne Nutzen — entfernt. `overflow-wrap:break-word` bleibt als reines Notfall-Sicherheitsnetz (verhindert Container-Überlauf, erzwingt aber keine Trennung wie `hyphens` es tut).

### Echte Ursache des seitlichen Scrollens: kein Layout-Fehler, sondern iOS-Rubber-Band (08/2026)
- Stefan hat per Konsolen-Check bestätigt: kein Element läuft über den Viewport hinaus (`scrollWidth > clientWidth` traf auf nichts zu). Alle vorherigen Layout-Fixes (overflow-x:hidden auf html/body/#root etc.) waren daher wirkungslos, weil sie das falsche Problem adressierten.
- Tatsächliche Ursache: iOS Safaris eingebautes elastisches "Rubber-Band"-Scrollverhalten ist standardmäßig in beide Richtungen aktiv, auch ohne echten Überlauf — beim Wischen über den Rand hinaus wird kurz weiße Fläche sichtbar. Seiten wie Taxfix schalten das gezielt nur horizontal ab.
- Fix: `overscroll-behavior-x: none` auf `html, body` (moderne, zweckgebundene CSS-Eigenschaft dafür) plus `touch-action: pan-y` als zusätzliche Absicherung auf Gesten-Ebene. Vertikales Scrollen/Bouncen bleibt normal erhalten, nur die horizontale Achse ist gesperrt.

### JS-Workaround für iOS-Rubber-Band, da CSS-Lösung wirkungslos ist (08/2026)
- Recherche bestätigt: `overscroll-behavior`/`overscroll-behavior-x` wird von WebKit/Safari für das Unterdrücken des elastischen Bounce am Dokumentrand nicht implementiert (offener WebKit-Bug 176454, seit Jahren ungelöst) — der vorherige CSS-Fix konnte technisch gar nicht wirken, unabhängig von korrekter Umsetzung oder Deployment. Stand bleibt unklar, ob die alte (vor dem Redesign entfernte) Version das Problem hatte — Code dazu existiert nicht mehr, keine Vermutung dazu aufgestellt.
- Fix: `touchstart`/`touchmove`-Listener in `index.html` ergänzt. Ermittelt pro Berührung, ob die Bewegung überwiegend horizontal ist (dx > dy), und unterdrückt nur dann das Standardverhalten — vertikales Scrollen bleibt unangetastet. Berührungen, die innerhalb von 24px vom linken/rechten Bildschirmrand starten, sind ausgenommen, damit Safaris native Zurück/Vor-Wischgeste (Browser-Verlauf) weiter funktioniert.
- CSS-Regeln (`overscroll-behavior-x`, `touch-action: pan-y`) bleiben zusätzlich stehen — schaden nicht, helfen aber nur in Chrome/Firefox auf Android, nicht auf iOS.

### Posten-Formular: Struktur-Überarbeitung anhand einer echten Abrechnung (08/2026)
- **Auslöser:** Stefan hat seine eigene Betriebskostenabrechnung (ABG Frankfurt Holding, 14 Seiten) als Testfall hochgeladen. Befund: Abrechnungen listen alle Betriebskosten als EINE durchlaufende Tabelle, Zeile für Zeile. `Posten.jsx` verteilte dieselben Posten vorher auf 7 einzeln auf-/zuklappbare Kategorien (Akkordeon) — dadurch mussten Nutzer bei jeder einzelnen Abrechnungszeile erst die passende Kategorie suchen und aufklappen, statt einfach von oben nach unten abzuarbeiten.
- **Bewusst NICHT** die Reihenfolge dieser einen Abrechnung 1:1 übernommen — andere Vermieter/Hausverwaltungen sortieren und benennen anders, das hätte nur diesem einen Abrechnungstyp geholfen. Stattdessen: Reihenfolge richtet sich jetzt nach der amtlichen Gliederung § 2 Nr. 1-17 BetrKV, der einzigen vermieterunabhängigen Ordnung.
- `Posten.jsx`: Akkordeon-UI entfernt, durch eine durchlaufende Liste mit nicht klappbaren, nur visuell trennenden Abschnittsüberschriften (inkl. § BetrKV-Referenz) ersetzt. Neues Live-Suchfeld oben ("Suche z. B. 'Sturm', 'Kabel', 'Müll' …") filtert über Bezeichnung, Tipp-Text und neue `aliases` (alternative Begriffe, wie sie auf echten Abrechnungen vorkommen) — löst das Reihenfolge-/Benennungsproblem robuster als jede feste Sortierung, weil der Nutzer seinen eigenen Abrechnungsbegriff eintippen kann.
- **Fehlende Posten ergänzt** (`lib/analyse.js`): Sturm-/Hagelversicherung, Leitungswasserversicherung, Schnee-/Eisbeseitigung, Wartung Rauchwarnmelder, Gasleitungsprüfung — auf vielen Abrechnungen eigene Zeilen, vorher im Tool nicht einzeln eingebbar (Nutzer hätte Werte selbst zusammenrechnen oder weglassen müssen — Widerspruch zum Hinweis "Trage die Beträge so ein wie sie auf der Abrechnung stehen").
- **Kein Erfinden neuer Einzel-Richtwerte:** Für die neu getrennten Versicherungs- und Straßenreinigungs-Posten gibt es keinen offiziellen DMB-Einzelwert. Die Prüfung erfolgt deshalb weiterhin auf Basis der SUMME aller eingegebenen Unterposten gegen den einen offiziell veröffentlichten Kombiwert (`analysierePosten()` in `lib/analyse.js`) — ersetzt die vorherige 65/25/10%-Schätzung ohne Quelle bei den Versicherungen. Rauchwarnmelder-Wartung und Gasleitungsprüfung haben mangels jeglichen offiziellen Vergleichswerts weiterhin keinen Richtwert und fallen korrekt auf den generischen "prüfen"-Status.
- **CO2-Abgabe-Feld, Tipptext präzisiert:** Beim Praxistest zeigte sich, dass die CO2-Kosten auf der Beispielabrechnung nicht auf der Hauptseite, sondern nur auf einer Detail-Anlage weiter hinten ausgewiesen waren (dort zudem mit zwei widersprüchlichen Summen für denselben Posten — 2.285,87 € auf einer Seite, 2.887,93 € auf einer anderen; nicht durch uns auflösbar, Rückfrage beim Vermieter nötig). Tipptext weist jetzt explizit darauf hin, auf Detail-Anlagen nachzuschauen, falls auf der Hauptseite keine eigene Zeile zu finden ist.
- `validate()` in `Posten.jsx` prüfte Pflichtfelder bisher nur innerhalb der ersten Gruppe (`POSTEN_GRUPPEN[0]`) — nach der Umstrukturierung wäre das die falsche Gruppe gewesen und die Pflichtfeldprüfung für Heizkosten/Warmwasser stillschweigend wirkungslos geworden. Korrigiert auf `ALLE_POSTEN.filter(p => p.pflicht)`, unabhängig von Gruppenstruktur.

### Drei weitere Usability-Verbesserungen im Anschluss an den Praxistest (08/2026)

**1. Seltene Posten eingeklappt.** Die neue durchlaufende Liste zeigte auf einen Schlag ca. 30 Felder — das kann trotz Suche erschlagend wirken. Posten, die nur in bestimmten Gebäudetypen vorkommen (Aufzug, Tiefgarage, Gemeinschaftsantenne, Gemeinschaftswaschmaschine, Glasversicherung, Ungezieferbekämpfung, Wasserzähler, Niederschlagswasser, Heizungs-Betriebsstrom/-Wartung, Schornsteinreinigung, Rauchwarnmelder-Wartung, Gasleitungsprüfung — markiert mit `selten: true` in `lib/analyse.js`) sind pro Kategorie jetzt standardmäßig hinter "+ N weitere Posten anzeigen" versteckt. Ausnahmen, in denen sie trotzdem sofort sichtbar bleiben: aktive Suche (zeigt immer alle Treffer) und bereits befüllte Felder (verschwinden nicht beim Zurücknavigieren).

**2. Nicht-blockierender Summen-Abgleich.** Neues optionales Feld "Gesamtsumme laut Abrechnung" in `Posten.jsx`. Weicht die Summe der einzeln eingetragenen Posten um mehr als 1 € davon ab, erscheint ein reiner Hinweis-Banner. **Bewusste Entscheidung, ausdrücklich von Stefan eingefordert:** Dieser Hinweis ist niemals Teil von `validate()`/`errors` und kann den "Weiter"-Button nie blockieren — eine Abrechnung kann selbst so fehlerhaft sein, dass sie nicht plausibel ist, und genau das ist oft der Grund, warum jemand die Prüfung kauft. Ein Kunde darf dafür nie ausgesperrt werden.

**3. Foto-Upload mit automatischer Vorausfüllung.** Neuer Endpoint `api/analyse-foto.js`: Nutzer können auf `Wohnung.jsx` optional bis zu 6 Fotos ihrer Abrechnung hochladen (im Browser per Canvas auf max. 1800px/Qualität 0,82 verkleinert — bewusst nah an der Auflösung gewählt, die sich beim manuellen Lesen der 14-seitigen Testabrechnung im Chat als zuverlässig lesbar erwiesen hat, mit Sicherheitsabstand zu Vercels 4,5-MB-Body-Limit), die per Anthropic-Vision-API (`claude-sonnet-5`, reiner `fetch`-Aufruf, kein neues npm-Package) ausgelesen werden. Erkannte Wohnungsdaten und Posten-Beträge füllen automatisch `Wohnung.jsx` und `Posten.jsx` vor — der Nutzer landet danach im normalen, editierbaren Formular und muss die Werte bestätigen/korrigieren, es gibt keinen automatischen Sprung zum Ergebnis ohne menschliche Prüfung. Foto-Upload und komplett manuelle Eingabe sind gleichberechtigt wählbar, keine Pflicht zum Upload.
  - Serverseitige Absicherung: Es werden ausschließlich Keys akzeptiert, die tatsächlich in `ALLE_POSTEN` existieren (`lib/analyse.js`) — schützt vor von der KI erfundenen Feldnamen. Der Prompt weist die KI zusätzlich explizit an, bei Unsicherheit einen Betrag lieber wegzulassen als zu raten.
  - Datensparsamkeit: Die hochgeladenen Fotos werden ausschließlich im Arbeitsspeicher der Funktion verarbeitet und nirgends gespeichert (weder Supabase noch Logs) — siehe Kommentar in `api/analyse-foto.js`.
  - `vercel.json`: `maxDuration: 60` für diese Funktion gesetzt (Vercel-Hobby-Limit laut aktueller Doku, Stand 08/2026: 60s Standard, bis 300s mit Fluid Compute) — eine Vision-Analyse mehrerer Fotos kann länger dauern als der Standard-Timeout anderer, einfacherer Endpunkte.
  - `Datenschutz.jsx`: neuer Abschnitt "2a. Foto-Erkennung deiner Abrechnung (optional)" — Anthropic als Auftragsverarbeiter für diese eine, eng gefasste Verarbeitung (keine Bildspeicherung, keine Nutzung fürs Modelltraining laut Anthropics API-Nutzungsbedingungen, Standardvertragsklauseln für die Drittlandübermittlung).
  - `AGB.jsx`: § 2 ergänzt (Foto-Upload als optionale Ausfüllhilfe, manuelle Eingabe bleibt vollwertig verfügbar), § 7 ergänzt (Haftungsausschluss für Fehler der automatischen Erkennung — Nutzer muss erkannte Werte vor Kauf bestätigen).
  - **Offener Punkt, noch zu verifizieren:** `ANTHROPIC_API_KEY` muss zusätzlich zum bestehenden GitHub-Actions-Secret (genutzt von `rechtsmonitor.yml`) auch als eigene Vercel-Umgebungsvariable hinterlegt werden — beide Stellen sind unabhängig voneinander, eine davon reicht nicht. In `ANLEITUNG-UPLOAD.md` unter 1.4 ergänzt.
  - Bekannte Grenze: HEIC-Fotos (Standardformat der iPhone-Kamera) lassen sich nicht in jedem Browser per Canvas verarbeiten (Safari/iOS meist unproblematisch, Chrome/Firefox auf dem Desktop teils nicht) — bei Fehlschlag bekommt der Nutzer eine klare Fehlermeldung und kann wie gehabt manuell eingeben oder ein JPG/PNG probieren, kein stiller Abbruch.

**4. Bildqualität wird aktiv geprüft, nicht stillschweigend hingenommen.** Auf ausdrücklichen Hinweis von Stefan ("wenn Fotos unscharf sind, muss das geprüft werden"): Zwei Ebenen der Prüfung. Clientseitig (`Wohnung.jsx`) wird vor dem Versand die Originalauflösung jedes Fotos geprüft — liegt die kürzere Bildseite unter 500px, wird das Foto gar nicht erst hochgeladen (spart einen unnötigen API-Aufruf), sondern es erscheint sofort ein konkreter Hinweis, welches Foto betroffen ist. Serverseitig weist der Prompt in `api/analyse-foto.js` die KI an, jedes Foto aktiv auf Unschärfe, Abschneidung, schlechte Beleuchtung o. Ä. zu prüfen und das im neuen `hinweise`-Feld der Antwort konkret zu benennen (z. B. "Foto 2: unscharf, Beträge rechts nicht sicher lesbar") — betroffene Beträge werden dann bewusst NICHT übernommen, statt falsch geraten zu werden. Alle Hinweise erscheinen gesammelt und deutlich sichtbar im Formular, ohne den weiteren Ablauf zu blockieren (manuelle Eingabe bleibt immer möglich). Ein einzelnes schlechtes Foto in einem Mehrfach-Upload verhindert nicht mehr die Auswertung der übrigen guten Fotos (`Promise.allSettled` statt `Promise.all`).

### Foto-Upload: großer Button statt System-Standardelement (08/2026)

Das native `<input type="file">` rendert auf iOS/Android als winziges, kaum auffindbares Systemelement. In `Wohnung.jsx` jetzt durch ein `<label htmlFor="foto-upload-input">` ersetzt, das optisch als vollwertiger, im CI gestalteter Button (Terrakotta/`C.accent`, große Tap-Fläche) erscheint und das tatsächliche `<input>` unsichtbar dahinter hält (`display:"none"`). Funktional unverändert: Klick/Tap öffnet weiterhin denselben nativen Dialog des Betriebssystems (Kamera direkt fotografieren ODER aus der Galerie wählen) — dieser native Dialog bietet auf iOS Safari und Android Chrome bereits ohne das `capture`-Attribut die Kamera als Option an; `capture` bewusst nicht gesetzt, weil es in Kombination mit `multiple` laut Browser-Dokumentation dazu führen kann, dass die Galerie-Option verschwindet (dann wäre kein Mehrfach-Upload aus vorhandenen Fotos mehr möglich).

**Zur 75%-Smartphone-These, die den Anstoß gab:** Geprüft gegen StatCounter (Stand März 2026, zit. auf statistiken-aktuell.de/Statista-Themenseiten): Mobile Geräte machten in Deutschland ca. 44% des gesamten Web-Traffics aus, Desktop ca. 56% — eine pauschale "über 75% mobil"-Annahme ist durch diese Aggregat-Zahl nicht gedeckt. Das ist allerdings ein Durchschnitt über alle Website-Arten hinweg; der tatsächliche Mobil-Anteil bei NebenkostenRadar hängt stark vom Akquisekanal ab (z. B. Social-Ads deutlich mobil-lastiger als Google-Suche von Desktop-Nutzern) und ist ohne eigene Analytics-Daten nicht verifizierbar. Der Button wurde unabhängig von der genauen Prozentzahl umgesetzt, da ein großes, gut sichtbares Tap-Ziel auf Mobilgeräten in jedem Fall eine Verbesserung ist und auf Desktop nicht schadet.

### Foto-Upload: zwei Bugs aus dem ersten Live-Test von Stefan behoben (08/2026)

Nach dem ersten mobilen Live-Test kamen zwei konkrete Meldungen zurück, beide behoben:

**1. Echte Abrechnungen scheiterten mit "Foto konnte nicht gelesen werden".** Testfotos ohne Abrechnungsinhalt (bewusst z. B. eine Pizza fotografiert) funktionierten und lieferten korrekt eine Rückmeldung, dass keine Abrechnung erkannt wurde. Die echte, inhaltsreiche Abrechnung dagegen scheiterte nach spürbar längerer Wartezeit mit einer generischen Fehlermeldung. Wahrscheinlichste, aber nicht durch Server-Logs bestätigte Ursache: `max_tokens: 3000` in `api/analyse-foto.js` reichte für die deutlich umfangreichere JSON-Antwort einer echten, vielposten-Abrechnung nicht aus — die Antwort wurde mitten im JSON abgeschnitten, `extrahiereJSON()` fand kein gültiges Objekt mehr. Behoben: `max_tokens` auf 4096 angehoben; zusätzlich wird jetzt `stop_reason` der KI-Antwort geloggt, um bei einem erneuten Auftreten sicher zu unterscheiden (Log-Wert `"max_tokens"` = tatsächlich abgeschnitten). Zweite, unabhängige Verbesserung: Der Client (`Wohnung.jsx`) verwarf bisher jede Server-Fehlermeldung und zeigte immer denselben generischen Text — jetzt wird die tatsächliche Fehlermeldung der API (z. B. "Antwort konnte nicht gelesen werden" vs. "Die Erkennung war überlastet") an den Nutzer durchgereicht, was künftige Fehlersuche ohne Log-Zugriff möglich macht.

**2. Keine Transparenz darüber, welche Fotos im Upload sind.** Ursprünglich löste JEDE Dateiauswahl sofort eine eigene Analyse aus — ein Kamera-Foto ergab einen sofortigen, isolierten API-Aufruf ohne sichtbare Sammel-Liste. Auf dem Handy (Kamera = ein Foto pro Aufnahme) bedeutete das: keine Möglichkeit, mehrere Seiten nacheinander zu fotografieren und gemeinsam auszuwerten, und keine Übersicht, was bereits ausgewählt wurde. Komplett umgebaut auf einen zweistufigen Ablauf in `Wohnung.jsx`: (1) Fotos sammeln — jedes ausgewählte Foto erscheint sofort als Vorschau-Thumbnail mit Status-Punkt (✓ bereit / ! Fehler / … wird geprüft) und einem Entfernen-Button, dazu ein laufender Zähler "X von 6 Fotos ausgewählt"; (2) erst auf expliziten Klick auf "Fotos analysieren" wird die gesamte Auswahl in einem Durchlauf verschickt. Kamera-Button bleibt sichtbar, bis das Maximum erreicht ist ("Weiteres Foto hinzufügen"). Ein vorheriges Analyse-Ergebnis wird automatisch zurückgesetzt, sobald sich die Foto-Auswahl danach ändert (Hinzufügen oder Entfernen), damit nie eine veraltete "✓ erkannt"-Meldung zu einer inzwischen anderen Foto-Zusammenstellung angezeigt wird. Blob-URLs der Vorschaubilder werden beim Verlassen der Seite freigegeben.

### Rate-Limiting gegen Kosten-Missbrauch der Foto-Erkennung (08/2026)

Ausgangspunkt: Stefan bemerkte beim Testen, dass `api/analyse-foto.js` ohne jede Hürde beliebig oft aufrufbar war — jeder Aufruf löst einen kostenpflichtigen Anthropic-API-Call aus, unabhängig davon, ob am Ende gekauft wird. Der bestehende CORS-Header schützt davor nicht: er wird nur von Browsern bei Aufrufen aus einer Webseite heraus durchgesetzt, nicht bei direkten Skript-Aufrufen (curl o.ä.) — der Endpoint war also für automatisierten Missbrauch komplett offen.

Neu: IP-basiertes Rate-Limit (max. 8 Analysen pro Stunde pro IP-Adresse), umgesetzt über eine neue Supabase-Tabelle `nkr_foto_ratelimit` (SQL in `ANLEITUNG-UPLOAD.md` 1.1). Rohe IP-Adressen sind personenbezogene Daten — gespeichert wird nur ein SHA-256-Hash, nie die IP im Klartext. Zeilen älter als 24h werden bei Gelegenheit automatisch mitgelöscht, kein eigener Cron-Job nötig. Bewusst **fail-open**: Ist die Tabelle noch nicht angelegt oder die Prüfung schlägt technisch fehl, wird der Aufruf trotzdem durchgelassen — das Limit ist eine Kosten-Bremse, kein Sicherheitsmerkmal, und soll die Kernfunktion (die auch ohne Limit korrekt bleibt) nicht gefährden.

**Wichtig, nicht im Code lösbar:** Zusätzlich empfohlen, ein Spending Limit direkt in der Anthropic Console einzurichten — das ist die einzige harte Obergrenze, die auch bei einem Fehler im Rate-Limit-Code noch greift.

### Foto-Erkennung auf Tool-Use umgestellt — Freitext-JSON war strukturell fragil (08/2026)

Zweiter Live-Test von Stefan (4 Fotos einer echten, scharfen Abrechnung) scheiterte erneut mit "Antwort konnte nicht gelesen werden" — diesmal nachweislich NICHT durch die zuvor behobene `max_tokens`-Abschneidung (der Log-Wert `stop_reason` war nicht `"max_tokens"`). Der eigentliche Konstruktionsfehler lag tiefer: `api/analyse-foto.js` bat die KI per Textanweisung um "nur ein JSON-Objekt, kein weiterer Text" und schnitt die Antwort dann selbst zwischen der ersten `{` und letzten `}` heraus (`extrahiereJSON()`). Das ist strukturell anfällig — ein Markdown-Codeblock, ein zusätzlicher Erklärsatz mit eigenen Klammern oder ein nicht sauber escapetes Zeichen in einem `hinweise`-Satz reicht, um das Parsing kaputtzumachen, und lässt sich nicht zuverlässig durch bessere Prompt-Formulierung beheben.

Behoben durch Umstellung auf Anthropics "tool use": Der KI wird ein Werkzeug (`melde_abrechnungsdaten`) mit festem `input_schema` vorgegeben und per `tool_choice` erzwungen. Die Antwort kommt dadurch als von Anthropic selbst validiertes JSON-Objekt zurück (`content[].input`) — kein eigenes Parsen von Freitext mehr. Das ist der von Anthropic vorgesehene Weg für strukturierte Datenextraktion, kein Workaround. `extrahiereJSON()` und die Text-basierte JSON-Formatanweisung im Prompt wurden entfernt, der Rest der Logik (Server-seitige Key-Allowlist, Wertprüfung, Hinweise-Begrenzung) blieb unverändert. Kein neues npm-Package — `tools`/`tool_choice` sind reguläre Parameter derselben Messages-API, die ohnehin schon per `fetch` angesprochen wird.

### Prompt-Lücke geschlossen: Schätzen bei Kosten-Splits statt Weglassen (08/2026)

Erster erfolgreicher Live-Test nach der Tool-Use-Umstellung (4 Fotos, 23 Posten erkannt) deckte eine Prompt-Lücke auf: Bei einer kombinierten Wasserrechnung ohne klare Trennung zwischen Frischwasser und Abwasser hat die KI die Aufteilung auf "Kaltwasser" und "Entwässerung" selbst geschätzt und das nur im `hinweise`-Text offengelegt, statt die Werte wegzulassen — die bestehende Regel "bei Unsicherheit weglassen" deckte nur den Fall "unsicher, welcher Key insgesamt zutrifft" ab, nicht den Fall "ein Betrag muss auf mehrere unserer Keys aufgeteilt werden, ohne dass die Abrechnung das vorgibt". Prompt ergänzt: In diesem Fall jetzt ausdrücklich alle betroffenen Keys weglassen und den ungeteilten Gesamtbetrag stattdessen in `hinweise` nennen. Die Offenlegung im Hinweis-Text selbst hatte schon vorher funktioniert wie vorgesehen — es ging nur darum, geschätzte Werte gar nicht erst ins Formular vorauszufüllen.

### Hinweise-Texte waren zu technisch und wurden mitten im Wort abgeschnitten (08/2026)

Stefans dritter Live-Test zeigte zwei Probleme in den `hinweise`-Texten: (1) Sie waren viel zu lang und technisch für einen normalen Nutzer — u.a. tauchten interne Feldnamen wie `heizkosten_gesamt` und komplette Rechenwege ("186,48+340,88=527,36 zzgl. ...") direkt im Frontend auf, obwohl das reine Debug-Information ist, die niemand außer uns braucht. (2) Die serverseitige Sicherheitsbegrenzung auf 300 Zeichen (`.slice(0, 300)`) schnitt lange Texte hart mitten im Wort ab ("...und Feld 'heizu"), was zusätzlich kaputt aussah.

Behoben an beiden Stellen: Der Prompt verlangt jetzt ausdrücklich kurze (max. 12 Wörter), einfache Sätze ohne Fachbegriffe, Posten-Namen oder Beträge, in einem festen Format ("Foto X: <Grund in Alltagssprache>."). Die serverseitige Begrenzung wurde von einem harten `slice()` auf eine neue Hilfsfunktion `kuerzeHinweis()` umgestellt, die nötigenfalls am letzten Wortende vor dem Limit kürzt und eine Ellipse anhängt, statt mitten im Wort abzureißen — bleibt als reines Sicherheitsnetz bestehen, sollte im Normalfall durch die neue Prompt-Vorgabe aber gar nicht mehr greifen.

### Foto-Upload-Karte visuell überarbeitet — zu viel kleiner Fließtext (08/2026)

Stefans Feedback: der Einleitungstext über der Foto-Upload-Karte war ein einziger dichter Absatz in 12px, wenig einladend. Ersetzt durch: größerer, prägnanter Titel ("Fotos statt Abtippen") mit Ein-Zeilen-Nutzenversprechen statt Erklärtext; darunter eine 3-Schritte-Reihe (Fotografieren → Analysieren → Prüfen) mit Icons in Marken-Grün als visueller Ablauf statt Beschreibung in Worten; der praktische Tipp (welche Seite fotografieren) und der Datenschutz-Hinweis (nicht gespeichert) bleiben inhaltlich erhalten, aber als zwei kurze, getrennte Zeilen statt in einem Fließtext-Absatz verschmolzen.

### PDF-Upload + Kartentext überarbeitet, zwei Kritikpunkte von Stefan (08/2026)

**1. Kartentext wirkte zu sehr nach KI-generiertem Text.** Konkret bemängelt: Gedankenstriche im Fließtext, das Füllwort "gern", ein Blitz-Symbol (⚡) für den Analysieren-Schritt (passt semantisch nicht zu "warten/verarbeiten") und ein Fotoapparat-Symbol, obwohl nicht jeder Nutzer fotografiert. Behoben in `Wohnung.jsx`: Gedankenstriche in der gesamten Datei durch Punkte, Doppelpunkte oder Kommas ersetzt (nicht nur in der Foto-Karte, auch in Validierungsfehlern und Tipps), "gern" entfernt, Sanduhr (⏳) statt Blitz, Smartphone (📱) als Leitsymbol. Neu: zwei Wege klar getrennt dargestellt ("Am Handy: ..." / "Am Computer: ...") mit hängendem Einzug (Icon in fester Spalte, Text danebengesetzt) statt Blocksatz oder Zentrierung, da Blocksatz bei dieser schmalen Spaltenbreite nur ungleiche Wortabstände erzeugt hätte.

**2. PDF-Upload ergänzt.** Stefans Hinweis: Wer seine Abrechnung digital zugeschickt bekommt, hat oft ein PDF statt Fotos, ggf. mehrseitig. Umgesetzt:
- `Wohnung.jsx`: `fotos`-State zu `dateien` umbenannt (jetzt `{ id, name, typ: "bild"|"pdf", ... }`), Datei-Input akzeptiert jetzt `image/*,application/pdf`, neue Funktion `pdfAufBase64()` (kein Verkleinern wie bei Fotos, das würde die Textqualität verschlechtern, stattdessen eine Größenprüfung vorab). Grenze: `MAX_PDF_MB = 3` (Rohdatei) — nicht durch Anthropics Grenzen bestimmt (die erlauben bis 32 MB/100 Seiten), sondern durch Vercels festes, nicht änderbares 4,5-MB-Body-Limit für die gesamte Anfrage; Base64 vergrößert eine Datei um ca. 1/3.
- Bei zu großer PDF-Datei (client- und serverseitig geprüft): konkrete, korrekte Fehlermeldung statt technischer Ablehnung — es wird erklärt, dass nur die Seite(n) mit der Kostenaufstellung benötigt werden und Einzel-/Detailaufstellungen zu bestimmten Positionen (z. B. eine beigefügte Wasserkosten-Unterrechnung) für die Erkennung nicht nötig sind.
- `api/analyse-foto.js`: Request-Feld von `bilder` auf `dateien` umgestellt, baut jetzt je nach Typ einen `image`- oder `document`-Content-Block für die Anthropic-Anfrage (PDFs werden von Claude nativ verarbeitet, keine eigene PDF-zu-Bild-Konvertierung nötig). Serverseitige Wiederholung der Größenprüfung (Client-Check lässt sich umgehen). `bodyParser`-Limit von 4mb auf 4,5mb angehoben, um nicht enger als Vercels tatsächliches Limit zu sein.
- `AGB.jsx` § 2/§ 7 und `Datenschutz.jsx` Abschnitt 2a: Wortlaut von "Foto-Upload"/"Fotos" auf "Foto- oder PDF-Upload" bzw. "Fotos oder PDF-Datei" erweitert.

### Foto-Upload-Karte, Feinschliff nach Mockup-Freigabe (08/2026)

Nach Sichtung des Mockups: Icon-Größe im Kartenkopf von 26px auf 16px reduziert (war deutlich größer als der Titeltext daneben). "Am Handy"/"Am Computer" zu "Am Smartphone"/"Am PC/Mac" präzisiert. Tipp- und Datenschutz-Zeile hatten noch keinen hängenden Einzug wie der Smartphone/PC-Block darüber — bei Zeilenumbruch rutschte der Resttext unter das Icon statt unter den Textanfang ("6 Seiten" landete sichtbar unter der Glühbirne), jetzt mit demselben Grid-Layout behoben. Überschrift und Textbausteine nach Stefans Vorgabe direkt übernommen: "Keine Lust abzutippen? Mach Fotos!" / "Optional. Überspringe diesen Punkt, um die Werte von Hand einzutippen." / "Bis zu 6 Seiten - die Kostenaufstellung reicht aus!" / "Alle Uploads werden ausschließlich zur Analyse genutzt und nicht gespeichert."

### Foto-Erkennung: doppelt gezählte Beträge bei Heizkosten/Warmwasser (08/2026)

Stefans vierter Live-Test (echte 4-seitige Abrechnung, per Foto): Die Summe der erkannten Posten (4.717,52 €) lag weit über der tatsächlichen Gesamtsumme laut Abrechnung (3.190,82 €, Seite 1 der Abrechnung), das Ergebnis zeigte fälschlich eine Nachzahlung, obwohl die Abrechnung selbst ein Guthaben von 391,67 € ausweist.

Anhand der von Stefan hochgeladenen Originalfotos rekonstruiert (Seite 1 = Deckblatt mit Kategoriesummen, Seite 3 = Einzelkostenaufstellung):

- **Ursache 1, bestätigt:** Die Abrechnung druckt eine gemeinsame Zwischensumme "Summe Heizkosten/Wasserkosten: 1.002,51" für Heizung UND Warmwasser zusammen (Heizung Grundanteil 186,48 + Verbrauchsanteil 340,88 + Warmwasser Grundanteil 116,63 + Verbrauchsanteil 358,52). Die KI übernahm diese kombinierte Zwischensumme komplett in den Key `heizkosten_gesamt` UND trug zusätzlich einen Wert für `warmwasser_gesamt` ein (394,85 €, entspricht keiner auf der Abrechnung auffindbaren Zeile) — Warmwasser wurde dadurch doppelt gezählt, einmal vollständig in `heizkosten_gesamt` enthalten, einmal zusätzlich als eigener Posten.
- **Ursache 2, bestätigt:** Bei mehreren Einzelposten (u. a. "Wartung Rauchwarnmelder", "Gasleitungsprüfung") wurden falsche Spalten verwechselt — teils der tatsächliche Mieteranteil ("Ihre Kosten"), teils Werte, die auf der Abrechnung erkennbar zu einer benachbarten Zeile bzw. einer anderen Spalte (z. B. Gesamtkosten fürs ganze Gebäude) gehören.
- **Ursache 3, vermutet, nicht abschließend verifizierbar (fehlende Seite 4 der Abrechnung):** Bei Kaltwasser vermutlich derselbe Fehler wie bei Heizung/Warmwasser — die Kategoriesumme (465,75 €) wurde in `kaltwasser` eingetragen, zusätzlich ein separater Wert in `wasserzaehler` (25,56 €), der plausibel bereits Teil der 465,75 € ist.

Behoben in `api/analyse-foto.js`, Prompt um zwei Regeln ergänzt: (1) explizite Anweisung, bei mehrspaltigen Abrechnungszeilen ausschließlich die Spalte mit dem Anteil des jeweiligen Mieters zu verwenden, nie die Gesamtkosten-Spalte fürs ganze Gebäude; (2) explizites Verbot, eine gemeinsame Zwischensumme mehrerer Keys direkt als Wert für einen einzelnen Key zu verwenden — stattdessen muss jeder Key aus seinen eigenen, klar beschrifteten Unterzeilen berechnet werden, sonst gilt weiterhin die bestehende Regel "Key weglassen statt schätzen". Noch nicht erneut live gegen dieselbe Abrechnung getestet.

### Foto-Upload: Mehrfach-Analyse nach Abschluss verhindert (08/2026)

Stefans Meldung: Nach erfolgreicher Analyse ließen sich "Analysieren" und "Foto/PDF hinzufügen" weiter anklicken — jeder erneute Klick auf "Analysieren" löst einen neuen, echten (kostenpflichtigen) API-Aufruf aus, auch wenn das Ergebnis schon vorlag. In `Wohnung.jsx` verschwinden beide Buttons jetzt, sobald `fotoStatus === "fertig"`; ein bewusster, separater Link "Andere Datei hochladen / erneut analysieren" setzt den Status zurück auf `idle` und blendet die Buttons wieder ein — verhindert versehentliche Doppel-/Mehrfachklicks, ohne eine absichtliche Neu-Analyse dauerhaft zu sperren.

### Vollständige 14-seitige Testabrechnung ausgewertet: Ursache 3 bestätigt, zwei weitere Korrekturen (08/2026)

Stefan hatte die vollständige 14-seitige Testabrechnung (ABG Frankfurt Holding) bereits am Vortag hochgeladen. Seite 4 (Einzelkostenaufstellung Kaltwasser) eingesehen und damit den zuvor nur vermuteten dritten Doppelzählungs-Fall bestätigt: Kaltwasser 266,38 € + Gerätemiete 25,56 € + Kanal 168,86 € + Servicegebühren 4,95 € ergeben zusammen exakt die 465,75 € aus dem Abrechnungsergebnis — die Gerätemiete war tatsächlich, wie vermutet, sowohl in `kaltwasser` als auch zusätzlich in `wasserzaehler` enthalten.

**Neu: Automatischer Plausibilitäts-Abgleich auch bei Foto-/PDF-Erkennung.** Der bereits bestehende Abgleich "Gesamtsumme laut Abrechnung" in `Posten.jsx` (Task #49) war bisher nur bei manueller Eingabe nutzbar, da ihn niemand automatisch befüllte. Jetzt liest die KI zusätzlich die auf der Abrechnung gedruckte Endsumme aus (`gesamtsummeLautAbrechnung` im Tool-Schema, `api/analyse-foto.js`) und befüllt damit automatisch denselben Abgleich. Dafür wurde `gesamtsummeAbrechnung`/`setGesamtsummeAbrechnung` von einem lokalen State in `Posten.jsx` nach `App.jsx` gehoben (analog zu `wohnung`/`werte`), damit `Wohnung.jsx` ihn nach einer Analyse ebenfalls setzen kann. Genau dieser Abgleich hätte den jetzt behobenen Doppelzählungs-Fehler beim ersten Live-Test automatisch sichtbar gemacht (4.717,52 € erkannt vs. 3.190,82 € laut Abrechnung), statt dass er erst durch manuellen Foto-Abgleich auffiel.

**Korrektur in `lib/analyse.js`: Kabelanschluss-Regel war zu pauschal.** Die Testabrechnung rechnet Kabelanschlusskosten (81,18 €) korrekt nur anteilig für 01.01.–30.06.2024 ab (TKG-Novelle, Umlagefähigkeit endet 01.07.2024) — rechtlich einwandfrei. Die bisherige Regel behauptete für JEDEN nicht-leeren Kabelanschluss-Betrag pauschal "seit 01.07.2024 nicht mehr umlagefähig, voller Betrag rückforderbar", unabhängig vom Abrechnungsjahr. Das war in zwei Richtungen falsch: bei Abrechnungsjahren vor 2024 war der Posten reguär zulässig (keine Beanstandung angebracht), und ausgerechnet im Übergangsjahr 2024 selbst lässt sich aus einem reinen Jahresbetrag ohne Zeitraumangabe gar nicht sicher sagen, ob der volle Betrag oder nur ein Anteil unzulässig ist. Neue, nach Abrechnungsjahr gestaffelte Logik: vor 2024 → `status: "ok"`, 2024 (oder Jahr unbekannt) → `status: "pruefen"` mit Aufforderung, den Zeitraum auf der Abrechnung selbst zu prüfen, ab 2025 → weiterhin die volle, jetzt tatsächlich sichere Beanstandung.

**Neu: `Testdaten/testfall-2024-heizung-warmwasser-kabel.md`.** Anonymisierte Referenzwerte dieser Abrechnung (keine Namen, Adresse oder IBAN — die Originalfotos selbst wurden bewusst NICHT ins Projektverzeichnis übernommen, Seite 1 zeigt u. a. eine vollständige IBAN) als Regressions-Vorlage für künftige Änderungen an Foto-Erkennung und Prüflogik. Enthält auch den Hinweis, dass dieselbe Abrechnung selbst einen ungelösten internen Widerspruch bei der CO2-Abgabe hat (zwei unterschiedliche Summen auf verschiedenen Seiten) — auch Abrechnungen professioneller Wohnungsbaugesellschaften sind nicht automatisch fehlerfrei.

### Kein Kauf-Druck, wenn die Analyse nichts findet (08/2026)

Ausdrücklicher Wunsch von Stefan: "Ich möchte nicht auf Teufel komm raus Geld machen, sondern dem Kunden wirklich helfen. Ein Kauf ist nur nötig, wenn es tatsächliche Notwendigkeit durch Rückfragen bedarf." Vorher zeigte `Result.jsx` bei JEDEM Ergebnis dieselbe Kaufbox mit "Empfohlen"-Badge auf der Stufe "Auswertung + Brief" — auch dann, wenn `gesamtbewertung` laut `buildResult()` in `lib/analyse.js` "ok" war, was laut Code-Definition bedeutet: kein einziger Widerspruchsgrund gefunden (kein hoch/sehr_hoch/pruefen/nicht_umlagefaehig, höchstens 1 Widerspruch). In diesem Fall hätte ein Musterbrief schlicht nichts, worauf er sich stützen könnte.

Geändert in `Result.jsx`:
- Bei `gesamtbewertung === "ok"` erscheint vor der Kaufbox ein eigener grüner Hinweis: "Kein Widerspruch nötig", mit der ehrlichen Aussage, dass ein kostenpflichtiger Bericht hier wahrscheinlich keinen zusätzlichen Nutzen bringt.
- Überschrift und Untertitel der Kaufbox wechseln in diesem Fall von "Vollständige Auswertung als PDF" (klingt nach: hier gibt's was zu holen) zu "Trotzdem als PDF dokumentieren" (klar optional, für die eigenen Unterlagen).
- Das "Empfohlen"-Badge auf der Stufe "Auswertung + Brief" wird nur noch angezeigt, wenn es tatsächlich etwas gibt, das ein Brief ansprechen könnte — bei "ok" gibt es keine (unpassende) Empfehlung für einen Widerspruchsbrief ohne Widerspruchsgrund mehr.
- Vorausgewählte Stufe ist bei "ok" die günstigere "Nur Auswertung" (ohne Brief) statt "Auswertung + Brief" — Nutzer kann weiterhin frei wechseln.

Der eigentliche Kauf-Button und Preis bleiben verfügbar (manche wollen die Prüfung trotzdem schriftlich für sich dokumentiert haben), aber ohne die vorher unpassende Verkaufs-Rahmung.

**Bewusst nicht umgesetzt:** Ein zuvor angedachter Kunden-Tipp zur Verjährungsfrist bei alten Abrechnungen wurde auf Stefans Wunsch fallengelassen — die Recherche dazu (12-Monats-Einwendungsfrist nach § 556 Abs. 3 BGB vs. 3-jährige Verjährungsfrist nach § 195 BGB für ein bereits feststehendes Guthaben) zeigte, dass eine verkürzte Formulierung leicht in unzulässige Rechtsberatung kippen könnte — dafür bräuchte es vor Veröffentlichung eine echte rechtliche Prüfung, nicht nur Recherche.

### DSGVO-Audit auf Stefans Nachfrage: zwei echte Lücken gefunden und behoben (08/2026)

Stefans Frage "ist die Seite komplett auf DSGVO und Rechtssicherheit geprüft?" wurde nicht pauschal bejaht, sondern durch tatsächliches Nachlesen von `Datenschutz.jsx`, `Impressum.jsx`, `CookieBanner.jsx` und dem Löschungs-Workflow (`scripts/datenloeschung.mjs`, `.github/workflows/datenloeschung.yml`) geprüft.

**Gefunden und behoben, beide in `Datenschutz.jsx`:**
- Der Kommentar am Dateianfang behauptete noch, es würden "keine Nebenkosten-Daten mehr an Anthropic übermittelt" (Stand vor der Foto-Erkennung) — stand im direkten Widerspruch zu Abschnitt 2a weiter unten, der genau diese Übermittlung beschreibt. Kommentar korrigiert: unterscheidet jetzt klar zwischen der weiterhin rein browserlokalen, regelbasierten Analyse (Kernaussage des alten Kommentars bleibt dafür richtig) und der separaten, neueren, optionalen Foto-/PDF-Erkennung.
- Die in dieser Session eingeführte IP-Hash-Ratenbegrenzung (`nkr_foto_ratelimit`-Tabelle, siehe Abschnitt "Rate-Limiting gegen Kosten-Missbrauch" oben) war nirgends in der Datenschutzerklärung erwähnt — echte Lücke, da eine personenbezogene Verarbeitung (Hash einer IP-Adresse) ohne Rechtsgrundlagen-Angabe blieb. Abschnitt 2a um einen Satz ergänzt: Zweck (Missbrauchsschutz), Speicherdauer (max. 24h), Rechtsgrundlage (Art. 6 Abs. 1 lit. f DSGVO, berechtigtes Interesse), plus Hinweis auf den bewusst fail-open gestalteten Charakter (Kosten-Bremse, keine Zugangskontrolle).

**Geprüft und bereits korrekt, keine Änderung nötig:** `Impressum.jsx` (§5 DDG-Angaben, doppelte Kontaktmöglichkeit gemäß EuGH-Vorgabe, Streitschlichtungs-Hinweis), `CookieBanner.jsx` (GA4 lädt nachweislich erst nach Consent-Klick, `localStorage`-Flag korrekt geprüft), automatische 12-Monats-Löschung (Cron-Skript löscht nachweislich Zeilen älter als 365 Tage aus `nkr_reports` und `nkr_purchases`, deckungsgleich mit der Zusage in der Datenschutzerklärung).

**Ausdrücklich keine Vollständigkeitsgarantie:** Diese Prüfrunde deckte die vier genannten Dateien/Workflows ab, nicht erneut geprüft wurden in diesem Durchgang u. a. `AGB.jsx` und weitere Seiten/Flows abseits der vier genannten Stellen — "komplett geprüft" wäre an dieser Stelle eine Übertreibung.

**Neue Standing-Regel, auf Stefans ausdrücklichen Wunsch:** In `ANLEITUNG-UPLOAD.md`, Phase 2, als Pflichtschritt vor jedem Upload ergänzt: Prüfung, ob sich die tatsächliche Datenverarbeitung seit dem letzten Upload geändert hat (neue Tabelle/Spalte, neuer externer Dienst, neuer Datenfluss, neues Tracking-Script) und ob `Datenschutz.jsx`/`Impressum.jsx`/`AGB.jsx` das noch korrekt abbilden. Grund für die Verankerung als Checklistenpunkt in einer Datei statt als reine Chat-Zusage: Ein KI-Assistent hat kein zuverlässiges Gedächtnis über einzelne Sitzungen hinweg, eine im Repo stehende Pflichtliste ist der robustere Mechanismus, um das tatsächlich künftig ohne erneute Rückfrage sicherzustellen.

### Echter Testkauf im Stripe-Testmodus deckt PDF-Bug auf: Google-Fonts-URLs 404 (08/2026)

Erster echter End-to-End-Testkauf (Branch `test-kauf`, Stripe-Testmodus, siehe Projekt-Chat) zeigte zwei Symptome gleichzeitig: der "PDF herunterladen"-Button auf `Download.jsx` tat nichts, und es kam keine Bestätigungsmail an. Über die Browser-Konsole (Web Inspector, von Stefan bereitgestellt) gefunden: `Failed to fetch font from https://fonts.gstatic.com/s/worksans/v19/...: 404` — Google hat die Schriftdatei-Version der in `AbrechnungPDF.jsx` fest verdrahteten URLs (Work Sans v19, Poppins v21) inzwischen auf v24 verschoben, die alten URLs liefern 404. `react-pdf` kann ohne Schriftdatei nicht rendern — das ließ `pdf(...).toBlob()` sowohl im Download-Button als auch im Mailversand-Code (beide nutzen dieselbe Funktion) lautlos scheitern, der Fehler wurde nur per `console.error` verschluckt, nirgends dem Nutzer angezeigt.

**Sofort behoben:** URLs in `AbrechnungPDF.jsx` zunächst auf die aktuell gültigen v24-Pfade aktualisiert (geprüft über die Google-Fonts-CSS-API, Antwort-Status 200 bestätigt).

**Dauerhaft behoben, auf Stefans Nachfrage ("können wir sicherstellen, dass das nicht nochmal passiert?"):** Die vier Schriftdateien (Work Sans 400/500, Poppins 500/600) liegen jetzt selbst im Projekt unter `public/fonts/`, entnommen aus den offiziellen npm-Paketen `@fontsource/work-sans` und `@fontsource/poppins` (nicht selbst erzeugt, keine Lizenzfragen). `Font.register()` in `AbrechnungPDF.jsx` verweist jetzt auf diese lokalen Pfade statt auf `fonts.gstatic.com`. Die PDF-Erzeugung hängt damit von keinem externen Dienst mehr ab — dieselbe Fehlerklasse (Google verschiebt die URL) kann strukturell nicht mehr auftreten.

**Zwischenfall beim Umsetzen:** Der erste Versuch nutzte das komprimierte `.woff2`-Format und verursachte einen neuen, anderen Fehler (`RangeError: Out of bounds access`) — Testkauf auf `test-kauf` deckte das direkt auf. Ursache: die von react-pdf genutzte `fontkit`-Bibliothek entpackt die Brotli-Kompression von WOFF2 im Browser (anders als serverseitig unter Node) offenbar nicht zuverlässig. Auf das ältere, unkomprimierte `.woff`-Format gewechselt (zlib/deflate, breiter unterstützt) — behebt es. Einziger neuer Ordner: `public/fonts/`, muss einmalig mit hochgeladen werden.

**Nebenbei behoben:** Der "PDF herunterladen"-Button nutzte `PDFDownloadLink` mit dem HTML-`download`-Attribut, das iOS Safari grundsätzlich nicht unterstützt (bestätigtes WebKit-Verhalten) — unabhängig vom Font-Bug ein zweiter, echter Grund, warum der Button auf dem iPhone nicht reagierte. In `Download.jsx` ersetzt durch einen Klick-Handler, der einen leeren Tab sofort synchron öffnet (überlebt Safaris Popup-Blocker) und die fertige PDF-Blob-URL nachträgt, sobald sie erzeugt ist.

**Eine weitere, unabhängige Erkenntnis aus demselben Testlauf:** Ein `src`-Ordner-Upload von Stefans lokalem Rechner auf den `test-kauf`-Branch überschreibt dort auch Dateien, die direkt auf GitHub testbranch-spezifisch bearbeitet wurden (hier: `business.js` mit dem auf Stripe-Testmodus umgestellten `STRIPE_LINK_VOLL`) — die lokale Version kennt diese Änderung nicht und setzt sie beim Hochladen zurück auf den Live-Link. Kein Bug, aber ein Risiko bei jedem künftigen `src`-Upload auf diesen Test-Branch, bis er nicht mehr gebraucht wird.

### Musterbrief: "Nachzahlung unter Vorbehalt" stand auch bei Guthaben im Brief (08/2026)

Stefan bemerkte beim ersten erfolgreich erzeugten Test-PDF: Der Satz "Eine eventuelle Nachzahlung leiste ich ausdrücklich unter Vorbehalt." stand im Musterbrief, obwohl das Testszenario ein Guthaben (keine Nachzahlung) ergab — inhaltlich falsch, der Satz ergibt nur bei tatsächlicher Nachzahlung Sinn. Ursache: `buildResult()` in `lib/analyse.js` berechnet den Saldo (Kosten minus Vorauszahlung) zwar intern, hat ihn aber nur in den Zusammenfassungs-Text eingebacken, nie als eigenes Feld zurückgegeben — `BriefPDF.jsx` hatte dadurch technisch gar keine Möglichkeit, zwischen den Fällen zu unterscheiden, und zeigte den Satz unbedingt.

Behoben: `buildResult()` gibt jetzt zusätzlich `saldo` zurück (> 0 Nachzahlung, < 0 Guthaben, `null` falls keine Vorauszahlung angegeben). `BriefPDF.jsx` zeigt den Vorbehalts-Satz nur noch, wenn `saldo > 0` ist.

### PLZ-Feld: keine Längenbegrenzung beim Tippen (08/2026)

Stefan bemerkte: In den PLZ-Feldern (`Adressen.jsx`) ließen sich beim Tippen beliebig viele Ziffern eingeben — die Prüfung auf genau 5 Ziffern griff erst beim Absenden (`/^\d{5}$/` in `validate()`), nicht während der Eingabe. Ursache: `Field.jsx` unterstützte kein `maxLength`. Ergänzt: neue `maxLength`-Prop, an beiden PLZ-Feldern auf 5 gesetzt.

**Separat geprüft, kein Fehler:** Führende Nullen (z. B. PLZ 01099 Dresden) gehen nicht verloren — die Felder sind reine Textfelder (`type="text"`), keine Zahlen-Umwandlung, die eine führende 0 verschlucken würde.

### Ergebnis-Seite: Rückforderung von Guthaben/Nachzahlung nicht klar abgegrenzt (08/2026)

Stefans Nachfrage: Könnte ein Kunde die "Mögliche Rückforderung" (Summe der beanstandeten Positionen) mit seinem ohnehin bestehenden Guthaben verwechseln — z. B. denken, die angezeigten 300 € SEIEN das Guthaben, das er laut Vermieter sowieso zurückbekommt? Das wäre potenziell vertrauensschädigend ("fatal", O-Ton).

**Rechnerisch geprüft, kein Fehler:** `moegliche_ersparnis` (Summe der Richtwert-Abweichungen einzelner Posten) und `saldo` (Gesamtkosten minus Vorauszahlung, siehe Fix weiter oben) werden in `buildResult()` komplett unabhängig voneinander berechnet — keine Überschneidung in der Mathematik.

**Aber ein echtes Kommunikationsproblem gefunden:** Auf `Result.jsx` stand die Rückforderung als eigene Zahl, das Guthaben nur beiläufig im Fließtext der Zusammenfassung weiter oben — nirgends der klare Hinweis, dass beide Beträge sich addieren, nicht überschneiden. Behoben: Klarstellender Satz direkt bei der Rückforderungs-Anzeige ergänzt ("Zusätzlich zu deiner Nachzahlung/deinem Guthaben laut Abrechnung … — nicht Teil davon, sondern obendrauf"), nutzt das neue `result.saldo`-Feld.

### Foto-Erkennung: Zeilen-Verwechslung, Kaltwasser-Verteilung, Zufallsstreuung, Mediathek-Mehrfachauswahl (08/2026)

Stefan testete mit seiner echten 4-seitigen Abrechnung (Fotos, direkt gegen die Originalbilder verifiziert) zweimal hintereinander — beide Male mit unterschiedlichen, teils falschen Ergebnissen.

**Fund 1, gegen die Originalfotos verifiziert:** Drei benachbarte Zeilen der Betriebskosten-Liste (Kabelanschluss, Hausreinigung, Wartung Rauchwarnmelder) hatten rotiert die jeweils falschen Beträge der Nachbarzeile bekommen (Kabelanschluss zeigte den Hausreinigung-Betrag, Hausreinigung den Rauchwarnmelder-Betrag, Rauchwarnmelder den Kabelanschluss-Betrag) — Werte an sich alle echt, nur der falschen Zeile zugeordnet.

**Fund 2:** Von den vier Kaltwasser-Teilbeträgen (Kaltwasser-Grundbetrag 266,38 + Gerätemiete 25,56 + Kanal 168,86 + Servicegebühren 4,95 = 465,75, exakt wie in `Testdaten/testfall-2024-heizung-warmwasser-kabel.md`) wurden drei einzeln auf `wasserzaehler`/`entwaesserung` verteilt, der größte Teilbetrag (266,38 €, der reine Kaltwasser-Grundbetrag) fehlte komplett — der finanziell relevanteste Fehler dieses Tests.

**Fund 3:** Zweiter Testlauf mit identischen Fotos ergab ein wieder anderes, ebenfalls fehlerhaftes Ergebnis (Warmwasser fehlte komplett) — reine Zufallsstreuung der API, keine Prompt-Frage.

**Fund 4 (Stefans eigene Beobachtung):** Mehrfachauswahl aus der iOS-Fotomediathek funktionierte nicht, nur Einzelauswahl möglich.

Behoben, `api/analyse-foto.js`:
- Neue Prompt-Regel gegen Zeilen-Verwechslung: Zeile-für-Zeile-Prüfung bei langen Listen benachbarter Kostenpositionen, explizite Selbstkontroll-Aufforderung vor der Abgabe.
- Neue Prompt-Regel: aufgesplittete Kaltwasserkosten (mehrere Teilbeträge, gemeinsame Endsumme wie "Summe Kaltwasserkosten") IMMER komplett addieren und ausschließlich in `kaltwasser` eintragen, nie einzelne Teilbeträge auf `wasserzaehler`/`entwaesserung` verteilen.
- `temperature: 0` versuchsweise gesetzt, um Zufallsstreuung zwischen Durchläufen mit denselben Fotos zu reduzieren — **sofort wieder zurückgenommen**: Anthropic lehnt den Parameter für `claude-sonnet-5` komplett ab (`400 invalid_request_error`, `"'temperature' is deprecated for this model"`). Dadurch schlug beim ersten Live-Test nach dem Upload JEDE Foto-Analyse fehl (nicht nur Randfälle), gefunden über Vercel Function Logs. Fehler war rein clientseitig verursacht (mein Vorschlag), kein Bug im übrigen Code. Die Zufallsstreuung bleibt vorerst bestehen, wird nur noch über die Prompt-Regeln und die Bestätigungspflicht im Formular abgefedert.

Behoben, `src/pages/Wohnung.jsx`:
- `accept`-Attribut des Datei-Inputs von kommagetrennt (`"image/*,application/pdf"`) auf leerzeichengetrennt (`"image/* application/pdf"`) geändert — dokumentierter iOS-Safari-Bug, bei dem kommagetrennte MIME-Typen die Mehrfachauswahl aus der Fotomediathek einschränken können. Noch nicht erneut auf dem iPhone verifiziert.

**Einordnung, ehrlich:** Foto-Erkennung per Vision-KI wird bei komplexen, mehrseitigen Abrechnungen nie 100% fehlerfrei sein — das ist der Grund, warum der Nutzer nach der Erkennung immer im editierbaren Formular landet und die Werte bestätigen muss (siehe Kommentar oben in `analyse-foto.js`), nie eine automatische Auswertung ohne diesen Zwischenschritt. Der Gesamtsumme-Abgleich in `Posten.jsx` bleibt das wichtigste Sicherheitsnetz gegen genau solche Fehler.

### Foto-Erkennung: Recherche zu Ursache der Zuordnungsfehler + effort:max + Zwei-Schritt-Schema (08/2026)

Stefans berechtigter Einwand nach dem letzten, besonders schlechten Testergebnis (nur 5 von 17 Positionen korrekt, siehe vorheriger Eintrag): "Du kannst alles auf der Abrechnung lesen [im Chat] — das sollte die Bilderkennung auch können. Wir probieren die ganze Zeit, aber anscheinend weißt du auch nicht was zum Erfolg führt." Zu Recht — die letzten beiden Fixversuche waren reine Prompt-Textregeln ohne geprüfte Grundlage. Auf Wunsch, wie es "im Idealfall" bzw. bei anderen funktioniert, in Anthropics offizieller Doku recherchiert statt weiter zu raten:

- [Define tools – Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) (Primärquelle)
- [Effort – Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/effort) (Primärquelle)
- [Steering thinking – Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost) (Primärquelle)

**Zentraler Befund (aus "Define tools"):** Bei erzwungenem `tool_choice` (unser Fall, siehe TOOLS-Kommentar) generiert Claude normalerweise KEINEN sichtbaren Text/Denkschritt vor dem Tool-Aufruf — anders als in diesem Chat, wo die Abrechnung Zeile für Zeile durchgegangen wird, bevor geantwortet wird. Genau das ist der plausibelste Unterschied zwischen "im Chat lesbar" und "API-Aufruf falsch zugeordnet". Wichtige Ausnahme laut Doku: "Adaptive Thinking" (Sonnet 5 denkt, abhängig von der `effort`-Stufe, intern nach) ist ausdrücklich die einzige mit erzwungenem `tool_choice` kompatible Denk-Variante — anders als "manual extended thinking", das mit erzwungenem tool_choice einen 400-Fehler auslöst. `effort` ist außerdem KOMPATIBEL mit erzwungenem tool_choice und steuert laut Doku direkt "wie oft und wie tief" gedacht wird.

Umgesetzt in `api/analyse-foto.js`:
- `output_config: { effort: "max" }` gesetzt (laut Doku-Kompatibilitätstabelle offiziell für `claude-sonnet-5` unterstützt) — vorher lief die API implizit auf `"high"` (Standardwert), jetzt bewusst auf der höchsten verfügbaren Stufe, da Genauigkeit hier wichtiger ist als Tempo/Kosten und das Volumen ohnehin über das Rate-Limit (8/Std./IP) gedeckelt ist.
- `max_tokens` von 4096 auf 16000 erhöht — notwendig, weil Denk-Tokens bei `effort:"max"` laut Doku voll auf `max_tokens` angerechnet werden; bei unverändertem Limit hätte das Modell mit sehr hoher Wahrscheinlichkeit mitten im Tool-Aufruf abgebrochen (`stop_reason: "max_tokens"`).
- Neues Pflichtfeld `zeilenErfasst` im Tool-Schema, VOR `werte` platziert: erzwingt eine reine Abschrift jeder Kostenzeile (Bezeichnung + Betrag, wie gedruckt), bevor überhaupt eine Zuordnung zu unseren Keys passiert. `werte` muss laut Prompt ausschließlich aus dieser Abschrift abgeleitet werden, nicht erneut unabhängig vom Bild. Ergänzt die effort-Änderung um eine strukturelle Absicherung, die nicht davon abhängt, ob/wie viel das Modell tatsächlich "denkt" — zusätzlicher Schutz, kein Ersatz.
- Prompt um eine ausdrückliche Denk-Aufforderung ergänzt (Formulierung an Anthropics eigenem Beispiel "Think carefully before responding" orientiert), plus explizite Zwei-Schritte-Anweisung (erst erfassen, dann zuordnen).
- Diagnose-Log ergänzt (`thinking_tokens`, `output_tokens`, `stop_reason` bei jedem Aufruf) — macht ab sofort in den Vercel-Logs nachprüfbar, ob und wie viel tatsächlich gedacht wurde, statt weiter zu raten.

**Einordnung, ehrlich:** Das ist die best-begründete Änderung bisher (Primärquellen statt Vermutung), aber keine Garantie — die genaue Ursache der Zeilen-Verwechslung bei diesem spezifischen Modell/dieser Aufgabe ist von außen nicht sicher nachweisbar, nur durch erneuten Live-Test mit Blick auf das neue Diagnose-Log zu prüfen. Spürbar höhere Laufzeit/Kosten pro Analyse sind die bewusst in Kauf genommene Kehrseite.

### Preisänderung 7,99/9,99 € → 9,99/12,99 € + business.js lokal wiederhergestellt (08/2026)

`src/config/business.js` fehlte im lokalen iCloud-Ordner (vermutlich nie zurück von GitHub heruntergeladen, seit Preis-/Stripe-Änderungen dort direkt im Web-Editor gemacht wurden), obwohl sieben Dateien sie importieren. Vor der Preisänderung Wettbewerbsvergleich gemacht (Stefans ausdrücklicher Wunsch, nicht blind übernehmen): NebenkostenPro 7,90 €/14,90 € (sehr ähnliche Zwei-Stufen-Struktur), HeizkostenChecker 9,99 € (Einzeltarif), Mineko 49–89 € (manuelle Prüfung), Mieterverein ~65–138 €/Jahr. 9,99/12,99 € liegt im Band der automatisierten Vergleichsanbieter, beim Brief-Tarif sogar unter dem nächstvergleichbaren Anbieter — keine Einwände.

Datei von Stefan aus dem aktuellen Stand eingefügt, dann `PREIS_AUSWERTUNG` 7.99→9.99 und `PREIS_VOLL` 9.99→12.99 geändert. Dabei zwei Kommentarstellen mitkorrigiert, die sonst durch die Preisänderung sofort falsch geworden wären (alte Preise in Kommentartext, veraltete "Link fehlt noch"-Warnung obwohl beide Stripe-Links längst existieren).

**Wichtig, noch offen (kein Code, sondern Stripe-Dashboard-Arbeit):**
- Beide Payment Links sind fest an die ALTEN Beträge gebunden (Stripe erlaubt keine nachträgliche Preisänderung an einem bestehenden Payment Link) — vor dem Live-Gang müssen zwei NEUE Payment Links mit 9,99 €/12,99 € angelegt und in `business.js` eingetragen werden.
- `STRIPE_LINK_VOLL` zeigt aktuell noch auf den Test-Modus-Link (test-kauf-Testing) — unbedingt vor einem Live-Update prüfen/zurücksetzen.
- Der für 2028 geplante Bestandskunden-Rabattcode (`MARKETING_RABATT_CODE`, fester Euro-Betrag statt Prozent, siehe Kommentar in `business.js`) muss bei der finalen Preiserhöhung auf die dann aktuelle Differenz eingestellt werden — durch die jetzige Änderung verschiebt sich die Referenzbasis.

### Foto-Erkennung: effort:max unter erzwungenem tool_choice widerlegt, auf tool_choice:auto umgestellt (08/2026)

Drei Live-Tests nach dem `effort:max`-Fix (siehe voriger Eintrag) lieferten alle exakt dieselben (falschen) Werte wie davor — Verdacht, dass der Fix wirkungslos war statt nur unzureichend. Per Diagnose-Log bestätigt: `thinking_tokens=0` bei allen drei Aufrufen, obwohl `effort:"max"` laut Doku durchgehendes Denken verspricht.

**Schlussfolgerung:** Die Doku-Aussage "Adaptive Thinking unterstützt erzwungenen Tool-Aufruf" bedeutet offenbar nur, dass die Kombination keinen Fehler wirft — nicht, dass dabei tatsächlich gedacht wird. Vermutlich greift trotzdem die von Anthropic dokumentierte Prefill-Mechanik bei erzwungenem `tool_choice` (unterdrückt Inhalte vor dem Tool-Aufruf).

Behoben in `api/analyse-foto.js`:
- `tool_choice` von `{type:"tool", name:...}` (erzwungen) auf `{type:"auto"}` umgestellt — laut Doku das einzige mit Denken uneingeschränkt kompatible `tool_choice`.
- Prompt um eine explizite Anweisung ergänzt, das Werkzeug trotzdem IMMER zu nutzen (Anthropics eigene empfohlene Kompensation für den Verlust der Erzwingung).
- Bestehende Fehlerbehandlung (kein gültiger Tool-Aufruf → Fehlermeldung statt Absturz) deckt den Randfall ab, dass das Modell trotzdem keinen Tool-Aufruf macht — dafür war sie ursprünglich schon da, jetzt wieder relevant.
- `effort:"max"` bleibt unverändert bestehen.

**Risiko, offen:** Ob mit `tool_choice:"auto"` tatsächlich Denken stattfindet (thinking_tokens > 0) und ob sich die Zeilen-Zuordnung dadurch verbessert, ist noch nicht getestet — nächster Live-Test entscheidet. Sollte auch das nichts bringen, ist die wahrscheinlichste nächste Erklärung, dass das Problem nicht am fehlenden Denken liegt, sondern an der visuellen Lesegenauigkeit selbst bei dieser Art eng gedruckter Liste — dann wäre ein grundsätzlich anderer Ansatz nötig (z.B. Vorverarbeitung der Fotos, oder Zerlegen in mehrere kleinere Anfragen pro Seite statt einer großen).

### Foto-Erkennung: effort:max zu langsam (2+ Min.) + Truncation, auf effort:high + Fortschrittsanzeige umgestellt (08/2026)

Test mit `tool_choice:"auto"` + `effort:"max"` (siehe voriger Eintrag) lief 2 Min. 18 Sek. und endete trotzdem mit "kein gültiger Tool-Aufruf" (502) — starkes Indiz für `stop_reason:"max_tokens"`: das Denken bekam jetzt offenbar tatsächlich Raum (Beweis, dass die tool_choice-Umstellung gewirkt hat), aber so viel, dass selbst 16.000 Tokens nicht reichten. Unabhängig vom Ergebnis: 2+ Minuten Wartezeit ohne jede Rückmeldung wirkt auf Nutzer wie ein aufgehängtes Tool (Stefans berechtigter Einwand).

Behoben, `api/analyse-foto.js`:
- `effort` von `"max"` auf `"high"` heruntergestuft — Sonnet 5s Standardstufe, laut Doku weiterhin "fast immer Denken, tiefes Schlussfolgern bei komplexen Aufgaben", aber ohne die unbegrenzte Denktiefe von `"max"`. Für ein synchrones Web-Formular auf dem Handy ist unbegrenzte Wartezeit nicht vertretbar, selbst wenn es die Genauigkeit verbessern sollte.
- `max_tokens` von 16000 auf 20000 als zusätzliche Sicherheitsmarge.

Behoben, `src/pages/Wohnung.jsx`:
- Der Analyse-Button änderte bisher nur seinen Text ("Wird analysiert …") — bei 30 Sek. bis über 2 Min. Wartezeit unzureichend. Neuer eigener Fortschritts-Block (gleiches Gestaltungsmuster wie `Loading.jsx`): Spinner, Sekunden-Zähler, rotierende Zwischenmeldungen an den tatsächlichen Zwei-Schritt-Ablauf im Prompt angelehnt, plus expliziter Hinweis "kann bis zu 2 Minuten dauern, Seite offen lassen".

**Offenes Risiko, nicht in diesem Fix behoben:** Bei einer wirklich 1-2 Minuten dauernden Anfrage auf dem Handy kann iOS Safari den Tab bei Bildschirmsperre oder App-Wechsel in den Hintergrund/Ruhezustand versetzen und den laufenden `fetch`-Request abbrechen. Das ist unabhängig von der neuen Fortschrittsanzeige — die zeigt nur ehrlich an, dass es dauert, verhindert aber nicht, dass ein Nutzer währenddessen das Handy sperrt. Sollte sich das als echtes Problem zeigen, bräuchte es einen asynchronen Ablauf (Analyse im Hintergrund starten, Ergebnis später abholen) statt der aktuellen synchronen Anfrage — deutlich größerer Umbau, aktuell nicht umgesetzt.

### Login.jsx: doppelte E-Mail-Eingabe + Fortschrittsanzeige als simulierte Prozentleiste (08/2026)

Stefan meldete nach einem Live-Test des Kundenkonto-Zugangs zwei Punkte:

1. `Login.jsx` (Magic-Link-Anmeldung) hatte nur ein einzelnes E-Mail-Feld, im Unterschied zu `Adressen.jsx` (dort schon länger doppelte Eingabe ohne Copy&Paste, siehe CHANGELOG-Eintrag von früher). Behoben: gleiches Muster übernommen — zweites Feld "E-Mail-Adresse wiederholen", Paste/Drop blockiert, Abgleich vor dem Versand. Nicht nur Konsistenz: ein Tippfehler hier könnte einen Anmeldelink an eine tatsächlich existierende FREMDE Adresse schicken, falls der Tippfehler zufällig eine echte E-Mail ergibt — ein echtes Sicherheitsargument, nicht nur Komfort.
2. Die Bestätigungs-Mail nach der Anmeldung ("Confirm your email address") ist Supabases Standard-Vorlage — englisch, unbranded, wirkt laut Stefan nicht vertrauenswürdig. **Kein Code-Fix möglich:** Diese Vorlage liegt nicht in diesem Repository, sondern wird direkt in Supabase verwaltet (Dashboard → Authentication → Email Templates → "Confirm signup"/"Magic Link"). Muss dort manuell auf Deutsch und im eigenen Design angepasst werden — Anleitungsschritte dafür noch nachzutragen.

### Wohnung.jsx: Fortschrittsanzeige von Sekunden-Zähler auf simulierte Prozentleiste umgestellt (08/2026)

Der Sekunden-Zähler aus dem vorigen Fix wirkte laut Stefan bei 2 Minuten Wartezeit immer noch zu wenig informativ ("kein Gefühl, wie weit man ist"). Eine ECHTE Prozentanzeige ist technisch nicht möglich (ein einzelner, undurchsichtiger API-Aufruf ohne Zwischenstatus/Streaming) — stattdessen jetzt eine simulierte, aber realistisch wirkende Kurve: `analyseProzent()` steigt anfangs schnell, wird zum Ende hin bewusst langsamer und bleibt absichtlich unter 95%, bis die echte Antwort da ist (springt dann sofort auf "fertig"). Die angezeigte Meldung richtet sich nach dem Prozentwert statt nach der Zeit — "Fast geschafft" erscheint dadurch wie gewünscht erst gegen Ende (>90%), unabhängig von der tatsächlichen Gesamtdauer. Zeitkonstante (`ANALYSE_TAU_SEK = 35`) ist eine erste Schätzung, nach den nächsten echten Laufzeiten mit `effort:"high"` ggf. nachzujustieren.

## 10.08.2026 — Foto-Erkennung: Fix verifiziert (erster fehlerfreier End-to-End-Test)

Nach dem `zeilenErfasst`-Schema-Fix + `effort:"high"`/`tool_choice:"auto"`-Umstellung (siehe oben) zeigten fünf aufeinanderfolgende Tests identische, falsche Werte — Verdacht auf wirkungslosen Fix. Ursache war KEIN Code-Problem, sondern zweifach Mensch-/Werkzeug-bedingt:

1. Stefan lud beim Testen wiederholt eine alte, gecachte PDF-Kopie (9.8., "Dghhh"-Platzhaltertext) hoch statt der neuen — vermutlich Upload-Cache im Chat-Interface, der bei gleichlautendem Dateinamen (`Nebenkosten-Pruefbericht_2024.pdf`) eine ältere Version auslieferte. Erst nach Umbenennen der Datei kam die tatsächlich aktuelle Version (10.8., 08:12 Uhr erzeugt) an.
2. Damit war auch die vorherige Fehlersuche (business.js fehlte lokal, iCloud-Sync-Fehler "Objekte möglicherweise veraltet") ein Symptom desselben Grundproblems: Stefans Schreibtisch/iCloud-Ordner synct nicht zuverlässig, dadurch entstehen unbemerkt veraltete Datei-Stände.

**Ergebnis nach echtem Test mit der korrekten Datei:** Alle 16 Betriebskosten-Einzelpositionen + Heizung/Warmwasser-Split (527,36 € / 475,15 €) + Kaltwasser-Konsolidierung (465,75 €, keine Doppelzählung Gerätemiete) stimmen exakt mit `Testdaten/testfall-2024-heizung-warmwasser-kabel.md` überein. Unabhängige Rechenprobe: Summe aller extrahierten Werte = 3.190,82 € — exakt die in der Referenz dokumentierte Gesamtsumme der Abrechnung. Kabelanschluss-Regel (nur H1 2024 umlagefähig) korrekt und vorsichtig formuliert ("Prüfen", keine Vollbetrag-Behauptung). Alle vorherigen Vertauschungsfehler (Sturm/Hagel ↔ Haftpflicht, Hausreinigung ↔ Schnee/Eis, Gartenpflege ↔ Rauchwarnmelder) sind behoben, vorher fehlende Positionen (Beleuchtung, Leitungswasserversicherung) werden jetzt erfasst.

**Zwei offene, unabhängige Kleinfehler, noch nicht behoben:**
- ~~Tabellenzeile "Wasserversorgung" zeigt weiterhin den alten Einzel-Richtwert (140,16 €) an...~~ **Behoben, siehe unten.**
- Ligatur-Buchstaben fehlen weiterhin systematisch im PDF-Text ("aufällig" statt "auffällig", "Betref" statt "Betreff", "ofzieller" statt "offizieller", "Haftpfichtversicherung" statt "Haftpflichtversicherung") — unabhängig von diesem Fix, vermutlich Font-/ToUnicode-CMap-Problem in `@react-pdf/renderer`, siehe frühere Untersuchung mit pdfplumber.

### Nachtrag: Richtwert-Anzeige Wasser+Abwasser korrigiert (`src/lib/analyse.js`)

Ursache des oben beschriebenen Kleinfehlers gefunden: Bei der Zusammenfassung von Kaltwasser (`kw`), Entwässerung (`ew`) und Niederschlagswasser (`nw`) zu einer gemeinsamen Bewertung wurde der kombinierte Richtwert (`rw`) für die Anzeige in den Zeilen "Wasserversorgung"/"Entwässerung" pauschal 50/50 aufgeteilt (`rw * 0.5`), unabhängig davon, wie sich die tatsächliche Summe `wg` real auf `kw` und `ew` verteilt. Im Normalfall (wie bei Stefans echter Abrechnung) ist `ew` = 0, weil die Kanalgebühren schon im Kaltwasser-Sammelposten stecken — dann zeigte die Zeile "Wasserversorgung" einen Richtwert, der nur die Hälfte des tatsächlich zugrunde gelegten Werts betrug, während der danebenstehende Auffälligkeitstext ("72% über Richtwert") korrekt auf Basis des vollen kombinierten Richtwerts berechnet war. Betrag und Richtwert in derselben Zeile passten dadurch nicht mehr zueinander (rechnerisch hätte man dort fälschlich auf 232% statt 72% Abweichung geschlossen).

**Fix:** Richtwert-Anteil pro Zeile jetzt proportional zum tatsächlichen Anteil an der Gesamtsumme `wg` (`rw * kw/wg` bzw. `rw * ew/wg`) statt pauschal 50/50. Dadurch gilt für jede Zeile mathematisch exakt `betrag/richtwert == wg/rw` — identisch mit der oben im Text genannten Abweichung. Zusätzlich zeigt die "Entwässerung"-Zeile jetzt denselben Status/Hinweistext wie "Wasserversorgung" (vorher immer hart auf "Unauffällig" gesetzt, unabhängig vom tatsächlichen Gruppenstatus — hätte bei künftigen Abrechnungen mit befülltem `entwasserung`-Feld zu einer falsch-negativen Anzeige geführt).

### Nachtrag 2: Gruppierte Positionen (Versicherungen, Straßenreinigung/Winterdienst) — Status-Vererbung korrigiert

Stefan bemängelte zurecht: Die Zeile "Sturm- und Hagelversicherung € 73.46" war als "Stark erhöht" markiert, obwohl 73,46 € für sich genommen kein auffälliger Betrag ist. Ursache wie beim Wasser-Fix oben: Der DMB weist nur EINEN kombinierten Richtwert für alle vier Versicherungsarten zusammen aus (0,31 €/m²/Monat, geprüft an der Primärquelle mieterbund.de, PDF "Alle Betriebskostenarten im Überblick", 18.12.2025) — es gibt keinen offiziellen Einzelwert pro Versicherungsart. Der Code summierte korrekt alle vier Positionen und verglich nur die Summe gegen den einen Richtwert, vererbte den daraus resultierenden Status aber unverändert an JEDE Einzelzeile — dadurch sah eine kleine Position isoliert betrachtet fälschlich "einzeln zu hoch" aus.

**Fix (`src/lib/analyse.js`):** Analog zum bereits bestehenden Muster bei Heizung/Warmwasser jetzt eine kombinierte Zeile ("Versicherungen (kombiniert)"), die den Status/die Abweichung trägt; die vier Einzelpositionen darunter sind neutral ("davon ...", Status "ok", Hinweis "Bereits in der Vergleichsrechnung oben enthalten"). Dieselbe Umstellung für Straßenreinigung + Schnee-/Eisbeseitigung (ebenfalls nur ein kombinierter DMB-Richtwert, § 2 Nr. 8 BetrKV).

**Wichtig, auf Stefans ausdrücklichen Wunsch:** Im Anschreiben an den Vermieter (§ 556 Abs. 3 BGB) darf trotz der kombinierten Bewertung NIE pauschal "Versicherungen sind zu hoch" stehen — eine so unbestimmte Einwendung wäre zu unspezifisch. Neue Helper-Funktion `listeText()` baut daher automatisch einen Aufzählungstext mit JEDER befüllten Einzelposition + Betrag ("Gebäude-/Feuerversicherung 332,38 €, Sturm- und Hagelversicherung 73,46 €, Leitungswasserversicherung 151,72 € und Haftpflichtversicherung Gebäude 4,02 € (zusammen 561,58 €) liegen 87% über dem DMB-Richtwert..."), nur die Prozentangabe selbst bleibt auf der ehrlich belegbaren Gruppen-Basis (da kein Einzelrichtwert existiert, wäre eine Einzelprozentangabe pro Versicherungsart erfunden).

Verifiziert mit den echten Testdaten aus `testfall-2024-heizung-warmwasser-kabel.md`: Straßenreinigung+Winterdienst korrekt weiterhin "Unauffällig" (47,67 € vs. 38,66 € Richtwert, unter der 1,4x-Schwelle), Versicherungen korrekt "Stark erhöht" nur auf der kombinierten Zeile (561,58 € vs. 299,65 € Richtwert, 87 %). Positionsanzahl im Bericht steigt dadurch von 20 auf 22 (durch die zusätzlichen "kombiniert"-Zeilen), die Anzahl der tatsächlich auffälligen Positionen sinkt von 10 auf 7 — was die Auffälligkeiten korrekter abbildet (vorher wurden 4 Versicherungs- und 1 Wasser-Einzelzeile separat mitgezählt, obwohl sie nur 2 unabhängige Befunde darstellen).

### Nachtrag 3: "Mögliche Rückforderung" enthielt lautlos Beträge aus "Unauffällig"-Positionen

Stefan zweifelte zurecht an der Plausibilität der angezeigten Rückforderungssumme ("kann mir schwer vorstellen, dass ich über 600 € fordern kann"). Nachrechnen mit den echten Testdaten deckte einen echten Bug in `buildResult()` auf: Die Summierung von `moegliche_ersparnis` prüfte nur `betrag > richtwert`, unabhängig vom Status der Position. Bei Positionen, die nur leicht über dem Richtwert liegen (z.B. Straßenreinigung+Winterdienst 47,67 € vs. 38,66 € Richtwert — 23% über, unterhalb der "Hoch"-Schwelle von 40%/1,3x, deshalb korrekt als "Unauffällig" ausgewiesen), floss die Differenz trotzdem lautlos in die Summenanzeige ein. Mit den echten Testdaten betrug der stille Aufschlag 67,84 € (9,01 € aus Straßenreinigung/Winterdienst + 58,83 € aus Müllbeseitigung) — die angezeigte Rückforderung war dadurch höher, als die eigene Tabelle es hergab.

**Fix:** Zusätzliche Bedingung `status !== "ok"` in der Summierung. Nur Positionen, die auch sichtbar als "Erhöht"/"Stark erhöht"/"Nicht zulässig" markiert sind, dürfen zur Rückforderungssumme beitragen.

**Ergebnis mit Stefans echten Testdaten:** "Mögliche Rückforderung" jetzt 719,35 € (vorher inkonsistent berechnete Zwischenstände: 647,59 € mit dem alten, ungruppierten Code; 787,19 € kurzzeitig mit dem neuen Gruppierungs-Code vor diesem Fix). Setzt sich jetzt exakt und nachvollziehbar aus genau den drei Positionen zusammen, die auch im Anschreiben einzeln benannt werden: Wasserversorgung (194,26 €), Versicherungen kombiniert (261,93 €), Grundsteuer (263,16 €) — Summe deckungsgleich mit der Tabelle und dem Anschreiben.

**Nächster Schritt:** `src/lib/analyse.js` muss (erneut) zu GitHub (`test-kauf`-Branch) hochgeladen werden — dieser Fix kam nach dem letzten Upload dazu.

## 10.08.2026 — Geschäftsmodell-Frage: Trägt "Mögliche Rückforderung" den Wiederkauf?

Stefans Kernfrage: Wenn wir eine Rückforderung versprechen und der Kunde bekommt in den meisten Fällen kein Geld, kauft niemand ein zweites Mal. Recherche zu Mineko UND einem direkten Preis-Wettbewerber (NebenkostenPro):

- **Mineko** (Marktführer seit 2014, 150.000+ geprüfte Abrechnungen) wirbt genauso mit großen Zahlen ("93% der Abrechnungen um 565€ überhöht"), aber: (1) das eigene FAQ nennt offen die Grenzen der Methode (keine Prüfung der Verbrauchswerte/Wirtschaftlichkeit möglich); (2) Stiftung Warentest fand "etliche Punkte im Prüfbericht nicht korrekt", Nachfragen wurden nicht beantwortet — selbst der Marktführer mit menschlicher Prüfung + Mietvertragsabgleich liefert nicht zuverlässig; (3) der Großteil der Kunden zahlt über Rechtsschutzversicherungs-Partnerschaften **nichts selbst** — das Risiko "bezahlt und nichts bekommen" trägt meist die Versicherung, nicht der Mieter; (4) eigenes FAQ-Zitat: "Auch wenn die Prüfung ergibt, dass Ihre Abrechnung zu 100% korrekt ist, lohnt es sich... Sie haben endlich die Gewissheit" — Kernversprechen ist explizit NICHT nur Geld, sondern Gewissheit.
- **NebenkostenPro** (nebenkostenpro.de, direkt abgerufen) verwendet in der eigenen Positionierung explizit KEIN "Geld zurück"-Wording: "Auffälligkeitshinweise", "Prüfpotenzial einschätzen", "gesondert zu prüfende Kostenpositionen", "Klärungsentwurf" (nicht "Widerspruch"). Wörtliches Zitat von deren Startseite: "Statt pauschaler Kennzahlen führen wir Sie... zum passenden nächsten Schritt." Footer-Disclaimer: "Eine Gewähr für Richtigkeit oder Vollständigkeit der Ergebnisse wird nicht übernommen."

**Umsetzung — zweistufige Kategorisierung in `src/lib/analyse.js`:**

Jede Einwendung (`widerspruch[]`) trägt jetzt ein Feld `typ`: `"hart"` (aus den Eingabedaten allein beweisbarer Rechtsverstoß, keine weitere Prüfung durch den Vermieter nötig — aktuell nur: Kabelanschluss, wenn das komplette Abrechnungsjahr nach dem 01.07.2024 liegt) oder `"statistisch"` (Richtwert-Abweichung oder offene Frage — Anlass zur Nachfrage, kein Beweis; das betrifft aktuell praktisch alle anderen Fälle: Heizung/Warmwasser, Wasser+Abwasser, Straßenreinigung/Winterdienst, Versicherungen, Grundsteuer, Hauswart, generische Richtwert-Positionen). `buildResult()` liefert entsprechend `ersparnis_hart`/`ersparnis_statistisch` und `widerspruchsgruende_hart`/`_statistisch` getrennt.

**Wichtiger, ehrlicher Befund beim Testen mit Stefans echten Daten:** Die Kategorie "hart" ist bei seiner realen Abrechnung leer (0€) — alle 719,35€ sind "statistisch". Das ist kein Fehler der Umsetzung, sondern zeigt ehrlich: Mit der aktuellen Methode (Richtwert-Vergleich, kein Mietvertragsabgleich wie bei Mineko) lässt sich fast nie ein Betrag mit Sicherheit versprechen. Das ist eine bewusste Erkenntnis, kein Implementierungsproblem — falls Stefan mehr "harte" Treffer will, wäre ein Mietvertrags-Upload + -Abgleich (wie bei Mineko) der nächste große Schritt, aber ein separates, größeres Feature.

**Grundsteuer-Sonderfall ergänzt:** Da der DMB-Richtwert ein bundesweiter Durchschnitt ist, bekommt die Grundsteuer-Position jetzt einen Zusatzhinweis, dass eine überdurchschnittliche Grundsteuer in Großstädten mit hohen Immobilienwerten oft ortsüblich ist (belegt am Beispiel Frankfurt: DMB Mieterschutzverein Frankfurt, t-online 06.02.2025 — historisch 10-49 Cent/m²/Monat üblich, weit über dem DMB-Schnitt von 0,18€).

**Wording-Umstellung, weg von "Geld zurück" als Kernversprechen:**
- `src/pdf/AbrechnungPDF.jsx`: "Mögliche Rückforderung" → "Prüfergebnis", getrennt nach "eindeutig zu viel gezahlt" (hart) und "möglicherweise zu viel gezahlt, Beleg nötig" (statistisch).
- `src/pdf/BriefPDF.jsx`: Einwendungsliste zweigeteilt mit Zwischenüberschriften ("Eindeutig nicht umlagefähig" / "Auffällig im Vergleich zum DMB-Betriebskostenspiegel — bitte um Prüfung und Beleg"); Schlusssatz ergänzt um "soweit sich die Beanstandungen bestätigen" statt unbedingter Rückerstattungsforderung.
- `src/pages/Result.jsx`: Kachel "Mögl. Ersparnis" → "Auffälligkeiten"; Rückforderungs-Kasten sprachlich in "eindeutig"/"möglich, Beleg nötig" getrennt.
- `src/pages/Welcome.jsx`: Startseiten-Kachel "Ø 320€ mögliche Rückforderung" → "Klarheit — ob deine Abrechnung stimmt — unabhängig von Vermieter & Verwaltung". Kernversprechen jetzt Klarheit/Gewissheit statt eines Geldbetrags, näher an dem, was die Prüfung tatsächlich zuverlässig liefert.

Alle geänderten Dateien einzeln mit esbuild auf Syntaxfehler geprüft (kein vollständiger `vite build` möglich — `src/artikel.js` fehlt lokal, unabhängig von dieser Änderung, siehe offener Punkt unten).

**Offener Punkt, nicht durch diese Änderung verursacht:** `src/artikel.js` fehlt in Stefans lokalem iCloud-Ordner (von `src/App.jsx` importiert, für `/ratgeber/`-Artikelseiten) — vermutlich derselbe iCloud-Sync-Effekt wie zuvor bei `business.js`. Verhindert einen vollständigen lokalen `vite build`-Test, betrifft aber nicht die heute geänderten Dateien.

### Nachtrag: Preisstufen-Empfehlung nach Beweisstärke gestaffelt

Stefans Ergänzung: Der Musterbrief soll nur empfohlen werden, wenn wirklich ein eindeutiger Verstoß vorliegt — nicht schon bei bloßen Richtwert-Abweichungen. `Result.jsx` empfiehlt jetzt dreistufig statt nur "ok vs. nicht ok":

1. Keine Auffälligkeit ("ok") → kein Kauf empfohlen (unverändert).
2. Nur statistische Auffälligkeiten (kein `ersparnis_hart`) → **Empfohlen**-Badge auf "Nur Auswertung", zusätzlicher Erklärtext, warum der Brief hier (noch) nicht empfohlen wird.
3. Mindestens ein "harter" Verstoß (`ersparnis_hart > 0`) → **Empfohlen**-Badge auf "Auswertung + Brief", Untertext verweist auf den gefundenen eindeutigen Verstoß.

Anschließend Konsistenz-Check über den gesamten `src`-Ordner (`Rückforderung`, `Geld zurück`, `zu viel gezahlt`, `Ersparnis`, `Erstattung`, `sparen`, `garantiert`): keine weiteren Fundstellen mit altem Wording außerhalb der bereits umgestellten Dateien. Das neue Wording ist durchgängig von der Startseite (`Welcome.jsx`) bis zum Musterbrief (`BriefPDF.jsx`) umgesetzt.

**Nächster Schritt:** `src/` komplett neu zu GitHub (`test-kauf`) hochladen (betroffen: `lib/analyse.js`, `pdf/AbrechnungPDF.jsx`, `pdf/BriefPDF.jsx`, `pages/Result.jsx`, `pages/Welcome.jsx`).

## 10.08.2026/11.08.2026 — Kundenwording, harte Kategorie erweitert, Fristprüfung

Stefans Rückfrage auf die Preisstufen-Empfehlung: "Aber was ist denn ein harter Verstoß? Wird der Brief nur empfohlen, wenn man Kabelgebühren zahlen soll?" — berechtigt, "hart" war bis dahin fast ausschließlich der Kabelanschluss-Fall. Anschließend Stefans klarer Auftrag: Kommunikation auf Kundenbedarf zuschneiden ("Möchte er Belege vom Vermieter, dann braucht er den Brief. Braucht er das nicht, genügt der Bericht"), die harte Kategorie um weitere eindeutige Fälle ergänzen, und Zustelldatum/Verjährung prüfen.

### `src/pages/Result.jsx` — Wording auf Kundenabsicht statt Fachbegriffe umgestellt

Die vorherige "hart"/"statistisch"-Terminologie in der UI durch die eigentliche Kundenfrage ersetzt. Karten-Überschrift/-Text jetzt:
- Bei erkanntem hartem Verstoß: "Auswertung + Brief" / "Wir haben einen eindeutigen Verstoß gefunden. Willst du Belege vom Vermieter anfordern? Dann brauchst du den Brief."
- Sonst: "Auswertung als PDF" / "Willst du Belege vom Vermieter anfordern? Dann hilft dir der Brief. Reicht dir die Auswertung — die genügt."

Die separate, längere Erklärbox für den "nur statistisch"-Fall entfernt — durch die direktere Frage-Formulierung oben redundant geworden.

### `src/lib/analyse.js` + `src/pages/Wohnung.jsx` — Neue harte Kategorie: Verwaltungskosten & Instandhaltung

Antwort auf Stefans Frage "was ist ein harter Verstoß": § 1 Abs. 2 BetrKV schließt Verwaltungskosten (Nr. 1) und Instandhaltungs-/Instandsetzungskosten (Nr. 2) kategorisch von der Umlage aus — keine Richtwert-Interpretation nötig, wie beim Kabelanschluss ein deterministischer Fall. Neue Positionsgruppe "Kategorisch ausgeschlossene Kosten" (§ 1 Abs. 2 BetrKV) in `Wohnung.jsx`/`Posten.jsx` (automatisch über `POSTEN_GRUPPEN`, keine Änderung dort nötig), zwei neue optionale Felder (`verwaltungskosten`, `instandhaltung`), als `selten: true` markiert (nicht jede Abrechnung weist sie separat aus). Bei Eingabe > 0: voller Betrag als `nicht_umlagefaehig` bewertet, `typ: "hart"`-Einwendung erzeugt. Verifiziert per Node-Test: Eingabe 80€ + 150€ → `ersparnis_hart: 230`.

**Nebeneffekt:** `Welcome.jsx` wirbt schon länger mit "Wir erkennen Posten, die dein Vermieter nicht abrechnen darf — z. B. Verwaltungskosten...". Das war bis zu dieser Änderung ein Überclaim (kein Eingabefeld dafür vorhanden) — jetzt durch die Umsetzung sachlich korrekt.

### `src/pages/Wohnung.jsx` + `src/lib/analyse.js` — Zustelldatum und Fristprüfung (§ 556 Abs. 3 BGB)

Stefans Auftrag: "von wann ist die Abrechnung... wenn die verjährt o.ä. ist muss uns das auffallen". Neues optionales Datumsfeld "Abrechnung erhalten am" (`wohnung.erhaltenAm`, `type="date"`) in `Wohnung.jsx`. Bewusst nicht im Foto-Erkennungs-Autofill enthalten — dieses Datum kennt nur der Mieter selbst, steht nicht auf der Abrechnung.

§ 556 Abs. 3 BGB enthält zwei unterschiedliche 12-Monats-Fristen, beide jetzt abgebildet:

1. **Vermieter → Mieter (Satz 2):** Abrechnung muss binnen 12 Monaten nach Ende des Abrechnungszeitraums zugehen, sonst ist eine Nachforderung grundsätzlich ausgeschlossen. Neue Prüfung in `buildResult()`: Ist `erhaltenAm` gesetzt und liegt nach dem 31.12. des Folgejahres, wird ein `nicht_umlagefaehig`/`typ: "hart"`-Befund "Abrechnungsfrist versäumt" erzeugt (§ 556 Abs. 3 S. 2 BGB), Betrag = `saldo`, falls Nachzahlung vorliegt, sonst 0 (Guthaben wird ohnehin unabhängig von dieser Frist erstattet).
2. **Mieter → Vermieter (Satz 3):** Einwendungen müssen binnen 12 Monaten nach Erhalt der Abrechnung erhoben werden. `fristen_hinweis` nutzt jetzt, wenn `erhaltenAm` bekannt ist, das exakte Datum (`erhaltenAm + 1 Jahr`) statt der bisherigen Näherung "typisch Ende (Abrechnungsjahr+2)"; ist diese Frist bereits abgelaufen, wird das explizit ausgewiesen statt "Sofort handeln!".

**Echter Bug beim Testen gefunden und behoben:** Erster Entwurf verglich `new Date(wohn.erhaltenAm)` (wird bei reinen Datums-Strings als UTC-Mitternacht geparst) mit `new Date(jahr+1, 11, 31)` (lokale Zeitzone). Node-Test mit Grenzfall "Abrechnung erhalten exakt am 31.12." zeigte: Wurde in `Europe/Berlin` fälschlich als Fristverstoß gewertet, weil UTC-Mitternacht des 31.12. zeitlich vor lokaler Mitternacht desselben Kalendertags liegt. Behoben durch konsistente `Date.UTC(...)`-Konstruktion auf beiden Seiten des Vergleichs sowie `timeZone: "UTC"` bei der Formatierung. Fünf Testfälle (kein Datum, rechtzeitig, verspätet, Grenzfall exakt 31.12., Datum ohne Abrechnungsjahr) über ein Node-Skript gegen `buildResult()` verifiziert, alle korrekt.

Alle geänderten Dateien (`analyse.js`, `Wohnung.jsx`) einzeln mit esbuild auf Syntaxfehler geprüft.

**Bewusst nicht umgesetzt (Rückfrage an Stefan noch offen):** Stefans Wunsch nach regionalen DMB-Richtwerten auf Stadt-/Kreis-Ebene (Beispiel Wolfach/Ortenaukreis) ist mit öffentlich verfügbaren Daten nicht umsetzbar — auf dieser Granularität existieren nur Mietspiegel- (Kaltmiete-), keine Betriebskosten-Daten. Bundesland-Ebene ist dagegen real vorhanden (13 landesweite DMB-Betriebskostenspiegel), aber noch nicht primärquellen-verifiziert. Diese Lücke zwischen Stefans Wunsch und der tatsächlichen Datenlage muss ihm noch vorgelegt werden, bevor an dieser Stelle etwas implementiert wird — keine erfundenen Richtwerte, siehe Grundsatz oben im Changelog.

**Nächster Schritt:** `src/` (`lib/analyse.js`, `pages/Wohnung.jsx`, `pages/Result.jsx`, `pages/Welcome.jsx`) erneut zu GitHub (`test-kauf`) hochladen.

## 11.08.2026/12.08.2026 — Automatisierte Richtwerte-Prüfung repariert, versehentlicher main-Upload, Stripe-Live-Links erneuert

**Auslöser 1 — Stefans Frage, ob Richtwerte automatisch aktuell gehalten werden können:** Recherche ergab: Der DMB bietet keine API/offene Schnittstelle, veröffentlicht seinen Betriebskostenspiegel nur etwa jährlich (Dez/Jan) als PDF/Pressemitteilung. "Immer aktuell" kann technisch also nur heißen: zeitnahes automatisches Erkennen einer neuen Ausgabe, mit menschlicher Freigabe vor Übernahme (die Werte fließen in Rückforderungen gegenüber Vermietern ein — keine automatische Änderung ohne Prüfung, siehe Stefans 0-Fehler-Toleranz-Prinzip bei Zahlen).

Beim Nachsehen: Genau dieses System existierte bereits aus einer früheren Session (`scripts/richtwerte-monitor.mjs` + `.github/workflows/richtwerte-monitor.yml`, monatlicher Cron, legt bei Abweichung ein GitHub Issue an, ändert nichts automatisch). **Echter, bisher unbemerkter Fehler:** In allen vier geplanten GitHub-Actions-Workflows (`richtwerte-monitor.yml`, `marketing-rabatt-versand.yml`, `datenloeschung.yml`, `supabase-keepalive.yml`) fehlte der `npm ci`-Schritt vor dem Skriptaufruf. Da `node_modules` zu Recht nicht im Repo liegt, wäre jeder dieser Workflows bei jedem automatischen Lauf mit "Cannot find module" abgebrochen, ohne dass es auffällt — die Richtwerte-Prüfung hätte also nie tatsächlich stattgefunden. In allen vier Dateien behoben (`npm ci` ergänzt, YAML-Syntax geprüft). Zusätzlich `.gitignore` angelegt (gab es bisher nicht) — `node_modules/`, `dist/`, `.env*`, `.DS_Store`.

**Auslöser 2 — Stefan hat versehentlich auf den `main`-Branch statt `test-kauf` hochgeladen.** main ist der produktiv geschaltete Branch (Vercel Production). Dadurch war kurzzeitig `STRIPE_LINK_VOLL` (ein Stripe-TESTMODUS-Link aus dem Test-Branch) live — echte Kunden wären beim Kauf von "Auswertung + Brief" auf einer Stripe-Testseite gelandet, keine echte Zahlung. Zwei neue Live-Payment-Links zu den aktuellen Beträgen angelegt (Anleitung dazu im Chat erstellt) und in `src/config/business.js` eingetragen:
- `STRIPE_LINK_AUSWERTUNG` (9,99 €): `https://buy.stripe.com/aFadR99SP26h3os0MzgUM03`
- `STRIPE_LINK_VOLL` (12,99 €): `https://buy.stripe.com/9B63cv0ifbGR8IMfHtgUM04`

Beide ohne `test_`-Präfix, also live. Alter, irreführender Kommentarblock in `business.js` (verwies noch auf 7,99/9,99 € als "alte" Beträge und auf den Testmodus-Link) durch aktuellen Stand ersetzt.

**Nebenbefund beim Aufräumen der Stripe-Webhooks:** Vier aktive Webhook-Endpunkte vorgefunden, davon zwei redundante Duplikate auf dieselbe (korrekte) NebenkostenRadar-URL (mit/ohne `www.`) und einer auf eine fremde, nie live gegangene Domain (`shop-watcher.com`, laut Stefan ein altes, zum Verkauf stehendes Projekt — datenschutzrechtlich nicht unbedenklich, da derselbe Stripe-Account bei Live-Käufen grundsätzlich auch dorthin Kundendaten hätte senden können, wenn der Endpunkt auf `checkout.session.completed` hörte). Auf Stefans Bestätigung hin von ihm gelöscht bzw. zur Löschung empfohlen; verblieben ist der eine Endpunkt, dessen Signing Secret mit `STRIPE_WEBHOOK_SECRET` in Vercel übereinstimmt.

**Auslöser 3 — Datei-Sync-Lücke entdeckt:** `.github/workflows/rechtsmonitor.yml`, `scripts/rechtsmonitor.mjs`, `vite.config.js` und `README.md` existierten auf GitHub (main), fehlten aber lokal in Stefans iCloud-Ordner — vermutlich derselbe wiederkehrende iCloud-Sync-Effekt wie zuvor bei `business.js`/`src/artikel.js`. Alle vier von GitHub zurückgeholt und lokal wiederhergestellt, damit ein künftiger Upload sie nicht versehentlich als "gelöscht" behandelt.

**Zusätzlich, auf Stefans klare Vorgabe ("Die Empfehlung muss wieder auf 12,99 sein und zwar immer"):** Die am 10.08.2026 eingeführte Beweisstärke-abhängige Preisstufen-Empfehlung (siehe Eintrag "Nachtrag: Preisstufen-Empfehlung nach Beweisstärke gestaffelt") in `Result.jsx` wieder zurückgenommen. Das "Empfohlen"-Badge sitzt jetzt fest auf "Auswertung + Brief" (12,99 €), unabhängig von hart/statistisch, ebenso die Vorauswahl (`gewaehlteStufe` startet immer mit `"voll"`). Die Kundenintentions-Formulierung im Karten-Text ("Belege vom Vermieter nötig? → Brief. Sonst → Bericht.") bleibt unverändert bestehen, betrifft nur den Text, nicht das Badge.

**Nächster Schritt:** `src/config/business.js`, `src/pages/Result.jsx` sowie die vier reparierten `.github/workflows/*.yml` und `.gitignore` zu `main` hochladen (nicht mehr `test-kauf`, da main bereits der aktuelle Produktivstand ist).

## Frühere Änderungen

Siehe Kommentar-Historie in `scripts/rechtsmonitor.mjs` für die Entwicklung des SEO-Artikel-Systems (25.–26.07.2026: JSON-Extraktion, deterministische Artikel-IDs, Duplikat-Vermeidung).
