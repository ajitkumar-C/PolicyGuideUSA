/**
 * Single Source of Truth for the 24-Page AINS Certification Learning Path,
 * Left Sticky Sidebar Tree, Search Keywords, and Sequential Lesson Pagination.
 */

const AINS_GROUPS = [
  {
    group: 'Certification Portal',
    items: [
      { slug: 'insurance-terms', label: 'AINS & P&C Study Home', keywords: 'ains institutes certification roadmap start', sub: false }
    ]
  },
  {
    group: 'AINS 101 • Increasing Your Insurance IQ',
    items: [
      { slug: 'ains-101', label: 'AINS 101 Overview & Syllabus', keywords: 'ains 101 syllabus 50 questions core exam', sub: false },
      { slug: 'ains-101-why-we-have-insurance', label: '1. Why We Have Insurance', keywords: 'risk pooling transfer peril physical moral morale hazard indemnity insurable interest', sub: true },
      { slug: 'ains-101-how-insurers-succeed', label: '2. How Insurers Succeed', keywords: 'stock mutual reciprocal surplus gwp upr earned premium float loss expense combined ratio', sub: true },
      { slug: 'ains-101-how-underwriting-works', label: '3. How Underwriting Works', keywords: 'underwriting selection adverse selection classification rate manual cope rules engine', sub: true },
      { slug: 'ains-101-how-insurers-handle-claims', label: '4. How Insurers Handle Claims', keywords: 'claims fnol adjuster staff independent public ror case reserves ibnr subrogation salvage', sub: true },
      { slug: 'ains-101-how-insurers-reach-customers', label: '5. Reaching Customers & Channels', keywords: 'distribution independent broker captive exclusive direct writer mga binding authority', sub: true },
      { slug: 'ains-101-insurance-policy-anatomy', label: '6. Policy Anatomy (DICE & Forms)', keywords: 'policy anatomy modular self contained iso manuscript dice dec page endorsements binder coi', sub: true },
      { slug: 'ains-101-practice-quiz', label: 'AINS 101 Practice Exam (15 Qs)', keywords: 'ains 101 mock test practice quiz questions', sub: true }
    ]
  },
  {
    group: 'AINS 102 • Personal Insurance',
    items: [
      { slug: 'ains-102', label: 'AINS 102 Overview & Focus', keywords: 'ains 102 personal lines overview', sub: false },
      { slug: 'ains-102-personal-risk-and-auto-liability', label: '1. Personal Risk & PAP Part A', keywords: 'personal auto vehicles excluded tort no-fault split limits csl permissive use', sub: true },
      { slug: 'ains-102-personal-auto-coverages-and-rating', label: '2. PAP Parts B–D & ZIP Rating', keywords: 'medpay pip um uim collision comprehensive otc gap sr22 garaging zip mvr iso symbol credit', sub: true },
      { slug: 'ains-102-homeowners-iso-forms', label: '3. Homeowners ISO Forms (HO-2–8)', keywords: 'ho-2 ho-3 ho-4 ho-5 ho-6 ho-8 dp-3 renters condo coverage a b c d e f rcv acv jewelry', sub: true },
      { slug: 'ains-102-personal-umbrella-flood-specialty', label: '4. Umbrella, Flood, Quake & RV', keywords: 'personal umbrella sir nfip flood water backup earthquake boat watercraft motorcycle rv', sub: true },
      { slug: 'ains-102-personal-underwriting-claims', label: '5. Personal UW, Telematics & Claims', keywords: 'clue report ppc 1-10 hydrant wildfire hail roof depreciation telematics ubi appraisal', sub: true },
      { slug: 'ains-102-practice-quiz', label: 'AINS 102 Practice Exam (15 Qs)', keywords: 'ains 102 mock test practice quiz questions', sub: true }
    ]
  },
  {
    group: 'AINS 103 • Commercial Insurance',
    items: [
      { slug: 'ains-103', label: 'AINS 103 Overview & CPP', keywords: 'ains 103 commercial lines cpp overview', sub: false },
      { slug: 'ains-103-commercial-risk-landscape', label: '1. Business Risk Landscape', keywords: 'commercial property net income personnel tort strict liability exposures', sub: true },
      { slug: 'ains-103-commercial-property', label: '2. Commercial Property & BI', keywords: 'cp 00 10 bpp cp 10 30 coinsurance 80% agreed value ordinance law equipment breakdown cp 00 30 bi cbi', sub: true },
      { slug: 'ains-103-commercial-liability-cgl', label: '3. Commercial Liability (CGL/E&O)', keywords: 'cgl cg 00 01 occurrence claims-made cg 20 10 20 37 product cg 20 15 eo tail hammer cyber mfa', sub: true },
      { slug: 'ains-103-other-commercial-policies', label: '4. Commercial Auto, WC & Marine', keywords: 'bap ca 00 01 symbols hnoa mcs-90 workers comp employers liability stop-gap emr ocean inland marine aviation', sub: true },
      { slug: 'ains-103-small-business-bop-cpp', label: '5. Small Business BOP & CPP', keywords: 'bop bp 00 03 cpp commercial package eligibility class codes payroll sales audit', sub: true },
      { slug: 'ains-103-evolving-commercial-roles', label: '6. InsurTech, AI & Dev/BA Map', keywords: 'automated underwriting predictive analytics iot drone policycenter claimcenter developer ba schema', sub: true },
      { slug: 'ains-103-practice-quiz', label: 'AINS 103 Practice Exam (15 Qs)', keywords: 'ains 103 mock test practice quiz questions', sub: true }
    ]
  },
  {
    group: 'Ethics & Career Prep',
    items: [
      { slug: 'ains-ethics-311-guide', label: 'Ethics 311 Study Guide', keywords: 'ethics 311 institutes mandatory dilemmas underwriting claims sales', sub: false }
    ]
  }
];

const ORDERED_AINS = AINS_GROUPS.flatMap(g => g.items).filter(i => i.slug !== 'insurance-terms');

function getLessonNeighbors(slug) {
  const idx = ORDERED_AINS.findIndex(x => x.slug === slug);
  if (idx === -1) return { index: 0, total: ORDERED_AINS.length, prev: null, next: ORDERED_AINS[0] };
  return {
    index: idx + 1,
    total: ORDERED_AINS.length,
    prev: idx > 0 ? ORDERED_AINS[idx - 1] : { slug: 'insurance-terms', label: 'AINS Certification Home' },
    next: idx < ORDERED_AINS.length - 1 ? ORDERED_AINS[idx + 1] : null
  };
}

function renderSidebarHtml(activeSlug) {
  return `
  <button class="sidebar-mobile-toggle" id="sidebar-mobile-toggle" type="button">
    <span>🎓 AINS Certification Menu (24 Modules)</span>
    <span id="sidebar-toggle-caret">▼</span>
  </button>
  <aside class="academy-sidebar" id="academy-sidebar" aria-label="AINS Curriculum Navigation">
    <div class="sidebar-header-row">
      <strong style="font-size: 0.92rem; color: var(--color-text-main);">🎓 AINS Study Track</strong>
      <span class="badge badge-primary" style="font-size:0.7rem;">24 Modules</span>
    </div>
    <div class="sidebar-search-box">
      <input type="text" id="sidebar-filter-input" class="sidebar-search-input" placeholder="Search AINS modules (e.g. IBNR, PAP, CGL)..." aria-label="Filter AINS curriculum">
    </div>
    <nav id="sidebar-nav-tree">
      ${AINS_GROUPS.map(g => `
      <div class="sidebar-group">
        <div class="sidebar-group-title">${g.group}</div>
        <ul class="sidebar-nav-list">
          ${g.items.map(it => `
          <li data-search="${(it.label + ' ' + it.keywords).toLowerCase()}" data-slug="${it.slug}">
            <a href="/${it.slug}" class="sidebar-link${it.sub ? ' sidebar-sub-link' : ''}${it.slug === activeSlug ? ' active' : ''}">
              <span>${it.label}</span>
              <span class="sidebar-done-mark" style="font-size:0.75rem; color:var(--color-primary);">${it.slug === activeSlug ? '&bull;' : ''}</span>
            </a>
          </li>`).join('')}
        </ul>
      </div>`).join('')}
      <div class="sidebar-group" style="margin-top:0.85rem; padding-top:0.75rem; border-top:1px solid var(--color-border);">
        <div class="sidebar-group-title">Official Institutes Portal</div>
        <ul class="sidebar-nav-list">
          <li><a href="https://web.theinstitutes.org/designations/associate-insurance" target="_blank" rel="noopener noreferrer" class="sidebar-link"><span>AINS Official Hub</span><span>&nearr;</span></a></li>
          <li><a href="https://web.theinstitutes.org/sites/default/files/2026-02/2026-pricelist-020326.pdf" target="_blank" rel="noopener noreferrer" class="sidebar-link sidebar-sub-link"><span>2026 Price List (PDF)</span><span>&nearr;</span></a></li>
          <li><a href="https://theinstitutes.freshdesk.com/support/solutions/articles/158000437646-understanding-course-exam-pricing" target="_blank" rel="noopener noreferrer" class="sidebar-link sidebar-sub-link"><span>Exam Pricing &amp; Cart</span><span>&nearr;</span></a></li>
        </ul>
      </div>
    </nav>
  </aside>`;
}

const SIDEBAR_SCRIPT = `
  const sbInput = document.getElementById('sidebar-filter-input');
  if (sbInput) {
    sbInput.addEventListener('input', () => {
      const q = sbInput.value.trim().toLowerCase();
      document.querySelectorAll('#sidebar-nav-tree .sidebar-group').forEach(grp => {
        let vis = 0;
        grp.querySelectorAll('li').forEach(li => {
          const ok = !q || (li.dataset.search || '').includes(q);
          li.style.display = ok ? '' : 'none';
          if (ok) vis++;
        });
        grp.style.display = vis > 0 ? '' : 'none';
      });
    });
  }
  const sbBtn = document.getElementById('sidebar-mobile-toggle');
  const sbEl = document.getElementById('academy-sidebar');
  if (sbBtn && sbEl) {
    sbBtn.addEventListener('click', () => {
      sbEl.classList.toggle('open');
      const caret = document.getElementById('sidebar-toggle-caret');
      if (caret) caret.textContent = sbEl.classList.contains('open') ? '▲' : '▼';
    });
  }
  const doneKey = 'ains_completed_modules';
  function getDoneSet() {
    try { return new Set(JSON.parse(localStorage.getItem(doneKey) || '[]')); } catch (_) { return new Set(); }
  }
  function paintDoneMarks() {
    const done = getDoneSet();
    document.querySelectorAll('#sidebar-nav-tree li[data-slug]').forEach(li => {
      const mk = li.querySelector('.sidebar-done-mark');
      if (mk && done.has(li.dataset.slug)) mk.textContent = '✓';
    });
    const compBtn = document.getElementById('complete-toggle-btn');
    if (compBtn) {
      const isDone = done.has(compBtn.dataset.slug);
      compBtn.classList.toggle('done', isDone);
      compBtn.textContent = isDone ? 'Completed ✓' : 'Mark Module Complete';
    }
  }
  paintDoneMarks();
  const compBtn = document.getElementById('complete-toggle-btn');
  if (compBtn) {
    compBtn.addEventListener('click', () => {
      const done = getDoneSet();
      const s = compBtn.dataset.slug;
      if (done.has(s)) done.delete(s); else done.add(s);
      localStorage.setItem(doneKey, JSON.stringify([...done]));
      paintDoneMarks();
    });
  }
`;

module.exports = { AINS_GROUPS, ORDERED_AINS, getLessonNeighbors, renderSidebarHtml, SIDEBAR_SCRIPT };
