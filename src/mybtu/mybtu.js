/*
 * BTU Portal Enhancer v4.0 — Isolated myBTU HISinOne Script (/myBTU/*)
 * 100% separated from QISPOS (src/qispos/). Zero personal data read, zero network calls.
 * Uses its own storage flags: mybtuEnabled, mybtuPrivacyMode.
 */
(() => {
  'use strict';

  if (document.documentElement.dataset.btuMybtuInit === '1') return;
  document.documentElement.dataset.btuMybtuInit = '1';
  document.documentElement.dataset.btuPortal = 'mybtu';

  const MYBTU_DEFAULTS = {
    mybtuEnabled: true,
    mybtuTheme: 'light',
    mybtuPrivacyMode: false
  };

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

  function resolveMyBtuTheme(pref) {
    if (pref === 'dark') return 'dark';
    if (pref === 'system') {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    return 'light';
  }

  function getExtVersion() {
    try {
      return (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getManifest && chrome.runtime.getManifest().version) || '4.5.0';
    } catch {
      return '4.5.0';
    }
  }

  function clearAutoDarkClasses() {
    for (const el of document.querySelectorAll('.btu-his-auto-dark-bg, .btu-his-auto-dark-fg, .btu-his-banner-light-box')) {
      el.classList.remove('btu-his-auto-dark-bg', 'btu-his-auto-dark-fg', 'btu-his-banner-light-box');
    }
  }

  function applyMyBtuPrefs(prefs) {
    const p = Object.assign({}, MYBTU_DEFAULTS, prefs || {});
    const isEnabled = p.mybtuEnabled !== false;
    document.documentElement.dataset.btuMybtuEnhanced = isEnabled ? 'true' : 'false';
    document.documentElement.dataset.btuMybtuPrivacy = p.mybtuPrivacyMode === true ? 'true' : 'false';
    document.documentElement.dataset.btuMybtuThemePref = p.mybtuTheme || 'light';
    const resolved = resolveMyBtuTheme(p.mybtuTheme);
    document.documentElement.dataset.btuMybtuTheme = resolved;
    // Sync data-btu-theme so the shared BTU Hub popover matches myBTU theme too!
    document.documentElement.dataset.btuTheme = resolved;
    if (!isEnabled) {
      clearAutoDarkClasses();
      if (paletteBackdrop) paletteBackdrop.hidden = true;
      return;
    }
    if (resolved !== 'dark') {
      clearAutoDarkClasses();
    }
    window.setTimeout(() => {
      if (typeof runAllMyBtuEnhancements === 'function') runAllMyBtuEnhancements();
    }, 60);
  }

  // Note: Do NOT call applyMyBtuPrefs(MYBTU_DEFAULTS) here — early.js already applied
  // the real saved theme/flags at document_start; calling defaults here causes a white flash!
  if (hasStorage()) {
    try {
      chrome.storage.local.get(MYBTU_DEFAULTS, applyMyBtuPrefs);
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local' && hasStorage()) {
          try {
            chrome.storage.local.get(MYBTU_DEFAULTS, applyMyBtuPrefs);
          } catch {
            // Ignore stale context.
          }
        }
      });
    } catch {
      // Ignore stale context.
    }
  }

  function detectLang() {
    const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (htmlLang.startsWith('en')) return 'en';
    if (document.querySelector('a[href*="language=de"]')) return 'en';
    return 'de';
  }

  const LANG = detectLang();

  // Complete myBTU HISinOne menu shortcuts (exact discovered flows)
  const SERVICE_GROUPS = [
    {
      label: LANG === 'de' ? 'Studium & Bescheinigungen' : 'Documents & Study',
      items: [
        {
          title: LANG === 'de' ? 'Studierendenservice' : 'Student Service',
          href: '/myBTU/pages/cm/stu/studyService/start.xhtml?_flowId=studyservice-flow&navigationPosition=hisinoneMeinStudium%2ChisinoneStudyservice&recordRequest=true'
        },
        {
          title: LANG === 'de' ? 'Bescheinigungen & Berichte' : 'Reports & Certificates',
          href: '/myBTU/pages/startFlow.xhtml?_flowId=documentCenter-flow&navigationPosition=userinformation%2CdocumentCenter&recordRequest=true'
        },
        {
          title: LANG === 'de' ? 'Kontaktdaten bearbeiten' : 'Edit Contact Data',
          href: '/myBTU/pages/startFlow.xhtml?_flowId=showOwnContactData-flow&navigationPosition=userinformation%2CpersonalSettings%2CpersonalData'
        },
        {
          title: LANG === 'de' ? 'Persönliche Daten' : 'Personal Data',
          href: '/myBTU/pages/startFlow.xhtml?_flowId=personalDataView-flow&navigationPosition=userinformation%2CpersonalSettings%2CpersonalData'
        }
      ]
    },
    {
      label: LANG === 'de' ? 'Direkte Online-Anträge' : 'Direct Requests',
      items: [
        {
          title: LANG === 'de' ? 'Beurlaubung' : 'Leave of Absence',
          href: '/myBTU/pages/cm/stu/onlineRequest/start3004.xhtml?_flowId=onlineRequest-flow&requestTypeHiskeyId=3004'
        },
        {
          title: LANG === 'de' ? 'Datenänderung' : 'Change Personal Data',
          href: '/myBTU/pages/cm/stu/onlineRequest/start3023.xhtml?_flowId=onlineRequest-flow&requestTypeHiskeyId=3023'
        },
        {
          title: LANG === 'de' ? 'Guthabenerstattung' : 'Refund of Credit',
          href: '/myBTU/pages/cm/stu/onlineRequest/start3024.xhtml?_flowId=onlineRequest-flow&requestTypeHiskeyId=3024'
        },
        {
          title: LANG === 'de' ? 'Teilzeitstudium' : 'Part-time Study',
          href: '/myBTU/pages/cm/stu/onlineRequest/start3028.xhtml?_flowId=onlineRequest-flow&requestTypeHiskeyId=3028'
        },
        {
          title: LANG === 'de' ? 'Exmatrikulation' : 'Exmatriculation',
          href: '/myBTU/pages/cm/stu/onlineRequest/start3001.xhtml?_flowId=onlineRequest-flow&requestTypeHiskeyId=3001'
        },
        {
          title: LANG === 'de' ? 'Alle Anträge' : 'All Requests Overview',
          href: '/myBTU/pages/cm/stu/onlineRequest/start.xhtml?_flowId=onlineRequestMenu-flow&navigationPosition=userinformation%2ConlineRequests'
        }
      ]
    },
    {
      label: LANG === 'de' ? 'Kommunikation & Portale' : 'Communication & Portals',
      items: [
        {
          title: LANG === 'de' ? 'Kommunikationskanäle' : 'Communication Channels',
          href: '/myBTU/pages/startFlow.xhtml?_flowId=manageCommunicationChannelsOwn-flow&navigationPosition=userinformation%2CpersonalSettings%2Ccommunication'
        },
        {
          title: LANG === 'de' ? 'E-Mail verifizieren' : 'Verify E-mail Address',
          href: '/myBTU/pages/cs/psv/email/emailVerification/verificationStartPage.xhtml?_flowId=emailVerification-flow'
        },
        {
          title: LANG === 'de' ? 'Vereinbarungen' : 'Manage Agreements',
          href: '/myBTU/pages/startFlow.xhtml?_flowId=psv-agreement-personal-overview-flow&navigationPosition=userinformation%2CpersonalSettings%2Ccommunication'
        },
        {
          title: LANG === 'de' ? 'QISPOS Prüfungen & Noten' : 'QISPOS Exams & Grades',
          href: '/qispos11/rds?state=user&type=0&category=menu.browse&breadCrumbSource=&startpage=portal.vm&chco=y'
        }
      ]
    }
  ];

  // Upgrade Quicklinks Students tiles & add the categorized Command Center (START PAGE ONLY!)
  function enhanceQuicklinksAndDashboard() {
    const p = window.location.pathname || '';
    const isStartPage =
      p.includes('hisinoneStartPage') || p === '/myBTU/' || p === '/myBTU';
    if (!isStartPage) return;

    const ssLinks = document.querySelectorAll('a[href*="studyservice-flow"]');
    for (const a of ssLinks) {
      if (
        a.closest('.btu-fab-wrap') ||
        a.closest('.btu-his-dashboard') ||
        a.closest('.btu-his-palette-backdrop') ||
        a.closest('.breadcrumb, [class*="breadcrumb"], [aria-label*="breadcrumb" i], nav') ||
        a.classList.contains('btu-his-ql-card')
      ) {
        continue;
      }
      a.classList.add('btu-his-ql-card');
      if (!a.querySelector('.btu-his-ql-sub')) {
        const sub = document.createElement('span');
        sub.className = 'btu-his-ql-sub';
        sub.textContent =
          LANG === 'de'
            ? 'Bescheinigungen, Rückmeldung, Beiträge & Kontaktdaten'
            : 'Certificates, bills, re-registration & contact details';
        a.appendChild(sub);
      }
    }

    const reqLinks = document.querySelectorAll('a[href*="onlineRequestMenu-flow"]');
    for (const a of reqLinks) {
      if (
        a.closest('.btu-fab-wrap') ||
        a.closest('.btu-his-dashboard') ||
        a.closest('.btu-his-palette-backdrop') ||
        a.classList.contains('btu-his-ql-card')
      ) {
        continue;
      }
      a.classList.add('btu-his-ql-card');
      if (!a.querySelector('.btu-his-ql-sub')) {
        const sub = document.createElement('span');
        sub.className = 'btu-his-ql-sub';
        sub.textContent =
          LANG === 'de'
            ? 'Online-Anträge stellen und Status prüfen'
            : 'Submit student requests and track approval status';
        a.appendChild(sub);
      }
    }

    const qlCards = Array.from(document.querySelectorAll('main a.btu-his-ql-card, [role="main"] a.btu-his-ql-card'));
    const firstQl = qlCards[0];
    if (!firstQl) return;
    // Find the lowest common ancestor of all Quicklink cards so they align in an equal 2-col grid
    let qlWrap = firstQl.parentElement;
    if (qlCards.length >= 2) {
      let cur = firstQl.parentElement;
      while (cur && !cur.contains(qlCards[1])) {
        cur = cur.parentElement;
      }
      if (cur) qlWrap = cur;
    }
    if (qlWrap) qlWrap.classList.add('btu-his-ql-wrap');
    // Find the outermost Quicklinks portlet (containing the "Quicklinks Students" heading)
    let hostPortlet = firstQl.closest('.box, .portlet, .ui-panel, section');
    if (hostPortlet) {
      let cur = hostPortlet;
      for (let i = 0; i < 3 && cur && cur.parentElement; i++) {
        if (/quicklinks/i.test(cur.textContent || '')) {
          hostPortlet = cur;
          break;
        }
        cur = cur.parentElement;
      }
    } else {
      hostPortlet = firstQl.parentElement?.parentElement;
    }
    if (hostPortlet) hostPortlet.classList.add('btu-his-ql-portlet');
    if (document.querySelector('.btu-his-dashboard')) return;
    if (!hostPortlet || !hostPortlet.parentElement) return;

    const dash = document.createElement('section');
    dash.className = 'btu-his-dashboard';

    const head = document.createElement('div');
    head.className = 'btu-his-dash-head';

    const headLeft = document.createElement('div');
    headLeft.className = 'btu-his-dash-head-left';

    const chevron = document.createElement('span');
    chevron.className = 'btu-his-dash-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '▸';

    const title = document.createElement('h3');
    title.className = 'btu-his-dash-title';
    title.textContent = LANG === 'de' ? 'Alle myBTU-Dienste' : 'All myBTU Services';

    const totalCount = SERVICE_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
    const countBadge = document.createElement('span');
    countBadge.className = 'btu-his-dash-count';
    countBadge.textContent = String(totalCount);

    headLeft.appendChild(chevron);
    headLeft.appendChild(title);
    headLeft.appendChild(countBadge);
    head.appendChild(headLeft);

    const actions = document.createElement('div');
    actions.className = 'btu-his-dash-actions';

    const kbdBtn = document.createElement('button');
    kbdBtn.type = 'button';
    kbdBtn.className = 'btu-his-kbd-btn';
    kbdBtn.textContent = LANG === 'de' ? 'Schnellsuche (Ctrl+K)' : 'Quick Jump (Ctrl+K)';
    kbdBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openPalette();
    });
    actions.appendChild(kbdBtn);
    head.appendChild(actions);

    // Toggle collapse/expand (collapsed by default for compact layout, state saved locally)
    head.addEventListener('click', () => {
      const nextOpen = !dash.classList.contains('is-open');
      dash.classList.toggle('is-open', nextOpen);
      if (hasStorage()) {
        try {
          chrome.storage.local.set({ mybtuDashOpen: nextOpen });
        } catch {
          // Ignore stale context.
        }
      }
    });

    if (hasStorage()) {
      try {
        chrome.storage.local.get({ mybtuDashOpen: false }, (res) => {
          if (res && res.mybtuDashOpen === true) {
            dash.classList.add('is-open');
          }
        });
      } catch {
        // Keep collapsed by default.
      }
    }

    dash.appendChild(head);

    const body = document.createElement('div');
    body.className = 'btu-his-dash-body';

    for (const group of SERVICE_GROUPS) {
      const grpWrap = document.createElement('div');
      const lbl = document.createElement('div');
      lbl.className = 'btu-his-group-label';
      lbl.textContent = group.label;
      grpWrap.appendChild(lbl);

      const grid = document.createElement('div');
      grid.className = 'btu-his-grid';

      for (const item of group.items) {
        const a = document.createElement('a');
        a.className = 'btu-his-sc';
        a.href = item.href;
        const txt = document.createElement('span');
        txt.textContent = item.title;
        const arr = document.createElement('span');
        arr.className = 'btu-his-sc-arrow';
        arr.textContent = '→';
        a.appendChild(txt);
        a.appendChild(arr);
        grid.appendChild(a);
      }

      grpWrap.appendChild(grid);
      body.appendChild(grpWrap);
    }

    dash.appendChild(body);
    hostPortlet.insertAdjacentElement('afterend', dash);
  }

  // ---------- Imgs 2–7: Student Service Polish (Tabs, Buttons, Bills, PDFs, Contact, Consent) ----------

  function enhanceStudentServicePages() {
    const main = document.querySelector('main, [role="main"]') || document.body;

    // Img 2: Status banner ("Re-registered for ...")
    for (const el of main.querySelectorAll('div, p, span')) {
      if (el.children.length > 0) continue;
      const t = (el.textContent || '').trim();
      if (/^(re-registered for|rückgemeldet für)/i.test(t) && t.length < 90) {
        el.classList.add('btu-his-status-banner');
      }
    }

    // Img 2: Modern Underline Tabs (Study Programmes, Pictures, Contact Data, Bills, Notices, Agreements + Startpage tabs)
    const tabLabels = [
      'my study programmes', 'meine studiengänge',
      'pictures', 'bilder',
      'contact data', 'kontaktdaten',
      'bills and payments', 'gebühren und zahlungen', 'rechnungen',
      'notices / certificates', 'bescheide / bescheinigungen',
      'personal agreements', 'persönliche vereinbarungen',
      'homepage', 'startseite',
      'applicants', 'bewerber', 'bewerbende',
      'students', 'studierende',
      'employees', 'beschäftigte', 'mitarbeitende'
    ];
    const tabAnchors = Array.from(main.querySelectorAll('a, button, input[type="submit"], span')).filter((el) => {
      if (el.tagName === 'SPAN' && el.closest('a, button')) return false;
      const txt = (el.value || el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      return tabLabels.some((l) => txt === l || txt.endsWith(l));
    });
    if (tabAnchors.length >= 3) {
      const tabParent = tabAnchors[0].closest('ul, div, nav');
      if (tabParent) tabParent.classList.add('btu-his-tab-strip');
      for (const tab of tabAnchors) {
        tab.classList.add('btu-his-tab-btn');
        const cls = (tab.className || '').toLowerCase();
        const ariaSel = tab.getAttribute('aria-selected') === 'true' || tab.getAttribute('aria-current') === 'page';
        const bg = window.getComputedStyle(tab).backgroundColor || '';
        const isWhite = bg === 'rgb(255, 255, 255)' || bg === 'rgb(245, 245, 245)' || bg === 'rgb(240, 240, 240)';
        if (ariaSel || cls.includes('active') || cls.includes('selected') || isWhite) {
          tab.classList.add('is-active-tab');
        }
      }
    }

    // Img 2: Modern Action Buttons + compact header Login/Register button
    const bannerEl = document.querySelector('[role="banner"], header');
    if (bannerEl) {
      for (const b of bannerEl.querySelectorAll('button, a')) {
        const t = (b.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
        if (/^(to register|anmelden|log\s*in|login|sign\s*in)$/.test(t)) {
          b.classList.add('btu-his-login-btn');
        }
      }
    }

    // Imgs 2–5: Modern Action Buttons
    for (const btn of main.querySelectorAll('a, button, input[type="submit"]')) {
      if (btn.classList.contains('btu-his-tab-btn') || btn.classList.contains('btu-his-sc') || btn.classList.contains('btu-his-ql-card')) {
        continue;
      }
      const txt = (btn.value || btn.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (/^(leave of absence|exmatriculation|part-time study|beurlaubung|exmatrikulation|teilzeitstudium|refund fees|guthabenerstattung)$/.test(txt)) {
        btn.classList.add('btu-his-action-btn');
        if (txt.includes('exmatri')) btn.classList.add('btu-his-action-btn--danger');
      } else if (/^(upload another picture|anderes bild hochladen|change of personal data)$/.test(txt)) {
        btn.classList.add('btu-his-action-btn', 'btu-his-action-btn--primary');
      }
    }

    // Img 3: Pictures tab photo framing (ONLY actual profile photo, NEVER tiny icons/checkmarks!)
    for (const img of main.querySelectorAll('img')) {
      if (img.closest('.btu-his-contact-card')) continue;
      const w = img.naturalWidth || img.width || 0;
      const h = img.naturalHeight || img.height || 0;
      if (w >= 90 && h >= 110 && (window.location.href || '').includes('studyService')) {
        img.classList.add('btu-his-photo-frame');
      }
    }

    // Img 4: Contact Data cards — remove ALL inner scrollbars cleanly (walk up to full card container)
    for (const h of main.querySelectorAll('h2, h3, h4, .box_title, .boxHeader, span, div')) {
      if (h.children.length > 2) continue;
      const t = (h.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (/^(password reset|computer center|studies|studies-correspondence|home and semester addresses|passwort|rechenzentrum|studium)$/.test(t)) {
        let cur = h.parentElement;
        let tagged = false;
        for (let depth = 0; depth < 4 && cur && cur !== main; depth++) {
          const cs = window.getComputedStyle(cur);
          if (
            cur.classList.contains('box') ||
            cur.classList.contains('portlet') ||
            cur.classList.contains('ui-panel') ||
            cs.overflowY === 'auto' ||
            cs.overflowY === 'scroll' ||
            cs.borderTopStyle !== 'none'
          ) {
            cur.classList.add('btu-his-contact-card');
            tagged = true;
          }
          cur = cur.parentElement;
        }
        if (!tagged && h.parentElement?.parentElement) {
          h.parentElement.parentElement.classList.add('btu-his-contact-card');
        }
      }
    }

    // Img 5: Unpaid / Paid invoice subtle accents
    for (const h of main.querySelectorAll('.box_title, .boxHeader, h2, h3, h4')) {
      const t = (h.textContent || '').trim().toLowerCase();
      if (t.includes('unpaid invoices') || t.includes('offene forderungen')) {
        h.classList.add('btu-his-invoice-unpaid');
      } else if (t.includes('paid invoices') || t.includes('bezahlte')) {
        h.classList.add('btu-his-invoice-paid');
      }
    }

    // Img 6: Notices / Certificates — sleek downloadable file card UI (matches <a>, <button>, and JSF commandLinks without href!)
    const pdfItems = [];
    for (const el of main.querySelectorAll('a, button')) {
      if (
        el.closest('.btu-his-dashboard') ||
        el.closest('.btu-fab-wrap') ||
        el.classList.contains('btu-his-pdf-row') ||
        el.classList.contains('btu-his-tab-btn')
      ) {
        continue;
      }
      const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      const href = (el.getAttribute('href') || '').toLowerCase();
      const hasPdfImg = Boolean(el.querySelector('img[src*="pdf" i], img[alt*="pdf" i]'));
      const parentTxt = (el.parentElement && el.parentElement.textContent) || '';
      const isCertPdf =
        hasPdfImg ||
        /\[pdf\]/i.test(txt) ||
        href.includes('.pdf') ||
        (txt.length > 3 && txt.length < 85 && el.parentElement && /\[pdf\]/i.test(parentTxt) && el.parentElement.children.length <= 3);

      if (isCertPdf) {
        el.classList.add('btu-his-pdf-row');
        if (!el.querySelector('.btu-his-pdf-pill')) {
          const cleanLabel = txt.replace(/\s*\[pdf\]\s*/gi, '').trim();
          const pill = document.createElement('span');
          pill.className = 'btu-his-pdf-pill';
          pill.textContent = 'PDF ↗';
          // Preserve native JSF click handlers by hiding trailing "[PDF]" only when it's a pure text node
          if (cleanLabel && el.childNodes.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
            el.textContent = '';
            const nameWrap = document.createElement('span');
            nameWrap.className = 'btu-his-pdf-name';
            nameWrap.textContent = cleanLabel;
            el.appendChild(nameWrap);
          }
          el.appendChild(pill);
        }
        pdfItems.push(el);
      }
    }
    if (pdfItems.length >= 2) {
      const listContainer = pdfItems[0].closest('ul, ol, div');
      if (listContainer && listContainer.querySelectorAll('.btu-his-pdf-row').length >= 2) {
        listContainer.classList.add('btu-his-pdf-grid');
      }
    }

    // Img 7: Personal agreements consent radio options
    for (const lbl of main.querySelectorAll('label')) {
      const t = (lbl.textContent || '').trim().toLowerCase();
      if (t.includes('i agree to the terms') || t.includes('i reject the terms') || t.includes('ich stimme') || t.includes('ich lehne')) {
        lbl.classList.add('btu-his-consent-opt');
      }
    }
  }

  // Elegant & simple Student ID Card styling + subtle Blur/Show ID toggle button
  function enhanceStudentIdPrivacy() {
    let idHeading = Array.from(document.querySelectorAll('h2, h3, h4, .box_title, .boxHeader')).find((h) => {
      const t = (h.textContent || '').trim().toLowerCase();
      return t === 'student id card' || t === 'studierendenausweis';
    });

    let cardPortlet = idHeading
      ? idHeading.closest('.box, .portlet, .ui-panel, section') || idHeading.parentElement
      : null;

    if (!cardPortlet) {
      const btuLogo = document.querySelector('main img[src*="BTULogoStandardversion"], [role="main"] img[src*="BTULogoStandardversion"]');
      if (btuLogo) {
        cardPortlet = btuLogo.closest('.box, .portlet, .ui-panel, section') || btuLogo.parentElement?.parentElement;
      }
    }
    if (!cardPortlet) return;

    cardPortlet.classList.add('btu-his-id-portlet');

    const cardContent =
      cardPortlet.querySelector('.box_content, .portletContent, .ui-panel-content') ||
      (idHeading && idHeading.nextElementSibling) ||
      cardPortlet;
    if (cardContent) cardContent.classList.add('btu-his-id-card-body');

    // Tag Student Photo, VALID pill, and enrollment strip cleanly for refined styling
    for (const img of cardPortlet.querySelectorAll('img')) {
      const src = (img.getAttribute('src') || '').toLowerCase();
      if (src.includes('btulogo') || src.includes('logo')) continue;
      const w = img.naturalWidth || img.width || 0;
      const h = img.naturalHeight || img.height || 0;
      if (w >= 60 && h >= 70) {
        img.classList.add('btu-his-id-photo');
      }
    }

    for (const el of cardPortlet.querySelectorAll('div, span, button')) {
      if (el.closest('.btu-his-privacy-bar')) continue;
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (/^(✓\s*)?(valid|gültig)$/i.test(t) && t.length <= 16 && el.children.length <= 2) {
        el.classList.add('btu-his-id-valid-badge');
      } else if (/duly enrolled|ordnungsgemäß immatrikuliert/i.test(t) && t.length < 220 && el.tagName === 'DIV') {
        const innerMatch = el.querySelector('div');
        if (!innerMatch || !/duly enrolled|ordnungsgemäß immatrikuliert/i.test(innerMatch.textContent || '')) {
          el.classList.add('btu-his-id-enrolled-bar');
        }
      }
    }

    if (cardPortlet.querySelector('.btu-his-privacy-bar')) return;

    const bar = document.createElement('div');
    bar.className = 'btu-his-privacy-bar';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btu-his-privacy-btn';

    function renderBtn() {
      const blurred = document.documentElement.dataset.btuMybtuPrivacy === 'true';
      btn.textContent = blurred
        ? LANG === 'de' ? 'Ausweis zeigen' : 'Show ID Card'
        : LANG === 'de' ? 'Ausweis verbergen' : 'Blur ID Card';
    }

    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.btuMybtuPrivacy !== 'true';
      document.documentElement.dataset.btuMybtuPrivacy = next ? 'true' : 'false';
      renderBtn();
      if (hasStorage()) {
        try {
          chrome.storage.local.set({ mybtuPrivacyMode: next });
        } catch {
          // Ignore stale context.
        }
      }
    });

    renderBtn();
    bar.appendChild(btn);
    if (cardContent && cardContent !== cardPortlet && cardContent.parentNode) {
      cardContent.parentNode.insertBefore(bar, cardContent);
    } else {
      cardPortlet.insertBefore(bar, cardPortlet.firstChild);
    }
  }

  // Fix literal escaped "<strong>...</strong>" text rendered on the Student ID Card
  function fixEscapedStrongTags() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    const matches = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && /<strong>.*?<\/strong>/i.test(node.nodeValue)) {
        matches.push(node);
      }
    }
    for (const textNode of matches) {
      const val = textNode.nodeValue;
      const frag = document.createDocumentFragment();
      const re = /<strong>(.*?)<\/strong>/gi;
      let last = 0;
      let m;
      while ((m = re.exec(val)) !== null) {
        if (m.index > last) frag.appendChild(document.createTextNode(val.slice(last, m.index)));
        const strongEl = document.createElement('strong');
        strongEl.textContent = m[1];
        frag.appendChild(strongEl);
        last = re.lastIndex;
      }
      if (last < val.length) frag.appendChild(document.createTextNode(val.slice(last)));
      if (textNode.parentNode) textNode.parentNode.replaceChild(frag, textNode);
    }
  }

  // Normalize German heading leak in English mode
  function normalizeMixedHeadings() {
    if (LANG !== 'en') return;
    for (const h of document.querySelectorAll('h2, h3')) {
      if ((h.textContent || '').trim() === 'Studierendenausweis') {
        h.textContent = 'Student ID Card';
      }
    }
  }

  // Hide PWA install prompt (EN, DE, & Chrome-translated variants) & raw cluster node debug line
  function hideClutter() {
    for (const el of document.querySelectorAll('button, a, div, span')) {
      if (el.closest('.btu-fab-wrap')) continue;
      const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt.length > 0 && txt.length < 90 && /install\s+hisinone\s+as\s+(an?\s+)?app|hisinone\s+als\s+app\s+installieren|hide\s+installbutton/i.test(txt)) {
        el.classList.add('btu-his-hidden');
        const parent = el.parentElement;
        if (parent && parent !== document.body && (parent.textContent || '').trim().length < 140) {
          parent.classList.add('btu-his-hidden');
        }
      }
    }
    const foot = document.querySelector('footer, [role="complementary"]') || document.body;
    if (foot) {
      for (const el of foot.querySelectorAll('div, span, p')) {
        const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt.length > 0 && txt.length < 120 && /generated\s+by\s+node|erzeugt\s+von\s+node/i.test(txt)) {
          // Only hide the leaf-most block containing the node string (allows <br> or Chrome-translate <font>)
          const hasChildBlock = Array.from(el.children).some(
            (c) => c.tagName === 'DIV' || c.tagName === 'P' || c.tagName === 'TABLE'
          );
          if (!hasChildBlock) el.classList.add('btu-his-hidden');
        }
      }
    }
  }

  // Quick Jump Command Palette (Ctrl+K)
  let paletteBackdrop = null;
  let paletteInput = null;
  let paletteList = null;

  function buildPalette() {
    if (paletteBackdrop) return;
    paletteBackdrop = document.createElement('div');
    paletteBackdrop.className = 'btu-his-palette-backdrop';
    paletteBackdrop.hidden = true;

    const box = document.createElement('div');
    box.className = 'btu-his-palette';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'myBTU Quick Jump');

    paletteInput = document.createElement('input');
    paletteInput.type = 'search';
    paletteInput.className = 'btu-his-palette-input';
    paletteInput.placeholder =
      LANG === 'de'
        ? 'myBTU-Funktion suchen (z. B. Bescheinigungen, Antrag, E-Mail …)'
        : 'Jump to any myBTU service (e.g. certificates, refund, email…)';

    paletteList = document.createElement('div');
    paletteList.className = 'btu-his-palette-list';

    const allItems = [];
    for (const g of SERVICE_GROUPS) {
      for (const it of g.items) {
        allItems.push({ title: it.title, href: it.href, cat: g.label });
      }
    }

    function renderPalette(q) {
      paletteList.textContent = '';
      const term = (q || '').trim().toLowerCase();
      const filtered = term
        ? allItems.filter(
          (x) => x.title.toLowerCase().includes(term) || x.cat.toLowerCase().includes(term)
        )
        : allItems;

      for (const item of filtered) {
        const a = document.createElement('a');
        a.className = 'btu-his-palette-item';
        a.href = item.href;
        const t = document.createElement('span');
        t.textContent = item.title;
        const c = document.createElement('span');
        c.className = 'btu-his-palette-cat';
        c.textContent = item.cat;
        a.appendChild(t);
        a.appendChild(c);
        paletteList.appendChild(a);
      }
    }

    paletteInput.addEventListener('input', () => renderPalette(paletteInput.value));
    paletteBackdrop.addEventListener('click', (e) => {
      if (e.target === paletteBackdrop) paletteBackdrop.hidden = true;
    });

    box.appendChild(paletteInput);
    box.appendChild(paletteList);
    paletteBackdrop.appendChild(box);
    document.body.appendChild(paletteBackdrop);
    renderPalette('');
  }

  function openPalette() {
    buildPalette();
    paletteBackdrop.hidden = false;
    paletteInput.value = '';
    paletteInput.dispatchEvent(new Event('input'));
    paletteInput.focus();
  }

  document.addEventListener('keydown', (e) => {
    if (document.documentElement.dataset.btuMybtuEnhanced === 'false') return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteBackdrop && !paletteBackdrop.hidden) paletteBackdrop.hidden = true;
      else openPalette();
    } else if (e.key === 'Escape' && paletteBackdrop && !paletteBackdrop.hidden) {
      paletteBackdrop.hidden = true;
    }
  });

  function addFooterCredit() {
    if (document.querySelector('.btu-his-credit')) return;
    const credit = document.createElement('div');
    credit.className = 'btu-his-credit';

    const by = document.createElement('span');
    by.textContent = `BTU Portal Enhancer v${getExtVersion()} · by Shazim Ali Mughal`;

    const sep1 = document.createElement('span');
    sep1.textContent = '·';
    sep1.setAttribute('aria-hidden', 'true');

    const fb = document.createElement('a');
    fb.href = 'https://github.com/xHarry26/btu-portal-extension/issues';
    fb.target = '_blank';
    fb.rel = 'noopener noreferrer';
    fb.textContent = LANG === 'de' ? 'Feedback / Feature-Wunsch' : 'Feedback / Feature request';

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

  // Runtime computed-style Dark Mode normalizer: fixes ANY leftover white frames,
  // dark-on-dark headers, or white-on-white top-bar utility pills across all HISinOne subpages.
  function parseRgb(str) {
    const m = (str || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    const a = m[4] === undefined ? 1 : parseFloat(m[4]);
    return { r: parseInt(m[1], 10), g: parseInt(m[2], 10), b: parseInt(m[3], 10), a };
  }

  function fixMyBtuDarkSurfaces() {
    if (
      document.documentElement.dataset.btuMybtuEnhanced !== 'true' ||
      document.documentElement.dataset.btuMybtuTheme !== 'dark'
    ) {
      return;
    }

    // 1. Darken any light-background utility box in the top banner (skip popups/dialogs!)
    const banner = document.querySelector('[role="banner"], header');
    if (banner) {
      for (const el of banner.querySelectorAll('div, form, ul')) {
        if (
          el.getAttribute('role') === 'dialog' ||
          el.closest('[role="dialog"], .ui-dialog, .ui-overlaypanel, [class*="popup" i], [class*="modal" i]')
        ) {
          continue;
        }
        const bg = parseRgb(window.getComputedStyle(el).backgroundColor);
        if (bg && bg.a > 0.5 && bg.r >= 220 && bg.g >= 220 && bg.b >= 220) {
          el.classList.add('btu-his-banner-light-box');
        }
      }
    }

    // 2. Fix leftover white frames, white table rows & dark-on-dark text inside main (skipping Student ID Card!)
    const main = document.querySelector('main, [role="main"]');
    if (!main) return;

    const nodes = main.querySelectorAll('div, section, form, fieldset, ul, li, tr, td, th, h1, h2, h3, h4, p, span, a, button, label');
    for (const el of nodes) {
      if (
        el.closest('.btu-his-id-card-body') ||
        el.closest('.btu-fab-wrap') ||
        (el.closest('[role="dialog"], .ui-dialog, form') && el.closest('[role="dialog"], .ui-dialog, form').querySelector('input[type="password"]')) ||
        el.classList.contains('btu-his-status-banner') ||
        el.classList.contains('btu-his-invoice-unpaid') ||
        el.classList.contains('btu-his-invoice-paid') ||
        el.classList.contains('btu-his-pdf-pill') ||
        el.classList.contains('btu-his-dash-count')
      ) {
        continue;
      }

      const cs = window.getComputedStyle(el);
      const bg = parseRgb(cs.backgroundColor);
      if (bg && bg.a > 0.25 && bg.r >= 210 && bg.g >= 210 && bg.b >= 210) {
        el.classList.add('btu-his-auto-dark-bg');
      }

      const fg = parseRgb(cs.color);
      if (fg && fg.a > 0.4 && fg.r <= 115 && fg.g <= 115 && fg.b <= 115) {
        el.classList.add('btu-his-auto-dark-fg');
      }
    }
  }

  function runAllMyBtuEnhancements() {
    if (document.documentElement.dataset.btuMybtuEnhanced === 'false') return;
    enhanceQuicklinksAndDashboard();
    enhanceStudentServicePages();
    enhanceStudentIdPrivacy();
    fixEscapedStrongTags();
    normalizeMixedHeadings();
    hideClutter();
    addFooterCredit();
    fixMyBtuDarkSurfaces();
  }

  runAllMyBtuEnhancements();
  document.documentElement.dataset.btuDomReady = '1';
  if (document.documentElement.dataset.btuPrefsReady === '1') {
    delete document.documentElement.dataset.btuBoot;
  }

  // Re-apply cleanly after HISinOne JSF/PrimeFaces AJAX dropdown toggles & tab switches!
  let reenhanceTimer = null;
  const obsTarget = document.querySelector('main, [role="main"]') || document.body;
  if (obsTarget && typeof MutationObserver === 'function') {
    const mo = new MutationObserver(() => {
      if (reenhanceTimer) return;
      reenhanceTimer = window.setTimeout(() => {
        reenhanceTimer = null;
        runAllMyBtuEnhancements();
  document.documentElement.dataset.btuDomReady = '1';
  if (document.documentElement.dataset.btuPrefsReady === '1') {
    delete document.documentElement.dataset.btuBoot;
  }
      }, 120);
    });
    mo.observe(obsTarget, { childList: true, subtree: true });
  }
})();
