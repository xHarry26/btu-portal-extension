/*
 * BTU QISPOS Enhancer v2.0 — Privacy-First UI & UX Enhancements (document_idle)
 *
 * Security & Privacy Invariants:
 *  - Zero network calls (no remote requests, assets, analytics, or telemetry).
 *  - Never reads, logs, stores, or transmits personal or academic data.
 *  - Runs ONLY on https://www.b-tu.de/qispos11/* (CAS login & 2FA excluded).
 *  - Only writes UI preference keys to chrome.storage.local.
 */
(() => {
  'use strict';

  const portalRoot =
    document.getElementById('BTUwrapper') ||
    document.getElementById('wrapper') ||
    document.querySelector('.divcontent');
  if (!portalRoot) return;

  if (document.documentElement.dataset.btuInit === '1') return;
  document.documentElement.dataset.btuInit = '1';

  function detectLang() {
    const langLink = document.querySelector(
      '.header_hisinone .services a[href*="state=user"][href*="type=5"][href*="language="]'
    );
    if (langLink) {
      const href = langLink.getAttribute('href') || '';
      if (href.includes('language=de')) return 'en';
      if (href.includes('language=en')) return 'de';
    }
    const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    return htmlLang.startsWith('en') ? 'en' : 'de';
  }

  const LANG = detectLang();

  const COPY = {
    de: {
      brandSub: 'Studierendenportal · QISPOS',
      sidebarTitle: 'Navigation',
      switchToOther: 'English',
      darkMode: 'Dunkel',
      lightMode: 'Hell',
      toggleThemeAria: 'Farbschema wechseln',
      sessionLabel: 'Sitzung',
      sessionExpired: 'Sitzung evtl. abgelaufen',
      sessionTitle:
        'Lokale Schätzung der verbleibenden QISPOS-Inaktivitätszeit seit dem letzten Seitenaufruf.',
      dashboardIntro:
        'Schnellzugriff auf die wichtigsten Bereiche Ihres BTU-Studierendenportals.',
      examsDesc:
        'Modulprüfungen an- oder abmelden, angemeldete Prüfungen prüfen und Notenübersicht einsehen.',
      examsTags: ['An-/Abmeldung', 'Angemeldete Prüfungen', 'Notenübersicht', 'Auflagenmodule'],
      studyingDesc: 'Studienbescheinigungen verifizieren und allgemeine Studieninformationen.',
      docsDesc: 'Offizielle Handbücher und Anleitungen zum QISPOS-Portal.',
      genericCardDesc: 'Bereich im BTU QISPOS-Portal öffnen.',
      subitemDescs: {
        prfAnmStudent: 'Für Modulprüfungen anmelden oder bestehende Anmeldungen zurückziehen.',
        examsinfosStudent: 'Alle aktuell angemeldeten Modulprüfungen und Termine im Überblick.',
        notenspiegelStudent: 'Leistungsnachweise, bestandene Module und aktuelle Notenübersicht.',
        studentAuflage: 'Übersicht über eventuell zugewiesene Auflagenmodule.',
        verify: 'Echtheit ausgestellter Studienbescheinigungen online prüfen.'
      },
      tableSearchPlaceholder: 'Tabelle lokal durchsuchen (Modul, Nummer, Semester …)',
      treeSearchPlaceholder: 'Prüfungsbaum lokal filtern (Modulname oder Nummer …)',
      tableCount: (shown, total) => `${shown} von ${total} Einträgen`,
      treeCount: (shown, total) => `${shown} von ${total} Modulen`,
      allCategoriesTab: 'Alle',
      registeredOnly: 'Nur Angemeldete',
      expandAllCats: (n) => `Alle ${n} Kategorien öffnen`,
      expandingCats: (done, total) => `Öffne Kategorie ${done} / ${total} …`,
      allCatsOpen: 'Alle Kategorien geöffnet',
      loadingDetails: 'Lade Termine …',
      clearSearch: 'Suche leeren',
      dismissNotice: 'Hinweis ausblenden'
    },
    en: {
      brandSub: 'Student Portal · QISPOS',
      sidebarTitle: 'Navigation',
      switchToOther: 'Deutsch',
      darkMode: 'Dark',
      lightMode: 'Light',
      toggleThemeAria: 'Toggle color theme',
      sessionLabel: 'Session',
      sessionExpired: 'Session may have expired',
      sessionTitle:
        'Local client-side estimate of remaining QISPOS idle time since the last page load.',
      dashboardIntro:
        'Quick access to the main sections of your BTU Cottbus-Senftenberg student portal.',
      examsDesc:
        'Register or deregister for module exams, view registered exams, and check your grade overview.',
      examsTags: ['Registration', 'Registered Exams', 'Grade Overview', 'Support Modules'],
      studyingDesc: 'Verify study certificates and access general study resources.',
      docsDesc: 'Official QISPOS portal documentation and student manuals.',
      genericCardDesc: 'Open this section in the BTU QISPOS portal.',
      subitemDescs: {
        prfAnmStudent: 'Register for upcoming module exams or cancel existing registrations.',
        examsinfosStudent: 'Review all currently registered module exams and schedules.',
        notenspiegelStudent: 'Inspect completed modules, credits, and your grade overview.',
        studentAuflage: 'View assigned support or conditional requirement modules.',
        verify: 'Verify the authenticity of official BTU study certificates.'
      },
      tableSearchPlaceholder: 'Filter table locally (module, code, term…)',
      treeSearchPlaceholder: 'Filter exam tree locally (module name or code…)',
      tableCount: (shown, total) => `${shown} of ${total} rows`,
      treeCount: (shown, total) => `${shown} of ${total} modules`,
      allCategoriesTab: 'All',
      registeredOnly: 'Registered only',
      expandAllCats: (n) => `Expand all ${n} categories`,
      expandingCats: (done, total) => `Opening category ${done} / ${total}…`,
      allCatsOpen: 'All categories open',
      loadingDetails: 'Loading details…',
      clearSearch: 'Clear search',
      dismissNotice: 'Dismiss notice'
    }
  };

  const T = COPY[LANG] || COPY.de;

  function createSvg(pathD, viewBox = '0 0 24 24') {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const paths = Array.isArray(pathD) ? pathD : [pathD];
    for (const d of paths) {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    }
    return svg;
  }

  const ICONS = {
    sun: () =>
      createSvg([
        'M12 3v2',
        'M12 19v2',
        'M4.93 4.93l1.41 1.41',
        'M17.66 17.66l1.41 1.41',
        'M3 12h2',
        'M19 12h2',
        'M4.93 19.07l1.41-1.41',
        'M17.66 6.34l1.41-1.41',
        'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z'
      ]),
    moon: () => createSvg('M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z'),
    clock: () => createSvg(['M12 6v6l4 2', 'M12 2a10 10 0 1 0 0 20a10 10 0 0 0 0-20z']),
    exams: () =>
      createSvg([
        'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2',
        'M9 3h6v4H9z',
        'M9 12h6',
        'M9 16h4'
      ]),
    book: () =>
      createSvg([
        'M4 19.5A2.5 2.5 0 0 1 6.5 17H20',
        'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'
      ]),
    doc: () =>
      createSvg([
        'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z',
        'M14 2v6h6',
        'M16 13H8',
        'M16 17H8'
      ]),
    help: () =>
      createSvg([
        'M12 2a10 10 0 1 0 0 20a10 10 0 0 0 0-20z',
        'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3',
        'M12 17h.01'
      ]),
    map: () =>
      createSvg([
        'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z',
        'M9 3v15',
        'M15 6v15'
      ])
  };

  // ---------- 1. Unified Header, Session Timer (in Navy Bar), Language Pill & Theme Toggle ----------

  function enhanceHeader() {
    const header = document.querySelector('.header_hisinone');
    if (header && !header.querySelector('.btu-brand')) {
      const homeLink = document.querySelector('.divloginstatus a.links3[href*="state=user&type=0"]');
      const brand = document.createElement('a');
      brand.className = 'btu-brand btu-injected';
      brand.href = homeLink ? homeLink.getAttribute('href') : '#';

      const mark = document.createElement('span');
      mark.className = 'btu-brand-mark';
      mark.textContent = 'BTU';

      const textWrap = document.createElement('span');
      textWrap.className = 'btu-brand-text';

      const title = document.createElement('span');
      title.className = 'btu-brand-title';
      title.textContent = 'BTU Cottbus-Senftenberg';

      const sub = document.createElement('span');
      sub.className = 'btu-brand-sub';
      sub.textContent = T.brandSub;

      textWrap.appendChild(title);
      textWrap.appendChild(sub);
      brand.appendChild(mark);
      brand.appendChild(textWrap);
      header.insertBefore(brand, header.firstChild);
    }

    // Place session timer neatly in the slim top navy bar right before Logout
    const statusBar = document.querySelector('.divloginstatus');
    if (statusBar && !statusBar.querySelector('.btu-session-pill')) {
      const logoutTag = statusBar.querySelector('logout[maxtime]');
      const rawMax = logoutTag ? parseInt(logoutTag.getAttribute('maxtime'), 10) : 30;
      const maxMinutes = Number.isFinite(rawMax) && rawMax > 0 && rawMax <= 240 ? rawMax : 30;
      const loadedAt = Date.now();

      const pill = document.createElement('span');
      pill.className = 'btu-session-pill btu-injected';
      pill.title = T.sessionTitle;
      pill.setAttribute('role', 'status');
      pill.style.order = '98';
      pill.appendChild(ICONS.clock());

      const pillText = document.createElement('span');
      pill.appendChild(pillText);

      function updateTimer() {
        const elapsedMin = (Date.now() - loadedAt) / 60000;
        const remaining = Math.max(0, Math.ceil(maxMinutes - elapsedMin));
        if (remaining <= 0) {
          pill.dataset.level = 'danger';
          pillText.textContent = T.sessionExpired;
        } else if (remaining <= 2) {
          pill.dataset.level = 'danger';
          pillText.textContent = `${T.sessionLabel} ~${remaining}m`;
        } else if (remaining <= 5) {
          pill.dataset.level = 'warn';
          pillText.textContent = `${T.sessionLabel} ~${remaining}m`;
        } else {
          pill.dataset.level = 'ok';
          pillText.textContent = `${T.sessionLabel} ~${remaining}m`;
        }
      }

      updateTimer();
      window.setInterval(updateTimer, 15000);
      statusBar.appendChild(pill);
    }

    const services = header ? header.querySelector('.services') : null;
    if (!services) return;

    // Upgrade native DE/EN language toggle with visible label
    const langLink = services.querySelector(
      'a[href*="state=user"][href*="type=5"][href*="language="]'
    );
    if (langLink && !langLink.querySelector('.btu-lang-label')) {
      const label = document.createElement('span');
      label.className = 'btu-lang-label btu-injected';
      label.textContent = T.switchToOther;
      langLink.appendChild(label);
    }

    // Light / Dark mode toggle
    if (!services.querySelector('.btu-theme-toggle')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btu-ctrl-btn btu-theme-toggle btu-injected';
      btn.setAttribute('aria-label', T.toggleThemeAria);

      function renderThemeBtn() {
        const isDark = document.documentElement.dataset.btuTheme === 'dark';
        btn.textContent = '';
        btn.appendChild(isDark ? ICONS.sun() : ICONS.moon());
        const span = document.createElement('span');
        span.textContent = isDark ? T.lightMode : T.darkMode;
        btn.appendChild(span);
      }

      btn.addEventListener('click', () => {
        const isDark = document.documentElement.dataset.btuTheme === 'dark';
        const nextTheme = isDark ? 'light' : 'dark';
        document.documentElement.dataset.btuTheme = nextTheme;
        document.documentElement.dataset.btuThemePref = nextTheme;
        renderThemeBtn();
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ theme: nextTheme });
        }
      });

      const observer = new MutationObserver(renderThemeBtn);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-btu-theme']
      });

      renderThemeBtn();
      services.appendChild(btn);
    }
  }

  // ---------- 2. Sidebar Polish ----------

  function enhanceSidebar() {
    const sidebar = document.getElementById('makronavigation');
    if (!sidebar || sidebar.querySelector('.btu-sidebar-heading')) return;

    const heading = document.createElement('div');
    heading.className = 'btu-sidebar-heading btu-injected';
    heading.textContent = T.sidebarTitle;
    sidebar.insertBefore(heading, sidebar.firstChild);
  }

  // ---------- 3. Announcement Banner Dismiss ----------

  function enhanceBanner() {
    const banner = document.querySelector('.globalmessage');
    if (!banner || banner.querySelector('.btu-banner-close')) return;
    if (!banner.textContent || !banner.textContent.trim()) return;

    banner.classList.add('btu-banner-has-close');
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btu-banner-close btu-injected';
    closeBtn.setAttribute('aria-label', T.dismissNotice);
    closeBtn.title = T.dismissNotice;
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => {
      banner.classList.add('btu-banner-dismissed');
    });
    banner.appendChild(closeBtn);
  }

  // ---------- 4. Quick-Access Bento Dashboard on Landing Page ----------

  function createDashboardCard({ href, title, desc, icon, primary, tags }) {
    const a = document.createElement('a');
    a.className = `btu-card${primary ? ' btu-card--primary' : ''}`;
    a.href = href;

    const head = document.createElement('div');
    head.className = 'btu-card-head';

    const iconWrap = document.createElement('span');
    iconWrap.className = 'btu-card-icon';
    iconWrap.appendChild(icon());

    const titleEl = document.createElement('span');
    titleEl.className = 'btu-card-title';
    titleEl.textContent = title;

    const arrow = document.createElement('span');
    arrow.className = 'btu-card-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';

    head.appendChild(iconWrap);
    head.appendChild(titleEl);
    head.appendChild(arrow);
    a.appendChild(head);

    if (desc) {
      const descEl = document.createElement('span');
      descEl.className = 'btu-card-desc';
      descEl.textContent = desc;
      a.appendChild(descEl);
    }

    if (tags && tags.length > 0) {
      const tagWrap = document.createElement('div');
      tagWrap.className = 'btu-card-tags';
      for (const tag of tags) {
        const chip = document.createElement('span');
        chip.className = 'btu-tag';
        chip.textContent = tag;
        tagWrap.appendChild(chip);
      }
      a.appendChild(tagWrap);
    }

    return a;
  }

  function enhanceLandingDashboard() {
    const contentBox = document.querySelector('.content_max_portal_qis');
    if (!contentBox || contentBox.querySelector('.btu-dashboard')) return;

    const hasPortalPicture = Boolean(contentBox.querySelector('img.pictures_portal_border'));
    const hasSubmenuList = Boolean(contentBox.querySelector('.mikronavi_list'));
    const hasDataTable = Boolean(contentBox.querySelector('table'));
    if (!hasPortalPicture || hasSubmenuList || hasDataTable) return;

    const mainCards = [];
    const utilityLinks = [];
    const seenHrefs = new Set();

    // Primary sidebar links (e.g. Exams)
    for (const link of document.querySelectorAll('#makronavigation ul.menue a[href]')) {
      const href = link.getAttribute('href');
      const label = (link.textContent || '').trim();
      if (!href || !label || href.includes('menu_open=') || seenHrefs.has(href)) continue;
      seenHrefs.add(href);

      const isExams = href.includes('studyPOSMenu');
      mainCards.push({
        href,
        title: label,
        desc: isExams ? T.examsDesc : T.genericCardDesc,
        icon: isExams ? ICONS.exams : ICONS.book,
        primary: isExams,
        tags: isExams ? T.examsTags : null
      });
    }

    // Secondary top tabs (All about studying, Documentation)
    for (const tab of document.querySelectorAll('.divlinks a.links2[href]')) {
      const href = tab.getAttribute('href');
      const label = (tab.textContent || '').trim();
      if (!href || !label || seenHrefs.has(href)) continue;
      seenHrefs.add(href);

      let desc = T.genericCardDesc;
      let icon = ICONS.book;
      if (href.includes('topitem=locallinks')) {
        desc = T.studyingDesc;
        icon = ICONS.book;
      } else if (href.includes('topitem=documents')) {
        desc = T.docsDesc;
        icon = ICONS.doc;
      }
      mainCards.push({ href, title: label, desc, icon, primary: false });
    }

    // Compact utility chips (Help, Sitemap)
    for (const link of document.querySelectorAll('.header_hisinone .services ol a[href]')) {
      const href = link.getAttribute('href');
      const label = (link.textContent || '').trim();
      if (!href || !label || seenHrefs.has(href)) continue;
      seenHrefs.add(href);
      utilityLinks.push({
        href,
        label,
        icon: href.includes('state=helpdoc') ? ICONS.help : ICONS.map
      });
    }

    if (mainCards.length === 0) return;

    contentBox.classList.add('btu-dashboard-active');

    const dashboard = document.createElement('section');
    dashboard.className = 'btu-dashboard btu-injected';
    dashboard.setAttribute('aria-label', 'Quick Access');

    const intro = document.createElement('p');
    intro.className = 'btu-dashboard-intro';
    intro.textContent = T.dashboardIntro;
    dashboard.appendChild(intro);

    const grid = document.createElement('div');
    grid.className = 'btu-card-grid';
    for (const card of mainCards) {
      grid.appendChild(createDashboardCard(card));
    }
    dashboard.appendChild(grid);

    if (utilityLinks.length > 0) {
      const utilRow = document.createElement('div');
      utilRow.className = 'btu-utility-row';
      for (const u of utilityLinks) {
        const chip = document.createElement('a');
        chip.className = 'btu-utility-chip';
        chip.href = u.href;
        chip.appendChild(u.icon());
        const txt = document.createElement('span');
        txt.textContent = u.label;
        chip.appendChild(txt);
        utilRow.appendChild(chip);
      }
      dashboard.appendChild(utilRow);
    }

    contentBox.appendChild(dashboard);
  }

  // ---------- 5. Upgrade Submenu Cards (.mikronavi_list) ----------

  function enhanceSubmenuCards() {
    const links = document.querySelectorAll('.mikronavi_list ul.liste > li > a.auflistung[href]');
    for (const link of links) {
      if (link.querySelector('.btu-subitem-desc')) continue;
      const href = link.getAttribute('href') || '';
      let desc = '';

      if (href.includes('state=prfAnmStudent')) desc = T.subitemDescs.prfAnmStudent;
      else if (href.includes('state=examsinfosStudent')) desc = T.subitemDescs.examsinfosStudent;
      else if (href.includes('state=notenspiegelStudent')) desc = T.subitemDescs.notenspiegelStudent;
      else if (href.includes('studentAuflage')) desc = T.subitemDescs.studentAuflage;
      else if (href.includes('state=verify')) desc = T.subitemDescs.verify;

      if (desc) {
        const sub = document.createElement('span');
        sub.className = 'btu-subitem-desc btu-injected';
        sub.textContent = desc;
        link.appendChild(sub);
      }
    }
  }

  // ---------- 6. Exam Tree Styling, Expand-All Categories & Inline Course Details ----------

  // Strictly locked same-origin helper: ONLY permits https://www.b-tu.de/qispos11/*
  // Zero third-party network access; behaves identically to clicking the portal link yourself.
  function isSameOriginQisposUrl(rawHref) {
    if (!rawHref) return false;
    try {
      const url = new URL(rawHref, window.location.origin);
      return url.origin === 'https://www.b-tu.de' && url.pathname.startsWith('/qispos11/');
    } catch {
      return false;
    }
  }

  async function fetchSameOriginQisposDoc(rawHref) {
    if (!isSameOriginQisposUrl(rawHref)) {
      throw new Error('Blocked non-QISPOS URL');
    }
    const url = new URL(rawHref, window.location.origin);
    const res = await window.fetch(url.toString(), {
      method: 'GET',
      credentials: 'same-origin'
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const html = await res.text();
    return new DOMParser().parseFromString(html, 'text/html');
  }

  // Find the primary anchor of a tree <li> even if wrapped in <span>/<div>/<nobr>/<font>
  function getOwnAnchor(li) {
    if (!li) return null;
    const direct = li.querySelector(':scope > a[href]');
    if (direct && (direct.textContent || '').trim()) return direct;
    const candidates = li.querySelectorAll('a[href]');
    for (const a of candidates) {
      // Must belong to this <li>, not to a nested <ul><li>
      if (a.closest('li') !== li) continue;
      if ((a.textContent || '').trim()) return a;
    }
    return direct || null;
  }

  function getOwnTextWithoutNestedLists(li) {
    let text = '';
    for (const node of li.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        text += ' ' + (node.textContent || '');
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'UL') {
        text += ' ' + (node.textContent || '');
      }
    }
    return text.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function isSlotDetailRow(li) {
    const txt = getOwnTextWithoutNestedLists(li);
    if (/^(datum|date|prüfer|examiner|termin|attempt)\s*:/i.test(txt)) return true;
    const links = Array.from(li.querySelectorAll('a[href]')).filter((a) => a.closest('li') === li);
    return links.some((a) => {
      const t = (a.textContent || '').toLowerCase();
      return t.includes('prüfung anmelden') || t.includes('register for exam');
    });
  }

  function isModuleRow(li) {
    const anchor = getOwnAnchor(li);
    const label = (anchor ? anchor.textContent : getOwnTextWithoutNestedLists(li)).trim();
    const hasLeadingCode = /^\d{4,6}\b/.test(label);
    const hasModuleIcon = Array.from(li.querySelectorAll('img'))
      .filter((img) => img.closest('li') === li)
      .some((img) => {
        const src = (img.getAttribute('src') || '').toLowerCase();
        const alt = (img.getAttribute('alt') || '').toLowerCase();
        return (
          src.includes('modul') ||
          src.includes('anm') ||
          alt.includes('modul') ||
          alt.includes('prüfung') ||
          alt.includes('exam')
        );
      });
    const hasInfoIcon = Array.from(li.querySelectorAll('a'))
      .filter((a) => a.closest('li') === li)
      .some((a) => {
        const title = (a.getAttribute('title') || '').toLowerCase();
        return (
          title.includes('info') ||
          Boolean(a.querySelector('img[src*="info"], img[alt*="info" i]'))
        );
      });
    return hasLeadingCode || hasModuleIcon || hasInfoIcon;
  }

  function isCollapsedCategoryRow(li) {
    if (li.querySelector(':scope > ul')) return false;
    if (isSlotDetailRow(li) || isModuleRow(li)) return false;
    const link = getOwnAnchor(li);
    if (!link) return false;
    const href = link.getAttribute('href') || '';
    if (!isSameOriginQisposUrl(href)) return false;
    const hasKontoIcon = Array.from(li.querySelectorAll('img'))
      .filter((img) => img.closest('li') === li)
      .some((img) => {
        const src = (img.getAttribute('src') || '').toLowerCase();
        const alt = (img.getAttribute('alt') || '').toLowerCase();
        return src.includes('konto') || src.includes('knoten') || alt.includes('konto') || alt.includes('account');
      });
    const isExpandLink = href.includes('expand=') || href.includes('nodeID=') || href.includes('auswahlBaum');
    return hasKontoIcon || isExpandLink;
  }

  function hasVisibleTreeContent(li) {
    if (getOwnAnchor(li)) return true;
    return getOwnTextWithoutNestedLists(li).length > 0;
  }

  function classifyAndStyleTree(treeRoot) {
    treeRoot.classList.add('btu-tree-root');
    const allItems = Array.from(treeRoot.querySelectorAll('li'));
    const moduleItems = [];
    const collapsedCategories = [];

    for (const li of allItems) {
      li.classList.remove(
        'btu-tree-empty',
        'btu-tree-folder',
        'btu-tree-collapsed-cat',
        'btu-tree-leaf',
        'btu-tree-slot'
      );

      const hasVisible = hasVisibleTreeContent(li);
      const hasLinks = Boolean(getOwnAnchor(li));
      const hasChildUl = Boolean(li.querySelector(':scope > ul'));

      if (!hasVisible && !hasChildUl) {
        li.classList.add('btu-tree-empty');
        continue;
      }

      if (isSlotDetailRow(li)) {
        li.classList.add('btu-tree-slot');
      } else if (isModuleRow(li)) {
        li.classList.add('btu-tree-leaf');
        moduleItems.push(li);
      } else if (hasChildUl) {
        li.classList.add('btu-tree-folder');
      } else if (isCollapsedCategoryRow(li)) {
        li.classList.add('btu-tree-folder', 'btu-tree-collapsed-cat');
        collapsedCategories.push(li);
      } else if (hasLinks) {
        li.classList.add('btu-tree-leaf');
        moduleItems.push(li);
      }

      // Style Register & Cancel action links as crisp pills
      const links = Array.from(li.querySelectorAll('a[href]')).filter((a) => a.closest('li') === li);
      for (const a of links) {
        const href = (a.getAttribute('href') || '').toLowerCase();
        const txt = (a.textContent || '').toLowerCase();
        if (
          href.includes('storno') ||
          href.includes('abmeld') ||
          txt.includes('stornieren') ||
          txt.includes('deregister') ||
          txt.includes('cancel')
        ) {
          a.classList.add('btu-tree-cancel');
        } else if (
          txt.includes('prüfung anmelden') ||
          txt.includes('register for exam') ||
          href.includes('anmeld')
        ) {
          if (isSlotDetailRow(li) || txt.includes('anmelden') || txt.includes('register')) {
            a.classList.add('btu-tree-register');
          }
        }
      }

      // Restyle raw red inline warnings inside the tree as calm readable callouts
      const warningCandidates = li.querySelectorAll(
        'font[color], span[style*="color"], div[style*="color"], p[style*="color"], .warnung, .hinweis, .red, .error'
      );
      for (const warn of warningCandidates) {
        if (warn.closest('.btu-tree-warning')) continue;
        const textLen = (warn.textContent || '').trim().length;
        if (textLen < 25) continue;
        const inlineStyle = (warn.getAttribute('style') || '').toLowerCase();
        const colorAttr = (warn.getAttribute('color') || '').toLowerCase();
        const computedColor = window.getComputedStyle(warn).color || '';
        const isRed =
          colorAttr.includes('red') ||
          colorAttr.includes('ff0000') ||
          inlineStyle.includes('red') ||
          inlineStyle.includes('#ff') ||
          computedColor === 'rgb(255, 0, 0)' ||
          warn.classList.contains('warnung') ||
          warn.classList.contains('hinweis') ||
          warn.classList.contains('red');
        if (isRed) {
          warn.classList.add('btu-tree-warning');
        }
      }
    }

    // Collect top-level category folders for the Tab Bar
    const categoryFolders = Array.from(treeRoot.querySelectorAll('li.btu-tree-folder')).filter((li) => {
      const modulesInside = li.querySelectorAll('li.btu-tree-leaf').length;
      if (modulesInside === 0 && !li.classList.contains('btu-tree-collapsed-cat')) return false;
      // Skip wrapper nodes that contain child category folders (e.g. "Total Account" or degree title)
      const hasNestedCategoryFolder = Array.from(li.querySelectorAll(':scope > ul > li.btu-tree-folder')).length > 0;
      return !hasNestedCategoryFolder;
    });

    return { moduleItems, collapsedCategories, categoryFolders };
  }

  function findMainTreeInDoc(doc) {
    const area = doc.querySelector('.content_max_portal_qis, .content_max, .content');
    if (!area) return null;
    const uls = Array.from(area.querySelectorAll('ul')).filter((ul) => {
      if (ul.closest('.mikronavi_list') || ul.classList.contains('liste') || ul.classList.contains('menue')) {
        return false;
      }
      if (ul.parentElement && ul.parentElement.closest('ul')) return false;
      const isNestedTree = Boolean(ul.querySelector('ul li'));
      const isTreelist = ul.classList.contains('treelist') || Boolean(ul.querySelector('li.treelist'));
      const hasManyIconLinks = ul.querySelectorAll('li a[href]').length >= 3 && Boolean(ul.querySelector('li img'));
      return isNestedTree || isTreelist || hasManyIconLinks;
    });
    return uls[0] || null;
  }

  function enhanceExamTree() {
    const mainArea = document.querySelector('.content_max_portal_qis, .content_max, .content');
    if (!mainArea) return;

    const treeRoot = findMainTreeInDoc(document);
    if (!treeRoot || treeRoot.dataset.btuTreeEnhanced === '1') return;
    treeRoot.dataset.btuTreeEnhanced = '1';

    let state = classifyAndStyleTree(treeRoot);

    // Build Search + Expand-All Categories toolbar
    const toolbar = document.createElement('div');
    toolbar.className = 'btu-table-toolbar btu-injected';

    const searchWrap = document.createElement('div');
    searchWrap.className = 'btu-table-search-wrap';

    const input = document.createElement('input');
    input.type = 'search';
    input.className = 'btu-table-search-input';
    input.placeholder = T.treeSearchPlaceholder;
    input.setAttribute('aria-label', T.treeSearchPlaceholder);
    input.autocomplete = 'off';
    input.spellcheck = false;

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'btu-table-search-clear';
    clearBtn.setAttribute('aria-label', T.clearSearch);
    clearBtn.title = T.clearSearch;
    clearBtn.textContent = '×';

    searchWrap.appendChild(input);
    searchWrap.appendChild(clearBtn);

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'btu-toolbar-actions';

    const regFilterBtn = document.createElement('button');
    regFilterBtn.type = 'button';
    regFilterBtn.className = 'btu-filter-chip';
    regFilterBtn.textContent = T.registeredOnly;
    let onlyRegistered = false;

    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = 'btu-expand-btn is-hidden';
    expandBtn.hidden = true;

    const countEl = document.createElement('span');
    countEl.className = 'btu-table-count';

    actionsWrap.appendChild(regFilterBtn);
    actionsWrap.appendChild(expandBtn);
    actionsWrap.appendChild(countEl);

    toolbar.appendChild(searchWrap);
    toolbar.appendChild(actionsWrap);

    treeRoot.parentNode.insertBefore(toolbar, treeRoot);

    // Category Tab Bar (All + one tab per category folder)
    const tabBar = document.createElement('div');
    tabBar.className = 'btu-cat-tabs btu-injected';
    tabBar.setAttribute('role', 'tablist');
    toolbar.insertAdjacentElement('afterend', tabBar);

    let activeTabKey = '__all__';

    function getCategoryLabel(folderLi) {
      const a = getOwnAnchor(folderLi);
      const raw = (a ? a.textContent : getOwnTextWithoutNestedLists(folderLi)) || '';
      return raw.replace(/\s+/g, ' ').trim();
    }

    function renderCategoryTabs() {
      tabBar.textContent = '';
      const folders = state.categoryFolders || [];
      if (folders.length < 2) {
        tabBar.style.display = 'none';
        return;
      }
      tabBar.style.display = '';

      function makeTab(key, label, count) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btu-cat-tab${activeTabKey === key ? ' is-active' : ''}`;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', activeTabKey === key ? 'true' : 'false');

        const txt = document.createElement('span');
        txt.textContent = label;
        btn.appendChild(txt);

        const badge = document.createElement('span');
        badge.className = 'btu-cat-count';
        badge.textContent = String(count);
        btn.appendChild(badge);

        btn.addEventListener('click', () => {
          activeTabKey = key;
          renderCategoryTabs();
          applyTreeFilter();
        });
        return btn;
      }

      tabBar.appendChild(makeTab('__all__', T.allCategoriesTab, state.moduleItems.length));

      folders.forEach((folderLi, idx) => {
        const label = getCategoryLabel(folderLi);
        if (!label) return;
        const count = folderLi.querySelectorAll('li.btu-tree-leaf').length;
        const key = `cat-${idx}`;
        folderLi.dataset.btuCatKey = key;
        tabBar.appendChild(makeTab(key, label, count));
      });
    }

    function syncExpandButton() {
      const n = state.collapsedCategories.length;
      if (n > 0) {
        expandBtn.classList.remove('is-hidden');
        expandBtn.hidden = false;
        expandBtn.disabled = false;
        expandBtn.textContent = T.expandAllCats(n);
      } else {
        expandBtn.classList.add('is-hidden');
        expandBtn.hidden = true;
      }
    }

    function applyTreeFilter() {
      const raw = input.value.trim().toLowerCase();
      const terms = raw ? raw.split(/\s+/).filter(Boolean) : [];
      const isSearching = terms.length > 0;
      const effectiveTab = isSearching ? '__all__' : activeTabKey;
      let shown = 0;

      // Mark modules that contain a cancel/deregister action (already registered!)
      let regCount = 0;
      for (const li of state.moduleItems) {
        const isReg = Boolean(li.querySelector('a.btu-tree-cancel'));
        li.classList.toggle('btu-has-registered', isReg);
        if (isReg) regCount += 1;
      }
      regFilterBtn.hidden = regCount === 0;
      regFilterBtn.style.display = regCount === 0 ? 'none' : '';
      regFilterBtn.textContent = `${T.registeredOnly} (${regCount})`;
      regFilterBtn.classList.toggle('is-active', onlyRegistered);

      treeRoot.classList.toggle('is-tab-filtered', effectiveTab !== '__all__');

      // Determine active category folder when a specific tab is selected
      const activeFolder =
        effectiveTab === '__all__'
          ? null
          : state.categoryFolders.find((f) => f.dataset.btuCatKey === effectiveTab) || null;

      for (const f of state.categoryFolders) {
        f.classList.toggle('btu-active-cat-folder', f === activeFolder);
      }

      for (const li of state.moduleItems) {
        const inActiveTab = !activeFolder || activeFolder.contains(li);
        if (!inActiveTab) {
          li.classList.add('btu-tree-hidden');
          continue;
        }
        if (onlyRegistered && !li.classList.contains('btu-has-registered')) {
          li.classList.add('btu-tree-hidden');
          continue;
        }
        if (!isSearching) {
          li.classList.remove('btu-tree-hidden');
          shown += 1;
        } else {
          const hay = (li.textContent || '').toLowerCase();
          const match = terms.every((term) => hay.includes(term));
          li.classList.toggle('btu-tree-hidden', !match);
          if (match) shown += 1;
        }
      }

      // Show/hide folders based on whether they belong to the active tab / have visible modules
      const folders = Array.from(treeRoot.querySelectorAll('li.btu-tree-folder')).reverse();
      for (const folder of folders) {
        if (!isSearching && !activeFolder && !onlyRegistered) {
          folder.classList.remove('btu-tree-hidden');
          continue;
        }
        if (activeFolder && !onlyRegistered && (folder === activeFolder || folder.contains(activeFolder))) {
          folder.classList.remove('btu-tree-hidden');
          continue;
        }
        if (activeFolder && !onlyRegistered) {
          folder.classList.add('btu-tree-hidden');
          continue;
        }
        const hasVisibleChild = Boolean(
          folder.querySelector('li.btu-tree-leaf:not(.btu-tree-hidden)')
        );
        const ownHeading = getCategoryLabel(folder).toLowerCase();
        const folderMatches = isSearching && terms.every((term) => ownHeading.includes(term));
        folder.classList.toggle('btu-tree-hidden', !hasVisibleChild && !folderMatches);
      }

      clearBtn.classList.toggle('is-visible', raw.length > 0);
      countEl.textContent = T.treeCount(shown, state.moduleItems.length);
    }

    regFilterBtn.addEventListener('click', () => {
      onlyRegistered = !onlyRegistered;
      applyTreeFilter();
    });

    async function expandAllCollapsedCategories() {
      const MAX_REQUESTS = 20;
      const visitedHrefs = new Set();
      let openedCount = 0;
      let latestDoc = null;

      expandBtn.classList.remove('is-hidden');
      expandBtn.hidden = false;
      expandBtn.disabled = true;

      try {
        for (let pass = 0; pass < 3; pass += 1) {
          const sourceRoot = latestDoc ? findMainTreeInDoc(latestDoc) : treeRoot;
          if (!sourceRoot) break;

          const currentCollapsed = Array.from(sourceRoot.querySelectorAll('li')).filter((li) =>
            isCollapsedCategoryRow(li)
          );
          const toOpen = currentCollapsed
            .map((li) => getOwnAnchor(li)?.getAttribute('href'))
            .filter((href) => href && isSameOriginQisposUrl(href) && !visitedHrefs.has(href));

          if (toOpen.length === 0) break;

          for (const href of toOpen) {
            if (openedCount >= MAX_REQUESTS) break;
            visitedHrefs.add(href);
            openedCount += 1;
            expandBtn.textContent = T.expandingCats(openedCount, openedCount + toOpen.length - 1);
            latestDoc = await fetchSameOriginQisposDoc(href);
          }
        }

        if (latestDoc) {
          const newTree = findMainTreeInDoc(latestDoc);
          if (newTree) {
            treeRoot.replaceChildren(...Array.from(newTree.children).map((n) => document.importNode(n, true)));
            state = classifyAndStyleTree(treeRoot);
            activeTabKey = '__all__';
            renderCategoryTabs();
            syncExpandButton();
            applyTreeFilter();
            return;
          }
        }
      } catch {
        syncExpandButton();
        return;
      }

      syncExpandButton();
    }

    // Sequentially expand all collapsed categories via same-origin QISPOS links
    expandBtn.addEventListener('click', expandAllCollapsedCategories);

    // Inline expand/collapse for clicking a module (keeps scroll, active tab & search filter!)
    treeRoot.addEventListener('click', async (e) => {
      const link = e.target.closest('a[href]');
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      // Never intercept Register, Cancel, or Info (i) links
      if (
        link.classList.contains('btu-tree-register') ||
        link.classList.contains('btu-tree-cancel') ||
        link.querySelector('img[src*="info"]') ||
        (link.getAttribute('target') && link.getAttribute('target') !== '_self')
      ) {
        return;
      }

      const li = link.closest('li');
      if (!li || !li.classList.contains('btu-tree-leaf')) return;

      const primaryLink = getOwnAnchor(li);
      if (link !== primaryLink) return;

      const href = link.getAttribute('href');
      if (!isSameOriginQisposUrl(href)) return;
      if (!href.includes('auswahlBaum') && !href.includes('expand=') && !href.includes('nodeID=')) {
        return;
      }

      e.preventDefault();

      li.classList.add('is-loading');
      let badge = li.querySelector(':scope > .btu-inline-loading');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'btu-inline-loading btu-injected';
        badge.textContent = T.loadingDetails;
        primaryLink.insertAdjacentElement('afterend', badge);
      }

      try {
        const doc = await fetchSameOriginQisposDoc(href);
        const updatedTree = findMainTreeInDoc(doc);
        if (!updatedTree) {
          window.location.href = href;
          return;
        }

        const targetLabel = (primaryLink.textContent || '').trim();
        const updatedLi = Array.from(updatedTree.querySelectorAll('li')).find((cand) => {
          const a = getOwnAnchor(cand);
          return a && (a.textContent || '').trim() === targetLabel;
        });

        if (!updatedLi) {
          window.location.href = href;
          return;
        }

        const imported = document.importNode(updatedLi, true);
        li.replaceChildren(...Array.from(imported.childNodes));
        li.classList.remove('is-loading');

        state = classifyAndStyleTree(treeRoot);
        renderCategoryTabs();
        syncExpandButton();
        applyTreeFilter();
      } catch {
        window.location.href = href;
      }
    });

    input.addEventListener('input', applyTreeFilter);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
      else if (e.key === 'Escape') {
        input.value = '';
        applyTreeFilter();
      }
    });
    clearBtn.addEventListener('click', () => {
      input.value = '';
      applyTreeFilter();
      input.focus();
    });

    renderCategoryTabs();
    syncExpandButton();
    applyTreeFilter();

    // Auto-expand collapsed categories by default so the tab bar & global search work immediately
    if (state.collapsedCategories.length > 0 && state.collapsedCategories.length <= 20) {
      expandAllCollapsedCategories();
    }
  }

  // ---------- 7. Local Table Search & Responsive Scroll ----------

  function isDataTable(table) {
    if (table.parentElement && table.parentElement.closest('table')) return false;
    const rows = Array.from(table.querySelectorAll(':scope > tbody > tr, :scope > tr'));
    if (rows.length < 3) return false;

    return Boolean(
      table.querySelector(
        'th, .tabelleheader, .tabelle1, .tabelle1_alignleft, .tabelle1_aligncenter, .tabelle1_alignright, .qis_konto, .qis_kontoOnTop, .mod_n, .mod_n_odd, .mod_n_even'
      )
    );
  }

  function enhanceDataTables() {
    const mainArea = document.querySelector('.content_max_portal_qis, .content_max, .content');
    if (!mainArea) return;

    const tables = Array.from(mainArea.querySelectorAll('table'));
    for (const table of tables) {
      if (table.dataset.btuTableEnhanced === '1') continue;
      if (!isDataTable(table)) continue;

      table.dataset.btuTableEnhanced = '1';

      const scrollWrap = document.createElement('div');
      scrollWrap.className = 'btu-table-scroll';
      table.parentNode.insertBefore(scrollWrap, table);
      scrollWrap.appendChild(table);

      const allRows = Array.from(table.querySelectorAll(':scope > tbody > tr, :scope > tr'));
      const dataRows = allRows.filter((tr) => {
        if (tr.closest('thead')) return false;
        const cells = Array.from(tr.children);
        if (cells.length === 0) return false;
        const isHeaderRow = cells.every(
          (cell) => cell.tagName === 'TH' || cell.classList.contains('tabelleheader')
        );
        return !isHeaderRow;
      });

      if (dataRows.length < 3) continue;

      const toolbar = document.createElement('div');
      toolbar.className = 'btu-table-toolbar btu-injected';

      const searchWrap = document.createElement('div');
      searchWrap.className = 'btu-table-search-wrap';

      const input = document.createElement('input');
      input.type = 'search';
      input.className = 'btu-table-search-input';
      input.placeholder = T.tableSearchPlaceholder;
      input.setAttribute('aria-label', T.tableSearchPlaceholder);
      input.autocomplete = 'off';
      input.spellcheck = false;

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btu-table-search-clear';
      clearBtn.setAttribute('aria-label', T.clearSearch);
      clearBtn.title = T.clearSearch;
      clearBtn.textContent = '×';

      searchWrap.appendChild(input);
      searchWrap.appendChild(clearBtn);

      const countEl = document.createElement('span');
      countEl.className = 'btu-table-count';
      countEl.textContent = T.tableCount(dataRows.length, dataRows.length);

      toolbar.appendChild(searchWrap);
      toolbar.appendChild(countEl);

      scrollWrap.parentNode.insertBefore(toolbar, scrollWrap);

      function applyFilter() {
        const raw = input.value.trim().toLowerCase();
        const terms = raw ? raw.split(/\s+/).filter(Boolean) : [];
        let shown = 0;

        for (const tr of dataRows) {
          if (terms.length === 0) {
            tr.classList.remove('btu-row-hidden');
            shown += 1;
          } else {
            const hay = (tr.textContent || '').toLowerCase();
            const match = terms.every((term) => hay.includes(term));
            tr.classList.toggle('btu-row-hidden', !match);
            if (match) shown += 1;
          }
        }

        clearBtn.classList.toggle('is-visible', raw.length > 0);
        countEl.textContent = T.tableCount(shown, dataRows.length);
      }

      input.addEventListener('input', applyFilter);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') e.preventDefault();
        else if (e.key === 'Escape') {
          input.value = '';
          applyFilter();
        }
      });
      clearBtn.addEventListener('click', () => {
        input.value = '';
        applyFilter();
        input.focus();
      });
    }
  }

  // ---------- 8. Accessibility Polish ----------

  function enhanceAccessibility() {
    const mainArea = document.querySelector('.content_max_portal_qis, .content_max, .content');
    if (mainArea && !document.querySelector('main, [role="main"]')) {
      mainArea.setAttribute('role', 'main');
    }

    const nav = document.getElementById('makronavigation');
    if (nav && !nav.getAttribute('role')) {
      nav.setAttribute('role', 'navigation');
    }

    const spacers = document.querySelectorAll(
      'img[src*="his_strich.gif"], img[src*="his_strich_blau.gif"], img[src*="spacer.gif"]'
    );
    for (const img of spacers) {
      img.setAttribute('alt', '');
      img.setAttribute('aria-hidden', 'true');
    }

    const hisLogo = document.querySelector('.divfoot_logo img[src*="his_logoklein"]');
    if (hisLogo) {
      hisLogo.setAttribute('alt', 'HIS eG');
    }

    const statusLinks = document.querySelectorAll('.divloginstatus a[href]');
    for (const a of statusLinks) {
      const hasMedia = Boolean(a.querySelector('img, svg'));
      const text = (a.textContent || '').replace(/\u00a0/g, ' ').trim();
      if (!hasMedia && !text) {
        a.classList.add('btu-empty-link');
        a.setAttribute('aria-hidden', 'true');
        a.setAttribute('tabindex', '-1');
      }
    }
  }

  function enhanceFooterCredit() {
    const foot = document.querySelector('.divfoot');
    if (!foot || foot.querySelector('.btu-ext-credit')) return;

    const credit = document.createElement('div');
    credit.className = 'btu-ext-credit btu-injected';

    const by = document.createElement('span');
    by.textContent = 'BTU QISPOS Enhancer v2.3.0 · by Shazim Ali Mughal';

    const sep = document.createElement('span');
    sep.textContent = '·';
    sep.setAttribute('aria-hidden', 'true');

    const feedback = document.createElement('a');
    feedback.href = 'https://github.com/xHarry26/btu-portal-extension/issues';
    feedback.target = '_blank';
    feedback.rel = 'noopener noreferrer';
    feedback.textContent = LANG === 'de' ? 'Feedback / Feature-Wunsch' : 'Feedback / Feature request';

    credit.appendChild(by);
    credit.appendChild(sep);
    credit.appendChild(feedback);
    foot.appendChild(credit);
  }

  enhanceHeader();
  enhanceSidebar();
  enhanceBanner();
  enhanceLandingDashboard();
  enhanceSubmenuCards();
  enhanceExamTree();
  enhanceDataTables();
  enhanceAccessibility();
  enhanceFooterCredit();
})();
