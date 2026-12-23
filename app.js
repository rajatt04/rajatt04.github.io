/* =========================================================
   Rajat Kevat Portfolio — Interactive Logic & Verified Data
   Data pulled directly from github.com/rajatt04
   ========================================================= */

const PINNED_PROJECTS = [
  {
    id: 'creamie',
    order: '01',
    name: 'Creamie',
    category: 'Wallpapers',
    filters: ['compose'],
    tags: ['Kotlin', 'Compose', 'MVI'],
    tagline: 'Jetpack Compose wallpaper app with MVI architecture, Hilt DI, Glance Widgets & glassmorphism.',
    summary:
      'Creamie is a pure Jetpack Compose showcase app (zero legacy XML) built around expressive Material Design 3 surfaces, Pexels-powered discovery, dynamic palette extraction, and offline-first caching.',
    cardBg: '#ffdad3',
    spotBg: '#ffdad3',
    stars: 12,
    forks: 2,
    downloads: 117,
    version: 'v2.0',
    apkSize: '4.1 MB',
    repoUrl: 'https://github.com/rajatt04/Creamie',
    releaseUrl: 'https://github.com/rajatt04/Creamie/releases/download/2.0/app-release.apk',
    primaryImg: 'assets/creamie/screen-4.jpg',
    secondaryImg: 'assets/creamie/screen-2.jpg',
    screens: [
      { src: 'assets/creamie/screen-4.jpg', label: 'Featured Collections' },
      { src: 'assets/creamie/screen-2.jpg', label: 'Masonry Search Grid' },
      { src: 'assets/creamie/screen-3.jpg', label: 'Wallpaper Preview' },
      { src: 'assets/creamie/screen-5.jpg', label: 'Categories & Discovery' },
      { src: 'assets/creamie/screen-6.jpg', label: 'Saved Favorites' }
    ],
    features: [
      'Built 100% with Jetpack Compose & Material Design 3 glassmorphism',
      'Infinite scrolling powered by Paging 3 + Pexels API',
      'Dynamic color extraction via Android Palette API',
      'Home screen widgets built with Glance AppWidget',
      'Background downloads & wallpaper setting with WorkManager',
      'Room Database + DataStore offline caching and LeakCanary profiling'
    ],
    architecture:
      'Clean Architecture with MVI/MVVM state hoisting, Dagger Hilt DI, Retrofit + OkHttp networking, and unit testing via JUnit, MockK & Turbine.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVI', 'Hilt', 'Paging 3', 'Room', 'Glance', 'WorkManager']
  },
  {
    id: 'fitbykit',
    order: '02',
    name: 'FitByKit',
    category: 'Health & Fitness',
    filters: ['mvvm'],
    tags: ['Kotlin', 'MVVM', 'Fitness'],
    tagline: 'Android fitness companion featuring step tracking, heart points, workout routines & meal plans.',
    summary:
      'FitByKit brings everyday wellness together in one clean Android companion — circular activity rings, hydration logging, custom multi-day workout splits, and a browsable meal library powered by a modular workout API.',
    cardBg: '#bbebec',
    spotBg: '#bbebec',
    stars: 8,
    forks: 0,
    downloads: 37,
    version: 'v2.0',
    apkSize: '4.8 MB',
    repoUrl: 'https://github.com/rajatt04/FitByKit',
    releaseUrl: 'https://github.com/rajatt04/FitByKit/releases/download/2.0/app-release.apk',
    primaryImg: 'assets/fitbykit/screen-1.jpg',
    secondaryImg: 'assets/fitbykit/screen-4.jpg',
    screens: [
      { src: 'assets/fitbykit/screen-1.jpg', label: 'Activity Rings & Water' },
      { src: 'assets/fitbykit/screen-4.jpg', label: 'Meal & Recipe Library' },
      { src: 'assets/fitbykit/screen-2.jpg', label: 'Workout Splits' },
      { src: 'assets/fitbykit/screen-3.jpg', label: 'Exercise Tracking' },
      { src: 'assets/fitbykit/screen-5.jpg', label: 'Progress Overview' },
      { src: 'assets/fitbykit/screen-6.jpg', label: 'Routine Builder' }
    ],
    features: [
      'Real-time step counter, heart points, calories & distance dashboard',
      'Quick-tap daily water intake tracker (250ml increments)',
      'Multi-day workout routine builder and exercise management',
      'Integrated meal discovery grid with instant search',
      'Dedicated `workout_api` module separating data models & network services'
    ],
    architecture:
      'Modular Gradle Kotlin DSL setup separating the core `app` UI layer from `workout_api`, following MVVM patterns for predictable state.',
    stack: ['Kotlin', 'MVVM', 'Material Design', 'REST API', 'Gradle KTS', 'Charts']
  },
  {
    id: 'dopamine',
    order: '03',
    name: 'Dopamine',
    category: 'Media',
    filters: ['mvvm'],
    tags: ['Kotlin', 'Material 3', 'Ktor'],
    tagline: 'Distraction-free YouTube client with trending feeds, Shorts, channel pages & offline history.',
    summary:
      'Most downloaded project in my lineup (592+ APK installs). Dopamine delivers a crisp, warm Material 3 YouTube experience with Ktor networking, embedded playback, vertical Shorts, and Room-backed watch history.',
    cardBg: '#fae366',
    spotBg: '#fae366',
    stars: 10,
    forks: 1,
    downloads: 592,
    version: 'v1.0',
    apkSize: '6.9 MB',
    repoUrl: 'https://github.com/rajatt04/Dopamine',
    releaseUrl: 'https://github.com/rajatt04/Dopamine/releases/download/1.0/app-arm64-v8a-release.apk',
    primaryImg: 'assets/dopamine/screen-1.jpg',
    secondaryImg: 'assets/dopamine/screen-2.jpg',
    screens: [
      { src: 'assets/dopamine/screen-1.jpg', label: 'Home & Category Chips' },
      { src: 'assets/dopamine/screen-2.jpg', label: 'Trending Feed' },
      { src: 'assets/dopamine/screen-3.jpg', label: 'Search & Filters' },
      { src: 'assets/dopamine/screen-4.jpg', label: 'Embedded Video Player' },
      { src: 'assets/dopamine/screen-5.jpg', label: 'Channel Profiles' }
    ],
    features: [
      'Curated trending feeds categorized across Music, Gaming, Tech & Coding',
      'Full YouTube search with filter chips and responsive video cards',
      'Dedicated vertical-swipe Shorts player and full channel pages',
      'Offline-first watch history stored locally in Room with one-tap clear',
      'Multi-ABI release splits (`arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`)',
      'Day/Night Material 3 theming with custom typography'
    ],
    architecture:
      'Clean MVVM + Repository pattern wired with Dagger Hilt, Ktor CIO client, Kotlinx Serialization, Coroutines + LiveData, and Room database.',
    stack: ['Kotlin', 'Material 3', 'MVVM', 'Hilt', 'Ktor Client', 'Room', 'Glide', 'Coroutines']
  },
  {
    id: 'retailx',
    order: '04',
    name: 'ReTailX',
    category: 'Enterprise',
    filters: ['mvvm', 'cloud'],
    tags: ['Firebase', 'Gemini AI', 'ML Kit'],
    tagline: 'Retail POS & management app with barcode scanning, PDF billing, Firebase sync & biometric lock.',
    summary:
      'ReTailX streamlines day-to-day store operations for both Managers and Sales Executives — combining instant ML Kit barcode checkout, live Firestore inventory, PDF invoice generation, and Gemini AI sales insights.',
    cardBg: '#fff4c2',
    spotBg: '#c3ecd0',
    stars: 6,
    forks: 2,
    downloads: 25,
    version: 'v1.0',
    apkSize: '27 MB',
    repoUrl: 'https://github.com/rajatt04/ReTailX',
    releaseUrl: 'https://github.com/rajatt04/ReTailX/releases/download/1.0/app-release.apk',
    primaryImg: 'assets/retailx/screen-1.jpg',
    secondaryImg: 'assets/retailx/screen-2.jpg',
    screens: [
      { src: 'assets/retailx/screen-1.jpg', label: 'Store Manager Dashboard' },
      { src: 'assets/retailx/screen-2.jpg', label: 'Inventory Management' },
      { src: 'assets/retailx/screen-3.jpg', label: 'Sales Analytics' },
      { src: 'assets/retailx/screen-4.jpg', label: 'Cart & PDF Billing' },
      { src: 'assets/retailx/screen-5.jpg', label: 'Employees & Customers' },
      { src: 'assets/retailx/screen-6.jpg', label: 'Security & Settings' }
    ],
    features: [
      'Role-Based Access Control for Store Managers and Sales Executives',
      'ML Kit barcode scanning for instant product lookup & billing',
      'Real-time inventory tracking with low-stock alerts and draft saving',
      'Google Gemini AI-driven sales analytics and top-product insights',
      'Cart management, instant PDF invoice generation & print support',
      'Firebase Firestore sync paired with Biometric App Lock'
    ],
    architecture:
      'Single-Activity MVVM targeting SDK 35 with Navigation Component, Dagger Hilt DI, Room draft caching, Firebase Firestore/Storage, and DataStore.',
    stack: ['Kotlin', 'MVVM', 'Hilt', 'Firebase', 'Gemini AI', 'ML Kit', 'Room', 'Biometric']
  },
  {
    id: 'studymate',
    order: '05',
    name: 'StudyMate',
    category: 'EdTech',
    filters: ['compose', 'mvvm'],
    tags: ['Kotlin 2.2', 'Compose', 'Security'],
    tagline: 'Production-ready Android ERP for campuses — RBAC auth, timetables, assignments & encrypted sessions.',
    summary:
      'StudyMate delivers a calm, accessible olive-and-cream Material 3 campus ERP built on Kotlin 2.2 and Jetpack Compose. Designed for phones and tablets with responsive WindowSizeClass navigation and hardened security.',
    cardBg: '#eeffde',
    spotBg: '#eeffde',
    stars: 5,
    forks: 1,
    downloads: 13,
    version: 'v2.0',
    apkSize: '2.8 MB',
    repoUrl: 'https://github.com/rajatt04/StudyMate',
    releaseUrl: 'https://github.com/rajatt04/StudyMate/releases/download/2.0/app-release.apk',
    primaryImg: 'assets/studymate/screen-3.jpg',
    secondaryImg: 'assets/studymate/screen-4.jpg',
    screens: [
      { src: 'assets/studymate/screen-3.jpg', label: 'Class Timetable' },
      { src: 'assets/studymate/screen-4.jpg', label: 'Create Assignment' },
      { src: 'assets/studymate/screen-2.jpg', label: 'Role Dashboards' }
    ],
    features: [
      'Multi-role auth for Admin, Faculty & Students with live dashboards',
      'PBKDF2WithHmacSHA256 hashing (65,536 iterations) & AES-256 EncryptedSharedPreferences',
      'Timetables, grades, attendance tracking & institutional notices',
      'Adaptive layout: bottom pill nav on phones, nav rail on tablets',
      'R8/ProGuard obfuscation, stripped release logs & GitHub Actions CI/CD'
    ],
    architecture:
      'Strict Clean Architecture (core / data / di / domain / presentation) powered by Kotlin 2.2, Jetpack Compose, StateFlow, Room, and Hilt.',
    stack: ['Kotlin 2.2', 'Jetpack Compose', 'Clean MVVM', 'Hilt', 'Room', 'StateFlow', 'AES-256', 'CI/CD']
  }
];

const SPOTLIGHTS = [
  {
    projectId: 'dopamine',
    eyebrow: 'Spotlight · 592+ Installs',
    title: 'Dopamine: Warm Material 3 meets Ktor speed',
    body:
      'My most widely installed Android release proves that a utility app can feel joyful. Replacing heavy legacy stacks with Ktor CIO, Hilt, and Room-backed offline history produced a lean 6.9 MB APK with smooth category chips, vertical Shorts, and instant playback.',
    points: [
      '592 downloads on GitHub Releases across multi-ABI splits',
      'Zero Firebase bloat — clean MVVM + Repository boundaries',
      'Offline-first watch history with one-tap privacy clear'
    ],
    reverse: false
  },
  {
    projectId: 'creamie',
    eyebrow: 'Spotlight · Pure Compose',
    title: 'Creamie: Zero XML, all declarative motion',
    body:
      'Designed as a deep showcase for modern Android UI craft, Creamie pairs Paging 3 infinite masonry grids with Android Palette dynamic theming, Glance home screen widgets, and WorkManager background jobs.',
    points: [
      '100% Jetpack Compose + Material Design 3 glassmorphism',
      '12 GitHub stars & 117+ APK downloads on v2.0',
      'Tested with JUnit, MockK, Turbine & LeakCanary'
    ],
    reverse: true
  },
  {
    projectId: 'retailx',
    eyebrow: 'Spotlight · AI + POS',
    title: 'ReTailX: Store ops powered by Gemini AI',
    body:
      'Built for real retail counters, ReTailX combines rapid ML Kit barcode scanning, offline draft persistence, instant PDF receipts, and Gemini-driven sales analytics behind a role-based biometric lock.',
    points: [
      'Separate dashboards for Managers & Sales Executives',
      'Live Firestore sync with Room offline product drafts',
      'AI-powered top-seller & predictive revenue insights'
    ],
    reverse: false
  }
];

const ARCHIVE_REPOS = [
  {
    name: 'jg_university',
    title: 'JG University Redesign',
    desc: 'Modern university web platform built with Next.js 16, React 19, Tailwind CSS 4 & Material Design 3 tokens across 10+ schools.',
    category: 'Web',
    tags: ['TypeScript', 'Next.js 16'],
    thumbLabel: 'JGU',
    thumbSub: '2★ · Live',
    thumbBg: '#c3ecd0',
    repoUrl: 'https://github.com/rajatt04/jg_university',
    liveUrl: 'https://redesignjgu.vercel.app'
  },
  {
    name: 'Student-Management-System',
    title: 'Student Management System',
    desc: 'Full-stack PHP & MySQL portal featuring Admin, Faculty, and Student dashboards, assignments, notices, and complete CRUD.',
    category: 'Full Stack',
    tags: ['PHP', 'MySQL'],
    thumbLabel: 'SMS',
    thumbSub: '6★ · 3 Forks',
    thumbBg: '#fae366',
    repoUrl: 'https://github.com/rajatt04/Student-Management-System'
  },
  {
    name: 'CCE2.0',
    title: 'CCE2.0',
    desc: 'Active Python project repository from December 2026 — exploring automation and backend workflows.',
    category: 'Automation',
    tags: ['Python', 'Recent'],
    thumbLabel: 'PY',
    thumbSub: 'Dec 2026',
    thumbBg: '#bbebec',
    repoUrl: 'https://github.com/rajatt04/CCE2.0'
  },
  {
    name: 'ShopLedger-fix',
    title: 'ShopLedger Workshop',
    desc: 'Legacy Node/Express shop-orders codebase fork focused on diagnosing and resolving open backend tickets.',
    category: 'Backend',
    tags: ['Node.js', 'Fork'],
    thumbLabel: 'SL',
    thumbSub: 'Dec 2026',
    thumbBg: '#ffdad3',
    repoUrl: 'https://github.com/rajatt04/ShopLedger-fix'
  }
];

/* ---------------------------------------------------------
   DOM Helpers
   --------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

/* ---------------------------------------------------------
   Render Functions
   --------------------------------------------------------- */
function renderPinnedGrid(filter = 'all') {
  const grid = $('#pinnedGrid');
  const items =
    filter === 'all'
      ? PINNED_PROJECTS
      : PINNED_PROJECTS.filter((p) => p.filters.includes(filter));

  grid.innerHTML = items
    .map(
      (p) => `
      <button type="button" class="project-card" data-open-project="${p.id}" data-cursor="VIEW" style="--card-bg: ${p.cardBg}">
        <div class="project-card__media">
          <span class="project-card__index">Pinned ${p.order}</span>
          <span class="project-card__stat">★ ${p.stars}</span>
          <div class="project-card__phones">
            <div class="card-phone card-phone--primary">
              <img src="${p.primaryImg}" alt="${p.name} main screenshot" loading="lazy" />
            </div>
            <div class="card-phone card-phone--secondary">
              <img src="${p.secondaryImg}" alt="${p.name} secondary screenshot" loading="lazy" />
            </div>
          </div>
        </div>
        <div class="project-card__title">
          <h3>${p.name}</h3>
          <span aria-hidden="true">↗</span>
        </div>
        <p class="project-card__desc">${p.tagline}</p>
        <div class="project-card__chips">
          <span class="chip chip--rect chip--sm">${p.category}</span>
          ${p.tags.slice(0, 2).map((t) => `<span class="chip chip--pill chip--sm">${t}</span>`).join('')}
        </div>
      </button>
    `
    )
    .join('') +
    (filter === 'all'
      ? `
      <a href="https://github.com/rajatt04?tab=repositories" target="_blank" rel="noopener noreferrer" class="project-card project-card--cta" data-cursor="GITHUB">
        <div class="cta-stage">
          <span class="cta-stage__kicker">Open Source · @rajatt04</span>
          <div class="cta-stage__big">All 9 repos on GitHub ↗</div>
        </div>
        <div class="project-card__title">
          <h3>Explore Full Profile</h3>
          <span aria-hidden="true">↗</span>
        </div>
        <p class="project-card__desc">249 contributions in the last year, 49+ stars, and 784+ APK downloads across Android &amp; web.</p>
        <div class="project-card__chips">
          <span class="chip chip--rect chip--sm">GitHub</span>
          <span class="chip chip--pill chip--sm">Open Source</span>
        </div>
      </a>
    `
      : '');

  bindCursorTargets(grid);
}

function renderSpotlights() {
  const container = $('#spotlightsList');
  container.innerHTML = SPOTLIGHTS.map((s) => {
    const p = PINNED_PROJECTS.find((item) => item.id === s.projectId);
    if (!p) return '';
    return `
      <article class="spotlight-row reveal ${s.reverse ? 'spotlight-row--reverse' : ''}">
        <div class="spotlight-row__media" role="button" tabindex="0" data-open-project="${p.id}" data-cursor="OPEN" style="--spot-bg: ${p.spotBg}">
          <div class="spotlight-phones">
            <div class="spot-phone"><img src="${p.primaryImg}" alt="${p.name} screen 1" loading="lazy" /></div>
            <div class="spot-phone"><img src="${p.secondaryImg}" alt="${p.name} screen 2" loading="lazy" /></div>
          </div>
        </div>
        <div class="spotlight-row__copy">
          <span class="eyebrow">${s.eyebrow}</span>
          <h3>${s.title}</h3>
          <p>${s.body}</p>
          <ul class="spotlight-points">
            ${s.points.map((pt) => `<li>${pt}</li>`).join('')}
          </ul>
          <div class="spotlight-cta">
            <button type="button" class="chip chip--pill chip--solid" data-open-project="${p.id}" data-cursor="VIEW">View case study</button>
            <a href="${p.releaseUrl}" target="_blank" rel="noopener noreferrer" class="chip chip--rect" data-cursor="APK">Download ${p.version} APK (${p.apkSize})</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  bindCursorTargets(container);
}

function renderArchive() {
  const grid = $('#archiveGrid');
  grid.innerHTML = ARCHIVE_REPOS.map(
    (r) => `
      <article class="archive-item reveal">
        <div>
          <a href="${r.liveUrl || r.repoUrl}" target="_blank" rel="noopener noreferrer" data-cursor="OPEN">
            <h3 class="archive-item__title">${r.title} ↗</h3>
          </a>
          <p class="archive-item__desc">${r.desc}</p>
          <div class="archive-item__chips">
            <span class="chip chip--rect chip--sm">${r.category}</span>
            ${r.tags.map((t) => `<span class="chip chip--pill chip--sm">${t}</span>`).join('')}
            ${
              r.liveUrl
                ? `<a href="${r.liveUrl}" target="_blank" rel="noopener noreferrer" class="chip chip--pill chip--sm chip--accent">Live Site ↗</a>`
                : ''
            }
          </div>
        </div>
        <a href="${r.repoUrl}" target="_blank" rel="noopener noreferrer" class="archive-item__thumb" style="--thumb-bg: ${r.thumbBg}" data-cursor="REPO" aria-label="Open ${r.title} on GitHub">
          <span>${r.thumbLabel}</span>
          <small>${r.thumbSub}</small>
        </a>
      </article>
    `
  ).join('');

  bindCursorTargets(grid);
}

/* ---------------------------------------------------------
   Case-Study Modal + Screenshot Carousel
   --------------------------------------------------------- */
let activeProject = null;
let activeSlide = 0;

function updateSlide(index) {
  if (!activeProject) return;
  const total = activeProject.screens.length;
  activeSlide = (index + total) % total;
  const screen = activeProject.screens[activeSlide];
  const img = $('#carouselImg');
  img.src = screen.src;
  img.alt = `${activeProject.name} — ${screen.label}`;
  $('#carouselCaption').textContent = `${activeSlide + 1} / ${total} · ${screen.label}`;

  $$('.carousel__dot').forEach((dot, i) => {
    dot.classList.toggle('is-active', i === activeSlide);
    dot.setAttribute('aria-current', i === activeSlide ? 'true' : 'false');
  });
}

function openProjectModal(projectId) {
  const p = PINNED_PROJECTS.find((item) => item.id === projectId);
  if (!p) return;
  activeProject = p;
  activeSlide = 0;

  $('#modalChips').innerHTML = `
    <span class="chip chip--rect chip--sm">Pinned ${p.order}</span>
    <span class="chip chip--pill chip--sm">${p.category}</span>
    <span class="chip chip--pill chip--sm">${p.version}</span>
  `;
  $('#modalEyebrow').textContent = `github.com/rajatt04/${p.name}`;
  $('#modalTitle').textContent = p.name;
  $('#modalSummary').textContent = p.summary;

  $('#modalMetrics').innerHTML = `
    <div><dt>Stars</dt><dd>${p.stars}</dd></div>
    <div><dt>Forks</dt><dd>${p.forks}</dd></div>
    <div><dt>APK Installs</dt><dd>${p.downloads}</dd></div>
  `;

  $('#modalFeatures').innerHTML = p.features.map((f) => `<li>${f}</li>`).join('');
  $('#modalArch').textContent = p.architecture;
  $('#modalStack').innerHTML = p.stack.map((t) => `<span class="chip chip--pill chip--sm">${t}</span>`).join('');

  $('#modalActions').innerHTML = `
    <a href="${p.releaseUrl}" target="_blank" rel="noopener noreferrer" class="chip chip--pill chip--accent">Download APK (${p.apkSize}) ↗</a>
    <a href="projects/${p.id}.html" class="chip chip--rect">Case Study →</a>
    <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="chip chip--rect chip--solid">GitHub ↗</a>
  `;

  $('#modalGallery').style.background = p.cardBg;
  $('#carouselDots').innerHTML = p.screens
    .map(
      (s, i) =>
        `<button type="button" class="carousel__dot ${i === 0 ? 'is-active' : ''}" aria-label="View screenshot ${i + 1}: ${s.label}" data-slide="${i}"></button>`
    )
    .join('');

  $$('#carouselDots .carousel__dot').forEach((dot) => {
    dot.addEventListener('click', () => updateSlide(Number(dot.dataset.slide)));
  });

  updateSlide(0);

  const modal = $('#projectModal');
  modal.hidden = false;
  document.body.classList.add('is-locked');
  $('#modalCloseBtn').focus();
}

function closeProjectModal() {
  const modal = $('#projectModal');
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('is-locked');
  activeProject = null;
}

/* ---------------------------------------------------------
   Menu Drawer
   --------------------------------------------------------- */
function openDrawer() {
  const drawer = $('#menuDrawer');
  const backdrop = $('#drawerBackdrop');
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
  });
  drawer.setAttribute('aria-hidden', 'false');
  $('#menuToggle').setAttribute('aria-expanded', 'true');
  document.body.classList.add('is-locked');
}

function closeDrawer() {
  const drawer = $('#menuDrawer');
  const backdrop = $('#drawerBackdrop');
  backdrop.classList.remove('is-open');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
  document.body.classList.remove('is-locked');
  setTimeout(() => {
    if (!drawer.classList.contains('is-open')) backdrop.hidden = true;
  }, 320);
}

/* ---------------------------------------------------------
   Instant Search Overlay
   --------------------------------------------------------- */
function renderSearchResults(query = '') {
  const q = query.trim().toLowerCase();
  const container = $('#searchResults');

  const allItems = [
    ...PINNED_PROJECTS.map((p) => ({
      type: 'pinned',
      id: p.id,
      title: p.name,
      desc: p.tagline,
      badge: `Pinned · ★ ${p.stars}`,
      haystack: `${p.name} ${p.category} ${p.tagline} ${p.stack.join(' ')} ${p.features.join(' ')}`.toLowerCase()
    })),
    ...ARCHIVE_REPOS.map((r) => ({
      type: 'archive',
      url: r.liveUrl || r.repoUrl,
      title: r.title,
      desc: r.desc,
      badge: `Archive · ${r.category}`,
      haystack: `${r.name} ${r.title} ${r.category} ${r.desc} ${r.tags.join(' ')}`.toLowerCase()
    }))
  ];

  const filtered = q ? allItems.filter((item) => item.haystack.includes(q)) : allItems;

  if (!filtered.length) {
    container.innerHTML = `<div class="search-empty">No projects matched “${query.replace(/[<>&]/g, '')}”. Try “Compose”, “Gemini AI”, or “Next.js”.</div>`;
    return;
  }

  container.innerHTML = filtered
    .map((item) =>
      item.type === 'pinned'
        ? `<button type="button" class="search-item" data-search-project="${item.id}">
            <div>
              <div class="search-item__title">${item.title}</div>
              <div class="search-item__desc">${item.desc}</div>
            </div>
            <span class="search-item__badge">${item.badge}</span>
          </button>`
        : `<a class="search-item" href="${item.url}" target="_blank" rel="noopener noreferrer">
            <div>
              <div class="search-item__title">${item.title} ↗</div>
              <div class="search-item__desc">${item.desc}</div>
            </div>
            <span class="search-item__badge">${item.badge}</span>
          </a>`
    )
    .join('');

  $$('[data-search-project]', container).forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSearch();
      openProjectModal(btn.dataset.searchProject);
    });
  });
}

function openSearch() {
  const overlay = $('#searchOverlay');
  overlay.hidden = false;
  document.body.classList.add('is-locked');
  renderSearchResults($('#searchInput').value);
  setTimeout(() => $('#searchInput').focus(), 40);
}

function closeSearch() {
  const overlay = $('#searchOverlay');
  if (overlay.hidden) return;
  overlay.hidden = true;
  document.body.classList.remove('is-locked');
}

/* ---------------------------------------------------------
   Scroll-Reactive Theme Engine (signature design.google behavior)
   --------------------------------------------------------- */
function initThemeObserver() {
  const themedSections = $$('main > section[data-theme]');
  const metaTheme = $('#metaThemeColor');

  const updateTheme = () => {
    const pivot = window.innerHeight * 0.42;
    let currentTheme = 'dark';
    for (const sec of themedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= pivot && rect.bottom >= pivot) {
        currentTheme = sec.dataset.theme;
        break;
      }
    }
    const isLight = currentTheme === 'light';
    document.body.classList.toggle('theme-light', isLight);
    document.body.classList.toggle('theme-dark', !isLight);
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#fdfdf5' : '#12110c');
  };

  window.addEventListener('scroll', () => {
    $('#siteHeader').classList.toggle('is-scrolled', window.scrollY > 12);
    updateTheme();
  }, { passive: true });

  window.addEventListener('resize', updateTheme, { passive: true });
  updateTheme();
}

/* ---------------------------------------------------------
   Scroll Reveal Observer
   --------------------------------------------------------- */
function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal').forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   Desktop Exclusion Cursor
   --------------------------------------------------------- */
const cursorEl = $('#cursor');
const cursorLabel = $('#cursorLabel');
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function bindCursorTargets(root = document) {
  if (!hasFinePointer || !cursorEl) return;
  const labelSelectors = '.project-card, .hero-visual, .hero-stage, .spotlight-row__media, .archive-item__thumb';

  $$('a, button, [role="button"], [data-cursor]', root).forEach((el) => {
    if (el.dataset.cursorBound) return;
    el.dataset.cursorBound = '1';
    const isLargeVisual = el.matches(labelSelectors);

    el.addEventListener('mouseenter', () => {
      if (isLargeVisual && el.dataset.cursor) {
        cursorLabel.textContent = el.dataset.cursor;
        cursorEl.classList.remove('is-hover');
        cursorEl.classList.add('is-label');
      } else {
        cursorEl.classList.remove('is-label');
        cursorEl.classList.add('is-hover');
      }
    });

    el.addEventListener('mouseleave', () => {
      cursorEl.classList.remove('is-label', 'is-hover');
    });
  });
}

function initCursor() {
  if (!hasFinePointer || !cursorEl) return;
  document.body.classList.add('has-custom-cursor');

  window.addEventListener('mousemove', (e) => {
    cursorEl.style.left = `${e.clientX}px`;
    cursorEl.style.top = `${e.clientY}px`;
    cursorEl.classList.add('is-visible');
  }, { passive: true });

  document.addEventListener('mouseleave', () => cursorEl.classList.remove('is-visible'));
  bindCursorTargets(document);
}

/* ---------------------------------------------------------
   Optional Live GitHub Stats Sync (silent graceful fallback)
   --------------------------------------------------------- */
async function syncLiveStars() {
  try {
    const res = await fetch('https://api.github.com/users/rajatt04/repos?per_page=100');
    if (!res.ok) return;
    const repos = await res.json();
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    if (totalStars > 0) {
      $('#statStars').textContent = totalStars;
    }
    repos.forEach((r) => {
      const p = PINNED_PROJECTS.find((item) => item.name.toLowerCase() === r.name.toLowerCase());
      if (p && typeof r.stargazers_count === 'number') {
        p.stars = r.stargazers_count;
        p.forks = r.forks_count;
      }
    });
  } catch {
    // Keep baked-in verified baseline silently
  }
}

/* ---------------------------------------------------------
   Boot & Event Wiring
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderPinnedGrid('all');
  renderSpotlights();
  renderArchive();
  initThemeObserver();
  initReveals();
  initCursor();
  syncLiveStars();

  // Delegate opening project modal
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger && !e.target.closest('a')) {
      e.preventDefault();
      openProjectModal(trigger.dataset.openProject);
    }
  });

  // Keyboard activation for spotlight media
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open-project][role="button"]')) {
      e.preventDefault();
      openProjectModal(e.target.dataset.openProject);
    }
    if (e.key === 'Escape') {
      closeProjectModal();
      closeDrawer();
      closeSearch();
    }
    if (activeProject) {
      if (e.key === 'ArrowLeft') updateSlide(activeSlide - 1);
      if (e.key === 'ArrowRight') updateSlide(activeSlide + 1);
    }
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName))) {
      e.preventDefault();
      openSearch();
    }
  });

  // Filter chips
  $$('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-filter]').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderPinnedGrid(btn.dataset.filter);
    });
  });

  // Drawer events
  $('#menuToggle').addEventListener('click', openDrawer);
  $('#menuClose').addEventListener('click', closeDrawer);
  $('#drawerBackdrop').addEventListener('click', closeDrawer);
  $$('[data-drawer-link]').forEach((a) => a.addEventListener('click', closeDrawer));

  // Search events
  $('#searchOpenBtn').addEventListener('click', openSearch);
  $('#searchCloseBtn').addEventListener('click', closeSearch);
  $('#searchOverlay').addEventListener('click', (e) => {
    if (e.target === $('#searchOverlay')) closeSearch();
  });
  $('#searchInput').addEventListener('input', (e) => renderSearchResults(e.target.value));

  // Modal events
  $('#modalCloseBtn').addEventListener('click', closeProjectModal);
  $('[data-close-modal]').addEventListener('click', closeProjectModal);
  $('#carouselPrev').addEventListener('click', () => updateSlide(activeSlide - 1));
  $('#carouselNext').addEventListener('click', () => updateSlide(activeSlide + 1));

  // Copy email button
  $('#copyEmailBtn').addEventListener('click', async () => {
    const email = 'kevatrajat29@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(email);
    }
  });
});
