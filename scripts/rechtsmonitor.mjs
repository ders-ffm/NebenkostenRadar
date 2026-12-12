#!/usr/bin/env node
/**
 * NebenkostenRadar — Rechtsmonitor (Gesetze und BGH)
 *
 * NEU GEBAUT AM 12.12.2026 (Auftrag Stefan: "Rechtsmonitor soll weiterhin
 * Workflow haben"). Bis dahin war diese Datei trotz ihres Namens ein reiner
 * Artikel-Generator (Claude-API + Unsplash), der nie Recht überwacht hat und
 * seit 19.09.2026 seine Artikel verwarf. Der alte Code steht in der
 * Git-Historie (letzter Stand: Commit 9bfa620). Neue Ratgeber-Artikel
 * entstehen seit 12.12.2026 in den geplanten SEO/GEO-Läufen.
 *
 * WAS DIESES SKRIPT TUT:
 * 1. Gesetze: Liest die Vorschriften, auf die Prüfung und Ratgeber sich
 *    stützen (Liste NORMEN), und vergleicht je Vorschrift den Normtext und die
 *    angegebene Fassung mit dem zuletzt gespeicherten Stand
 *    (scripts/rechtsmonitor-stand.json). Weicht etwas ab, wird es gemeldet.
 * 2. BGH: Liest alle Pressemitteilungen des Bundesgerichtshofs seit der
 *    zuletzt geprüften Nummer und meldet die, in denen es um Betriebskosten,
 *    Heizkosten oder Wohnraummiete geht.
 * 3. Meldet Funde als GitHub-Issue (Labels "rechtsmonitor",
 *    "manuelle-pruefung-noetig") und schreibt den neuen Stand in die
 *    Stand-Datei. Der Workflow committet sie, damit derselbe Fund nicht jede
 *    Woche neu gemeldet wird.
 *
 * WAS ES BEWUSST NICHT TUT:
 * Es ändert keine Texte, Werte oder Prüfregeln. Eine Gesetzesänderung oder
 * ein Urteil muss ein Mensch einordnen; ein automatisch übernommener Fehler
 * würde direkt in Briefe an Vermieter einfließen. Es ruft keine KI auf und
 * verursacht keine Kosten.
 *
 * QUELLEN:
 * - Gesetze: buzer.de (tagaktuell konsolidiert, nennt je Vorschrift "Text in
 *   der Fassung … m.W.v. …"). gesetze-im-internet.de nimmt Anfragen aus
 *   Rechenzentren nicht an (Erfahrung des Steuerrecht-Monitors, 13.09.2026),
 *   buzer.de dagegen schon. Gemeldete Änderungen bitte vor jeder Anpassung
 *   am amtlichen Text auf gesetze-im-internet.de bzw. im Bundesgesetzblatt
 *   gegenprüfen.
 * - BGH: bundesgerichtshof.de, Pressemitteilungen (fortlaufend nummeriert,
 *   Adresse /SharedDocs/Pressemitteilungen/DE/<Jahr>/<Jahr><Nr>.html).
 *   Ausweichquelle, falls nicht erreichbar: RSS-Feed der BGH-Entscheidungen
 *   auf rechtsprechung-im-internet.de (meldet neue Entscheidungen des
 *   VIII. Zivilsenats, da der Feed kein Thema nennt).
 *
 * AUFRUF:
 *   node scripts/rechtsmonitor.mjs
 * Ohne GITHUB_TOKEN/GITHUB_REPO meldet es nur in der Konsole und lässt sich
 * so gefahrlos von Hand ausprobieren (die Stand-Datei wird trotzdem
 * geschrieben).
 *
 * AUTOMATISIERUNG: .github/workflows/rechtsmonitor.yml, wöchentlich.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_REPO = process.env.GITHUB_REPO;
const STAND_DATEI = join(ROOT, "scripts", "rechtsmonitor-stand.json");

// Vorschriften, auf die sich Prüfung (src/lib/analyse.js), Werkzeuge
// (src/config/werkzeuge.js) und Ratgeber (src/artikel.js) stützen.
// buzer-Adresse: https://www.buzer.de/<Paragraf>_<Gesetz>.htm
// § 35a EStG überwacht scripts/steuerrecht-monitor.mjs.
const NORMEN = [
  { name: "§ 556 BGB (Betriebskosten, Abrechnung, Fristen, Belegeinsicht)", buzer: "556_BGB" },
  { name: "§ 556a BGB (Umlageschlüssel)", buzer: "556a_BGB" },
  { name: "§ 556b BGB (Fälligkeit)", buzer: "556b_BGB" },
  { name: "§ 556c BGB (Wärmelieferung)", buzer: "556c_BGB" },
  { name: "§ 560 BGB (Anpassung Vorauszahlungen)", buzer: "560_BGB" },
  { name: "§ 1 BetrKV (Begriff, nicht umlagefähige Kosten)", buzer: "1_BetrKV" },
  { name: "§ 2 BetrKV (Katalog der Betriebskosten)", buzer: "2_BetrKV" },
  { name: "§ 1 HeizkostenV (Anwendungsbereich)", buzer: "1_HeizkostenV" },
  { name: "§ 4 HeizkostenV (Pflicht zur Verbrauchserfassung)", buzer: "4_HeizkostenV" },
  { name: "§ 5 HeizkostenV (Ausstattung, fernablesbare Zähler)", buzer: "5_HeizkostenV" },
  { name: "§ 6 HeizkostenV (Pflicht zur verbrauchsabhängigen Kostenverteilung)", buzer: "6_HeizkostenV" },
  { name: "§ 6a HeizkostenV (Verbrauchsinformationen)", buzer: "6a_HeizkostenV" },
  { name: "§ 7 HeizkostenV (Verteilung Heizkosten 50–70 %)", buzer: "7_HeizkostenV" },
  { name: "§ 8 HeizkostenV (Verteilung Warmwasserkosten)", buzer: "8_HeizkostenV" },
  { name: "§ 9 HeizkostenV (verbundene Anlagen)", buzer: "9_HeizkostenV" },
  { name: "§ 12 HeizkostenV (Kürzungsrecht)", buzer: "12_HeizkostenV" },
  { name: "§ 5 CO2KostAufG (Stufenmodell Wohngebäude)", buzer: "5_CO2KostAufG" },
  { name: "§ 6 CO2KostAufG (Erstattungsanspruch)", buzer: "6_CO2KostAufG" },
  { name: "§ 7 CO2KostAufG (Ausweis in der Abrechnung, Kürzungsrecht)", buzer: "7_CO2KostAufG" },
  { name: "§ 8 CO2KostAufG (Nichtwohngebäude)", buzer: "8_CO2KostAufG" },
  { name: "Anlage CO2KostAufG (Stufentabelle)", buzer: "Anlage_CO2KostAufG" },
];

// Treffer in BGH-Pressemitteilungen. "stark": unmittelbar unser Thema.
// "miete": Wohnraummiete allgemein, kann Ratgeber oder Prüfung berühren.
const BGH_STARK = /Betriebskosten|Nebenkosten|Heizkosten|Heizkostenverordnung|Betriebskostenverordnung|Wärmeliefer|Kohlendioxid|CO2-Kosten|Grundsteuer|§\s*556|§\s*560/i;
// "VIII ZR" bewusst nicht: Der VIII. Zivilsenat entscheidet auch Kaufrecht.
const BGH_MIETE = /Wohnraummiet|Wohnungsmiet|Mieter|Vermieter|Mietvertrag/i;
// Begrenzung, damit ein Fehler in der Nummernlogik nicht hunderte Abrufe auslöst.
const BGH_MAX_ABRUFE = 60;

const KOPFZEILEN = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "de-DE,de;q=0.9",
};

const ENTITAETEN = { nbsp: " ", auml: "ä", ouml: "ö", uuml: "ü", Auml: "Ä", Ouml: "Ö", Uuml: "Ü", szlig: "ß", amp: "&", sect: "§", quot: '"', ndash: "–", mdash: "—", bdquo: "„", ldquo: "“", rdquo: "”", euro: "€", lt: "<", gt: ">", sup2: "²", sup3: "³" };
function textAusHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&([a-zA-Z]+);/g, (m, n) => ENTITAETEN[n] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}
// Netzwerkfehler mit Ursache (z. B. ECONNRESET, UNABLE_TO_VERIFY_LEAF_SIGNATURE),
// damit sich ein blockierter Abruf gezielt beheben lässt.
const fehlertext = e => e.message + (e.cause ? " (" + (e.cause.code || e.cause.message || e.cause) + ")" : "");
const abdruck = text => createHash("sha256").update(text).digest("hex").slice(0, 16);
const heute = () => new Date().toISOString().slice(0, 10);

async function holeText(url) {
  const res = await fetch(url, { headers: KOPFZEILEN, signal: AbortSignal.timeout(20000) });
  return { status: res.status, html: res.ok ? await res.text() : "" };
}

// ── Gesetze ────────────────────────────────────────────────────────────────
// Auf buzer.de steht der Normtext in <div class="arttext">, danach folgt
// <div class="ha">Text in der Fassung … m.W.v. …</div> (bei nie geänderten
// Vorschriften fehlt diese Zeile) und die Navigation <div class="nav_vz">.
function leseNorm(html) {
  const start = html.indexOf('<div class="arttext">');
  if (start === -1) return null;
  const enden = ['<div class="ha">Text in der Fassung', '<div class="nav_vz"'].map(m => html.indexOf(m, start)).filter(i => i > start);
  if (!enden.length) return null;
  const text = textAusHtml(html.slice(start, Math.min(...enden)));
  if (text.length < 40) return null;
  const f = html.slice(start).match(/<div class="ha">\s*Text in der Fassung([\s\S]*?)<\/div>/);
  const fassung = f ? textAusHtml(f[1]) : "";
  return { text, fassung };
}

async function pruefeGesetze(stand) {
  const aenderungen = [], fehler = [], neu = [];
  for (const n of NORMEN) {
    const url = `https://www.buzer.de/${n.buzer}.htm`;
    try {
      const { status, html } = await holeText(url);
      if (status !== 200) { fehler.push(`${n.name}: HTTP ${status} (${url})`); continue; }
      const norm = leseNorm(html);
      if (!norm) { fehler.push(`${n.name}: Seite abrufbar, Normtext nicht auffindbar (${url})`); continue; }
      const jetzt = { abdruck: abdruck(norm.text), fassung: norm.fassung, geprueft: heute() };
      const alt = stand.normen[n.buzer];
      if (!alt) neu.push(n.name);
      else if (alt.abdruck !== jetzt.abdruck || alt.fassung !== jetzt.fassung) {
        aenderungen.push({ name: n.name, url, altFassung: alt.fassung, neuFassung: jetzt.fassung, textGeaendert: alt.abdruck !== jetzt.abdruck, seit: alt.geprueft });
      }
      stand.normen[n.buzer] = jetzt;
      await new Promise(r => setTimeout(r, 400)); // höflicher Abstand zwischen Abrufen
    } catch (e) {
      fehler.push(`${n.name}: ${fehlertext(e)} (${url})`);
    }
  }
  return { aenderungen, fehler, neu };
}

// ── BGH ────────────────────────────────────────────────────────────────────
const bghUrl = (jahr, nr) => `https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/${jahr}/${jahr}${String(nr).padStart(3, "0")}.html`;

async function pruefeBGH(stand) {
  const treffer = [], fehler = [];
  let { jahr, nummer } = stand.bgh || {};
  const aktuellesJahr = new Date().getFullYear();
  if (!jahr) {
    // Erster Lauf: Ausgangspunkt ist die zuletzt von Hand geprüfte
    // Pressemitteilung (248/2026, geprüft im SEO-Lauf 12.12.2026).
    jahr = 2026; nummer = 248;
  }
  let abrufe = 0;
  while (abrufe < BGH_MAX_ABRUFE) {
    const naechste = nummer + 1;
    let url = bghUrl(jahr, naechste);
    let res;
    try { res = await holeText(url); } catch (e) { fehler.push(`BGH-Pressemitteilung ${naechste}/${jahr}: ${fehlertext(e)}`); break; }
    abrufe++;
    if (res.status === 404) {
      // Jahreswechsel: Gibt es im neuen Jahr schon Nr. 001, dort weitermachen.
      if (jahr < aktuellesJahr) {
        const versuch = await holeText(bghUrl(jahr + 1, 1)).catch(() => null);
        abrufe++;
        if (versuch && versuch.status === 200) { jahr += 1; nummer = 0; continue; }
      }
      break; // keine neuere Pressemitteilung
    }
    if (res.status !== 200) { fehler.push(`BGH ${naechste}/${jahr}: HTTP ${res.status}`); break; }
    nummer = naechste;
    const haupt = res.html.indexOf('id="main"');
    const text = textAusHtml(haupt > -1 ? res.html.slice(haupt) : res.html).slice(0, 6000);
    const titel = (res.html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "").replace(/^[\s\S]*?Pressemitteilungen aus dem Jahr \d{4} - /, "").trim();
    const stark = BGH_STARK.test(text);
    if (stark || BGH_MIETE.test(text)) {
      const az = text.match(/[IVX]+ Z[RB] \d+\/\d{2}/)?.[0] || "";
      treffer.push({ nr: `${String(nummer).padStart(3, "0")}/${jahr}`, titel: textAusHtml(titel), az, url, stark });
    }
    await new Promise(r => setTimeout(r, 400));
  }
  stand.bgh = { jahr, nummer, geprueft: heute() };
  return { treffer, fehler };
}

// ── BGH, Ausweichquelle ────────────────────────────────────────────────────
// RSS-Feed der BGH-Entscheidungen auf rechtsprechung-im-internet.de (amtliches
// Portal des Bundes, betrieben von juris). Der Titel nennt nur Senat, Datum
// und Aktenzeichen, kein Thema. Gemeldet werden deshalb neue Entscheidungen
// des VIII. Zivilsenats (Wohnraummiete, aber auch Kaufrecht), zur Einordnung.
// Wird genutzt, wenn bundesgerichtshof.de nicht erreichbar ist (Erfahrung
// erster Lauf 12.12.2026: "fetch failed" aus GitHub Actions).
const BGH_FEED = "https://www.rechtsprechung-im-internet.de/jportal/docs/feed/bsjrs-bgh.xml";
async function pruefeBGHFeed(stand) {
  const treffer = [], fehler = [];
  try {
    const { status, html } = await holeText(BGH_FEED);
    if (status !== 200) return { treffer, fehler: [`BGH-Feed: HTTP ${status}`] };
    const items = [...html.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => ({
      titel: textAusHtml(m[1].match(/<title>([\s\S]*?)<\/title>/)?.[1] || ""),
      link: (m[1].match(/<link>([\s\S]*?)<\/link>/)?.[1] || "").replace(/&amp;/g, "&").replace(/&amp;/g, "&").trim(), // im Feed doppelt maskiert
      guid: textAusHtml(m[1].match(/<guid[^>]*>([\s\S]*?)<\/guid>/)?.[1] || ""),
    })).filter(i => i.guid);
    if (!items.length) return { treffer, fehler: ["BGH-Feed: abrufbar, aber keine Einträge lesbar"] };
    const bekannt = new Set(stand.bghFeed?.gesehen || []);
    const ersterAbruf = !stand.bghFeed;
    for (const i of items) {
      if (bekannt.has(i.guid) || ersterAbruf) continue;
      if (/VIII ZR|8\. Zivilsenat/.test(i.titel)) treffer.push({ nr: "Entscheidung", titel: i.titel, az: i.titel.match(/VIII ZR \d+\/\d{2}/)?.[0] || "", url: i.link, stark: false });
    }
    stand.bghFeed = { gesehen: [...new Set([...items.map(i => i.guid), ...bekannt])].slice(0, 400), geprueft: heute() };
  } catch (e) {
    fehler.push(`BGH-Feed: ${fehlertext(e)}`);
  }
  return { treffer, fehler };
}

// ── GitHub ─────────────────────────────────────────────────────────────────
async function github(pfad, optionen = {}) {
  const res = await fetch("https://api.github.com/repos/" + GITHUB_REPO + pfad, {
    ...optionen,
    headers: { Authorization: "Bearer " + GITHUB_TOKEN, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`GitHub ${pfad}: HTTP ${res.status} ${await res.text()}`);
  return res.json();
}

async function melde(titel, body, labels) {
  if (!GITHUB_TOKEN || !GITHUB_REPO) {
    console.log("\nHINWEIS: GITHUB_TOKEN/GITHUB_REPO nicht gesetzt, Meldung nur in der Konsole:\n");
    console.log("# " + titel + "\n" + body);
    return;
  }
  // Gleichlautende offene Meldung? Dann kommentieren statt neu anlegen.
  const offen = await github("/issues?state=open&labels=rechtsmonitor&per_page=50");
  const gleich = offen.find(i => i.title === titel);
  if (gleich) {
    await github(`/issues/${gleich.number}/comments`, { method: "POST", body: JSON.stringify({ body: `Erneut festgestellt am ${heute()}:\n\n${body}` }) });
    console.log(`Kommentar zu Issue #${gleich.number} ergänzt.`);
  } else {
    const i = await github("/issues", { method: "POST", body: JSON.stringify({ title: titel, body, labels }) });
    console.log(`Issue #${i.number} angelegt.`);
  }
}

// ── Ablauf ─────────────────────────────────────────────────────────────────
async function main() {
  const stand = existsSync(STAND_DATEI) ? JSON.parse(readFileSync(STAND_DATEI, "utf8")) : { normen: {}, bgh: null };
  stand.normen ||= {};
  const ersterLauf = Object.keys(stand.normen).length === 0;

  const g = await pruefeGesetze(stand);
  let b = await pruefeBGH(stand);
  if (b.fehler.length) {
    // Pressemitteilungen nicht erreichbar: Ausweichquelle versuchen. Ist sie
    // erreichbar, ist die BGH-Prüfung erfolgt (über den Feed); der Fehler der
    // Hauptquelle wird dann nur im Protokoll vermerkt.
    const f = await pruefeBGHFeed(stand);
    if (!f.fehler.length) {
      b.fehler.forEach(x => console.error("  Hauptquelle BGH nicht erreichbar, Ausweichquelle genutzt: " + x));
      b = { treffer: b.treffer.concat(f.treffer), fehler: [] };
    } else {
      b = { treffer: b.treffer.concat(f.treffer), fehler: b.fehler.concat(f.fehler) };
    }
  }

  writeFileSync(STAND_DATEI, JSON.stringify(stand, null, 2) + "\n");

  console.log(`Gesetze: ${NORMEN.length - g.fehler.length} von ${NORMEN.length} geprüft, ${g.aenderungen.length} Änderungen, ${g.neu.length} neu aufgenommen.`);
  console.log(`BGH: bis Nr. ${String(stand.bgh.nummer).padStart(3, "0")}/${stand.bgh.jahr} geprüft, ${b.treffer.length} Treffer.`);
  g.fehler.concat(b.fehler).forEach(f => console.error("  Fehler: " + f));

  // 1) Gesetzesänderungen
  if (g.aenderungen.length) {
    const z = ["Der Rechtsmonitor hat Änderungen an Vorschriften festgestellt, auf die sich NebenkostenRadar stützt.", ""];
    for (const a of g.aenderungen) {
      z.push(`### ${a.name}`, `Quelle: ${a.url}`);
      if (a.altFassung !== a.neuFassung) z.push(`- Fassung bisher: ${a.altFassung || "(keine Angabe)"}`, `- Fassung jetzt: ${a.neuFassung || "(keine Angabe)"}`);
      if (a.textGeaendert) z.push(`- Der Normtext weicht vom Stand vom ${a.seit} ab.`);
      z.push("");
    }
    z.push("## Was zu tun ist", "",
      "1. Änderung am amtlichen Text prüfen (gesetze-im-internet.de, Bundesgesetzblatt) und einordnen: ab wann gilt sie, für welche Abrechnungszeiträume?",
      "2. Betroffene Stellen anpassen: Prüfregeln `src/lib/analyse.js`, Werkzeuge `src/config/werkzeuge.js`, FAQ `src/config/faq.js`, Ratgeber `src/artikel.js` (Feld `quellen` und Text), Brief `src/pdf/`.",
      "3. `npm run check` laufen lassen, CHANGELOG-Eintrag mit Quelle.", "",
      "Dieses Issue wurde automatisch vom Rechtsmonitor erstellt (`scripts/rechtsmonitor.mjs`). Es wurde nichts automatisch geändert.");
    await melde(`Rechtsmonitor: ${g.aenderungen.length === 1 ? g.aenderungen[0].name.split(" (")[0] : g.aenderungen.length + " Vorschriften"} geändert (${heute()})`, z.join("\n"), ["rechtsmonitor", "manuelle-pruefung-noetig"]);
  }

  // 2) BGH-Treffer
  if (b.treffer.length) {
    const stark = b.treffer.filter(t => t.stark), miete = b.treffer.filter(t => !t.stark);
    const z = ["Neue Pressemitteilungen bzw. Entscheidungen des Bundesgerichtshofs mit Bezug zu Betriebskosten oder Wohnraummiete.", ""];
    if (stark.length) { z.push("## Betriebskosten, Heizkosten, CO₂-Kosten", ""); stark.forEach(t => z.push(`- ${/^\d/.test(t.nr) ? "Nr. " + t.nr : t.nr}${t.az ? " (" + t.az + ")" : ""}: [${t.titel}](${t.url})`)); z.push(""); }
    if (miete.length) { z.push("## Wohnraummiete allgemein (zur Einordnung)", ""); miete.forEach(t => z.push(`- ${/^\d/.test(t.nr) ? "Nr. " + t.nr : t.nr}${t.az ? " (" + t.az + ")" : ""}: [${t.titel}](${t.url})`)); z.push(""); }
    z.push("## Was zu tun ist", "",
      "1. Pressemitteilung lesen; bei Urteilen zusätzlich die Entscheidung abwarten bzw. lesen.",
      "2. Prüfen, ob Prüfregeln, Ratgeber (u. a. `bgh-urteile-mietrecht-nebenkosten-2026`) oder FAQ betroffen sind. Aktenzeichen erst nach Prüfung in der Pressemitteilung übernehmen.", "",
      "Automatisch erstellt vom Rechtsmonitor. Es wurde nichts automatisch geändert.");
    await melde(`Rechtsmonitor: ${b.treffer.length} neue BGH-Meldung${b.treffer.length === 1 ? "" : "en"} zu Miete/Betriebskosten (${heute()})`, z.join("\n"), stark.length ? ["rechtsmonitor", "manuelle-pruefung-noetig"] : ["rechtsmonitor"]);
  }

  // 3) Prüfung nicht (vollständig) möglich: nicht still scheitern.
  const alleFehler = g.fehler.concat(b.fehler);
  if (alleFehler.length) {
    await melde("Rechtsmonitor: Prüfung nicht vollständig möglich",
      ["Diese Quellen konnten nicht gelesen werden:", "", ...alleFehler.map(f => "- " + f), "",
        "Die betroffenen Vorschriften bzw. Pressemitteilungen sind deshalb ungeprüft, nicht unverändert. Ändert eine Quelle dauerhaft ihren Aufbau, `leseNorm()` bzw. `pruefeBGH()` in `scripts/rechtsmonitor.mjs` anpassen."].join("\n"),
      ["rechtsmonitor"]);
    process.exitCode = 1;
  }

  if (ersterLauf) console.log("Erster Lauf: Ausgangsstand für alle erreichbaren Vorschriften angelegt, keine Änderungsmeldung.");
  else if (!g.aenderungen.length && !b.treffer.length && !alleFehler.length) console.log("Keine Änderungen, keine neuen Treffer.");
}

main().catch(err => {
  console.error("Rechtsmonitor fehlgeschlagen:", err.message);
  process.exitCode = 1;
});
