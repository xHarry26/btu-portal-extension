/*
 * BTU Portal Enhancer v4.0 — Master Popup Controller
 * Stores ONLY independent UI preference flags in chrome.storage.local. Zero network requests.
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

  const enabledToggle = document.getElementById('enabledToggle');
  const subtitleEl = document.querySelector('.subtitle');
  const versionPillEl = document.querySelector('.version-pill');
  try {
    const v = chrome.runtime && chrome.runtime.getManifest ? chrome.runtime.getManifest().version : '';
    if (v) {
      if (subtitleEl) subtitleEl.textContent = `Master Extension · v${v}`;
      if (versionPillEl) versionPillEl.textContent = `v${v}`;
    }
  } catch {
    // Ignore if manifest is unavailable.
  }
  const tableSearchToggle = document.getElementById('tableSearchToggle');
  const sessionTimerToggle = document.getElementById('sessionTimerToggle');
  const mybtuEnabledToggle = document.getElementById('mybtuEnabledToggle');
  const mybtuPrivacyToggle = document.getElementById('mybtuPrivacyToggle');
  const themeButtons = Array.from(document.querySelectorAll('[data-theme]'));
  const mybtuThemeButtons = Array.from(document.querySelectorAll('[data-mybtu-theme]'));
  const densityButtons = Array.from(document.querySelectorAll('[data-density]'));

  function render(prefs) {
    enabledToggle.checked = prefs.enabled !== false;
    tableSearchToggle.checked = prefs.showTableSearch !== false;
    sessionTimerToggle.checked = prefs.showSessionTimer !== false;
    mybtuEnabledToggle.checked = prefs.mybtuEnabled !== false;
    mybtuPrivacyToggle.checked = prefs.mybtuPrivacyMode === true;

    for (const btn of themeButtons) {
      btn.classList.toggle('is-active', btn.dataset.theme === (prefs.theme || 'light'));
    }
    for (const btn of mybtuThemeButtons) {
      btn.classList.toggle('is-active', btn.dataset.mybtuTheme === (prefs.mybtuTheme || 'light'));
    }
    for (const btn of densityButtons) {
      btn.classList.toggle('is-active', btn.dataset.density === (prefs.density || 'comfortable'));
    }
  }

  function save(patch) {
    chrome.storage.local.set(patch);
  }

  chrome.storage.local.get(DEFAULTS, (stored) => {
    render(stored || DEFAULTS);
  });

  enabledToggle.addEventListener('change', () => save({ enabled: enabledToggle.checked }));
  tableSearchToggle.addEventListener('change', () => save({ showTableSearch: tableSearchToggle.checked }));
  sessionTimerToggle.addEventListener('change', () => save({ showSessionTimer: sessionTimerToggle.checked }));
  mybtuEnabledToggle.addEventListener('change', () => save({ mybtuEnabled: mybtuEnabledToggle.checked }));
  mybtuPrivacyToggle.addEventListener('change', () => save({ mybtuPrivacyMode: mybtuPrivacyToggle.checked }));

  for (const btn of themeButtons) {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      save({ theme });
      for (const b of themeButtons) b.classList.toggle('is-active', b === btn);
    });
  }

  for (const btn of densityButtons) {
    btn.addEventListener('click', () => {
      const density = btn.dataset.density;
      save({ density });
      for (const b of densityButtons) b.classList.toggle('is-active', b === btn);
    });
  }

  for (const btn of mybtuThemeButtons) {
    btn.addEventListener('click', () => {
      const mybtuTheme = btn.dataset.mybtuTheme;
      save({ mybtuTheme });
      for (const b of mybtuThemeButtons) b.classList.toggle('is-active', b === btn);
    });
  }
})();
