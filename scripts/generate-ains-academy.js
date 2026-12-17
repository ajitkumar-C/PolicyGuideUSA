/**
 * Generates all 24 AINS Certification Academy pages (AINS 101, AINS 102, AINS 103, Ethics 311 & Practice Quizzes).
 */

const fs = require('fs');
const path = require('path');
const { renderAinsPage } = require('./lib/ains-template');
const data101 = require('./lib/ains-data-101');
const data102 = require('./lib/ains-data-102');
const data103 = require('./lib/ains-data-103-and-ethics');

const ROOT = path.join(__dirname, '..');
const pages = [...data101, ...data102, ...data103];

let errors = [];
for (const p of pages) {
  const html = renderAinsPage(p);
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const tLen = titleMatch ? titleMatch[1].length : 0;
  const dLen = descMatch ? descMatch[1].length : 0;

  if (tLen < 35 || tLen > 60) errors.push(`${p.slug}: title length ${tLen} (${titleMatch[1]})`);
  if (dLen < 110 || dLen > 160) errors.push(`${p.slug}: desc length ${dLen} (${descMatch[1]})`);

  fs.writeFileSync(path.join(ROOT, `${p.slug}.html`), html, 'utf8');
  console.log(`Generated ${p.slug}.html (title=${tLen}, desc=${dLen})`);
}

if (errors.length) {
  console.error('\nSEO Length Errors:\n' + errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`\nSuccessfully generated all ${pages.length} AINS Academy pages cleanly.`);
}
