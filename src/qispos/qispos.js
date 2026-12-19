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

  if (document.documentElement.dataset.btuInit === '1') return;

  // Curated BTU student links shared between QISPOS 11 & myBTU
  const BTU_IMPORTANT_LINKS = [
    {
      title: 'Exam Portal',
      href: 'https://www.b-tu.de/qispos11/',
      desc: 'Exam registration and grade overview. Register here before sitting any course exam.'
    },
    {
      title: 'Moodle Portal',
      href: 'https://www.b-tu.de/elearning/btu/my/',
      desc: 'Course materials and assignments. Limited courses may require an enrollment key.'
    },
    {
      title: 'Project Portal',
      href: 'https://www.b-tu.de/elearning/projekte/?lang=en',
      desc: 'BTU projects, events, German language courses, qualifications, and trainings.'
    },
    {
      title: 'Student Service',
      href: 'https://www.b-tu.de/myBTU/',
      desc: 'Semester fee bills, enrollment certificates, transcripts, personal details, and requests.'
    },
    {
      title: 'GitLab Account',
      href: 'https://git.informatik.tu-cottbus.de/',
      desc: 'BTU-hosted GitLab for official course repos and personal coding projects.'
    },
    {
      title: 'Web Mail',
      href: 'https://www.b-tu.de/webmail/',
      desc: 'Official BTU email inbox for communication with university offices and lecturers.'
    },
    {
      title: 'Semester Ticket',
      href: 'https://fsr-ai.de/semester-ticket',
      desc: 'Regional trains, S-Bahn, buses, boats, and trams covered by your semester ticket.'
    },
    {
      title: 'Cottbus Guide',
      href: 'https://drive.google.com/drive/folders/1pNFKhZh3OrxGtEFzuS-OwK43_vnVf8R_',
      desc: 'Student living guide for Cottbus: banks, SIM cards, gyms, groceries, jobs, and more.'
    },
    {
      title: 'BTU Cloud',
      href: 'https://www.b-tu.de/owncloud/apps/files/files',
      desc: 'Cloud storage to sync and share files or folders with students, lecturers, or via links.'
    },
    {
      title: 'Email Forwarding',
      href: 'https://www.b-tu.de/account/index?cmd=setforward',
      desc: 'Forward your BTU emails automatically to your personal email inbox.'
    },
    {
      title: 'BTU MOFI',
      href: 'https://btu-mofi.com/',
      desc: 'Module finder and student community portal for BTU Cottbus-Senftenberg.'
    }
  ];

  const BTU_MOBILE_APPS = [
    {
      label: 'Android App',
      href: 'https://play.google.com/store/apps/details?id=eu.campusapp.android.beta&hl=de'
    },
    {
      label: 'iOS App',
      href: 'https://apps.apple.com/de/app/btu-campus-app/id626792261'
    }
  ];

  function createBtuLinksHub(headingText) {
    const section = document.createElement('section');
    section.className = 'btu-links-hub btu-injected';
    section.id = 'btu-links-hub';
    section.setAttribute('aria-label', headingText);

    const h = document.createElement('h2');
    h.className = 'btu-links-heading';
    h.textContent = headingText;
    section.appendChild(h);

    const grid = document.createElement('div');
    grid.className = 'btu-links-grid';

    for (const item of BTU_IMPORTANT_LINKS) {
      const a = document.createElement('a');
      a.className = 'btu-link-card';
      a.href = item.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const title = document.createElement('div');
      title.className = 'btu-link-card-title';
      const titleText = document.createElement('span');
      titleText.textContent = item.title;
      const arrow = document.createElement('span');
      arrow.className = 'btu-link-card-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      title.appendChild(titleText);
      title.appendChild(arrow);

      const desc = document.createElement('div');
      desc.className = 'btu-link-card-desc';
      desc.textContent = item.desc;

      a.appendChild(title);
      a.appendChild(desc);
      grid.appendChild(a);
    }

    section.appendChild(grid);

    // Mobile Application strip
    const appBanner = document.createElement('div');
    appBanner.className = 'btu-app-banner';

    const appInfo = document.createElement('div');
    appInfo.className = 'btu-app-info';
    const appTitle = document.createElement('div');
    appTitle.className = 'btu-app-title';
    appTitle.textContent = 'BTU Campus Mobile App';
    const appDesc = document.createElement('div');
    appDesc.className = 'btu-app-desc';
    appDesc.textContent =
      'Manage courses, access Moodle and Webmail, check grades, and build your course schedule on mobile.';
    appInfo.appendChild(appTitle);
    appInfo.appendChild(appDesc);

    const appActions = document.createElement('div');
    appActions.className = 'btu-app-actions';
    for (const app of BTU_MOBILE_APPS) {
      const btn = document.createElement('a');
      btn.className = 'btu-app-btn';
      btn.href = app.href;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
      btn.textContent = `${app.label} ↗`;
      appActions.appendChild(btn);
    }

    appBanner.appendChild(appInfo);
    appBanner.appendChild(appActions);
    section.appendChild(appBanner);

    return section;
  }

  // ---------- Floating Bottom-Left "BTU Hub" Popover (Links + Settings + About) ----------

  function initFloatingHubPopover() {
    if (document.querySelector('.btu-fab-wrap')) return;

    const PREF_DEFAULTS = {
      enabled: true,
      theme: 'light',
      density: 'comfortable',
      showTableSearch: true,
      showSessionTimer: true
    };

    const wrap = document.createElement('div');
    wrap.className = 'btu-fab-wrap';

    const popover = document.createElement('section');
    popover.className = 'btu-popover';
    popover.setAttribute('role', 'dialog');
    popover.setAttribute('aria-label', 'BTU Hub');
    popover.hidden = true;

    // Header
    const head = document.createElement('div');
    head.className = 'btu-pop-head';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'btu-pop-title';
    const strong = document.createElement('strong');
    strong.textContent = 'BTU Hub';
    const sub = document.createElement('span');
    sub.textContent = 'Links, settings & feedback · v3.6.0';
    titleWrap.appendChild(strong);
    titleWrap.appendChild(sub);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btu-pop-close';
    closeBtn.setAttribute('aria-label', 'Close BTU Hub');
    closeBtn.textContent = '×';

    head.appendChild(titleWrap);
    head.appendChild(closeBtn);
    popover.appendChild(head);

    // Tabs (BTU Links | Settings)
    const tabRow = document.createElement('div');
    tabRow.className = 'btu-pop-tabs';
    tabRow.setAttribute('role', 'tablist');

    const linksTab = document.createElement('button');
    linksTab.type = 'button';
    linksTab.className = 'btu-pop-tab is-active';
    linksTab.textContent = 'BTU Links';

    const settingsTab = document.createElement('button');
    settingsTab.type = 'button';
    settingsTab.className = 'btu-pop-tab';
    settingsTab.textContent = 'Settings';

    tabRow.appendChild(linksTab);
    tabRow.appendChild(settingsTab);
    popover.appendChild(tabRow);

    // Body
    const body = document.createElement('div');
    body.className = 'btu-pop-body';

    // Panel 1: BTU Links
    const linksPanel = document.createElement('div');
    linksPanel.className = 'btu-pop-panel';

    const linksList = document.createElement('div');
    linksList.className = 'btu-pop-links-list';
    for (const item of BTU_IMPORTANT_LINKS) {
      const a = document.createElement('a');
      a.className = 'btu-pop-link-item';
      a.href = item.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const t = document.createElement('span');
      t.className = 'btu-pop-link-title';
      const tn = document.createElement('span');
      tn.textContent = item.title;
      const arr = document.createElement('span');
      arr.textContent = '↗';
      arr.setAttribute('aria-hidden', 'true');
      t.appendChild(tn);
      t.appendChild(arr);

      const d = document.createElement('span');
      d.className = 'btu-pop-link-desc';
      d.textContent = item.desc;

      a.appendChild(t);
      a.appendChild(d);
      linksList.appendChild(a);
    }
    linksPanel.appendChild(linksList);

    const appsRow = document.createElement('div');
    appsRow.className = 'btu-pop-apps';
    for (const app of BTU_MOBILE_APPS) {
      const ab = document.createElement('a');
      ab.className = 'btu-pop-app-btn';
      ab.href = app.href;
      ab.target = '_blank';
      ab.rel = 'noopener noreferrer';
      ab.textContent = `${app.label} ↗`;
      appsRow.appendChild(ab);
    }
    linksPanel.appendChild(appsRow);

    // Panel 2: Settings (synced with chrome.storage.local)
    const settingsPanel = document.createElement('div');
    settingsPanel.className = 'btu-pop-panel';
    settingsPanel.hidden = true;

    const settingsList = document.createElement('div');
    settingsList.className = 'btu-pop-settings';

    function savePref(patch) {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set(patch);
      }
      // Apply immediately to current page
      if ('enabled' in patch) {
        document.documentElement.dataset.btuEnhanced = patch.enabled ? 'true' : 'false';
      }
      if ('density' in patch) {
        document.documentElement.dataset.btuDensity = patch.density;
      }
      if ('showTableSearch' in patch) {
        document.documentElement.dataset.btuTableSearch = patch.showTableSearch ? 'true' : 'false';
      }
      if ('showSessionTimer' in patch) {
        document.documentElement.dataset.btuSessionTimer = patch.showSessionTimer ? 'true' : 'false';
      }
      if ('theme' in patch) {
        document.documentElement.dataset.btuThemePref = patch.theme;
        if (patch.theme === 'system') {
          const isDark =
            window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
          document.documentElement.dataset.btuTheme = isDark ? 'dark' : 'light';
        } else {
          document.documentElement.dataset.btuTheme = patch.theme;
        }
      }
    }

    function makeToggleRow(labelText, key) {
      const lbl = document.createElement('label');
      lbl.className = 'btu-pop-toggle-row';
      const span = document.createElement('span');
      span.textContent = labelText;
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.addEventListener('change', () => savePref({ [key]: chk.checked }));
      lbl.appendChild(span);
      lbl.appendChild(chk);
      return { el: lbl, input: chk };
    }

    function makeSegGroup(labelText, options, key) {
      const g = document.createElement('div');
      const l = document.createElement('div');
      l.className = 'btu-pop-group-label';
      l.textContent = labelText;
      g.appendChild(l);

      const seg = document.createElement('div');
      seg.className = 'btu-pop-seg';
      const buttons = [];
      for (const opt of options) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btu-pop-seg-btn';
        b.textContent = opt.label;
        b.dataset.value = opt.value;
        b.addEventListener('click', () => {
          savePref({ [key]: opt.value });
          for (const other of buttons) {
            other.classList.toggle('is-active', other === b);
          }
        });
        buttons.push(b);
        seg.appendChild(b);
      }
      g.appendChild(seg);
      return { el: g, buttons };
    }

    const enabledRow = makeToggleRow('Enable Enhanced UI', 'enabled');
    const themeGroup = makeSegGroup(
      'Appearance',
      [
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
        { label: 'System', value: 'system' }
      ],
      'theme'
    );
    const densityGroup = makeSegGroup(
      'Table Density',
      [
        { label: 'Comfortable', value: 'comfortable' },
        { label: 'Compact', value: 'compact' }
      ],
      'density'
    );
    const searchRow = makeToggleRow('Local search bar', 'showTableSearch');
    const timerRow = makeToggleRow('Session idle timer', 'showSessionTimer');

    settingsList.appendChild(enabledRow.el);
    settingsList.appendChild(themeGroup.el);
    settingsList.appendChild(densityGroup.el);
    settingsList.appendChild(searchRow.el);
    settingsList.appendChild(timerRow.el);
    settingsPanel.appendChild(settingsList);

    function syncSettingsUi(prefs) {
      const p = Object.assign({}, PREF_DEFAULTS, prefs || {});
      enabledRow.input.checked = p.enabled !== false;
      searchRow.input.checked = p.showTableSearch !== false;
      timerRow.input.checked = p.showSessionTimer !== false;
      for (const b of themeGroup.buttons) {
        b.classList.toggle('is-active', b.dataset.value === p.theme);
      }
      for (const b of densityGroup.buttons) {
        b.classList.toggle('is-active', b.dataset.value === p.density);
      }
    }

    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(PREF_DEFAULTS, syncSettingsUi);
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local') {
          chrome.storage.local.get(PREF_DEFAULTS, syncSettingsUi);
        }
      });
    } else {
      syncSettingsUi(PREF_DEFAULTS);
    }

    body.appendChild(linksPanel);
    body.appendChild(settingsPanel);
    popover.appendChild(body);

    // Footer (Developer Credit & Feedback)
    const foot = document.createElement('div');
    foot.className = 'btu-pop-foot';
    const footBy = document.createElement('span');
    footBy.textContent = 'Developed by Shazim Ali Mughal';
    const footLinks = document.createElement('div');
    footLinks.className = 'btu-pop-foot-links';

    const fbLink = document.createElement('a');
    fbLink.href = 'https://github.com/xHarry26/btu-portal-extension/issues';
    fbLink.target = '_blank';
    fbLink.rel = 'noopener noreferrer';
    fbLink.textContent = 'Feature request / Bug';

    const mailLink = document.createElement('a');
    mailLink.href = 'mailto:ShazimAli.Mughal@b-tu.de';
    mailLink.textContent = 'Email';

    const ghLink = document.createElement('a');
    ghLink.href = 'https://github.com/xHarry26/btu-portal-extension';
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.textContent = 'GitHub';

    footLinks.appendChild(fbLink);
    footLinks.appendChild(mailLink);
    footLinks.appendChild(ghLink);
    foot.appendChild(footBy);
    foot.appendChild(footLinks);
    popover.appendChild(foot);

    // Toggle button
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'btu-fab-btn';
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-haspopup', 'dialog');

    const badge = document.createElement('span');
    badge.className = 'btu-fab-badge';
    badge.textContent = 'BTU';
    const fabLabel = document.createElement('span');
    fabLabel.textContent = 'Hub';
    fab.appendChild(badge);
    fab.appendChild(fabLabel);

    function setOpen(open) {
      popover.hidden = !open;
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    linksTab.addEventListener('click', () => {
      linksTab.classList.add('is-active');
      settingsTab.classList.remove('is-active');
      linksPanel.hidden = false;
      settingsPanel.hidden = true;
    });

    settingsTab.addEventListener('click', () => {
      settingsTab.classList.add('is-active');
      linksTab.classList.remove('is-active');
      settingsPanel.hidden = false;
      linksPanel.hidden = true;
    });

    fab.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(popover.hidden);
    });

    closeBtn.addEventListener('click', () => setOpen(false));

    document.addEventListener('click', (e) => {
      if (!popover.hidden && !wrap.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !popover.hidden) {
        setOpen(false);
      }
    });

    wrap.appendChild(popover);
    wrap.appendChild(fab);
    document.body.appendChild(wrap);
  }

  const isMyBtu = (window.location.pathname || '').startsWith('/myBTU/');
  if (isMyBtu) {
    document.documentElement.dataset.btuInit = '1';
    document.documentElement.dataset.btuPortal = 'mybtu';

    function makeSvg(pathD) {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      for (const d of Array.isArray(pathD) ? pathD : [pathD]) {
        const p = document.createElementNS(ns, 'path');
        p.setAttribute('d', d);
        svg.appendChild(p);
      }
      return svg;
    }

    function detectMyBtuLang() {
      const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
      if (htmlLang.startsWith('en')) return 'en';
      if (document.querySelector('a[href*="language=de"]')) return 'en';
      return 'de';
    }

    const myLang = detectMyBtuLang();

    function addPortalBar() {
      if (document.querySelector('.btu-portal-bar')) return;
      const bar = document.createElement('div');
      bar.className = 'btu-portal-bar btu-injected';

      const left = document.createElement('div');
      left.className = 'btu-portal-bar-left';

      const brand = document.createElement('span');
      brand.className = 'btu-portal-pill-brand';
      brand.textContent = 'BTU';
      left.appendChild(brand);

      const links = [
        {
          label: 'myBTU',
          href: '/myBTU/pages/cs/sys/portal/hisinoneStartPage.faces',
          current: true
        },
        {
          label: myLang === 'de' ? 'QISPOS Prüfungen & Noten' : 'QISPOS Exams & Grades',
          href: '/qispos11/rds?state=user&type=0&category=menu.browse&breadCrumbSource=&startpage=portal.vm&chco=y',
          current: false
        },
        {
          label: myLang === 'de' ? 'Studierendenservice' : 'Student Service',
          href: '/myBTU/pages/cm/stu/studyService/start.xhtml?_flowId=studyservice-flow&navigationPosition=hisinoneMeinStudium%2ChisinoneStudyservice&recordRequest=true',
          current: false
        },
        {
          label: myLang === 'de' ? 'Anträge' : 'Requests',
          href: '/myBTU/pages/cm/stu/onlineRequest/start.xhtml?_flowId=onlineRequestMenu-flow&navigationPosition=userinformation%2ConlineRequests',
          current: false
        }
      ];

      for (const item of links) {
        const a = document.createElement('a');
        a.className = `btu-portal-link${item.current ? ' is-current' : ''}`;
        a.href = item.href;
        a.textContent = item.label;
        left.appendChild(a);
      }

      const right = document.createElement('div');
      right.className = 'btu-portal-bar-right';

      const themeBtn = document.createElement('button');
      themeBtn.type = 'button';
      themeBtn.className = 'btu-portal-theme-btn';

      function renderTheme() {
        const isDark = document.documentElement.dataset.btuTheme === 'dark';
        themeBtn.textContent = '';
        themeBtn.appendChild(
          makeSvg(
            isDark
              ? [
                'M12 3v2',
                'M12 19v2',
                'M4.93 4.93l1.41 1.41',
                'M17.66 17.66l1.41 1.41',
                'M3 12h2',
                'M19 12h2',
                'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z'
              ]
              : 'M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z'
          )
        );
        const span = document.createElement('span');
        span.textContent = isDark
          ? myLang === 'de' ? 'Hell' : 'Light'
          : myLang === 'de' ? 'Dunkel' : 'Dark';
        themeBtn.appendChild(span);
      }

      themeBtn.addEventListener('click', () => {
        const next = document.documentElement.dataset.btuTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.btuTheme = next;
        document.documentElement.dataset.btuThemePref = next;
        renderTheme();
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ theme: next });
        }
      });

      new MutationObserver(renderTheme).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-btu-theme']
      });
      renderTheme();
      right.appendChild(themeBtn);

      bar.appendChild(left);
      bar.appendChild(right);
      document.body.insertBefore(bar, document.body.firstChild);
    }

    function hidePwaBanner() {
      const candidates = document.querySelectorAll('button, a');
      for (const el of candidates) {
        const txt = (el.textContent || '').toLowerCase();
        if (txt.includes('install hisinone as app') || txt.includes('hide installbutton')) {
          el.classList.add('btu-mybtu-hidden-pwa');
          const parent = el.parentElement;
          if (parent && parent.querySelectorAll('button, a').length <= 3) {
            parent.classList.add('btu-mybtu-hidden-pwa');
          }
        }
      }
    }

    function normalizeMixedHeadings() {
      if (myLang !== 'en') return;
      for (const h of document.querySelectorAll('h2, h3')) {
        if ((h.textContent || '').trim() === 'Studierendenausweis') {
          h.textContent = 'Student ID Card';
        }
      }
    }

    function addMyBtuFooterCredit() {
      if (document.querySelector('.btu-ext-credit')) return;
      const credit = document.createElement('div');
      credit.className = 'btu-ext-credit btu-injected';

      const by = document.createElement('span');
      by.textContent = 'BTU Portal Enhancer v3.7.0 · by Shazim Ali Mughal';

      const sep1 = document.createElement('span');
      sep1.textContent = '·';
      sep1.setAttribute('aria-hidden', 'true');

      const fb = document.createElement('a');
      fb.href = 'https://github.com/xHarry26/btu-portal-extension/issues';
      fb.target = '_blank';
      fb.rel = 'noopener noreferrer';
      fb.textContent = myLang === 'de' ? 'Feedback / Feature-Wunsch' : 'Feedback / Feature request';

      const sep2 = document.createElement('span');
      sep2.textContent = '·';
      sep2.setAttribute('aria-hidden', 'true');

      const mail = document.createElement('a');
      mail.href = 'mailto:ShazimAli.Mughal@b-tu.de';
      mail.textContent = 'ShazimAli.Mughal@b-tu.de';

      credit.appendChild(by);
      credit.appendChild(sep1);
      credit.appendChild(fb);
      credit.appendChild(sep2);
      credit.appendChild(mail);

      const foot = document.querySelector('footer, [role="complementary"]');
      if (foot) foot.appendChild(credit);
      else document.body.appendChild(credit);
    }

    function addMyBtuLinksHub() {
      // Links live strictly inside the floating BTU Hub popover to keep the page clean.
      return;
    }

    addPortalBar();
    hidePwaBanner();
    normalizeMixedHeadings();
    addMyBtuLinksHub();
    addMyBtuFooterCredit();
    return;
  }

  const portalRoot =
    document.getElementById('BTUwrapper') ||
    document.getElementById('wrapper') ||
    document.querySelector('.divcontent');
  if (!portalRoot) return;

  document.documentElement.dataset.btuInit = '1';
  document.documentElement.dataset.btuPortal = 'qispos';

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

    // Cross-portal quick link to myBTU
    if (!services.querySelector('.btu-mybtu-link')) {
      const myBtuLink = document.createElement('a');
      myBtuLink.className = 'btu-ctrl-btn btu-mybtu-link btu-injected';
      myBtuLink.href = '/myBTU/pages/cs/sys/portal/hisinoneStartPage.faces';
      myBtuLink.textContent = 'myBTU ↗';
      myBtuLink.style.textDecoration = 'none';
      services.insertBefore(myBtuLink, services.firstChild);
    }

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

  // ---------- Module Description Info Badges (Credits · Prereqs · Exam) ----------

  const MODULE_CACHE_KEY = 'btuModuleInfoCacheV1';
  const MODULE_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days (public course catalog data only)
  const moduleInfoCache = new Map(); // Loaded from chrome.storage.local on startup
  const modulePreviewCache = new Map(); // Full rich preview (in-memory only)
  const moduleFetchQueue = [];
  let activeModuleFetches = 0;
  const MAX_MODULE_CONCURRENCY = 6;
  let cacheSaveTimer = null;

  function hasLocalStorageApi() {
    try {
      return Boolean(
        typeof chrome !== 'undefined' &&
        chrome.runtime &&
        chrome.runtime.id &&
        chrome.storage &&
        chrome.storage.local
      );
    } catch {
      return false;
    }
  }

  function scheduleSaveModuleCache() {
    if (!hasLocalStorageApi() || cacheSaveTimer) return;
    cacheSaveTimer = window.setTimeout(() => {
      cacheSaveTimer = null;
      if (!hasLocalStorageApi()) return;
      try {
        const obj = {};
        const now = Date.now();
        for (const [k, v] of moduleInfoCache.entries()) {
          if (v && v.credits !== undefined && now - (v.ts || 0) < MODULE_CACHE_TTL_MS) {
            obj[k] = v;
          }
        }
        chrome.storage.local.set({ [MODULE_CACHE_KEY]: obj });
      } catch {
        // Ignore invalidated extension context.
      }
    }, 600);
  }

  function loadModuleCache() {
    return new Promise((resolve) => {
      if (!hasLocalStorageApi()) return resolve();
      try {
        chrome.storage.local.get({ [MODULE_CACHE_KEY]: {} }, (res) => {
          const data = (res && res[MODULE_CACHE_KEY]) || {};
          const now = Date.now();
          for (const [k, v] of Object.entries(data)) {
            if (v && now - (v.ts || 0) < MODULE_CACHE_TTL_MS) {
              moduleInfoCache.set(k, v);
            }
          }
          resolve();
        });
      } catch {
        resolve();
      }
    });
  }

  function isSameOriginBtuModuleUrl(rawHref) {
    if (!rawHref) return false;
    try {
      const url = new URL(rawHref, window.location.origin);
      if (url.origin !== 'https://www.b-tu.de') return false;
      const p = url.pathname.toLowerCase();
      if (p.startsWith('/cas/')) return false;
      return true;
    } catch {
      return false;
    }
  }

  function extractUrlFromAnchor(a) {
    if (!a) return null;
    const rawHref = (a.getAttribute('href') || '').trim();
    if (rawHref && !rawHref.startsWith('#') && !/^javascript:/i.test(rawHref)) {
      if (isSameOriginBtuModuleUrl(rawHref)) return rawHref;
    }
    const onclick = a.getAttribute('onclick') || '';
    const m = onclick.match(/['"](https?:\/\/www\.b-tu\.de\/[^'"]+|\/[^'"]+)['"]/i);
    if (m && isSameOriginBtuModuleUrl(m[1])) return m[1];
    return null;
  }

  function extractModuleCode(li) {
    if (!li) return null;
    const primary = getOwnAnchor(li);
    const label = ((primary ? primary.textContent : getOwnTextWithoutNestedLists(li)) || '').trim();
    const m = label.match(/\b(\d{5})\b/);
    return m ? m[1] : null;
  }

  function findModuleInfoLink(li) {
    if (!li) return null;
    const primary = getOwnAnchor(li);
    const anchors = Array.from(li.querySelectorAll('a')).filter((a) => a.closest('li') === li);

    // 1. Prefer explicit /modul/<id> link if already in DOM
    for (const a of anchors) {
      if (a === primary) continue;
      const url = extractUrlFromAnchor(a);
      if (url && /\/modul\/\d+/i.test(url)) return url;
    }

    // 2. Directly construct official BTU public module description URL from 5-digit module code
    const code = extractModuleCode(li);
    if (code) {
      return `https://www.b-tu.de/modul/${code}`;
    }

    // 3. Fallback: check secondary same-origin b-tu.de info link
    for (const a of anchors) {
      if (a === primary) continue;
      if (a.classList.contains('btu-tree-register') || a.classList.contains('btu-tree-cancel')) continue;
      const url = extractUrlFromAnchor(a);
      if (!url) continue;
      const lower = url.toLowerCase();
      if (lower.includes('auswahlbaum') || lower.includes('storno') || lower.includes('anmeld')) continue;
      return url;
    }

    return null;
  }

  function extractFieldByLabels(doc, labelPatterns) {
    const clean = (s) => (s || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    const matchesLabel = (text) => {
      const t = clean(text).replace(/:\s*$/, '').toLowerCase();
      return labelPatterns.some((re) => re.test(t));
    };

    // 1. Standard table rows (th/td or td/td)
    for (const tr of doc.querySelectorAll('tr')) {
      const cells = Array.from(tr.children).filter((c) => c.tagName === 'TH' || c.tagName === 'TD');
      if (cells.length >= 2 && matchesLabel(cells[0].textContent)) {
        return { el: cells[1], text: clean(cells[1].textContent) };
      }
    }

    // 2. Definition lists (dt/dd)
    for (const dt of doc.querySelectorAll('dt')) {
      if (matchesLabel(dt.textContent) && dt.nextElementSibling && dt.nextElementSibling.tagName === 'DD') {
        return { el: dt.nextElementSibling, text: clean(dt.nextElementSibling.textContent) };
      }
    }

    // 3. Fallback: bold/label/heading followed by sibling element
    for (const el of doc.querySelectorAll('strong, b, label, h2, h3, h4, div, span')) {
      if (el.children.length > 0 && el.tagName !== 'DIV' && el.tagName !== 'SPAN') continue;
      if (el.textContent.trim().length > 60) continue;
      if (matchesLabel(el.textContent)) {
        const next = el.nextElementSibling;
        if (next && clean(next.textContent)) {
          return { el: next, text: clean(next.textContent) };
        }
        const parentNext = el.parentElement && el.parentElement.nextElementSibling;
        if (parentNext && clean(parentNext.textContent)) {
          return { el: parentNext, text: clean(parentNext.textContent) };
        }
      }
    }

    return null;
  }

  function parseMandatoryPrereqs(field) {
    if (!field) return null;
    const raw = (field.text || '').trim();
    if (!raw || /^(none|keine?|nein|no|n\/a|-\s*|–\s*|—\s*|entfällt|\.+)$/i.test(raw)) {
      return { label: 'NO', hasPrereq: false, count: 0, raw: raw || 'None' };
    }

    // Count structured list items if present
    let count = 0;
    if (field.el) {
      const listItems = field.el.querySelectorAll('li');
      if (listItems.length > 0) {
        count = Array.from(listItems).filter((li) => (li.textContent || '').trim().length > 0).length;
      } else {
        const lines = (field.el.innerText || field.el.textContent || '')
          .split(/\n+/)
          .map((s) => s.trim())
          .filter(Boolean);
        if (lines.length > 1) {
          count = lines.length;
        }
      }
    }
    if (count === 0) {
      const moduleCodes = raw.match(/\b\d{5}\b/g);
      count = moduleCodes && moduleCodes.length > 0 ? moduleCodes.length : 1;
    }

    return { label: `YES-${count}`, hasPrereq: true, count, raw };
  }

  function parseModuleDescription(doc) {
    const creditsField = extractFieldByLabels(doc, [
      /^credits$/,
      /^ects$/,
      /^ects[- ]credits$/,
      /^leistungspunkte$/,
      /^credit points$/,
      /^lp$/
    ]);
    const prereqField = extractFieldByLabels(doc, [
      /^mandatory prerequisites$/,
      /^compulsory prerequisites$/,
      /^verbindliche voraussetzungen$/,
      /^zwingende voraussetzungen$/,
      /^formale voraussetzungen$/,
      /^teilnahmevoraussetzungen$/
    ]);
    const examField = extractFieldByLabels(doc, [
      /^module examination$/,
      /^type of examination$/,
      /^examination$/,
      /^modulprüfung$/,
      /^prüfungsform$/,
      /^art der prüfung$/
    ]);

    let credits = creditsField ? (creditsField.text.match(/\d+(?:[.,]\d+)?/) || [creditsField.text])[0] : '';
    let prereq = parseMandatoryPrereqs(prereqField);
    let exam = examField ? examField.text : '';

    // Plain-text fallback (handles BTU /modul/<code> pages cleanly)
    const bodyText = ((doc.body && doc.body.textContent) || '').replace(/\u00a0/g, ' ');
    if (!credits) {
      const m = bodyText.match(/(?:Credits|Leistungspunkte|ECTS)\s*:\s*(\d+(?:[.,]\d+)?)/i);
      if (m) credits = m[1];
    }
    if (!prereq) {
      const m = bodyText.match(
        /(?:Mandatory Prerequisites|Verbindliche Voraussetzungen|Zwingende Voraussetzungen)\s*:\s*([^\n\r]{1,220})/i
      );
      if (m) prereq = parseMandatoryPrereqs({ el: null, text: m[1].trim() });
    }
    if (!exam) {
      const m = bodyText.match(
        /(?:Module Examination|Modulprüfung|Prüfungsform)\s*:\s*([^\n\r]{1,120})/i
      );
      if (m) exam = m[1].trim();
    }

    // Also try line-by-line label -> next-line value (matches BTU /modul/14015 copied structure!)
    if (!credits || !prereq || !exam) {
      const lines = bodyText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      for (let i = 0; i < lines.length - 1; i += 1) {
        const key = lines[i].replace(/:\s*$/, '').toLowerCase();
        const nextVal = lines[i + 1];
        if (!credits && /^(credits|leistungspunkte|ects)$/.test(key)) {
          const cm = nextVal.match(/\d+(?:[.,]\d+)?/);
          if (cm) credits = cm[0];
        } else if (
          !prereq &&
          /^(mandatory prerequisites|compulsory prerequisites|verbindliche voraussetzungen|zwingende voraussetzungen)$/.test(
            key
          )
        ) {
          prereq = parseMandatoryPrereqs({ el: null, text: nextVal });
        } else if (
          !exam &&
          /^(module examination|type of examination|modulprüfung|prüfungsform)$/.test(key)
        ) {
          exam = nextVal;
        }
      }
    }

    if (!credits && !prereq && !exam) return null;
    return { credits, prereq, exam };
  }

  function renderModuleBadges(li, info) {
    if (!info) return;
    let row = li.querySelector(':scope > .btu-mod-badges');
    if (!row) {
      row = document.createElement('div');
      row.className = 'btu-mod-badges btu-injected';
      const nestedUl = li.querySelector(':scope > ul');
      if (nestedUl) li.insertBefore(row, nestedUl);
      else li.appendChild(row);
    }
    row.textContent = '';

    if (info.credits) {
      const c = document.createElement('span');
      c.className = 'btu-mod-badge btu-mod-badge--credits';
      c.textContent = `${LANG === 'de' ? 'LP' : 'Credits'}: ${info.credits}`;
      row.appendChild(c);
    }

    if (info.prereq) {
      const p = document.createElement('span');
      p.className = `btu-mod-badge ${info.prereq.hasPrereq ? 'btu-mod-badge--prereq-yes' : 'btu-mod-badge--prereq-no'
        }`;
      const pStatus = info.prereq.hasPrereq
        ? `${LANG === 'de' ? 'JA' : 'YES'}-${info.prereq.count}`
        : LANG === 'de' ? 'NEIN' : 'NO';
      p.textContent = `${
        LANG === 'de' ? 'Verbindliche Voraussetzungen' : 'Mandatory Prerequisites'
      }: ${pStatus}`;
      if (info.prereq.hasPrereq && info.prereq.raw) {
        p.title = info.prereq.raw;
      }
      row.appendChild(p);
    }

    if (info.exam) {
      const ex = document.createElement('span');
      ex.className = 'btu-mod-badge btu-mod-badge--exam';
      ex.textContent = `${LANG === 'de' ? 'Prüfung' : 'Exam'}: ${info.exam}`;
      row.appendChild(ex);
    }
  }

  function parseModulePreview(doc, code) {
    const basic = parseModuleDescription(doc) || {};
    const titleField = extractFieldByLabels(doc, [/^module title$/, /^modultitel$/]);
    const langField = extractFieldByLabels(doc, [
      /^language of teaching\s*\/\s*examination$/,
      /^language$/,
      /^lehrsprache$/,
      /^unterrichtssprache$/
    ]);
    const freqField = extractFieldByLabels(doc, [
      /^frequency of offer$/,
      /^angebotshäufigkeit$/,
      /^turnus$/
    ]);
    const staffField = extractFieldByLabels(doc, [
      /^responsible staff member$/,
      /^modulverantwortliche[r]?$/,
      /^verantwortlich$/
    ]);
    const outcomeField = extractFieldByLabels(doc, [
      /^learning outcome$/,
      /^lernergebnisse$/,
      /^qualifikationsziele$/
    ]);
    const h1 = doc.querySelector('h1');
    const heading = titleField
      ? `${code} - ${titleField.text}`
      : h1
        ? h1.textContent.replace(/Modulübersicht/i, '').trim()
        : `Module ${code}`;

    return {
      heading,
      credits: basic.credits || '',
      prereq: basic.prereq || null,
      exam: basic.exam || '',
      language: langField ? langField.text : '',
      frequency: freqField ? freqField.text : '',
      staff: staffField ? staffField.text : '',
      outcome: outcomeField ? outcomeField.text.slice(0, 320) : ''
    };
  }

  function renderModuleLoading(li) {
    if (li.querySelector(':scope > .btu-mod-badges')) return;
    const row = document.createElement('div');
    row.className = 'btu-mod-badges btu-injected';
    const b = document.createElement('span');
    b.className = 'btu-mod-badge btu-mod-badge--loading';
    const spin = document.createElement('span');
    spin.className = 'btu-spinner';
    spin.setAttribute('aria-hidden', 'true');
    b.appendChild(spin);
    const txt = document.createElement('span');
    txt.textContent = LANG === 'de' ? 'Lade Moduldetails…' : 'Loading module details…';
    b.appendChild(txt);
    row.appendChild(b);
    const nestedUl = li.querySelector(':scope > ul');
    if (nestedUl) li.insertBefore(row, nestedUl);
    else li.appendChild(row);
  }

  function clearModuleLoading(li) {
    const row = li.querySelector(':scope > .btu-mod-badges');
    if (row && row.querySelector('.btu-mod-badge--loading')) {
      row.remove();
    }
  }

  function renderModuleUnavailable(li, label) {
    const row = li.querySelector(':scope > .btu-mod-badges');
    if (row && row.querySelector('.btu-mod-badge--loading')) {
      row.textContent = '';
      const b = document.createElement('span');
      b.className = 'btu-mod-badge';
      b.textContent = label;
      row.appendChild(b);
    }
  }

  function pumpModuleFetchQueue() {
    while (activeModuleFetches < MAX_MODULE_CONCURRENCY && moduleFetchQueue.length > 0) {
      const { li, href } = moduleFetchQueue.shift();
      if (!li.isConnected) continue;
      if (moduleInfoCache.has(href)) {
        const cached = moduleInfoCache.get(href);
        if (cached) renderModuleBadges(li, cached);
        else clearModuleLoading(li);
        continue;
      }

      activeModuleFetches += 1;
      renderModuleLoading(li);
      (async () => {
        try {
          const url = new URL(href, window.location.origin);
          if (!isSameOriginBtuModuleUrl(url.toString())) {
            clearModuleLoading(li);
            return;
          }
          const res = await window.fetch(url.toString(), {
            method: 'GET',
            credentials: 'same-origin'
          });
          if (!res.ok) {
            moduleInfoCache.set(href, null);
            renderModuleUnavailable(li, `Info unavailable (${res.status})`);
            return;
          }
          const html = await res.text();
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const info = parseModuleDescription(doc);
          const codeMatch = href.match(/\/modul\/(\d+)/i);
          const code = codeMatch ? codeMatch[1] : href;
          if (info) {
            info.ts = Date.now();
            moduleInfoCache.set(href, info);
            modulePreviewCache.set(href, parseModulePreview(doc, code));
            scheduleSaveModuleCache();
            if (li.isConnected) renderModuleBadges(li, info);
          } else {
            moduleInfoCache.set(href, null);
            clearModuleLoading(li);
          }
        } catch {
          moduleInfoCache.set(href, null);
          renderModuleUnavailable(li, 'Info unavailable');
        } finally {
          activeModuleFetches -= 1;
          pumpModuleFetchQueue();
        }
      })();
    }
  }

  function queueModuleInfoForItem(li) {
    if (!li || li.dataset.btuInfoQueued === '1') return;
    const href = findModuleInfoLink(li);
    if (!href) return;
    li.dataset.btuInfoQueued = '1';

    if (moduleInfoCache.has(href)) {
      const cached = moduleInfoCache.get(href);
      if (cached) renderModuleBadges(li, cached);
      return;
    }
    moduleFetchQueue.push({ li, href });
    pumpModuleFetchQueue();
  }

  function attachModuleInfoObserver(treeRoot, moduleItems) {
    if (!moduleItems || moduleItems.length === 0) return;

    // Immediately queue visible modules (up to 15) so search results & top rows show right away
    let queuedNow = 0;
    for (const li of moduleItems) {
      if (li.classList.contains('btu-tree-hidden')) continue;
      if (li.dataset.btuInfoQueued === '1') continue;
      queueModuleInfoForItem(li);
      queuedNow += 1;
      if (queuedNow >= 15) break;
    }

    if (typeof IntersectionObserver === 'function') {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !entry.target.classList.contains('btu-tree-hidden')) {
              queueModuleInfoForItem(entry.target);
              io.unobserve(entry.target);
            }
          }
        },
        { rootMargin: '240px 0px' }
      );
      for (const li of moduleItems) {
        if (li.dataset.btuInfoQueued !== '1') io.observe(li);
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

  function isExamTreePage() {
    const href = window.location.href || '';
    if (
      href.includes('state=helpdoc') ||
      href.includes('state=sitemap') ||
      href.includes('state=template') ||
      href.includes('state=verify')
    ) {
      return false;
    }
    // Only run the module-search / category-tabs / badge-fetcher on Exam Registration tree
    return (
      href.includes('state=prfAnmStudent') ||
      href.includes('moduleParameter=prfAnmStudent')
    );
  }

  // Smooth UX for Registered Module Exams & Grade Overview degree-picker tree:
  // Auto-expands the degree node and injects the actual list table right below (no 2-click hunting!)
  function enhanceDegreePickerTree() {
    const href = window.location.href || '';
    const isExamsInfo = href.includes('state=examsinfosStudent') && !href.includes('next=list.vm');
    const isGradeTree = href.includes('state=notenspiegelStudent') && !href.includes('next=list.vm') && href.includes('next=tree.vm');
    if (!isExamsInfo && !isGradeTree) return;

    const mainArea = document.querySelector('.content_max_portal_qis, .content_max, .content');
    if (!mainArea || mainArea.dataset.btuDegreeEnhanced === '1') return;
    mainArea.dataset.btuDegreeEnhanced = '1';

    const treeRoot = mainArea.querySelector('ul');
    if (!treeRoot) return;
    treeRoot.classList.add('btu-tree-root');

    // Add a clean inline banner showing live auto-load status + 1-click button
    const statusBox = document.createElement('div');
    statusBox.className = 'btu-table-toolbar btu-injected';
    const statusText = document.createElement('span');
    statusText.className = 'btu-table-count';
    statusText.style.display = 'inline-flex';
    statusText.style.alignItems = 'center';
    statusText.style.gap = '8px';
    const sp = document.createElement('span');
    sp.className = 'btu-spinner';
    const msg = document.createElement('span');
    msg.textContent = isExamsInfo
      ? LANG === 'de'
        ? 'Lade angemeldete Modulprüfungen…'
        : 'Loading your registered module exams…'
      : LANG === 'de'
        ? 'Lade Notenübersicht…'
        : 'Loading your grade overview…';
    statusText.appendChild(sp);
    statusText.appendChild(msg);
    statusBox.appendChild(statusText);

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'btu-toolbar-actions';

    const openLink = document.createElement('a');
    openLink.className = 'btu-expand-btn';
    openLink.style.textDecoration = 'none';
    openLink.hidden = true;
    openLink.textContent = isExamsInfo
      ? LANG === 'de'
        ? 'Vollständige Tabelle öffnen →'
        : 'Open full table →'
      : LANG === 'de'
        ? 'Notenübersicht öffnen →'
        : 'Open grade overview →';
    actionsWrap.appendChild(openLink);
    statusBox.appendChild(actionsWrap);

    treeRoot.insertAdjacentElement('afterend', statusBox);

    function findListLink(doc) {
      const anchors = Array.from(doc.querySelectorAll('a[href]'));
      // Prefer direct createInfos=Y / next=list.vm link (the real final table!)
      return (
        anchors.find((a) => {
          const h = a.getAttribute('href') || '';
          return (
            isSameOriginQisposUrl(h) &&
            (h.includes('createInfos=Y') || h.includes('next=list.vm'))
          );
        }) || null
      );
    }

    (async () => {
      try {
        let listAnchor = findListLink(document);
        let listHref = listAnchor ? listAnchor.getAttribute('href') : null;

        // If degree node is still collapsed, auto-expand the single degree node first
        if (!listHref) {
          const expandAnchor = Array.from(treeRoot.querySelectorAll('a[href]')).find((a) => {
            const h = a.getAttribute('href') || '';
            return isSameOriginQisposUrl(h) && h.includes('auswahlBaum') && h.includes('nodeID=');
          });
          if (expandAnchor) {
            const expandedDoc = await fetchSameOriginQisposDoc(expandAnchor.getAttribute('href'));
            listAnchor = findListLink(expandedDoc);
            listHref = listAnchor ? listAnchor.getAttribute('href') : null;
          }
        }

        if (!listHref) {
          sp.remove();
          msg.textContent = 'Select your degree programme below to view the table.';
          return;
        }

        openLink.href = listHref;
        openLink.hidden = false;

        // Fetch and render the real table directly inline — zero extra clicks!
        const listDoc = await fetchSameOriginQisposDoc(listHref);
        const listArea = listDoc.querySelector('.content_max_portal_qis, .content_max, .content');
        const listTables = listArea ? Array.from(listArea.querySelectorAll('table')) : [];

        // Surface PDF / print / transcript download links directly in the top bar
        if (listArea) {
          const pdfLinks = Array.from(listArea.querySelectorAll('a[href]')).filter((a) => {
            const h = (a.getAttribute('href') || '').toLowerCase();
            const t = (a.textContent || '').toLowerCase();
            const img = a.querySelector('img');
            const imgSrc = img ? (img.getAttribute('src') || '').toLowerCase() : '';
            return (
              h.includes('pdf') ||
              h.includes('createpdf') ||
              h.includes('druck') ||
              h.includes('print') ||
              t.includes('pdf') ||
              imgSrc.includes('pdf')
            );
          });

          const seenPdf = new Set();
          for (const pl of pdfLinks) {
            const rawHref = pl.getAttribute('href');
            if (!rawHref || seenPdf.has(rawHref) || !isSameOriginQisposUrl(rawHref)) continue;
            seenPdf.add(rawHref);

            const pdfBtn = document.createElement('a');
            pdfBtn.className = 'btu-expand-btn';
            pdfBtn.style.textDecoration = 'none';
            pdfBtn.href = rawHref;
            pdfBtn.target = '_blank';
            pdfBtn.rel = 'noopener noreferrer';
            const label = (pl.textContent || '').replace(/\s+/g, ' ').trim();
            pdfBtn.textContent = label
              ? `PDF: ${label}`
              : LANG === 'de'
                ? 'PDF herunterladen ↗'
                : 'Download PDF ↗';
            actionsWrap.insertBefore(pdfBtn, openLink);
          }
        }

        if (listTables.length === 0) {
          sp.remove();
          msg.textContent = 'Ready — click the button to open your table.';
          return;
        }

        const inlineWrap = document.createElement('div');
        inlineWrap.className = 'btu-inline-list btu-injected';
        inlineWrap.style.marginTop = '12px';

        for (const tbl of listTables) {
          inlineWrap.appendChild(document.importNode(tbl, true));
        }

        statusBox.insertAdjacentElement('afterend', inlineWrap);
        sp.remove();
        msg.textContent =
          LANG === 'de' ? 'Automatisch unten geladen.' : 'Loaded automatically below.';

        // Apply clean table styling + local search bar to the newly injected tables
        enhanceDataTables();
      } catch {
        sp.remove();
        msg.textContent = 'Could not auto-load — click your degree below.';
      }
    })();
  }

  function findMainTreeInDoc(doc) {
    const area = doc.querySelector('.content_max_portal_qis, .content_max, .content');
    if (!area) return null;
    const uls = Array.from(area.querySelectorAll('ul')).filter((ul) => {
      if (ul.closest('.mikronavi_list') || ul.classList.contains('liste') || ul.classList.contains('menue')) {
        return false;
      }
      if (ul.parentElement && ul.parentElement.closest('ul')) return false;
      const isTreelist = ul.classList.contains('treelist') || Boolean(ul.querySelector('li.treelist'));
      const hasTreeParams = Boolean(
        ul.querySelector('a[href*="auswahlBaum"], a[href*="expand="], a[href*="nodeID="]')
      );
      const hasNestedModuleCodes = Array.from(ul.querySelectorAll('li a[href]')).some((a) =>
        /^\d{4,6}\s/.test((a.textContent || '').trim())
      );
      return isTreelist || hasTreeParams || hasNestedModuleCodes;
    });
    return uls[0] || null;
  }

  function enhanceExamTree() {
    if (!isExamTreePage()) return;
    const mainArea = document.querySelector('.content_max_portal_qis, .content_max, .content');
    if (!mainArea) return;

    const treeRoot = findMainTreeInDoc(document);
    if (!treeRoot || treeRoot.dataset.btuTreeEnhanced === '1') return;
    treeRoot.dataset.btuTreeEnhanced = '1';

    let state = classifyAndStyleTree(treeRoot);

    // Don't attach an empty useless search bar when there are no modules or categories to expand
    if (state.moduleItems.length === 0 && state.collapsedCategories.length === 0) return;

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

      // Immediately fetch module summary badges for visible search/tab results
      let queuedVisible = 0;
      for (const li of state.moduleItems) {
        if (li.classList.contains('btu-tree-hidden')) continue;
        if (li.dataset.btuInfoQueued === '1') continue;
        queueModuleInfoForItem(li);
        queuedVisible += 1;
        if (queuedVisible >= 15) break;
      }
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
            attachModuleInfoObserver(treeRoot, state.moduleItems);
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

    function getNodeIdFromHref(rawHref) {
      if (!rawHref) return '';
      try {
        const u = new URL(rawHref, window.location.origin);
        return u.searchParams.get('nodeID') || '';
      } catch {
        return '';
      }
    }

    // Inline expand/collapse for clicking a module (keeps scroll, active tab & search filter!)
    treeRoot.addEventListener(
      'click',
      async (e) => {
        const link = e.target.closest('a[href]');
        if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        // Never intercept Register, Cancel, or Info (i) links
        if (
          link.classList.contains('btu-tree-register') ||
          link.classList.contains('btu-tree-cancel') ||
          link.querySelector('img[src*="info" i]') ||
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
        e.stopPropagation();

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
            li.classList.remove('is-loading');
            badge.remove();
            return;
          }

          const targetNodeId = getNodeIdFromHref(href);
          const targetLabel = (primaryLink.textContent || '').replace(/\s+/g, ' ').trim();
          const candidates = Array.from(updatedTree.querySelectorAll('li'));

          // Match by exact nodeID first (reliable across languages/whitespace), then normalized label
          let updatedLi = targetNodeId
            ? candidates.find((cand) => {
              const a = getOwnAnchor(cand);
              return a && getNodeIdFromHref(a.getAttribute('href')) === targetNodeId;
            })
            : null;
          if (!updatedLi) {
            updatedLi = candidates.find((cand) => {
              const a = getOwnAnchor(cand);
              return a && (a.textContent || '').replace(/\s+/g, ' ').trim() === targetLabel;
            });
          }

          if (!updatedLi) {
            li.classList.remove('is-loading');
            badge.remove();
            return;
          }

          const existingBadges = li.querySelector(':scope > .btu-mod-badges');
          const imported = document.importNode(updatedLi, true);
          li.replaceChildren(...Array.from(imported.childNodes));
          if (existingBadges) {
            const nestedUl = li.querySelector(':scope > ul');
            if (nestedUl) li.insertBefore(existingBadges, nestedUl);
            else li.appendChild(existingBadges);
          }
          li.classList.remove('is-loading');

          state = classifyAndStyleTree(treeRoot);
          renderCategoryTabs();
          syncExpandButton();
          applyTreeFilter();
          attachModuleInfoObserver(treeRoot, state.moduleItems);
        } catch {
          li.classList.remove('is-loading');
          if (badge) badge.remove();
        }
      },
      true
    );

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

    // Load cached module metadata first (0ms), then fetch only uncached visible items
    loadModuleCache().then(() => {
      attachModuleInfoObserver(treeRoot, state.moduleItems);
    });

    // Hover preview popup on the (i) info icon next to each course
    initModuleHoverPreview(treeRoot);

    // Auto-expand collapsed categories by default so the tab bar & global search work immediately
    if (state.collapsedCategories.length > 0 && state.collapsedCategories.length <= 20) {
      expandAllCollapsedCategories();
    }
  }

  function initModuleHoverPreview(treeRoot) {
    if (document.querySelector('.btu-info-preview')) return;

    const preview = document.createElement('div');
    preview.className = 'btu-info-preview btu-injected';
    preview.hidden = true;
    preview.setAttribute('role', 'tooltip');
    document.body.appendChild(preview);

    let hideTimer = null;
    let activeHref = '';

    function positionPreview(anchorEl) {
      const rect = anchorEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pw = Math.min(390, vw - 24);
      let left = rect.right + 10;
      if (left + pw > vw - 12) left = Math.max(12, rect.left - pw - 10);
      let top = rect.top - 12;
      if (top + 320 > vh - 12) top = Math.max(12, vh - 360);
      preview.style.left = `${left}px`;
      preview.style.top = `${top}px`;
    }

    function renderPreviewLoading(href, code) {
      preview.textContent = '';
      const head = document.createElement('div');
      head.className = 'btu-ip-head';
      const t = document.createElement('div');
      t.className = 'btu-ip-title';
      t.textContent = code ? `Module ${code}` : 'Module Preview';
      head.appendChild(t);
      preview.appendChild(head);

      const body = document.createElement('div');
      body.className = 'btu-ip-body';
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.alignItems = 'center';
      row.style.gap = '8px';
      const sp = document.createElement('span');
      sp.className = 'btu-spinner';
      const tx = document.createElement('span');
      tx.textContent = 'Loading course overview…';
      row.appendChild(sp);
      row.appendChild(tx);
      body.appendChild(row);
      preview.appendChild(body);

      const foot = document.createElement('div');
      foot.className = 'btu-ip-foot';
      const a = document.createElement('a');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = 'Open full page ↗';
      foot.appendChild(a);
      preview.appendChild(foot);
    }

    function renderPreviewData(href, data) {
      preview.textContent = '';
      const head = document.createElement('div');
      head.className = 'btu-ip-head';
      const t = document.createElement('div');
      t.className = 'btu-ip-title';
      t.textContent = data.heading;
      head.appendChild(t);
      preview.appendChild(head);

      const body = document.createElement('div');
      body.className = 'btu-ip-body';

      const pills = document.createElement('div');
      pills.className = 'btu-ip-pills';
      if (data.credits) {
        const p = document.createElement('span');
        p.className = 'btu-mod-badge btu-mod-badge--credits';
        p.textContent = `Credits: ${data.credits}`;
        pills.appendChild(p);
      }
      if (data.prereq) {
        const p = document.createElement('span');
        p.className = `btu-mod-badge ${data.prereq.hasPrereq ? 'btu-mod-badge--prereq-yes' : 'btu-mod-badge--prereq-no'
          }`;
        p.textContent = `Prerequisites: ${data.prereq.label}`;
        pills.appendChild(p);
      }
      if (data.exam) {
        const p = document.createElement('span');
        p.className = 'btu-mod-badge btu-mod-badge--exam';
        p.textContent = data.exam;
        pills.appendChild(p);
      }
      if (pills.childNodes.length > 0) body.appendChild(pills);

      function addField(label, val) {
        if (!val) return;
        const f = document.createElement('div');
        f.className = 'btu-ip-field';
        const l = document.createElement('span');
        l.className = 'btu-ip-label';
        l.textContent = label;
        const v = document.createElement('span');
        v.className = 'btu-ip-val';
        v.textContent = val;
        f.appendChild(l);
        f.appendChild(v);
        body.appendChild(f);
      }

      if (data.prereq && data.prereq.hasPrereq) {
        addField(
          LANG === 'de' ? 'Verbindliche Voraussetzungen' : 'Mandatory Prerequisites',
          data.prereq.raw
        );
      }
      addField(LANG === 'de' ? 'Sprache' : 'Language', data.language);
      addField(LANG === 'de' ? 'Turnus' : 'Frequency', data.frequency);
      addField(LANG === 'de' ? 'Verantwortlich' : 'Responsible Staff', data.staff);
      addField(
        LANG === 'de' ? 'Lernergebnisse' : 'Learning Outcome',
        data.outcome ? `${data.outcome}${data.outcome.length >= 320 ? '…' : ''}` : ''
      );

      preview.appendChild(body);

      const foot = document.createElement('div');
      foot.className = 'btu-ip-foot';
      const a = document.createElement('a');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent =
        LANG === 'de' ? 'Vollständige Modulseite öffnen ↗' : 'Open full module page ↗';
      foot.appendChild(a);
      preview.appendChild(foot);
    }

    function scheduleHide() {
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        preview.hidden = true;
        activeHref = '';
      }, 220);
    }

    preview.addEventListener('mouseenter', () => window.clearTimeout(hideTimer));
    preview.addEventListener('mouseleave', scheduleHide);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !preview.hidden) {
        preview.hidden = true;
        activeHref = '';
      }
    });

    treeRoot.addEventListener(
      'mouseenter',
      async (e) => {
        const a = e.target.closest('a');
        if (!a) return;
        const li = a.closest('li.btu-tree-leaf');
        if (!li) return;
        const primary = getOwnAnchor(li);
        if (a === primary) return;
        if (a.classList.contains('btu-tree-register') || a.classList.contains('btu-tree-cancel')) return;

        const code = extractModuleCode(li);
        const href = findModuleInfoLink(li);
        if (!href) return;

        window.clearTimeout(hideTimer);
        activeHref = href;
        positionPreview(a);
        preview.hidden = false;

        if (modulePreviewCache.has(href)) {
          renderPreviewData(href, modulePreviewCache.get(href));
          return;
        }

        renderPreviewLoading(href, code);

        try {
          const url = new URL(href, window.location.origin);
          if (!isSameOriginBtuModuleUrl(url.toString())) return;
          const res = await window.fetch(url.toString(), {
            method: 'GET',
            credentials: 'same-origin'
          });
          if (!res.ok) return;
          const html = await res.text();
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const data = parseModulePreview(doc, code || '');
          modulePreviewCache.set(href, data);

          const basic = parseModuleDescription(doc);
          if (basic) {
            basic.ts = Date.now();
            moduleInfoCache.set(href, basic);
            scheduleSaveModuleCache();
            if (li.isConnected) renderModuleBadges(li, basic);
          }

          if (activeHref === href && !preview.hidden) {
            renderPreviewData(href, data);
          }
        } catch {
          // Keep Open full page link visible
        }
      },
      true
    );

    treeRoot.addEventListener(
      'mouseleave',
      (e) => {
        if (e.target.closest && e.target.closest('a')) {
          scheduleHide();
        }
      },
      true
    );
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

      // Skip narrow 2-column key-value info tables (e.g., student metadata box)
      const maxCols = dataRows.reduce((m, tr) => Math.max(m, tr.children.length), 0);
      if (maxCols <= 2) continue;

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
    by.textContent = 'BTU Portal Enhancer v3.7.0 · by Shazim Ali Mughal';

    const sep = document.createElement('span');
    sep.textContent = '·';
    sep.setAttribute('aria-hidden', 'true');

    const feedback = document.createElement('a');
    feedback.href = 'https://github.com/xHarry26/btu-portal-extension/issues';
    feedback.target = '_blank';
    feedback.rel = 'noopener noreferrer';
    feedback.textContent = LANG === 'de' ? 'Feedback / Feature-Wunsch' : 'Feedback / Feature request';

    const sep2 = document.createElement('span');
    sep2.textContent = '·';
    sep2.setAttribute('aria-hidden', 'true');

    const mail = document.createElement('a');
    mail.href = 'mailto:ShazimAli.Mughal@b-tu.de';
    mail.textContent = 'ShazimAli.Mughal@b-tu.de';

    credit.appendChild(by);
    credit.appendChild(sep);
    credit.appendChild(feedback);
    credit.appendChild(sep2);
    credit.appendChild(mail);
    foot.appendChild(credit);
  }

  enhanceHeader();
  enhanceSidebar();
  enhanceBanner();
  enhanceLandingDashboard();
  enhanceSubmenuCards();
  enhanceExamTree();
  enhanceDegreePickerTree();
  enhanceDataTables();
  enhanceAccessibility();
  enhanceFooterCredit();
})();
