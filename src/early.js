/*
 * BTU Portal Enhancer v4.5 — Zero-FOUC Early Theme & Portal Bootstrapper (document_start)
 * Strictly 100% local: reads ONLY non-sensitive UI preference flags from chrome.storage.local.
 */
(() => {
  'use strict';

  const DEFAULTS = {
    enabled: true,
    theme: 'light',
    density: 'comfortable',
    showTableSearch: true,
    showSessionTimer: true,
    mybtuEnabled: true,
    mybtuTheme: 'light',
    mybtuPrivacyMode: false
  };

  const root = document.documentElement;
  if (!root) return;

  const path = (window.location && window.location.pathname) || '';
  const isMyBtu = path.startsWith('/myBTU/');
  root.dataset.btuPortal = isMyBtu ? 'mybtu' : 'qispos';

  // Keep body smoothly hidden until BOTH saved theme AND initial DOM enhancements complete,
  // eliminating both white flashes and unstyled-element layout jumps.
  // Failsafe timer guarantees the page is ALWAYS revealed within 450ms.
  root.dataset.btuBoot = '1';
  let bootCleared = false;
  function finishBoot() {
    if (bootCleared) return;
    bootCleared = true;
    delete root.dataset.btuBoot;
  }
  function maybeFinishBoot() {
    if (bootCleared) return;
    const isEnabled = isMyBtu
      ? root.dataset.btuMybtuEnhanced !== 'false'
      : root.dataset.btuEnhanced !== 'false';
    if (!isEnabled || (root.dataset.btuPrefsReady === '1' && root.dataset.btuDomReady === '1')) {
      finishBoot();
    }
  }
  const failsafe = window.setTimeout(() => {
    if (!bootCleared) {
      if (root.dataset.btuPrefsReady !== '1') applyAttributes(DEFAULTS);
      finishBoot();
    }
  }, 450);

  function resolveTheme(pref) {
    if (pref === 'dark') return 'dark';
    if (pref === 'system') {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    return 'light';
  }

  function applyAttributes(prefs) {
    const p = Object.assign({}, DEFAULTS, prefs || {});
    if (isMyBtu) {
      root.dataset.btuMybtuEnhanced = p.mybtuEnabled !== false ? 'true' : 'false';
      root.dataset.btuMybtuPrivacy = p.mybtuPrivacyMode === true ? 'true' : 'false';
      const resolvedMy = resolveTheme(p.mybtuTheme);
      root.dataset.btuMybtuTheme = resolvedMy;
      root.dataset.btuMybtuThemePref = p.mybtuTheme || 'light';
      root.dataset.btuTheme = resolvedMy;
    } else {
      root.dataset.btuEnhanced = p.enabled !== false ? 'true' : 'false';
      root.dataset.btuTheme = resolveTheme(p.theme);
      root.dataset.btuThemePref = p.theme || 'light';
      root.dataset.btuDensity = p.density === 'compact' ? 'compact' : 'comfortable';
      root.dataset.btuTableSearch = p.showTableSearch === false ? 'false' : 'true';
      root.dataset.btuSessionTimer = p.showSessionTimer === false ? 'false' : 'true';
    }
  }

  try {
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(DEFAULTS, (stored) => {
        if (chrome.runtime && chrome.runtime.lastError) {
          applyAttributes(DEFAULTS);
        } else {
          applyAttributes(stored || DEFAULTS);
        }
        root.dataset.btuPrefsReady = '1';
        maybeFinishBoot();
        if (bootCleared) window.clearTimeout(failsafe);
      });

      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local') return;
        try {
          chrome.storage.local.get(DEFAULTS, (stored) => {
            if (chrome.runtime && chrome.runtime.lastError) return;
            applyAttributes(stored || DEFAULTS);
          });
        } catch {
          // Ignore stale context after extension reload.
        }
      });
    } else {
      applyAttributes(DEFAULTS);
      root.dataset.btuPrefsReady = '1';
      maybeFinishBoot();
    }
  } catch {
    applyAttributes(DEFAULTS);
    root.dataset.btuPrefsReady = '1';
    finishBoot();
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = () => {
      const next = mq.matches ? 'dark' : 'light';
      if (root.dataset.btuPortal === 'qispos' && root.dataset.btuThemePref === 'system') {
        root.dataset.btuTheme = next;
      } else if (root.dataset.btuPortal === 'mybtu' && root.dataset.btuMybtuThemePref === 'system') {
        root.dataset.btuMybtuTheme = next;
        root.dataset.btuTheme = next;
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSchemeChange);
    }
  }
})();
