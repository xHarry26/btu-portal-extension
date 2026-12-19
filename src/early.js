/*
 * BTU QISPOS Enhancer — Early Theme & State Applier (document_start)
 * Strictly 100% local: reads ONLY non-sensitive UI preference flags from chrome.storage.local.
 * Zero network requests, zero access to personal or academic data.
 */
(() => {
  'use strict';

  const DEFAULTS = {
    enabled: true,
    theme: 'light', // 'light' | 'dark' | 'system'
    density: 'comfortable', // 'comfortable' | 'compact'
    showTableSearch: true,
    showSessionTimer: true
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

    const enabled = prefs.enabled !== false;
    const path = (window.location && window.location.pathname) || '';
    root.dataset.btuPortal = path.startsWith('/myBTU/') ? 'mybtu' : 'qispos';
    root.dataset.btuEnhanced = enabled ? 'true' : 'false';
    root.dataset.btuTheme = resolveTheme(prefs.theme);
    root.dataset.btuThemePref = prefs.theme || 'light';
    root.dataset.btuDensity = prefs.density === 'compact' ? 'compact' : 'comfortable';
    root.dataset.btuTableSearch = prefs.showTableSearch === false ? 'false' : 'true';
    root.dataset.btuSessionTimer = prefs.showSessionTimer === false ? 'false' : 'true';
  }

  // Apply sensible defaults immediately to avoid unstyled flash.
  applyAttributes(DEFAULTS);

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(DEFAULTS, (stored) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      applyAttributes(stored || DEFAULTS);
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      chrome.storage.local.get(DEFAULTS, (stored) => {
        if (chrome.runtime && chrome.runtime.lastError) return;
        applyAttributes(stored || DEFAULTS);
      });
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = () => {
      const root = document.documentElement;
      if (root && root.dataset.btuThemePref === 'system') {
        root.dataset.btuTheme = mq.matches ? 'dark' : 'light';
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSchemeChange);
    }
  }
})();

