/**
 * Wires all 80 pSEO pages into:
 *   - state-guide.html (dynamic card links + static 50-state crawlable directory)
 *   - city-guide.html (15 metro buttons + static 15-metro crawlable directory + clean footer links)
 *   - calculator-vehicle-rate.html (15-vehicle crawlable rate grid)
 *   - calculator-auto.html & calculator-home.html (top-state links)
 *   - sitemap.xml (adds all 80 pSEO URLs cleanly)
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'pseo-manifest.json'), 'utf8'));

// 1. Update state-guide.html
let stateGuide = fs.readFileSync(path.join(ROOT, 'state-guide.html'), 'utf8');

// Add direct link button inside JS card template
const oldCardBtn = `<button class="btn btn-primary btn-sm btn-block open-quote-modal" data-state="\${s.code}">
                Get \${s.code} Quotes
              </button>`;
const newCardBtn = `<a href="/state-\${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}-insurance" class="btn btn-outline btn-sm" style="flex:1; text-align:center; text-decoration:none;">
                \${s.code} Full Guide
              </a>
              <button class="btn btn-primary btn-sm open-quote-modal" style="flex:1;" data-state="\${s.code}">
                Get \${s.code} Quotes
              </button>`;

if (stateGuide.includes(oldCardBtn)) {
  stateGuide = stateGuide.replace(oldCardBtn, newCardBtn);
}

// Add static crawlable 50-State Directory if not already present
if (!stateGuide.includes('id="static-50-state-directory"')) {
  const stateDirectoryHtml = `
    <!-- Static Crawlable 50-State Directory (pSEO Crawl Hub) -->
    <section id="static-50-state-directory" style="margin-top: 3rem; padding: 1.75rem; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md);">
      <h2 style="font-size: 1.35rem; margin: 0 0 0.5rem 0;">Complete 50-State Insurance Rates &amp; Laws Directory (2026)</h2>
      <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1.25rem;">
        Select any US state below to view verified Department of Insurance (DOI) liability minimums, tort rules, average auto and home rates, and top local carriers:
      </p>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(195px, 1fr)); gap: 0.65rem; font-size: 0.88rem;">
        ${manifest.states.map(s => `<a href="/${s.slug}" style="display: flex; justify-content: space-between; align-items: center; padding: 0.55rem 0.75rem; border: 1px solid var(--color-border); border-radius: 6px; text-decoration: none; color: var(--color-text-main); background: var(--color-bg);"><span><strong>${s.name}</strong> (${s.code})</span><span style="color: var(--color-primary); font-weight: 700;">$${s.avgAuto}</span></a>`).join('\n        ')}
      </div>
    </section>`;

  stateGuide = stateGuide.replace(
    '    <!-- AdSense Leaderboard Slot -->',
    `${stateDirectoryHtml}\n\n    <!-- AdSense Leaderboard Slot -->`
  );
}
fs.writeFileSync(path.join(ROOT, 'state-guide.html'), stateGuide, 'utf8');
console.log('✅ Updated state-guide.html with 50 static state pSEO links.');

// 2. Update city-guide.html
let cityGuide = fs.readFileSync(path.join(ROOT, 'city-guide.html'), 'utf8');

const cityEmojiMap = {
  'los-angeles': '🌴', 'miami': '☀️', 'houston': '🤠', 'new-york': '🗽', 'chicago': '🏙️',
  'dallas': '⭐', 'phoenix': '🌵', 'atlanta': '🍑', 'philadelphia': '🔔', 'seattle': '🌲',
  'denver': '🏔️', 'boston': '⚓', 'detroit': '🚘', 'charlotte': '🏦', 'austin': '🎸'
};

const newCityButtons = manifest.cities.map((c, idx) =>
  `        <button class="carrier-filter-btn${idx === 0 ? ' active' : ''}" data-city-id="${c.id}" style="padding: 0.32rem 0.75rem; font-size: 0.82rem;">${cityEmojiMap[c.id] || '📍'} ${c.name}, ${c.stateCode}</button>`
).join('\n');

cityGuide = cityGuide.replace(
  /<div class="filter-bar" id="city-selector-bar"[\s\S]*?<\/div>/,
  `<div class="filter-bar" id="city-selector-bar" style="justify-content: center; gap: 0.45rem; flex-wrap: wrap; margin-bottom: 0.5rem;">\n${newCityButtons}\n      </div>`
);

if (!cityGuide.includes('id="static-metro-directory"')) {
  const metroDirHtml = `
      <!-- Static Crawlable 15-Metro Directory (pSEO Crawl Hub) -->
      <div id="static-metro-directory" style="margin-top: 3rem; padding: 1.75rem; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md);">
        <h3 style="font-size: 1.3rem; margin: 0 0 0.5rem 0;">All 15 US Metropolitan Insurance Guides (2026)</h3>
        <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1.15rem;">
          Open any dedicated metro guide for full statutory liability rules, local weather exclusions, and carrier rankings:
        </p>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 0.75rem;">
          ${manifest.cities.map(c => `<a href="/${c.slug}" style="display: block; padding: 0.75rem 0.9rem; border: 1px solid var(--color-border); border-radius: 8px; text-decoration: none; color: var(--color-text-main); background: var(--color-bg);"><strong style="color: var(--color-primary);">${c.name}, ${c.stateCode}</strong><div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 0.2rem;">Auto: ${c.avgAuto}/yr &bull; Home: ${c.avgHome}/yr</div></a>`).join('\n          ')}
        </div>
      </div>`;

  cityGuide = cityGuide.replace(
    '    </div>\n  </section>\n\n  <!-- Quote Modal Component -->',
    `${metroDirHtml}\n    </div>\n  </section>\n\n  <!-- Quote Modal Component -->`
  );
}

// Replace legacy fragment links in city-guide footer & history.replaceState
cityGuide = cityGuide
  .replace('href="/city-guide#los-angeles"', 'href="/city-los-angeles-insurance"')
  .replace('href="/city-guide#miami"', 'href="/city-miami-insurance"')
  .replace('href="/city-guide#houston"', 'href="/city-houston-insurance"')
  .replace('href="/city-guide#new-york"', 'href="/city-new-york-insurance"')
  .replace('href="/city-guide#chicago"', 'href="/city-chicago-insurance"')
  .replace('href="/state-guide#CA"', 'href="/state-california-insurance"')
  .replace('href="/state-guide#FL"', 'href="/state-florida-insurance"')
  .replace('href="/state-guide#TX"', 'href="/state-texas-insurance"')
  .replace('href="/state-guide#NY"', 'href="/state-new-york-insurance"')
  .replace('href="/state-guide#OH"', 'href="/state-ohio-insurance"')
  .replace("history.replaceState(null, '', `city-guide.html?city=${city.id}`);", "history.replaceState(null, '', `/city-guide#${city.id}`);");

fs.writeFileSync(path.join(ROOT, 'city-guide.html'), cityGuide, 'utf8');
console.log('✅ Updated city-guide.html with 15 metro buttons & static directory.');

// 3. Update calculator-vehicle-rate.html with static 15-vehicle pSEO grid
let vehCalc = fs.readFileSync(path.join(ROOT, 'calculator-vehicle-rate.html'), 'utf8');
if (!vehCalc.includes('id="vehicle-pseo-grid"')) {
  const vehGridHtml = `
        <div id="vehicle-pseo-grid" style="margin-top: 2.25rem; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 1.5rem;">
          <h3 style="font-size: 1.25rem; font-weight: 700; margin: 0 0 0.5rem 0;">2026 Auto Insurance Cost by Popular Car Model</h3>
          <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1.15rem;">
            Inspect average monthly and annual insurance costs, IIHS safety tiers, and cheapest carriers for America's top 15 vehicles:
          </p>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 0.75rem;">
            ${manifest.vehicles.map(v => `<a href="/${v.slug}" style="display: block; padding: 0.75rem 0.95rem; border: 1px solid var(--color-border); border-radius: 8px; text-decoration: none; color: var(--color-text-main); background: var(--color-bg);"><strong style="color: var(--color-primary);">${v.name}</strong><div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: 0.2rem;">$${v.avgAnnual.toLocaleString()}/yr ($${v.monthly}/mo) &rarr;</div></a>`).join('\n            ')}
          </div>
        </div>`;

  vehCalc = vehCalc.replace(
    '      </div>\n    </div>\n  \n      </div>\n      <!-- Right Column: Top Related Guides & Tools Sidebar -->',
    `      </div>\n${vehGridHtml}\n    </div>\n  \n      </div>\n      <!-- Right Column: Top Related Guides & Tools Sidebar -->`
  );
  fs.writeFileSync(path.join(ROOT, 'calculator-vehicle-rate.html'), vehCalc, 'utf8');
  console.log('✅ Updated calculator-vehicle-rate.html with 15 vehicle pSEO links.');
}

// 4. Add Top State pSEO quick links to calculator-auto.html & calculator-home.html
const topStatePills = [
  { slug: 'state-california-insurance', label: 'California Rates' },
  { slug: 'state-texas-insurance', label: 'Texas Rates' },
  { slug: 'state-florida-insurance', label: 'Florida Rates' },
  { slug: 'state-new-york-insurance', label: 'New York Rates' },
  { slug: 'state-illinois-insurance', label: 'Illinois Rates' },
  { slug: 'state-ohio-insurance', label: 'Ohio Rates' },
  { slug: 'state-pennsylvania-insurance', label: 'Pennsylvania Rates' },
  { slug: 'state-georgia-insurance', label: 'Georgia Rates' }
];

for (const calcFile of ['calculator-auto.html', 'calculator-home.html']) {
  let content = fs.readFileSync(path.join(ROOT, calcFile), 'utf8');
  if (!content.includes('id="calc-top-states-bar"')) {
    const stateBar = `
      <div id="calc-top-states-bar" style="margin-top: 2rem; padding: 1.25rem 1.5rem; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md);">
        <h3 style="font-size: 1.15rem; margin: 0 0 0.65rem 0;">Compare 2026 Rates by State</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${topStatePills.map(p => `<a href="/${p.slug}" class="btn btn-outline btn-sm">${p.label}</a>`).join('\n          ')}
          <a href="/state-guide" class="btn btn-primary btn-sm">All 50 States &rarr;</a>
        </div>
      </div>`;
    content = content.replace(
      '      <!-- Other Calculators Quick Links -->',
      `${stateBar}\n\n      <!-- Other Calculators Quick Links -->`
    );
    fs.writeFileSync(path.join(ROOT, calcFile), content, 'utf8');
    console.log(`✅ Updated ${calcFile} with Top State pSEO links.`);
  }
}

// 5. Update sitemap.xml with all 80 new pSEO URLs and fresh lastmod
let sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const today = '2026-11-28';

// Refresh lastmod on updated high-priority pages
const refreshedPages = [
  '/',
  '/state-guide',
  '/city-guide',
  '/calculator-auto',
  '/calculator-home',
  '/calculator-life',
  '/calculator-vehicle-rate',
  '/calculator-deductible',
  '/carrier-geico-insurance-review',
  '/carrier-state-farm-insurance-review',
  '/carrier-usaa-insurance-review',
  '/carrier-aaa-auto-club-insurance-review',
  '/carrier-aaa-vs-state-farm',
  '/guide-cheap-car-insurance-for-teens',
  '/guide-sr22-insurance-filing-costs',
  '/guide-classic-collector-car-agreed-value-insurance',
  '/guide-personal-umbrella-insurance-guide',
  '/insurance-terms'
];

for (const pagePath of refreshedPages) {
  const fullUrl = `https://policyguideusa.com${pagePath}`;
  const regex = new RegExp(`(<loc>${fullUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>\\s*<lastmod>)[^<]+(</lastmod>)`, 'g');
  sitemap = sitemap.replace(regex, `$1${today}$2`);
}

let addedCount = 0;
let additions = '\n  <!-- Programmatic SEO (pSEO) 50-State, 15-Metro & 15-Vehicle Pages -->\n';

const allPseoItems = [
  ...manifest.states.map(s => ({ url: `https://policyguideusa.com/${s.slug}`, priority: '0.85' })),
  ...manifest.cities.map(c => ({ url: `https://policyguideusa.com/${c.slug}`, priority: '0.85' })),
  ...manifest.vehicles.map(v => ({ url: `https://policyguideusa.com/${v.slug}`, priority: '0.80' }))
];

for (const item of allPseoItems) {
  if (!sitemap.includes(`<loc>${item.url}</loc>`)) {
    additions += `  <url>\n    <loc>${item.url}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${item.priority}</priority>\n  </url>\n`;
    addedCount++;
  }
}

if (addedCount > 0) {
  sitemap = sitemap.replace('</urlset>', `${additions}</urlset>`);
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');
}
console.log(`✅ Updated sitemap.xml (+${addedCount} pSEO URLs, refreshed core lastmod dates).`);
