/**
 * Generates all 16 Property & Casualty Learning Academy pages (4 Pillars + 12 Sub-Lines)
 * from scripts/lib/pc-academy-data-a.js and pc-academy-data-b.js.
 */

const fs = require('fs');
const path = require('path');
const { renderAcademyPage } = require('./lib/pc-academy-template');
const dataA = require('./lib/pc-academy-data-a');
const dataB = require('./lib/pc-academy-data-b');

const ROOT = path.join(__dirname, '..');
const pages = [...dataA, ...dataB];

let errors = [];
for (const p of pages) {
  const html = renderAcademyPage(p);
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const tLen = titleMatch ? titleMatch[1].length : 0;
  const dLen = descMatch ? descMatch[1].length : 0;

  if (tLen < 35 || tLen > 60) {
    errors.push(`${p.slug}: title length ${tLen} (${titleMatch[1]})`);
  }
  if (dLen < 110 || dLen > 160) {
    errors.push(`${p.slug}: desc length ${dLen} (${descMatch[1]})`);
  }

  fs.writeFileSync(path.join(ROOT, `${p.slug}.html`), html, 'utf8');
  console.log(`Generated ${p.slug}.html (title=${tLen}, desc=${dLen})`);
}

if (errors.length) {
  console.error('\nSEO Length Warnings:\n' + errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`\nSuccessfully generated ${pages.length} P&C Academy pages with clean SEO bounds.`);
}
