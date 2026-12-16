#!/usr/bin/env node
/**
 * Decode and encode the deck stored in index.html.
 *
 * The file is a bundler wrapper. The real deck is one JSON string inside
 * <script type="__bundler/template">. Images and fonts live in the manifest
 * and must not be rewritten.
 *
 * Escaping that round-trips byte-for-byte with the original bundle:
 *   JSON.stringify(html)
 *     .replace(/<\//g, "<\\u002F")          // every closing tag
 *     .replaceAll("ARK/RIB", "ARK\\u002FRIB") // the one in-text slash
 *
 * Usage:
 *   node scripts/deck-template.mjs check
 *   node scripts/deck-template.mjs apply
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const indexPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../index.html");
const TEMPLATE_LINE = 180; // 0-based; line 181 in the file

export function encodeTemplate(html) {
  return JSON.stringify(html)
    .replace(/<\//g, "<\\u002F")
    .replaceAll("ARK/RIB", "ARK\\u002FRIB");
}

function readIndex() {
  const text = fs.readFileSync(indexPath, "utf8");
  const newline = text.endsWith("\n");
  const lines = text.split("\n");
  if (newline) lines.pop();
  const raw = lines[TEMPLATE_LINE];
  if (!raw || !raw.startsWith('"<!DOCTYPE html>')) {
    throw new Error(`Line ${TEMPLATE_LINE + 1} is not the bundler template`);
  }
  return { lines, raw, html: JSON.parse(raw) };
}

function writeTemplate(lines, html) {
  const encoded = encodeTemplate(html);
  if (encoded.includes("</script") || encoded.includes("</SCRIPT")) {
    throw new Error("Encoded template contains a raw </script> sequence");
  }
  lines[TEMPLATE_LINE] = encoded;
  fs.writeFileSync(indexPath, lines.join("\n"));
  return encoded;
}

const NEW_SLIDE = `
  <!-- ============ SLIDE 7 — KI-MODULER ============ -->
  <section data-label="KI-moduler" class="grid-bg">
    <div class="pad">
      <div class="wm"><span class="mark">BYGG<b>·</b>KON</span></div>
      <div class="slug">Moduler</div>
      <div style="margin-top:44px">
        <div class="eyebrow anim d1" style="margin-bottom:20px">BYGG-KON.ai · Moduler</div>
        <h2 class="title anim d2" style="font-size:46px">Flere KI-moduler i drift</h2>
        <p class="lead anim d3" style="margin-top:12px;font-size:18px;line-height:1.35;max-width:none">I tillegg til agentene i plattformen har vi bygget egne fagmoduler som brukes i daglige leveranser.</p>
      </div>
      <div class="sgrid">
        <div class="scard anim d1">
          <div class="top"><span class="sn">01</span><span class="glyph"><svg viewBox="0 0 30 30" fill="none" stroke="#c6a15b" stroke-width="1.5"><rect x="6" y="3" width="18" height="24"></rect><path d="M6 10h18M11 15h2M17 15h2M11 20h2M17 20h2"></path></svg></span></div>
          <h4>Kalkulasjonsmodul</h4>
          <p>Kostnadsoverslag og tilbud på minutter, med norske enhetspriser (NS 3420) og Bygg-Kons eget prisregister.</p>
        </div>
        <div class="scard anim d2">
          <div class="top"><span class="sn">02</span><span class="glyph"><svg viewBox="0 0 30 30" fill="none" stroke="#c6a15b" stroke-width="1.5"><path d="M5 26V12l8-6 8 6v14"></path><path d="M5 26h16M11 26v-6h4v6"></path><path d="M10 15h2M15 15h2"></path></svg></span></div>
          <h4>Innsyn i byggesak</h4>
          <p>Byggesaker, dokumenter og gjeldende reguleringsplaner for en eiendom, samlet i én statusrapport.</p>
        </div>
        <div class="scard anim d3">
          <div class="top"><span class="sn">03</span><span class="glyph"><svg viewBox="0 0 30 30" fill="none" stroke="#c6a15b" stroke-width="1.5"><path d="M4 7h15v12H4z"></path><path d="M4 24h22M4 22v4M26 22v4M12 24v-5"></path></svg></span></div>
          <h4>Tegningsanalyse</h4>
          <p>Mål hentes automatisk fra PDF, DWG og IFC, rett inn i beregninger, lister og Revit.</p>
        </div>
        <div class="scard anim d4">
          <div class="top"><span class="sn">04</span><span class="glyph"><svg viewBox="0 0 30 30" fill="none" stroke="#c6a15b" stroke-width="1.5"><path d="M4 8l7-3 8 3 7-3v17l-7 3-8-3-7 3z"></path><path d="M11 5v17M19 8v17"></path></svg></span></div>
          <h4>Kartgenerering</h4>
          <p>Fra adresse til riggplan, situasjonskart og skiltplan.</p>
        </div>
        <div class="scard anim d1">
          <div class="top"><span class="sn">05</span><span class="glyph"><svg viewBox="0 0 30 30" fill="none" stroke="#c6a15b" stroke-width="1.5"><path d="M8 4h14v22H8z"></path><path d="M12 11l2 2 4-4M12 19h7M12 23h5"></path></svg></span></div>
          <h4>KS &amp; avvik</h4>
          <p>Avvik, sjekklister og kvalitetsplaner etter SAK10, med avviksutkast fra fritekst.</p>
        </div>
        <div class="scard anim d2">
          <div class="top"><span class="sn">06</span><span class="glyph"><svg viewBox="0 0 30 30" fill="none" stroke="#c6a15b" stroke-width="1.5"><circle cx="15" cy="15" r="10"></circle><path d="M10 15.5l3.2 3.2L20 12"></path></svg></span></div>
          <h4>Uavhengig kontroll</h4>
          <p>Sjekklister og sluttrapporter for uavhengig kontroll, med KI-støtte.</p>
        </div>
        <div class="scard anim d3">
          <div class="top"><span class="sn">07</span><span class="glyph"><svg viewBox="0 0 30 30" fill="none" stroke="#c6a15b" stroke-width="1.5"><path d="M5 14L14 5h11v11L14 27z"></path><circle cx="20.2" cy="9.8" r="1.35" fill="#c6a15b" stroke="none"></circle></svg></span></div>
          <h4>Spør om pris</h4>
          <p>Svar på hva tjenestene koster, basert på Bygg-Kons egne tilbud gjennom årene.</p>
        </div>
        <div class="scard anim d4">
          <div class="top"><span class="sn">08</span><span style="display:flex;align-items:center;gap:12px"><span class="pill beta" style="white-space:nowrap">Under utvikling</span><span class="glyph"><svg viewBox="0 0 30 30" fill="none" stroke="#c6a15b" stroke-width="1.5"><path d="M7 4h11l6 6v16H7z"></path><path d="M18 4v6h6M11 16h8M11 20h8M11 24h5"></path></svg></span></span></div>
          <h4>Byggesøknad med KI</h4>
          <p>Kartlegging, sjekklister og kontroll av søknader.</p>
        </div>
      </div>
    </div>
    <div class="pageno">07 — 11</div>
  </section>
`;

function insertSlide(html) {
  if (html.includes('data-label="KI-moduler"')) {
    throw new Error("KI-moduler slide is already present");
  }
  const anchor = "  <!-- ============ SLIDE 7 — BIM / REVIT ============ -->";
  const at = html.indexOf(anchor);
  if (at < 0) throw new Error("BIM slide anchor not found");
  const block = NEW_SLIDE.replace(/^\n/, "");
  if (!block.startsWith("  <!--")) throw new Error("New slide lost its indentation");
  let next = html.slice(0, at) + block + "\n" + html.slice(at);

  let renamed = 0;
  next = next.replace(/class="pageno"([^>]*)>(\d{2}) — 10</g, (full, attrs, num) => {
    let n = Number(num);
    if (n >= 7) n += 1;
    renamed += 1;
    return `class="pageno"${attrs}>${String(n).padStart(2, "0")} — 11<`;
  });
  if (renamed !== 9) throw new Error(`Expected to renumber 9 page numbers, got ${renamed}`);
  return next;
}

function assertDeck(html) {
  const labels = [...html.matchAll(/<section data-label="([^"]+)"/g)].map((m) => m[1]);
  const expected = [
    "Forside",
    "Om selskapet",
    "Tjenester",
    "Referanser",
    "KI-agenter",
    "BYGG-KON.ai",
    "KI-moduler",
    "BIM &amp; Revit",
    "Teamet",
    "Sentral godkjenning",
    "Kontakt",
  ];
  if (labels.join("|") !== expected.join("|")) {
    throw new Error(`Slide order mismatch:\n${labels.join(" | ")}`);
  }
  const pages = [...html.matchAll(/class="pageno"[^>]*>([^<]+)</g)].map((m) => m[1]);
  const expectedPages = ["02 — 11", "03 — 11", "04 — 11", "05 — 11", "06 — 11", "07 — 11", "08 — 11", "09 — 11", "10 — 11", "11 — 11"];
  if (pages.join("|") !== expectedPages.join("|")) {
    throw new Error(`Page numbers mismatch:\n${pages.join(" | ")}`);
  }
  const slide6 = html.slice(html.indexOf('data-label="BYGG-KON.ai"'), html.indexOf('data-label="KI-moduler"'));
  for (const name of ["Loki", "Nova", "Hilde", "Tripletex", "Epostagent", "KI Tilbud"]) {
    if (!slide6.includes(name)) throw new Error(`Slide 6 lost agent chip ${name}`);
  }
  if (!slide6.includes("Kunnskap i system")) throw new Error("Slide 6 title changed");
  if (!html.includes("Flere KI-moduler i drift")) throw new Error("New title missing");
  if (!html.includes("Under utvikling")) throw new Error("Status tag missing");
  if ((html.match(/class="scard/g) || []).length !== 16) {
    throw new Error("Expected 16 service cards (slide 3 + new slide)");
  }
}

const cmd = process.argv[2] || "check";
const { lines, raw, html } = readIndex();
const roundTrip = encodeTemplate(html);
if (roundTrip !== raw) {
  let i = 0;
  while (i < roundTrip.length && i < raw.length && roundTrip[i] === raw[i]) i++;
  console.error("Round-trip is not byte-identical at", i);
  console.error("got", JSON.stringify(roundTrip.slice(Math.max(0, i - 40), i + 80)));
  console.error("exp", JSON.stringify(raw.slice(Math.max(0, i - 40), i + 80)));
  process.exit(1);
}
console.log(`check ok: template round-trip byte-identical (${raw.length} bytes)`);

if (cmd === "check") process.exit(0);
if (cmd !== "apply") {
  console.error("Unknown command:", cmd);
  process.exit(1);
}

const edited = insertSlide(html);
assertDeck(edited);
const encoded = writeTemplate(lines, edited);
const again = encodeTemplate(JSON.parse(encoded));
if (again !== encoded) {
  console.error("Re-encode of edited deck is not stable");
  process.exit(1);
}
console.log(`apply ok: template is now ${encoded.length} bytes, manifest untouched`);
