// Regenerates catalog/, destinations.md, methodology.md and llms.txt from a checkout of the Kristools source.
// Usage: node scripts/build-catalog.mjs <path-to-source-checkout>   (the checkout needs a built dist/sitemap.xml)
// Reads only: constants.tsx, registry/*.ts, public/locales/*, public/data/destinations/*, dist/sitemap.xml. Writes only in this repo.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = process.argv[2];
if (!SRC) { console.error('usage: node scripts/build-catalog.mjs <source-checkout>'); process.exit(1); }
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['en', 'fr', 'es', 'de', 'pt', 'it'];
const LANG_NAME = { en: 'English', fr: 'Français', es: 'Español', de: 'Deutsch', pt: 'Português', it: 'Italiano' };
const BASE = 'https://kristools.com';
const rd = (p) => fs.readFileSync(path.join(SRC, p), 'utf8');
const json = (p) => JSON.parse(rd(p));
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(OUT, p)), { recursive: true }); fs.writeFileSync(path.join(OUT, p), typeof s === 'string' ? s.replace(/[\w.+-]+\u0040[\w-]+(\.[\w-]+)+/g, '[sample address]').replace(/\u0040/g, '&#64;') : s); };
const jsonBlock = (txt, marker) => { const i = txt.indexOf(marker); const a = txt.indexOf('{', txt.indexOf('=', i)); const b = txt.lastIndexOf('};'); return JSON.parse(txt.slice(a, b + 1)); };

// ---- sources
const sitemap = new Set([...rd('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const SLUGS = jsonBlock(rd('registry/toolSlugs.ts'), 'export const TOOL_SLUGS:');
const THEME_TOOLS = jsonBlock(rd('registry/themeTools.ts'), 'export const THEME_TOOLS:');
const universesSrc = rd('registry/universes.ts');
const UNIVERSES = (() => { const i = universesSrc.indexOf('= [', universesSrc.indexOf('export const UNIVERSES:')) + 2; return new Function(`return ${universesSrc.slice(i, universesSrc.indexOf('\n];', i) + 2)}`)(); })();
const destSrc = rd('registry/destinations.ts');
const DESTINATIONS = [...destSrc.match(/DESTINATIONS = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);

// constants.tsx: one entry per tool (id, titleKey, descKey, popular)
const tools = [];
for (const blk of rd('constants.tsx').split(/\r?\n  \{\r?\n/).slice(1)) {
  const id = blk.match(/^\s*id: '([^']+)'/)?.[1];
  if (!id) continue;
  tools.push({ id, titleKey: blk.match(/titleKey: '([^']+)'/)[1], descKey: blk.match(/descKey: '([^']+)'/)[1], popular: /popular: true/.test(blk) });
}

// locales: merge tools*.json (names, descriptions) and docs_*.json (documentation) per language
const merge = (a, b) => { for (const [k, v] of Object.entries(b)) a[k] = v && typeof v === 'object' && !Array.isArray(v) ? merge(a[k] ?? {}, v) : v; return a; };
const LOC = {}, DOCS = {}, TR = {};
for (const l of LANGS) {
  LOC[l] = {}; DOCS[l] = {};
  const dir = `public/locales/${l}`;
  for (const f of fs.readdirSync(path.join(SRC, dir))) {
    if (/^tools.*\.json$/.test(f)) merge(LOC[l], json(`${dir}/${f}`));
    if (/^docs_.*\.json$/.test(f)) merge(DOCS[l], json(`${dir}/${f}`));
  }
  TR[l] = json(`${dir}/translation.json`);
}
const get = (o, key) => key.split('.').reduce((x, k) => x?.[k], o);
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const themeOf = {};
for (const [th, ids] of Object.entries(THEME_TOOLS)) for (const id of ids) themeOf[id] = th;
const universeOfTheme = (th) => UNIVERSES.find((u) => u.themes.includes(th));
const themeName = (th, l = 'en') => TR[l].themes?.[th] ?? th;

const urlOf = (id, l) => {
  const slug = SLUGS[id]?.[l];
  if (!slug) return null;
  const u = `${BASE}${l === 'en' ? '' : '/' + l}/calculator/${slug}`;
  return sitemap.has(u) ? u : null;
};
const missingUrl = [];
for (const t of tools) {
  t.theme = themeOf[t.id]; t.universe = universeOfTheme(t.theme)?.id;
  t.names = {}; t.descriptions = {}; t.urls = {};
  for (const l of LANGS) {
    t.names[l] = clean(get(LOC[l], t.titleKey) ?? get(LOC.en, t.titleKey));
    t.descriptions[l] = clean(get(LOC[l], t.descKey) ?? get(LOC.en, t.descKey));
    t.urls[l] = urlOf(t.id, l);
    if (!t.urls[l]) missingUrl.push(`${t.id}/${l}`);
  }
}

// ---- catalog markdown
const catUrl = (id, l) => `${BASE}${l === 'en' ? '' : '/' + l}/category/${id}`;
const links = (t) => LANGS.filter((l) => t.urls[l]).map((l) => `[${l.toUpperCase()}](${t.urls[l]})`).join(' · ');
const slugOf = (t) => t.urls.en.split('/').pop();
const pageOf = (t) => `docs/tools/${t.universe}/${slugOf(t)}.md`;
const toolMd = (t) => `- **[${t.names.en}](../${pageOf(t)})**: ${t.descriptions.en}\n  ${links(t)}\n`;
const byId = new Map(tools.map((t) => [t.id, t]));
const sectionName = (sec) => TR.en.universe?.[`section_${sec}`] ?? sec;

const catalogIndex = [];
for (const u of UNIVERSES) {
  const uname = themeName(u.id);
  let md = `# ${uname}\n\nUniverse **${u.id}** of [Kristools](${BASE}). Page: ${LANGS.map((l) => `[${l.toUpperCase()}](${catUrl(u.id, l)})`).join(' · ')}\n\n`;
  let count = 0;
  const themes = u.sections ? [u.themes[0]] : u.themes;
  for (const th of themes) {
    const list = (THEME_TOOLS[th] ?? []).map((id) => byId.get(id)).filter(Boolean);
    count += list.length;
    if (!u.sections) md += `## ${themeName(th)} (${list.length} tools)\n\nTheme page: ${LANGS.map((l) => `[${l.toUpperCase()}](${catUrl(th, l)})`).join(' · ')}\n\n`;
    if (u.sections) {
      const seen = new Set();
      for (const [sec, ids] of Object.entries(u.sections)) {
        md += `## ${sectionName(sec)}\n\n${ids.map((id) => byId.get(id)).filter(Boolean).map(toolMd).join('')}\n`;
        ids.forEach((id) => seen.add(id));
      }
      const rest = list.filter((t) => !seen.has(t.id));
      if (rest.length) md += `## More\n\n${rest.map(toolMd).join('')}\n`;
    } else md += list.map(toolMd).join('') + '\n';
  }
  write(`catalog/${u.id}.md`, md);
  catalogIndex.push({ id: u.id, name: uname, themes: u.themes.map((th) => `${themeName(th)}`), count });
}
write('catalog/README.md', `# Catalog\n\nEvery Kristools tool, one file per universe. Each entry gives the tool name, a one-line description and its canonical URL in the 6 languages (English has no prefix).\n\nMachine-readable versions: [tools.json](tools.json) and [tools.csv](tools.csv).\n\n| Universe | Themes | Tools |\n|---|---|---|\n${catalogIndex.map((c) => `| [${c.name}](${c.id}.md) | ${c.themes.join(', ')} | ${c.count} |`).join('\n')}\n`);

write('catalog/tools.json', JSON.stringify(tools.map((t) => ({ id: t.id, theme: t.theme, universe: t.universe, names: t.names, descriptions: t.descriptions, urls: t.urls })), null, 1) + '\n');
const q = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
write('catalog/tools.csv', ['id,theme,universe,' + LANGS.map((l) => `name_${l}`).join(',') + ',' + LANGS.map((l) => `url_${l}`).join(','),
  ...tools.map((t) => [t.id, t.theme, t.universe, ...LANGS.map((l) => q(t.names[l])), ...LANGS.map((l) => q(t.urls[l]))].join(','))].join('\n') + '\n');

// ---- destinations
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const D = TR.en.destination;
let dmd = `# Travel destination pages\n\nKristools has ${DESTINATIONS.length} destination pages. Each page answers "when to go and how much will it cost" for one place, in the 6 site languages (English has no prefix; other languages use /fr/, /es/, /de/, /pt/, /it/).\n\nEach page offers:\n\n- **Weather on arrival**: the forecast for the next 9 days (${D.forecast_source.replace('{{time}}', 'time of the visit')}), then the usual weather of the month beyond that.\n- **Climate month by month**: high and low temperatures, rainfall and rainy days from official climate normals (source named on the page).\n- **Best time to go**: recommended months, and the busiest and most expensive months.\n- **Trip budget**: estimates per person per day for accommodation, lunch and dinner, local transport and sights, at three levels (budget, mid-range, comfort), editable by the visitor; sources of the estimates are listed on the page.\n- **Practical info**: local time, currency (with the ECB reference rate), plugs, power, emergency number, languages, driving side, airports.\n- **Top places** with prices and opening hours from official sources, and a printable PDF trip sheet.\n\n`;
const dest = [];
for (const id of DESTINATIONS) {
  const d = json(`public/data/destinations/${id}.json`);
  const urls = Object.fromEntries(LANGS.map((l) => [l, `${BASE}${l === 'en' ? '' : '/' + l}/destination/${id}`]));
  dest.push({ id, urls, name: d.name });
  const months = (a) => a.map((m) => MONTHS[m - 1]).join(', ');
  const src = (s) => `[${clean(s.name)}](${s.url})${s.read ? ` (read ${s.read})` : ''}`;
  dmd += `## [${d.name.en}](docs/destinations/${id}.md)\n\n- ${d.region.en}; currency ${d.currency}; timezone ${d.timezone}; plugs ${d.plugs.join(', ')}${d.voltage ? `; ${d.voltage} V` : ''}; emergency ${d.emergency ?? 'n/a'}\n- Best months: ${months(d.bestMonths)}. Busiest: ${months(d.peakMonths)}.\n- Places described with prices and hours: ${d.activities.length}\n- Pages: ${LANGS.map((l) => `[${l.toUpperCase()}](${urls[l]})`).join(' · ')}\n- Climate source: ${src(d.climate.source)}${d.climate.rainSource ? `; rain: ${src(d.climate.rainSource)}` : ''}\n`;
  if (d.budget.benchmark) dmd += `- Budget benchmark (${d.budget.benchmark.year}): ${d.budget.benchmark.amount} ${d.budget.currency} per person per night, ${src(d.budget.benchmark.source)}\n`;
  dmd += `- Budget sources:\n${d.budget.sources.map((s) => `  - ${src(s)}`).join('\n')}\n\n`;
}
dmd += `Source names are quoted as they appear on the pages (some in French).\n`;
write('destinations.md', dmd);

// ---- methodology: only what the tool pages themselves state (formula section and "Sources" paragraph of the documentation)
const text = (h) => h.replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, '[$2]($1)').replace(/<h3>(.*?)<\/h3>/g, '\n**$1**\n').replace(/<li>/g, '\n- ').replace(/<\/p>/g, '\n\n').replace(/<(strong|b)>(.*?)<\/\1>/g, '**$2**').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\n{3,}/g, '\n\n').trim();
// documentation of a tool is keyed by its locale key (tools.<key>.title)
const FAMILY_ORDER = ['salary', 'finance', 'business', 'real_estate', 'health', 'ecology', 'vehicles', 'agriculture', 'id-numbers', 'travel', 'school', 'office', 'kitchen', 'developers', 'creative', 'creators', 'gaming', 'games', 'parties', 'ramadan', 'astrology', 'stickers'];
const fam = {};
let withSources = 0;
for (const t of tools) {
  const key = t.titleKey.replace(/^tools\./, '').replace(/\.title$/, '');
  const det = DOCS.en.tools?.[key]?.content?.details;
  if (!det) continue;
  const paras = [...det.matchAll(/<p><strong>(Sources?[^<]*)<\/strong>(.*?)<\/p>/g)];
  if (!paras.length) continue;
  const sections = det.split('<h3>').slice(1).map((s) => s.split('</h3>')).filter(([h]) => /calculat|formula|method|how it|rule|rate|scale|bracket/i.test(h));
  const formula = sections.length ? text(`<h3>${sections[0][0]}</h3>${sections[0][1].replace(/<p><strong>Sources.*$/s, '')}`) : '';
  const src = paras.map((p) => text(`<strong>${p[1]}</strong>${p[2]}`)).join('\n\n');
  withSources++;
  (fam[t.theme] ??= []).push(`### [${t.names.en}](${t.urls.en})\n\n${formula ? formula + '\n\n' : ''}${src}\n`);
}
let mmd = `# Methodology and sources\n\nThis page collects, for the tools that state them, the calculation method and the official sources quoted on the tool's own documentation. Nothing here is added from outside: each block is the text published under the tool, copied from the English page. Tools whose documentation does not name a source are not listed. Results are indicative estimates and do not replace professional advice (see the site's [terms](${BASE}/terms)).\n\nThe site's [about page](${BASE}/about) states: each tool applies a published method (an official rate table, a statute, a technical standard or a formula recognised in its field); values that change every year (tax brackets, caps, rates) are dated in the documentation.\n\n${withSources} tools are documented below, grouped by family.\n\n`;
for (const th of FAMILY_ORDER.concat(Object.keys(fam).filter((x) => !FAMILY_ORDER.includes(x)))) {
  if (!fam[th]) continue;
  mmd += `## ${themeName(th)} (${fam[th].length} tools)\n\n${fam[th].join('\n')}\n`;
}
write('methodology.md', mmd);

// ---- one page per tool (docs/tools/<universe>/<english-slug>.md) and per destination (docs/destinations/<id>.md)
// Usage text = only what the site's own texts say: description, intro, numbered steps (<ol>) of the documentation if any,
// the first worked example and the first FAQ answers. The screenshot is embedded when capture.mjs has produced it.
const section = (det, re) => { const p = det.split('<h3>').slice(1).map((x) => x.split('</h3>')).find(([h]) => re.test(h)); return p ? text(`<h3>${p[0]}</h3>${p[1].replace(/<p><strong>Sources.*$/s, '')}`) : ''; };
const imgIf = (rel, alt) => (fs.existsSync(path.join(OUT, rel)) ? `![${alt}](${path.basename(rel)})\n\n` : '');
const otherNames = (t) => LANGS.filter((l) => l !== 'en').map((l) => `${LANG_NAME[l]}: ${t.names[l]}`).join('  \n');
let pages = 0;
for (const t of tools) {
  const key = t.titleKey.replace(/^tools\./, '').replace(/\.title$/, '');
  const doc = DOCS.en.tools?.[key], det = doc?.content?.details ?? '', intro = clean(doc?.content?.intro);
  const ol = det.match(/<ol>(.*?)<\/ol>/s);
  const steps = ol ? [...ol[1].matchAll(/<li>(.*?)<\/li>/gs)].map((m, i) => `${i + 1}. ${text(m[1])}`) : [
    `1. Open the tool: [${t.names.en}](${t.urls.en}). It runs in your browser, no account needed.`,
    '2. Fill in the fields shown on the first screen (see the screenshot above).',
    '3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.'];
  const example = section(det, /example/i);
  const faqs = (doc?.faqs ?? []).slice(0, 3);
  const md = `# ${t.names.en}\n\n${imgIf(`docs/tools/${t.universe}/${slugOf(t)}.webp`, `${t.names.en} on kristools.com, first screen`)}` +
    `**Names in other languages**  \n${otherNames(t)}\n\n## What it does\n\n${t.descriptions.en}${intro && intro !== t.descriptions.en ? `\n\n${intro}` : ''}\n\n## How to use it\n\n${steps.join('\n')}\n` +
    (example ? `\n## Example\n\n${example.replace(/^\*\*[^\n]*\*\*\n?/, '').trim()}\n` : '') +
    (faqs.length ? `\n## Common questions\n\n${faqs.map((f) => `**${clean(f.question)}**  \n${clean(f.answer)}`).join('\n\n')}\n` : '') +
    `\n## Links\n\nUniverse: [${themeName(t.universe)}](${catUrl(t.universe, 'en')}) · Theme: [${themeName(t.theme)}](${catUrl(t.theme, 'en')})\n\n${LANGS.filter((l) => t.urls[l]).map((l) => `- ${LANG_NAME[l]}: ${t.urls[l]}`).join('\n')}\n\n[Back to the catalog](../../../catalog/${t.universe}.md)\n`;
  write(pageOf(t), md); pages++;
}
for (const d of dest) {
  const dj = json(`public/data/destinations/${d.id}.json`);
  const md = `# ${d.name.en}: best time to visit, weather and budget\n\n${imgIf(`docs/destinations/${d.id}.webp`, `${d.name.en} destination page on kristools.com, first screen`)}${dj.region.en}.\n\n**Names in other languages**  \n${LANGS.filter((l) => l !== 'en').map((l) => `${LANG_NAME[l]}: ${d.name[l]}`).join('  \n')}\n\n## What the page offers\n\n${D.lead}\n\n## How to use it\n\n1. Open [the page](${d.urls.en}).\n2. In "${D.trip_title}", set the ${D.arrival.toLowerCase()}, the number of ${D.nights.toLowerCase()}, the ${D.persons.toLowerCase()} and the ${D.travellers.toLowerCase()}.\n3. Read the weather on arrival, the climate month by month, the best time to go and the trip budget; replace any estimate by your own price.\n4. Check the practical info (local time, currency, plugs, power, emergency number, languages, driving side, airports) and open the printable trip sheet.\n\n## Links\n\n${LANGS.map((l) => `- ${LANG_NAME[l]}: ${d.urls[l]}`).join('\n')}\n\nSources and details: [destinations.md](../../destinations.md)\n`;
  write(`docs/destinations/${d.id}.md`, md);
}
console.log(`pages: ${pages} tools, ${dest.length} destinations`);

// ---- llms.txt
const pop = tools.filter((t) => t.popular && t.urls.en).slice(0, 30);
write('llms.txt', `# Kristools\n\n> Kristools (${BASE}) is a free collection of ${tools.length} online calculators, simulators, converters, generators and printables. No account, calculations run in the browser, available in 6 languages: English, French, Spanish, German, Portuguese, Italian.\n\n## Site\n\n- [Home](${BASE}): all universes and themes\n- [About](${BASE}/about): who publishes the site, how calculations are built and sourced\n- [Privacy policy](${BASE}/privacy)\n- [Cookies](${BASE}/cookies)\n- [Contact](${BASE}/contact)\n- [Sitemap](${BASE}/sitemap.xml)\n\n## Universes\n\n${UNIVERSES.map((u) => `- [${themeName(u.id)}](${catUrl(u.id, 'en')}): ${catalogIndex.find((c) => c.id === u.id).count} tools; [catalog](catalog/${u.id}.md)`).join('\n')}\n\n## Documentation in this repository\n\n- [README](README.md)\n- [Catalog of all tools](catalog/README.md): [tools.json](catalog/tools.json), [tools.csv](catalog/tools.csv)\n- [Travel destinations](destinations.md)\n- [Methodology and sources](methodology.md)\n\n## Popular tools\n\n${pop.map((t) => `- [${t.names.en}](${t.urls.en}): ${t.descriptions.en}`).join('\n')}\n\n## Travel\n\n${dest.map((d) => `- [${d.name.en}](${d.urls.en})`).join('\n')}\n`);

console.log(JSON.stringify({ tools: tools.length, universes: UNIVERSES.length, destinations: dest.length, methodologyTools: withSources, missingUrl: missingUrl.length, missingUrlSample: missingUrl.slice(0, 15), noTheme: tools.filter((t) => !t.theme).length, noName: tools.filter((t) => !t.names.en).length }));
