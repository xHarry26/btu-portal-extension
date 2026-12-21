/*
 * BTU Portal Enhancer v4.0 — Early Theme & Independent Portal Flags (document_start)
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
    const root = document.documentElement;
    if (!root) return;

    const path = (window.location && window.location.pathname) || '';
    const isMyBtu = path.startsWith('/myBTU/');
    root.dataset.btuPortal = isMyBtu ? 'mybtu' : 'qispos';

    if (isMyBtu) {
      root.dataset.btuMybtuEnhanced = prefs.mybtuEnabled !== false ? 'true' : 'false';
      root.dataset.btuMybtuPrivacy = prefs.mybtuPrivacyMode === true ? 'true' : 'false';
      const resolvedMy = resolveTheme(prefs.mybtuTheme);
      root.dataset.btuMybtuTheme = resolvedMy;
      root.dataset.btuMybtuThemePref = prefs.mybtuTheme || 'light';
      root.dataset.btuTheme = resolvedMy;
    } else {
      root.dataset.btuEnhanced = prefs.enabled !== false ? 'true' : 'false';
      root.dataset.btuTheme = resolveTheme(prefs.theme);
      root.dataset.btuThemePref = prefs.theme || 'light';
      root.dataset.btuDensity = prefs.density === 'compact' ? 'compact' : 'comfortable';
      root.dataset.btuTableSearch = prefs.showTableSearch === false ? 'false' : 'true';
      root.dataset.btuSessionTimer = prefs.showSessionTimer === false ? 'false' : 'true';
    }
  }

  applyAttributes(DEFAULTS);

  try {
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(DEFAULTS, (stored) => {
        if (chrome.runtime && chrome.runtime.lastError) return;
        applyAttributes(stored || DEFAULTS);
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
    }
  } catch {
    // Ignore stale context.
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = () => {
      const root = document.documentElement;
      if (root && root.dataset.btuPortal === 'qispos' && root.dataset.btuThemePref === 'system') {
        root.dataset.btuTheme = mq.matches ? 'dark' : 'light';
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSchemeChange);
    }
  }
})();
