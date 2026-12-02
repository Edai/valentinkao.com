// Builds the one-page services sheet (HTML + PDF) from the same data as the
// /services page.
//   bun scripts/build-services-sheet.ts [outDir]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { absoluteUrl, person } from '../app/profile';
import { recentResult, services, servicesPage, terms } from '../app/services';

const outDir = resolve(
  process.argv[2] ?? join(process.env.HOME ?? '.', 'Projects/mirio-launch-readiness'),
);
mkdirSync(outDir, { recursive: true });

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Services · Mirio Technologies</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  :root {
    --ink: #102237; --paper: #e9eef4; --signal: #1f5c93;
    --muted: #4a5a6c; --line: #c9d3de;
    --sans: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif;
    --mono: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  @page { size: A4; margin: 12mm 15mm; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; font-family: var(--sans); color: var(--ink); font-size: 9.5pt; line-height: 1.38; }
  .masthead { display: flex; justify-content: space-between; border-bottom: 1.5pt solid var(--ink); padding-bottom: 6pt; margin-bottom: 14pt; font-family: var(--mono); font-size: 7.5pt; letter-spacing: .12em; text-transform: uppercase; }
  .masthead b { font-weight: 500; }
  .label { font-family: var(--mono); font-size: 7.5pt; letter-spacing: .14em; text-transform: uppercase; color: var(--signal); margin: 0 0 6pt; }
  h1 { font-size: 26pt; line-height: 1; letter-spacing: -.02em; margin: 0 0 10pt; font-weight: 700; }
  .lede { font-size: 11pt; max-width: 160mm; margin: 0 0 12pt; }
  .services { display: grid; grid-template-columns: 1fr 1fr; gap: 9pt 10mm; margin-bottom: 12pt; }
  .svc { border-top: 1pt solid var(--ink); padding-top: 6pt; }
  .svc h2 { font-size: 12pt; margin: 0 0 3pt; font-weight: 700; }
  .svc p { margin: 0 0 3pt; }
  .svc .proof { color: var(--muted); font-size: 9pt; }
  .band { background: var(--paper); padding: 11pt 13pt 8pt; }
  .band h2 { font-size: 12pt; margin: 0 0 4pt; }
  .band p { margin: 0 0 6pt; }
  table { width: 100%; border-collapse: collapse; font-size: 9.5pt; margin: 2pt 0 8pt; }
  th { text-align: left; font-family: var(--mono); font-size: 7.5pt; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); font-weight: 400; border-bottom: 1pt solid var(--ink); padding: 0 6pt 3pt 0; }
  td { border-bottom: .6pt solid var(--line); padding: 3pt 6pt 4pt 0; }
  td.before { color: var(--muted); }
  td.after { font-weight: 700; }
  footer { margin-top: 12pt; border-top: 1.5pt solid var(--ink); padding-top: 8pt; display: flex; justify-content: space-between; font-size: 9.5pt; }
  footer .mono { font-family: var(--mono); font-size: 8pt; color: var(--muted); text-align: right; }
</style>
</head>
<body>
  <div class="masthead"><b>Mirio Technologies</b><span>Hong Kong · Europe and Asia</span></div>
  <p class="label">What we do</p>
  <h1>${esc(servicesPage.title)}</h1>
  <p class="lede">${esc(servicesPage.lede)}</p>

  <div class="services">
    ${services.map((s) => `<div class="svc"><h2>${esc(s.name)}</h2><p>${esc(s.summary)}</p><p class="proof">${esc(s.proof)}</p></div>`).join('')}
    <div class="svc"><h2>Working together</h2><p>${esc(terms)}</p><p class="proof">${esc(person.bookingUrl.replace('https://', ''))}</p></div>
  </div>

  <div class="band">
    <p class="label">Proof</p>
    <h2>${esc(recentResult.title)}</h2>
    <p>${esc(recentResult.intro)}</p>
    <table>
      <thead><tr><th></th><th>Before</th><th>After</th></tr></thead>
      <tbody>${recentResult.results.map((r) => `<tr><td>${esc(r.metric)}</td><td class="before">${esc(r.before)}</td><td class="after">${esc(r.after)}</td></tr>`).join('')}</tbody>
    </table>
    <p>${esc(recentResult.security)}</p>
  </div>

  <footer>
    <div><b>${esc(person.name)}</b>, ${esc(person.headline)}<br>Founder, Mirio Technologies</div>
    <div class="mono">${esc(person.email)}<br>${esc(absoluteUrl(servicesPage.path).replace('https://', ''))}</div>
  </footer>
</body>
</html>
`;

const htmlPath = join(outDir, 'Services - Mirio Technologies.html');
const pdfPath = join(outDir, 'Services - Mirio Technologies.pdf');
writeFileSync(htmlPath, html);

// Google Chrome if installed, otherwise the newest Playwright Chromium.
function findChrome(): string {
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (existsSync(chrome)) return chrome;
  const cache = join(process.env.HOME ?? '', 'Library/Caches/ms-playwright');
  const builds = existsSync(cache)
    ? readdirSync(cache).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse()
    : [];
  for (const b of builds) {
    const bin = join(cache, b, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');
    if (existsSync(bin)) return bin;
  }
  throw new Error('No Chrome or Playwright Chromium found; install one to print the PDF.');
}

execFileSync(findChrome(), [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--virtual-time-budget=8000',
  `--print-to-pdf=${pdfPath}`,
  `file://${htmlPath}`,
]);

console.log(htmlPath);
console.log(pdfPath);
