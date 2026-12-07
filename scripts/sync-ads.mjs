// Refresh src/content/publications/publications.yaml from an NASA ADS library.
//   ADS_TOKEN=... ADS_LIBRARY_ID=... node scripts/sync-ads.mjs [--dry-run]
// New papers are appended; entries already in the file keep their hand-edited fields
// (tags, featured, authorsShort, bibtex) and only get ADS metadata filled where missing.
// Papers are never deleted automatically. Review the diff before merging.
import { readFile, writeFile } from "node:fs/promises";
import YAML from "yaml";

const token = process.env.ADS_TOKEN;
const library = process.env.ADS_LIBRARY_ID;
if (!token || !library) {
  console.error(
    "Set ADS_TOKEN and ADS_LIBRARY_ID (the library ID is the last part of its ADS URL).",
  );
  process.exit(2);
}
const file = "src/content/publications/publications.yaml";
const api = "https://api.adsabs.harvard.edu/v1";
const headers = {
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
};

async function get(path) {
  const r = await fetch(api + path, { headers });
  if (!r.ok) throw new Error(`ADS ${path} -> ${r.status} ${await r.text()}`);
  return r.json();
}

const fl = "bibcode,title,author,year,pub,volume,issue,page,doi,identifier";
const q = encodeURIComponent(`docs(library/${library})`);
const { response } = await get(
  `/search/query?q=${q}&fl=${fl}&rows=500&sort=date+desc`,
);
const docs = response.docs;

const bib = await fetch(`${api}/export/bibtex`, {
  method: "POST",
  headers,
  body: JSON.stringify({ bibcode: docs.map((d) => d.bibcode) }),
}).then((r) =>
  r.ok ? r.json() : Promise.reject(new Error(`bibtex export ${r.status}`)),
);
const bibEntries = bib.export.split(/\n(?=@)/).map((e) => e.trim());

const existing = YAML.parse(await readFile(file, "utf8")) ?? [];
const known = new Set(
  existing.flatMap((e) => [e.doi, e.arxiv, e.id].filter(Boolean)),
);
const shortAuthors = (a = []) =>
  a.length > 1
    ? `${a[0].split(",").reverse().join(" ").trim()} et al.`
    : (a[0] ?? "");
let added = 0;

for (const d of docs) {
  const doi = d.doi?.[0];
  const arxiv = d.identifier?.find((i) => i.startsWith("arXiv:"))?.slice(6);
  if ([doi, arxiv, d.bibcode].some((k) => k && known.has(k))) continue;
  const venue = [
    d.pub,
    d.volume && (d.issue ? `${d.volume}(${d.issue})` : d.volume),
    d.page?.[0],
  ]
    .filter(Boolean)
    .join(" ");
  existing.push({
    id: d.bibcode,
    title: d.title?.[0] ?? d.bibcode,
    authorsShort: shortAuthors(d.author),
    authorsFull: d.author?.join("; "),
    year: Number(d.year),
    ...(venue && { journal: venue }),
    ...(doi && { doi }),
    ...(arxiv && { arxiv }),
    ads: `https://ui.adsabs.harvard.edu/abs/${encodeURIComponent(d.bibcode)}`,
    featured: false,
    tags: [],
    bibtex: bibEntries.find((e) => e.includes(d.bibcode)) ?? "",
  });
  added++;
}
console.log(`${docs.length} papers in the ADS library, ${added} new.`);
if (!process.argv.includes("--dry-run") && added)
  await writeFile(file, YAML.stringify(existing, { lineWidth: 0 }));
