// Screenshots of every tool page and destination page (English, desktop 1280x800, light theme, WebP) from a built copy of the site.
// Usage: node scripts/capture.mjs --dist <built-site-dir> --profile <fixed-chrome-profile-dir> [--chrome <chrome.exe>] [--only id,id] [--skip-existing] [--port 4351]
// Needs: catalog/tools.json (run build-catalog.mjs first). Nothing external is loaded (every host but 127.0.0.1 is unresolvable).
// Output: docs/tools/<universe>/<english-slug>.webp, docs/destinations/<id>.webp, scripts/capture-report.json
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : (process.argv[i + 1] ?? true); };
const DIST = path.resolve(arg('dist', '')), PROFILE = path.resolve(arg('profile', ''));
if (!arg('dist') || !arg('profile')) { console.error('usage: node scripts/capture.mjs --dist <dir> --profile <dir>'); process.exit(1); }
const CHROME = arg('chrome', process.env.CHROME_PATH);
if (!CHROME) { console.error('give --chrome <path to chrome executable> or set CHROME_PATH'); process.exit(1); }
const PORT = Number(arg('port', 4351)), CDP = PORT + 1, ORIGIN = `http://127.0.0.1:${PORT}`;
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const only = arg('only') ? String(arg('only')).split(',') : null, skip = !!arg('skip-existing', false);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.txt': 'text/plain; charset=utf-8', '.webm': 'video/webm', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };

const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, ORIGIN).pathname);
  let f = path.join(DIST, path.normalize(p));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(DIST) || !fs.existsSync(f)) { res.writeHead(404, { 'content-type': TYPES['.html'] }); return res.end(/\.\w+$/.test(p) ? '' : fs.readFileSync(path.join(DIST, 'index.html'))); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
  res.end(fs.readFileSync(f));
}).listen(PORT, '127.0.0.1');

fs.mkdirSync(PROFILE, { recursive: true });
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${CDP}`, `--user-data-dir=${PROFILE}`, '--no-first-run', '--hide-scrollbars', '--mute-audio',
  '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', 'about:blank'], { stdio: 'ignore' });
let target;
for (let i = 0; i < 120 && !target; i++) { await sleep(500); try { target = (await (await fetch(`http://127.0.0.1:${CDP}/json`)).json()).find((t) => t.type === 'page'); } catch { /* not up */ } }
const stop = async (code) => {
  try { await cmd('Browser.close'); } catch { /* already closed */ }
  await sleep(2000);
  spawnSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' });
  await sleep(1500);
  try { fs.rmSync(PROFILE, { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 }); } catch { console.log('profile left: ' + PROFILE); }
  server.close(); process.exit(code);
};
let n = 0; const waits = new Map(); let ws;
const cmd = (method, params = {}) => new Promise((r, rej) => { const id = ++n; const t = setTimeout(() => { waits.delete(id); rej(new Error(method + " timed out")); }, 15000); waits.set(id, (m) => { clearTimeout(t); r(m); }); ws.send(JSON.stringify({ id, method, params })); });
if (!target) { console.error('Chrome does not answer'); await stop(2); }
ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id) { waits.get(m.id)?.(m); waits.delete(m.id); } });
const ev = async (expression) => (await cmd('Runtime.evaluate', { expression, returnByValue: true })).result?.result?.value;
for (const d of ['Page', 'Runtime', 'Network']) await cmd(`${d}.enable`);
await cmd('Network.setBypassServiceWorker', { bypass: true });
await cmd('Network.setCacheDisabled', { cacheDisabled: true });
await cmd('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
// no cookie banner, no ad box, no install prompt; light theme; consent already given in storage is not needed because the banner is hidden
const CSS = '[data-cookie-banner],.fc-consent-root,[data-adblock-notice],[data-pwa-prompt],aside[data-ad-placement],ins.adsbygoogle,[data-ad-preview],.kt-ad-box,[class*="adsbygoogle"]{display:none!important}';
await cmd('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('theme','light')}catch(e){};new MutationObserver(()=>{document.documentElement.classList.remove('dark');if(!document.getElementById('kt-capture-css')&&document.head){const s=document.createElement('style');s.id='kt-capture-css';s.textContent=${JSON.stringify(CSS)};document.head.appendChild(s)}}).observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});` });

const jobs = [];
const tools = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog/tools.json'), 'utf8'));
for (const t of tools) jobs.push({ id: t.id, url: new URL(t.urls.en).pathname, out: `docs/tools/${t.universe}/${new URL(t.urls.en).pathname.split('/').pop()}.webp` });
for (const f of fs.readdirSync(path.join(ROOT, 'docs/destinations')).filter((x) => x.endsWith('.md'))) jobs.push({ id: 'destination:' + f.slice(0, -3), url: `/destination/${f.slice(0, -3)}`, out: `docs/destinations/${f.slice(0, -3)}.webp` });

const report = [];
let k = 0;
for (const j of jobs.filter((j) => !only || only.includes(j.id))) {
  const out = path.join(ROOT, j.out);
  if (skip && fs.existsSync(out)) continue;
  if (k++ % 25 === 0) { const s = fs.statfsSync(ROOT.slice(0, 3)); const free = Number(s.bavail) * Number(s.bsize); if (free < 1.5e9) { console.error('free space under 1.5 GB: stop'); await stop(3); } }
  let note = '';
  try {
    await cmd('Page.navigate', { url: 'about:blank' });
    await cmd('Page.navigate', { url: ORIGIN + j.url });
    let ok = false;
    for (let i = 0; i < 200 && !ok; i++) { await sleep(100); try { ok = await ev(`!document.getElementById('boot-loader')&&!document.getElementById('prerendered-content')&&!!document.querySelector('#root h1')`); } catch { /* navigating */ } }
    if (!ok) note = 'not mounted after 20 s';
    await sleep(800);
    const info = await ev(`({t:document.body.innerText.length,h1:document.querySelector('h1')?.innerText||'',sk:document.querySelectorAll('[class*=skeleton],[class*=animate-pulse]').length,nf:/not found|introuvable/i.test(document.querySelector('h1')?.innerText||'')})`);
    const shot = await cmd('Page.captureScreenshot', { format: 'webp', quality: 70 });
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
    if (info?.sk) note += ` skeleton:${info.sk}`;
    if (info?.nf || !info?.h1) note += ' no title';
    report.push({ id: j.id, out: j.out, bytes: fs.statSync(out).size, h1: info?.h1, note: note.trim() });
  } catch (e) { report.push({ id: j.id, out: j.out, note: 'error: ' + e.message }); }
  if (k % 25 === 0) console.log(`${k}/${jobs.length}`);
}
fs.writeFileSync(path.join(ROOT, 'scripts/capture-report.json'), JSON.stringify(report, null, 1) + '\n');
console.log(`${report.length} captured, ${report.filter((r) => r.note).length} with a note`);
await stop(0);
