# Neuer DMB-Betriebskostenspiegel: Ablauf der Aktualisierung

Angelegt am 12.12.2026 (Freigabe Stefan). Ziel: Am Tag, an dem der Deutsche Mieterbund (DMB) eine neue Ausgabe veröffentlicht, sind nur noch Zahlen zu übertragen. Die letzte Ausgabe (Abrechnungsjahr 2024) erschien am 18.12.2025. Der Richtwerte-Monitor (`scripts/richtwerte-monitor.mjs`) prüft im Dezember und Januar zweimal täglich und legt bei einer neuen Ausgabe ein Issue mit den Labels `richtwerte` und `manuelle-pruefung-noetig` an.

## Warum von Hand

Die Einzelwerte stehen auf mieterbund.de nicht als Text, sondern nur in der Jahresgrafik und in PDFs. Ein Lesefehler würde direkt in Rückforderungsbeträge gegenüber Vermietern einfließen. Deshalb überträgt ein Mensch die Werte; nichts wird automatisch überschrieben.

## Schritte

1. **Quelle öffnen:** https://mieterbund.de/service/checks-formulare/betriebskosten/betriebskostenspiegel/ (Meldung, Grafik „Alle Betriebskostenarten im Überblick“, PDF). Datum der Meldung notieren.
2. **`src/config/business.js`, `RICHTWERTE`:** ALLE Einzelwerte übertragen (€/m²/Monat), nicht nur `gesamt`. Dazu `heizung_warmwasser` und `heizung_max` aus der Meldung.
3. **`src/config/business.js`, `RICHTWERTE_JAHR`:** Anzeigetext im Format `"2025 (veröffentlicht 12/2026)"`. Das Format muss bleiben, der Monitor liest die vierstellige Jahreszahl daraus.
4. **`src/config/business.js`, `RICHTWERTE_AUSGABE`:** aus der DMB-Meldung
   - `abrechnungsjahr` (Zahl, z. B. 2025)
   - `veroeffentlicht` (TT.MM.JJJJ)
   - `gesamtMax` („kann die zweite Miete bis zu … Euro/qm/Monat betragen“)
   - `beispiel80qmAlle` („Für eine 80 Quadratmeter große Wohnung … durchschnittlich … Euro“)
   - `beispiel80qmMehrAlsVorjahr` („… Euro mehr als im Vorjahr“). Nennt die Meldung keinen Vorjahresvergleich: Satz in `src/artikel.js` (Betriebskostenspiegel-Artikel, Liste nach „Der Betriebskostenspiegel für das Abrechnungsjahr …“) entfernen statt eine Zahl zu schätzen.
   - `anstiegText` (Wortlaut des Anstiegs, z. B. „um rund 4 Prozent“; bei einem Rückgang den Satz in `src/artikel.js` anpassen, er lautet „… sind … gestiegen“)
5. **Ausgabe-spezifische Sätze** in `src/artikel.js` (Kommentar `AUSGABE-SPEZIFISCH`): die Sätze zu Kostentreibern und zu Antenne/Kabel nach der neuen Meldung neu schreiben. Nur übernehmen, was die Meldung selbst sagt.
6. **Automatisch mitgezogen** (nichts zu tun): Suchtitel, Beschreibung, Teaser, Rechenbeispiele, Fragenblock und Tabellen im Betriebskostenspiegel-Artikel; Durchschnittswerte in den Artikeln Müll, Wasser, Gartenpflege, Kabelanschluss; Startseite, Über uns, Prüfung und Prüfbericht (lesen `RICHTWERTE` und `RICHTWERTE_JAHR`). Die Frage „Gibt es schon einen Betriebskostenspiegel für das Abrechnungsjahr …?“ springt auf das nächste Jahr; das Prüfdatum in der Antwort von Hand anpassen.
7. **Prüfen:** `npm run check` (Build, SEO-Check, PDF-Konsistenz-Test, Eingabentest). Danach `grep -n "Abrechnungsjahr 20" src/artikel.js` und `grep -rn "veröffentlicht am" src/artikel.js`: Feste Jahreszahlen dürfen nur noch in Kommentaren stehen.
8. **Veröffentlichen:** Branch, Pull Request, Vercel-Vorschau prüfen, mergen, in der Search Console für den Betriebskostenspiegel-Artikel „Indexierung beantragen“. CHANGELOG-Eintrag mit Quelle und Abrufdatum.

## Nicht betroffen

`src/Admin.jsx` enthält eigene, ältere Beispielwerte für die Admin-Vorschau; sie speisen keine öffentliche Seite.
