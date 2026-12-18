/**
 * Shared HTML template renderer for the 24-page AINS Certification Academy.
 * Clean static Light-Mode UI with Left Sticky Sidebar, lightweight SVG diagrams,
 * Policy Wording Cards, Role Takeaways, Interactive Practice Quiz Engine & Prev/Next Links.
 */

const { getLessonNeighbors, renderSidebarHtml, SIDEBAR_SCRIPT } = require('./ains-nav');
const QUIZZES = require('./ains-quizzes');

function escapeHtml(str) {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInline(str) {
  return String(str)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function renderDeepSections(sections) {
  if (!sections || !sections.length) return '';
  return `
  <section style="margin-bottom: 2.25rem;">
    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.85rem;">Comprehensive Study Guide &amp; Core Concepts</h2>
    ${sections.map(sec => `
    <div class="deep-chapter-card">
      <h3>${formatInline(sec.heading)}</h3>
      ${sec.paragraphs.map(p => `<p>${formatInline(p)}</p>`).join('')}
      ${sec.bullets && sec.bullets.length ? `<ul>${sec.bullets.map(b => `<li>${formatInline(b)}</li>`).join('')}</ul>` : ''}
    </div>`).join('')}
  </section>`;
}

function renderWorkedExamples(examples) {
  if (!examples || !examples.length) return '';
  return `
  <section style="margin-bottom: 2.25rem;">
    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.35rem;">Practical Worked Examples &amp; Calculations</h2>
    <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 1rem;">Step-by-step claim and underwriting numbers showing exactly how rules operate in practice.</p>
    <div class="worked-grid">
      ${examples.map(ex => `
      <div class="worked-case-card">
        <span class="badge badge-primary" style="margin-bottom:0.45rem;">${ex.tag || 'Worked Case'}</span>
        <h3 style="font-size:1.05rem; font-weight:800; margin:0 0 0.45rem;">${formatInline(ex.title)}</h3>
        <p style="font-size:0.87rem; color:var(--color-text-muted); line-height:1.6; margin:0 0 0.6rem;"><strong>Facts:</strong> ${formatInline(ex.facts)}</p>
        <p style="font-size:0.87rem; color:var(--color-text-main); line-height:1.6; margin:0;"><strong>Resolution:</strong> ${formatInline(ex.resolution)}</p>
      </div>`).join('')}
    </div>
  </section>`;
}

function renderExamTraps(traps) {
  if (!traps || !traps.length) return '';
  return `
  <section class="exam-traps-box">
    <h2 style="font-size: 1.25rem; font-weight: 800; color: #B45309; margin: 0 0 0.65rem;">High-Yield AINS Exam Traps &amp; Memory Checklist</h2>
    <ul style="padding-left: 1.25rem; margin: 0; font-size: 0.9rem; line-height: 1.65; color: var(--color-text-main);">
      ${traps.map(t => `<li style="margin-bottom:0.35rem;">${formatInline(t)}</li>`).join('')}
    </ul>
  </section>`;
}

function renderCheckpoints(items) {
  if (!items || !items.length) return '';
  return `
  <section id="ains-quiz-root" style="margin-bottom: 2.25rem;">
    <div class="quiz-score-banner">
      <div>
        <div style="font-size:0.8rem; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:var(--color-primary);">End-of-Module Knowledge Check</div>
        <div style="font-size:1.1rem; font-weight:800;">Score: <span id="quiz-score-num">0</span> / <span id="quiz-answered-num">0</span> Answered (${items.length} Quick Check Questions)</div>
      </div>
      <button type="button" class="btn btn-outline btn-sm" id="quiz-reset-btn">Reset Check</button>
    </div>
    ${items.map((item, qIdx) => `
    <div class="quiz-box" data-qidx="${qIdx}" data-ans="${item.ans}">
      <div class="quiz-q-header">
        <span class="badge badge-primary">Check ${qIdx + 1} of ${items.length}</span>
        <span class="quiz-status-tag" style="font-size:0.82rem; font-weight:700;"></span>
      </div>
      <div style="font-weight:700; font-size:0.98rem; line-height:1.5; margin-bottom:0.4rem;">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oIdx) => `
        <button type="button" class="quiz-option-btn" data-opt="${oIdx}">
          <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
        </button>`).join('')}
      </div>
      <div class="quiz-explanation">
        <strong>Explanation:</strong> ${item.exp}
      </div>
    </div>`).join('')}
  </section>`;
}

function renderRoleTakeaways(roles) {
  if (!roles) return '';
  return `
  <section style="margin-bottom: 2.25rem;">
    <h2 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 0.35rem;">How This Applies on the Job (By Insurance Role)</h2>
    <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 0.85rem;">Connect this AINS module directly to daily responsibilities across underwriting, claims, agency distribution, and InsurTech software engineering.</p>
    <div class="role-grid">
      ${roles.uw ? `<div class="role-card"><div class="role-title">🔎 Underwriter</div><p style="font-size:0.85rem; color:var(--color-text-muted); margin:0; line-height:1.55;">${formatInline(roles.uw)}</p></div>` : ''}
      ${roles.claims ? `<div class="role-card role-claims"><div class="role-title">🛠️ Claims Adjuster</div><p style="font-size:0.85rem; color:var(--color-text-muted); margin:0; line-height:1.55;">${formatInline(roles.claims)}</p></div>` : ''}
      ${roles.prod ? `<div class="role-card role-prod"><div class="role-title">🤝 Producer / PA</div><p style="font-size:0.85rem; color:var(--color-text-muted); margin:0; line-height:1.55;">${formatInline(roles.prod)}</p></div>` : ''}
      ${roles.dev ? `<div class="role-card role-dev"><div class="role-title">💻 Software Dev / BA</div><p style="font-size:0.85rem; color:var(--color-text-muted); margin:0; line-height:1.55;">${formatInline(roles.dev)}</p></div>` : ''}
    </div>
  </section>`;
}

function renderQuizSection(quizKey) {
  if (!quizKey || !QUIZZES[quizKey]) return '';
  const questions = QUIZZES[quizKey];
  return `
  <section id="ains-quiz-root" style="margin-bottom: 2.5rem;">
    <div class="quiz-score-banner">
      <div>
        <div style="font-size:0.82rem; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:var(--color-primary);">Interactive Exam Simulator</div>
        <div style="font-size:1.2rem; font-weight:800;">Score: <span id="quiz-score-num">0</span> / <span id="quiz-answered-num">0</span> Answered (${questions.length} Total)</div>
      </div>
      <button type="button" class="btn btn-outline btn-sm" id="quiz-reset-btn">Reset Practice Quiz</button>
    </div>

    ${questions.map((item, qIdx) => `
    <div class="quiz-box" data-qidx="${qIdx}" data-ans="${item.ans}">
      <div class="quiz-q-header">
        <span class="badge badge-primary">Question ${qIdx + 1} of ${questions.length}</span>
        <span class="quiz-status-tag" style="font-size:0.82rem; font-weight:700;"></span>
      </div>
      <div style="font-weight:700; font-size:1rem; line-height:1.5; margin-bottom:0.4rem;">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oIdx) => `
        <button type="button" class="quiz-option-btn" data-opt="${oIdx}">
          <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
        </button>`).join('')}
      </div>
      <div class="quiz-explanation">
        <strong>Exam Explanation:</strong> ${item.exp}
      </div>
    </div>`).join('')}
  </section>`;
}

function renderWordingCards(items) {
  if (!items || !items.length) return '';
  return `
  <section style="margin-bottom: 2.25rem;">
    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.35rem;">Policy Wording vs. Plain-English Translation</h2>
    <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 1rem;">Compare exact contract language against plain-English meaning tested on AINS exams.</p>
    <div class="wording-translate-grid">
      ${items.map(w => `
      <div class="wording-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <h3 style="font-size: 1.05rem; font-weight: 800; margin: 0;">${w.term}</h3>
          <span class="badge badge-primary">${w.tag || 'Policy Clause'}</span>
        </div>
        <div class="wording-quote"><strong>Contract Wording:</strong> "${formatInline(w.wording)}"</div>
        <div class="wording-plain"><strong>Plain English:</strong> ${formatInline(w.plain)}</div>
      </div>`).join('')}
    </div>
  </section>`;
}

function renderTableSection(tableSec) {
  if (!tableSec) return '';
  return `
  <section style="margin-bottom: 2.25rem;">
    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.35rem;">${tableSec.title}</h2>
    ${tableSec.intro ? `<p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 0.85rem;">${formatInline(tableSec.intro)}</p>` : ''}
    <div class="data-table-wrapper">
      <table class="data-table">
        <thead>
          <tr>${tableSec.headers.map(h => `<th>${h}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${tableSec.rows.map(row => `<tr>${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${formatInline(cell)}</strong>` : formatInline(cell)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
  </section>`;
}

function renderFactorGrid(factorSec) {
  if (!factorSec) return '';
  return `
  <section style="margin-bottom: 2.25rem;" id="rating-factors">
    <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.35rem;">${factorSec.title}</h2>
    <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 1rem;">${factorSec.intro}</p>
    <div class="factor-grid">
      ${factorSec.factors.map(f => {
        const cls = f.impact === 'High' ? 'impact-high' : (f.impact === 'Low' ? 'impact-low' : 'impact-med');
        return `
      <div class="factor-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="font-size: 1.02rem; font-weight: 800; margin: 0;">${f.name}</h3>
          <span class="badge ${f.impact === 'High' ? 'badge-warning' : 'badge-primary'}">${f.impact} Impact</span>
        </div>
        <div class="impact-meter"><div class="impact-fill ${cls}"></div></div>
        <p style="font-size: 0.87rem; color: var(--color-text-muted); line-height: 1.55; margin-bottom: 0.5rem;">${f.detail}</p>
        ${f.locationNote ? `<div style="font-size: 0.81rem; color: var(--color-accent); font-weight: 600;">Location / State Rule: ${f.locationNote}</div>` : ''}
      </div>`;
      }).join('')}
    </div>
  </section>`;
}

function renderSubCards(subSec) {
  if (!subSec) return '';
  return `
  <section style="margin-bottom: 2.5rem;">
    <h2 style="font-size: 1.45rem; font-weight: 800; margin-bottom: 0.35rem;">${subSec.title}</h2>
    <p style="font-size: 0.92rem; color: var(--color-text-muted); margin-bottom: 1.15rem;">${subSec.intro}</p>
    <div class="pillar-grid" style="margin-top: 0;">
      ${subSec.cards.map(c => `
      <div class="pillar-card">
        <div>
          <span class="badge badge-primary" style="margin-bottom:0.45rem;">${c.badge}</span>
          <h3 style="font-size: 1.12rem; font-weight: 800; margin-bottom: 0.45rem;">${c.icon} ${c.title}</h3>
          <p style="font-size: 0.86rem; color: var(--color-text-muted); line-height: 1.55; margin-bottom: 1rem;">${c.summary}</p>
        </div>
        <a href="/${c.slug}" class="btn btn-primary btn-sm" style="width:100%; text-align:center;">Open ${c.cta} &rarr;</a>
      </div>`).join('')}
    </div>
  </section>`;
}

const QUIZ_CLIENT_SCRIPT = `
  const quizRoot = document.getElementById('ains-quiz-root');
  if (quizRoot) {
    let score = 0, answered = 0;
    const scoreEl = document.getElementById('quiz-score-num');
    const ansEl = document.getElementById('quiz-answered-num');
    quizRoot.querySelectorAll('.quiz-box').forEach(box => {
      const correctIdx = Number(box.dataset.ans);
      const btns = box.querySelectorAll('.quiz-option-btn');
      const exp = box.querySelector('.quiz-explanation');
      const tag = box.querySelector('.quiz-status-tag');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          if (box.dataset.done === '1') return;
          box.dataset.done = '1';
          answered++;
          const picked = Number(btn.dataset.opt);
          btns.forEach(b => {
            b.disabled = true;
            if (Number(b.dataset.opt) === correctIdx) b.classList.add('correct');
          });
          if (picked === correctIdx) {
            score++;
            tag.textContent = 'Correct ✓';
            tag.style.color = '#059669';
          } else {
            btn.classList.add('wrong');
            tag.textContent = 'Incorrect ✕';
            tag.style.color = '#DC2626';
          }
          if (exp) exp.style.display = 'block';
          if (scoreEl) scoreEl.textContent = String(score);
          if (ansEl) ansEl.textContent = String(answered);
        });
      });
    });
    const resetBtn = document.getElementById('quiz-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        score = 0; answered = 0;
        if (scoreEl) scoreEl.textContent = '0';
        if (ansEl) ansEl.textContent = '0';
        quizRoot.querySelectorAll('.quiz-box').forEach(box => {
          delete box.dataset.done;
          const tag = box.querySelector('.quiz-status-tag');
          const exp = box.querySelector('.quiz-explanation');
          if (tag) tag.textContent = '';
          if (exp) exp.style.display = 'none';
          box.querySelectorAll('.quiz-option-btn').forEach(b => {
            b.disabled = false;
            b.classList.remove('correct', 'wrong');
          });
        });
      });
    }
  }
`;

function getOfficialPortalInfo(slug) {
  if (slug.startsWith('ains-102')) {
    return {
      courseName: 'Official AINS 102 Page',
      courseUrl: 'https://web.theinstitutes.org/course/associate-insurance/understanding-personal-insurance',
      price: '$359 Pkg + Separate Exam'
    };
  }
  if (slug.startsWith('ains-103')) {
    return {
      courseName: 'Official AINS 103 Page',
      courseUrl: 'https://web.theinstitutes.org/course/associate-insurance/exploring-commercial-insurance',
      price: '$359 Pkg + Separate Exam'
    };
  }
  if (slug.startsWith('ains-ethics')) {
    return {
      courseName: 'Official Ethics 311 Portal',
      courseUrl: 'https://web.theinstitutes.org/ethical-decision-making-risk-and-insurance',
      price: '$0.00 Free'
    };
  }
  return {
    courseName: 'Official AINS 101 Page',
    courseUrl: 'https://web.theinstitutes.org/course/associate-insurance/increasing-your-insurance-iq',
    price: '$359 Pkg + Separate Exam'
  };
}

function renderAinsPage(page) {
  const canonical = `https://policyguideusa.com/${page.slug}`;
  const neighbors = getLessonNeighbors(page.slug);
  const official = getOfficialPortalInfo(page.slug);
  const logoUrl = 'https://policyguideusa.com/assets/images/policyguide-logo.svg';
  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: page.h1,
        description: page.metaDesc,
        image: logoUrl,
        datePublished: '2026-12-17T08:00:00+00:00',
        dateModified: '2026-12-17T08:00:00+00:00',
        author: { '@type': 'Organization', name: 'PolicyGuide USA AINS Curriculum Desk' },
        publisher: {
          '@type': 'Organization',
          name: 'PolicyGuide USA',
          logo: { '@type': 'ImageObject', url: logoUrl }
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: page.breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.label,
          item: b.slug ? `https://policyguideusa.com/${b.slug}` : 'https://policyguideusa.com/'
        }))
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: page.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.metaDesc)}">
  <link rel="canonical" href="${canonical}">
  <link rel="shortcut icon" type="image/x-icon" href="favicon.ico">
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <meta name="google-site-verification" content="8K1eK9v8vRXnL_ZOdPvflRd18u8ICmdG-o7E-CMSFTg">

  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-K343SHL2MW"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-K343SHL2MW');
  </script>

  <!-- Open Graph -->
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.metaDesc)}">
  <meta property="og:site_name" content="PolicyGuide USA">
  <meta property="og:image" content="${logoUrl}">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.metaDesc)}">
  <meta name="twitter:image" content="${logoUrl}">

  <!-- Structured Data JSON-LD -->
  <script type="application/ld+json">
${JSON.stringify(schemaObj, null, 2)}
  </script>

  <link rel="stylesheet" href="css/main.css?v=20260914d">
  <link rel="stylesheet" href="css/pc-academy.css?v=20261217b">
  <style>
    .nav-dropdown { position: relative; display: inline-flex; align-items: center; }
    .nav-dropdown-menu { display: none !important; position: absolute; top: calc(100% + 0.35rem); left: 50%; transform: translateX(-50%); background: #0F172A !important; min-width: 255px; padding: 0.5rem 0; border-radius: 12px; box-shadow: 0 20px 48px rgba(0,0,0,0.65); border: 1px solid rgba(255,255,255,0.15) !important; list-style: none !important; margin: 0; z-index: 9999; }
    .nav-dropdown:hover .nav-dropdown-menu, .nav-dropdown:focus-within .nav-dropdown-menu, .nav-dropdown.open .nav-dropdown-menu { display: block !important; }
    .nav-dropdown-menu li { list-style: none !important; margin: 0; padding: 0; }
    .nav-dropdown-menu li a { display: block !important; padding: 0.55rem 1.15rem; color: #F1F5F9 !important; font-size: 0.9rem; font-weight: 600; text-decoration: none !important; white-space: nowrap; }
    .nav-dropdown-menu li a:hover { background: #1E293B !important; color: #38BDF8 !important; }
    [data-theme="light"] .nav-dropdown-menu { background: #FFFFFF !important; border-color: rgba(226,232,240,0.95) !important; box-shadow: 0 16px 42px rgba(10,25,47,0.2) !important; }
    [data-theme="light"] .nav-dropdown-menu li a { color: #1E293B !important; }
    [data-theme="light"] .nav-dropdown-menu li a:hover { background: #F1F5F9 !important; color: #0284C7 !important; }
    @media (max-width: 768px) {
      .nav-dropdown { width: 100%; flex-direction: column; align-items: flex-start; }
      .nav-dropdown-toggle { width: 100%; justify-content: space-between; }
      .nav-dropdown-menu { position: static !important; transform: none !important; width: 100% !important; background: rgba(255,255,255,0.08) !important; box-shadow: none !important; border: none !important; margin-top: 0.35rem !important; }
    }
  </style>
</head>
<body>

  <header class="header">
    <div class="header-inner container">
      <a href="/" class="logo">
        <div class="logo-crest">
          <svg class="logo-crest-svg" viewBox="0 0 48 48" width="44" height="44" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="crestGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#00C48C"/>
                <stop offset="50%" stop-color="#00A86B"/>
                <stop offset="100%" stop-color="#0284C7"/>
              </linearGradient>
              <linearGradient id="crestStroke" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#6EE7B7"/>
                <stop offset="100%" stop-color="#38BDF8"/>
              </linearGradient>
            </defs>
            <path d="M24 3 C35 3 43 7 45 16 C45 30 32 41 24 45 C16 41 3 30 3 16 C5 7 13 3 24 3 Z" fill="url(#crestGrad)" stroke="url(#crestStroke)" stroke-width="2"/>
            <path d="M24 7 C32 7 38 10 40 17 C40 27 30 36 24 39 C18 36 8 27 8 17 C10 10 16 7 24 7 Z" fill="#0B132B" fill-opacity="0.45"/>
            <polygon points="24,10 25.5,14.5 30.2,14.5 26.4,17.2 27.9,21.7 24,19 20.1,21.7 21.6,17.2 17.8,14.5 22.5,14.5" fill="#FCD34D"/>
            <path d="M16 25 L21 30 L32 19" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="logo-text-group">
          <div class="logo-title-row">
            <span class="logo-brand-policy">POLICY</span><span class="logo-brand-guide">GUIDE</span>
            <span class="logo-badge-us">US</span>
          </div>
          <div class="logo-tagline">FREE AINS PREP &amp; P&amp;C INTELLIGENCE</div>
        </div>
      </a>

      <nav>
        <ul class="nav-links" id="nav-links">
          <li><a href="/" class="nav-link">Home</a></li>
          <li class="nav-dropdown">
            <a href="/insurance-terms" class="nav-link active nav-dropdown-toggle">AINS Study <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li class="nav-dropdown-header">Certification Tracks</li>
              <li><a href="/insurance-terms">🎓 Free AINS Study Portal</a></li>
              <li><a href="/ains-101">📘 AINS 101: Increasing Insurance IQ</a></li>
              <li><a href="/ains-102">🏡 AINS 102: Personal Insurance</a></li>
              <li><a href="/ains-103">🏭 AINS 103: Commercial Insurance</a></li>
              <li><a href="/ains-ethics-311-guide">🧭 Ethics 311: Ethical Decisions</a></li>
              <li class="nav-dropdown-divider"></li>
              <li class="nav-dropdown-header">Practice Exams (45 Qs)</li>
              <li><a href="/ains-101-practice-quiz">📝 AINS 101 Practice Exam (15 Qs)</a></li>
              <li><a href="/ains-102-practice-quiz">📝 AINS 102 Practice Exam (15 Qs)</a></li>
              <li><a href="/ains-103-practice-quiz">📝 AINS 103 Practice Exam (15 Qs)</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/underwriting-glossary-iso-forms" class="nav-link nav-dropdown-toggle">P&amp;C Reference <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li class="nav-dropdown-header">Underwriting &amp; Data Hubs</li>
              <li><a href="/underwriting-glossary-iso-forms">📑 ISO Forms &amp; COPE Guide</a></li>
              <li><a href="/commercial-insurance-class-codes">🏢 CGL Class Codes Directory</a></li>
              <li><a href="/carrier-solvency-naic-ratings">📊 Carrier Solvency &amp; NAIC Matrix</a></li>
              <li><a href="/insurance-terms#terms-directory">📖 Complete AINS &amp; P&amp;C Glossary</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/calculators" class="nav-link nav-dropdown-toggle">Calculators <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li><a href="/calculator-auto">🚗 Auto Insurance Calculator</a></li>
              <li><a href="/calculator-home">🏡 Home Insurance Calculator</a></li>
              <li><a href="/calculator-business">💼 Business Insurance (BOP/CGL)</a></li>
              <li><a href="/calculator-deductible">📈 Deductible Break-Even Simulator</a></li>
              <li><a href="/calculator-underinsured">⚖️ "Am I Underinsured?" Advisor</a></li>
              <li><a href="/calculators">Explore All 15 Calculators &rarr;</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/state-guide" class="nav-link nav-dropdown-toggle">Rates &amp; Carriers <span class="nav-dropdown-arrow">▼</span></a>
            <ul class="nav-dropdown-menu">
              <li><a href="/state-guide">🗺️ 50-State Minimums &amp; Rates</a></li>
              <li><a href="/city-guide">🏙️ 15 US Metro City Rates</a></li>
              <li><a href="/carrier-comparison">🏛️ Top US Carriers Compared</a></li>
              <li><a href="/calculator-vehicle-rate">🚘 Vehicle Model Rate Index</a></li>
            </ul>
          </li>
          <li><a href="/blog" class="nav-link">Guides</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <button class="theme-toggle-btn" id="theme-toggle" title="Toggle Theme"><span id="theme-icon">🌙</span></button>
        <a href="/ains-101" class="btn btn-primary btn-sm" style="white-space: nowrap;">Start AINS 101 &rarr;</a>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">☰</button>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="academy-shell">
      ${renderSidebarHtml(page.slug)}
      <div class="academy-main">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.75rem;">
          <nav class="academy-breadcrumb" aria-label="Breadcrumb" style="margin:0;">
            ${page.breadcrumbs.map((b, i) => i === page.breadcrumbs.length - 1
              ? `<span>${b.label}</span>`
              : `<a href="/${b.slug}">${b.label}</a> <span>&rsaquo;</span>`
            ).join(' ')}
          </nav>
          <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <span class="lesson-progress-pill">Module ${neighbors.index} of ${neighbors.total}</span>
            <button type="button" class="complete-toggle-btn" id="complete-toggle-btn" data-slug="${page.slug}">Mark Module Complete</button>
          </div>
        </div>

        <!-- Clean Reader-First Header -->
        <section class="curriculum-hero">
          <span class="badge badge-primary" style="margin-bottom:0.65rem;">${page.eyebrow}</span>
          <h1 style="font-size: clamp(1.7rem, 2.9vw, 2.35rem); font-weight: 800; line-height: 1.2; margin-bottom: 0.75rem;">
            ${page.h1}
          </h1>
          <p style="font-size: 0.98rem; color: var(--color-text-muted); line-height: 1.65; margin-bottom: 1.15rem;">
            ${page.heroLead}
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
            <a href="/insurance-terms" class="btn btn-outline btn-sm">&larr; AINS Study Portal</a>
            ${page.primaryToolHref ? `<a href="${page.primaryToolHref}" class="btn btn-primary btn-sm">${page.primaryToolLabel} &rarr;</a>` : ''}
            <a href="${official.courseUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${official.courseName} (${official.price}) &nearr;</a>
          </div>
        </section>

        ${renderDeepSections(page.deepSections)}
        ${renderQuizSection(page.quizKey)}

        <!-- Lightweight Concept Diagram SVG -->
        ${page.diagramImg ? `
        <figure class="card" style="padding: 1rem; margin: 0 0 2rem; border: 1px solid var(--color-border);">
          <img src="assets/images/${page.diagramImg}" alt="Concept diagram for ${escapeHtml(page.h1)}" width="1200" height="470" loading="lazy" style="width:100%; height:auto; border-radius:10px; display:block;">
          <figcaption style="font-size:0.82rem; color:var(--color-text-muted); margin-top:0.65rem; text-align:center;">
            Concept Diagram: ${page.sceneTitle} &mdash; PolicyGuide USA AINS Study Portal
          </figcaption>
        </figure>` : ''}

        ${renderSubCards(page.subSection)}
        ${(page.tables || []).map(renderTableSection).join('')}
        ${renderWorkedExamples(page.workedExamples)}
        ${renderWordingCards(page.wordings)}
        ${renderFactorGrid(page.ratingFactors)}
        ${renderRoleTakeaways(page.roles)}
        ${renderExamTraps(page.examTraps)}

        ${page.scenario ? `
        <section class="card" style="padding: 1.75rem; margin-bottom: 2.25rem; border-left: 4px solid var(--color-primary);">
          <h2 style="font-size: 1.3rem; font-weight: 800; color: var(--color-primary); margin-top: 0; margin-bottom: 0.65rem;">
            ${page.scenario.title}
          </h2>
          <p style="font-size: 0.94rem; color: var(--color-text-muted); line-height: 1.65; margin-bottom: 0.75rem;">${formatInline(page.scenario.setup)}</p>
          <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px; padding: 1rem; font-size: 0.92rem; line-height: 1.6;">
            <strong>Exam &amp; Real-World Takeaway:</strong> ${formatInline(page.scenario.outcome)}
          </div>
        </section>` : ''}

        ${renderCheckpoints(page.checkpoints)}

        <!-- FAQ Section -->
        <section style="margin-bottom: 2.25rem;">
          <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 1rem;">Frequently Asked Questions</h2>
          <div style="display:grid; gap:0.85rem;">
            ${page.faqs.map(f => `
            <div class="card" style="padding: 1.25rem;">
              <h3 style="font-size: 1.05rem; font-weight: 800; margin: 0 0 0.45rem;">${f.q}</h3>
              <p style="font-size: 0.91rem; color: var(--color-text-muted); margin: 0; line-height: 1.6;">${f.a}</p>
            </div>`).join('')}
          </div>
        </section>

        <!-- Previous / Next Sequential Module Navigation -->
        <nav class="lesson-pagination" aria-label="Module sequence">
          ${neighbors.prev ? `
          <a href="/${neighbors.prev.slug}" class="lesson-nav-card prev">
            <span class="lesson-nav-dir">&larr; Previous Module</span>
            <span class="lesson-nav-title">${neighbors.prev.label}</span>
          </a>` : '<div></div>'}
          ${neighbors.next ? `
          <a href="/${neighbors.next.slug}" class="lesson-nav-card next">
            <span class="lesson-nav-dir">Next Module &rarr;</span>
            <span class="lesson-nav-title">${neighbors.next.label}</span>
          </a>` : `
          <a href="/insurance-terms" class="lesson-nav-card next">
            <span class="lesson-nav-dir">AINS Path Complete &rarr;</span>
            <span class="lesson-nav-title">Return to AINS Study Portal</span>
          </a>`}
        </nav>

        <section class="card" style="padding: 1.75rem; text-align: center; margin-bottom: 1rem;">
          <h2 style="font-size: 1.3rem; font-weight: 800; margin-top: 0; margin-bottom: 0.5rem;">Apply Your AINS Knowledge &amp; Verify Official Pricing</h2>
          <p style="color: var(--color-text-muted); max-width: 680px; margin: 0 auto 1.15rem; font-size: 0.92rem;">
            Reinforce exam concepts with PolicyGuide USA's ISO Forms matrix, NAIC financials, and calculators—or check live exam fees and testing windows directly on The Institutes official portal.
          </p>
          <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.85rem;">
            <a href="/underwriting-glossary-iso-forms" class="btn btn-outline btn-sm">ISO Forms &amp; COPE</a>
            <a href="/carrier-solvency-naic-ratings" class="btn btn-outline btn-sm">NAIC &amp; AM Best Matrix</a>
            <a href="/commercial-insurance-class-codes" class="btn btn-outline btn-sm">CGL Class Codes</a>
            <a href="/calculators" class="btn btn-primary btn-sm">Launch Risk Calculators &rarr;</a>
          </div>
          <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:0.85rem; font-size:0.82rem; font-weight:700;">
            <a href="https://web.theinstitutes.org/designations/associate-insurance" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary);">Official AINS Portal &nearr;</a>
            <a href="https://web.theinstitutes.org/sites/default/files/2026-02/2026-pricelist-020326.pdf" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent);">2026 Official Price List PDF &nearr;</a>
            <a href="https://theinstitutes.freshdesk.com/support/solutions/articles/158000437646-understanding-course-exam-pricing" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent);">Exam Fees Guide &nearr;</a>
            <a href="https://theinstitutes.freshdesk.com/support/solutions/articles/158000437670-understanding-exam-testing-windows" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent);">Q1–Q4 Testing Windows &nearr;</a>
          </div>
        </section>
      </div>
    </div>
  </main>

  <div class="modal" id="quote-modal" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="modal-content">
      <div class="modal-header">
        <h4 style="margin: 0; font-size: 1.25rem;">Compare Independent Insurance Rates</h4>
        <button class="modal-close" id="quote-modal-close" aria-label="Close modal">&times;</button>
      </div>
      <div class="modal-body">
        <p style="color: var(--color-text-muted); font-size: 0.92rem; margin-bottom: 1.25rem;">
          Select your insurance line to model coverages and benchmark premiums.
        </p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
          <a href="/calculator-auto" class="btn btn-outline btn-block">🚗 Auto Insurance</a>
          <a href="/calculator-home" class="btn btn-outline btn-block">🏡 Home Insurance</a>
          <a href="/calculator-business" class="btn btn-outline btn-block">💼 Business / CGL</a>
          <a href="/calculator-underinsured" class="btn btn-outline btn-block">⚖️ Coverage Audit</a>
        </div>
      </div>
    </div>
  </div>

  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h5>Free AINS Study Portal</h5>
          <ul class="footer-links">
            <li><a href="/insurance-terms">AINS &amp; P&amp;C Portal Home</a></li>
            <li><a href="/ains-101">AINS 101: Increasing Insurance IQ</a></li>
            <li><a href="/ains-102">AINS 102: Personal Insurance</a></li>
            <li><a href="/ains-103">AINS 103: Commercial Insurance</a></li>
            <li><a href="/ains-ethics-311-guide">Ethics 311 Study Guide</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Underwriting &amp; Practice</h5>
          <ul class="footer-links">
            <li><a href="/ains-101-practice-quiz">AINS 101 Practice Exam</a></li>
            <li><a href="/ains-102-practice-quiz">AINS 102 Practice Exam</a></li>
            <li><a href="/ains-103-practice-quiz">AINS 103 Practice Exam</a></li>
            <li><a href="/underwriting-glossary-iso-forms">ISO Policy Forms &amp; COPE</a></li>
            <li><a href="/carrier-solvency-naic-ratings">Carrier Solvency &amp; NAIC Matrix</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Company &amp; Legal</h5>
          <ul class="footer-links">
            <li><a href="/about">About Us</a></li>
            <li><a href="/editorial-standards">Editorial Standards</a></li>
            <li><a href="/disclaimer">Legal Disclaimer</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div class="disclaimer-box">
        <strong>Independent Educational Resource:</strong> PolicyGuide USA is an independent insurance education publisher and is not affiliated with or endorsed by The Institutes. Our free AINS-aligned study guides, terminology references, and practice quizzes are provided for educational preparation only.
      </div>
      <div class="footer-bottom">
        <div>&copy; 2026 PolicyGuide USA. America's Independent Insurance Authority.</div>
        <div><a href="/about">About</a> | <a href="/editorial-standards">Methodology</a> | <a href="/disclaimer">Disclaimer</a> | <a href="/privacy">Privacy</a></div>
      </div>
    </div>
  </footer>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const themeToggle = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');
      const html = document.documentElement;
      const savedTheme = localStorage.getItem('policyguide_theme') || 'light';
      html.setAttribute('data-theme', savedTheme);
      if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
      if (themeToggle) {
        themeToggle.addEventListener('click', () => {
          const current = html.getAttribute('data-theme') || 'light';
          const next = current === 'dark' ? 'light' : 'dark';
          html.setAttribute('data-theme', next);
          localStorage.setItem('policyguide_theme', next);
          if (themeIcon) themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
        });
      }
      const mobileBtn = document.getElementById('mobile-menu-btn');
      const navLinks = document.getElementById('nav-links');
      if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
          navLinks.classList.toggle('nav-open');
          mobileBtn.textContent = navLinks.classList.contains('nav-open') ? '✕' : '☰';
        });
      }
      document.querySelectorAll('.nav-dropdown').forEach(dd => {
        const tg = dd.querySelector('.nav-dropdown-toggle');
        if (tg) tg.addEventListener('click', (e) => {
          if (window.innerWidth <= 768) { e.preventDefault(); dd.classList.toggle('open'); }
        });
      });
      const modal = document.getElementById('quote-modal');
      const modalClose = document.getElementById('quote-modal-close');
      document.querySelectorAll('.open-quote-modal').forEach(btn => {
        btn.addEventListener('click', () => { if (modal) { modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false'); } });
      });
      if (modalClose) modalClose.addEventListener('click', () => { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); });
      if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); } });
      ${SIDEBAR_SCRIPT}
      ${QUIZ_CLIENT_SCRIPT}
    });
  </script>
</body>
</html>`;
}

module.exports = { renderAinsPage };
