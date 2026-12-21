/*
 * BTU Portal Enhancer — Shared Bottom-Right "BTU Hub" Popover
 * Contains all 11 curated BTU Links + Mobile Apps + live Settings + Credit/Feedback.
 * 100% local chrome.storage.local, zero network calls, zero personal data access.
 */
(() => {
  'use strict';

  if (document.querySelector('.btu-fab-wrap')) return;

  function detectHubLang() {
    const langLink = document.querySelector(
      'a[href*="state=user"][href*="type=5"][href*="language="]'
    );
    if (langLink) {
      const h = langLink.getAttribute('href') || '';
      if (h.includes('language=de')) return 'en';
      if (h.includes('language=en')) return 'de';
    }
    const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    return htmlLang.startsWith('en') ? 'en' : 'de';
  }

  function getExtVersion() {
    try {
      if (typeof chrome !== 'undefined' && chrome.runtime && typeof chrome.runtime.getManifest === 'function') {
        return chrome.runtime.getManifest().version || '4.5.0';
      }
    } catch {
      // Ignore invalidated extension context.
    }
    return '4.5.0';
  }

  const EXT_VERSION = getExtVersion();
  const HUB_LANG = detectHubLang();
  const HT =
    HUB_LANG === 'de'
      ? {
          sub: `Links, Einstellungen & Feedback · v${EXT_VERSION}`,
          closeAria: 'BTU Hub schließen',
          tabLinks: 'BTU Links',
          tabSettings: 'Einstellungen',
          androidApp: 'Android App',
          iosApp: 'iOS App',
          enableUi: 'QISPOS-Design aktivieren',
          appearance: 'QISPOS Design',
          light: 'Hell',
          dark: 'Dunkel',
          system: 'System',
          density: 'Tabellendichte',
          comfortable: 'Komfortabel',
          compact: 'Kompakt',
          searchBar: 'Lokale Suchleiste',
          sessionTimer: 'Sitzungs-Timer',
          mybtuEnable: 'myBTU-Erweiterungen aktivieren',
          mybtuPrivacy: 'Studierendenausweis verbergen',
          by: 'Entwickelt von Shazim Ali Mughal',
          feedback: 'Feature-Wunsch / Bug'
        }
      : {
          sub: `Links, settings & feedback · v${EXT_VERSION}`,
          closeAria: 'Close BTU Hub',
          tabLinks: 'BTU Links',
          tabSettings: 'Settings',
          androidApp: 'Android App',
          iosApp: 'iOS App',
          enableUi: 'Enable QISPOS redesign',
          appearance: 'QISPOS Appearance',
          light: 'Light',
          dark: 'Dark',
          system: 'System',
          density: 'Table Density',
          comfortable: 'Comfortable',
          compact: 'Compact',
          searchBar: 'Local search bar',
          sessionTimer: 'Session idle timer',
          mybtuEnable: 'Enable myBTU enhancements',
          mybtuPrivacy: 'Blur Student ID Card',
          by: 'Developed by Shazim Ali Mughal',
          feedback: 'Feature request / Bug'
        };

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

  const PREF_DEFAULTS = {
    enabled: true,
    theme: 'light',
    density: 'comfortable',
    showTableSearch: true,
    showSessionTimer: true,
    mybtuEnabled: true,
    mybtuTheme: 'light',
    mybtuPrivacyMode: false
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
  sub.textContent = HT.sub;
  titleWrap.appendChild(strong);
  titleWrap.appendChild(sub);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btu-pop-close';
  closeBtn.setAttribute('aria-label', HT.closeAria);
  closeBtn.textContent = '×';

  head.appendChild(titleWrap);
  head.appendChild(closeBtn);
  popover.appendChild(head);

  // Tabs
  const tabRow = document.createElement('div');
  tabRow.className = 'btu-pop-tabs';
  tabRow.setAttribute('role', 'tablist');

  const linksTab = document.createElement('button');
  linksTab.type = 'button';
  linksTab.className = 'btu-pop-tab is-active';
  linksTab.textContent = HT.tabLinks;

  const settingsTab = document.createElement('button');
  settingsTab.type = 'button';
  settingsTab.className = 'btu-pop-tab';
  settingsTab.textContent = HT.tabSettings;

  tabRow.appendChild(linksTab);
  tabRow.appendChild(settingsTab);
  popover.appendChild(tabRow);

  // Body
  const body = document.createElement('div');
  body.className = 'btu-pop-body';

  // Panel 1: Links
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

  // Panel 2: Settings
  const settingsPanel = document.createElement('div');
  settingsPanel.className = 'btu-pop-panel';
  settingsPanel.hidden = true;

  const settingsList = document.createElement('div');
  settingsList.className = 'btu-pop-settings';

  function hasStorage() {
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

  function savePref(patch) {
    if (hasStorage()) {
      try {
        chrome.storage.local.set(patch);
      } catch {
        // Extension was reloaded; ignore stale tab context gracefully.
      }
    }
    if ('enabled' in patch) {
      document.documentElement.dataset.btuEnhanced = patch.enabled ? 'true' : 'false';
    }
    if ('mybtuEnabled' in patch) {
      document.documentElement.dataset.btuMybtuEnhanced = patch.mybtuEnabled ? 'true' : 'false';
    }
    if ('mybtuPrivacyMode' in patch) {
      document.documentElement.dataset.btuMybtuPrivacy = patch.mybtuPrivacyMode ? 'true' : 'false';
    }
    if ('mybtuTheme' in patch) {
      document.documentElement.dataset.btuMybtuThemePref = patch.mybtuTheme;
      const isDark =
        patch.mybtuTheme === 'dark' ||
        (patch.mybtuTheme === 'system' &&
          window.matchMedia &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.dataset.btuMybtuTheme = isDark ? 'dark' : 'light';
      document.documentElement.dataset.btuTheme = isDark ? 'dark' : 'light';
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

  const isMyBtuPage = (window.location.pathname || '').startsWith('/myBTU/');
  const enabledRow = makeToggleRow(HT.enableUi, 'enabled');
  const mybtuEnableRow = makeToggleRow(HT.mybtuEnable, 'mybtuEnabled');
  const mybtuPrivacyRow = makeToggleRow(HT.mybtuPrivacy, 'mybtuPrivacyMode');
  const themeGroup = makeSegGroup(
    HT.appearance,
    [
      { label: HT.light, value: 'light' },
      { label: HT.dark, value: 'dark' },
      { label: HT.system, value: 'system' }
    ],
    'theme'
  );
  const densityGroup = makeSegGroup(
    HT.density,
    [
      { label: HT.comfortable, value: 'comfortable' },
      { label: HT.compact, value: 'compact' }
    ],
    'density'
  );
  const searchRow = makeToggleRow(HT.searchBar, 'showTableSearch');
  const timerRow = makeToggleRow(HT.sessionTimer, 'showSessionTimer');

  const mybtuThemeGroup = makeSegGroup(
    HUB_LANG === 'de' ? 'myBTU Design' : 'myBTU Appearance',
    [
      { label: HT.light, value: 'light' },
      { label: HT.dark, value: 'dark' },
      { label: HT.system, value: 'system' }
    ],
    'mybtuTheme'
  );

  if (isMyBtuPage) {
    settingsList.appendChild(mybtuEnableRow.el);
    settingsList.appendChild(mybtuThemeGroup.el);
    settingsList.appendChild(mybtuPrivacyRow.el);
  } else {
    settingsList.appendChild(enabledRow.el);
    settingsList.appendChild(themeGroup.el);
    settingsList.appendChild(densityGroup.el);
    settingsList.appendChild(searchRow.el);
    settingsList.appendChild(timerRow.el);
  }
  settingsPanel.appendChild(settingsList);

  function syncSettingsUi(prefs) {
    const p = Object.assign({}, PREF_DEFAULTS, prefs || {});
    enabledRow.input.checked = p.enabled !== false;
    searchRow.input.checked = p.showTableSearch !== false;
    timerRow.input.checked = p.showSessionTimer !== false;
    mybtuEnableRow.input.checked = p.mybtuEnabled !== false;
    mybtuPrivacyRow.input.checked = p.mybtuPrivacyMode === true;
    for (const b of themeGroup.buttons) {
      b.classList.toggle('is-active', b.dataset.value === p.theme);
    }
    for (const b of densityGroup.buttons) {
      b.classList.toggle('is-active', b.dataset.value === p.density);
    }
    for (const b of mybtuThemeGroup.buttons) {
      b.classList.toggle('is-active', b.dataset.value === p.mybtuTheme);
    }
  }

  if (hasStorage()) {
    try {
      chrome.storage.local.get(PREF_DEFAULTS, syncSettingsUi);
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local' && hasStorage()) {
          try {
            chrome.storage.local.get(PREF_DEFAULTS, syncSettingsUi);
          } catch {
            // Ignore stale extension context.
          }
        }
      });
    } catch {
      syncSettingsUi(PREF_DEFAULTS);
    }
  } else {
    syncSettingsUi(PREF_DEFAULTS);
  }

  body.appendChild(linksPanel);
  body.appendChild(settingsPanel);
  popover.appendChild(body);

  // Footer
  const foot = document.createElement('div');
  foot.className = 'btu-pop-foot';
  const footBy = document.createElement('span');
  footBy.textContent = HT.by;
  const footLinks = document.createElement('div');
  footLinks.className = 'btu-pop-foot-links';

  const fbLink = document.createElement('a');
  fbLink.href = 'https://github.com/xHarry26/btu-portal-extension/issues';
  fbLink.target = '_blank';
  fbLink.rel = 'noopener noreferrer';
  fbLink.textContent = HT.feedback;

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
})();
