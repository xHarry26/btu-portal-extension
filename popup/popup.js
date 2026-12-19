/*
 * BTU QISPOS Enhancer — Popup Controller
 * Stores ONLY local UI preference flags in chrome.storage.local. Zero network requests.
 */
(() => {
  'use strict';

  const DEFAULTS = {
    enabled: true,
    theme: 'light',
    density: 'comfortable',
    showTableSearch: true,
    showSessionTimer: true
  };

  const enabledToggle = document.getElementById('enabledToggle');
  const tableSearchToggle = document.getElementById('tableSearchToggle');
  const sessionTimerToggle = document.getElementById('sessionTimerToggle');
  const themeButtons = Array.from(document.querySelectorAll('[data-theme]'));
  const densityButtons = Array.from(document.querySelectorAll('[data-density]'));

  function render(prefs) {
    enabledToggle.checked = prefs.enabled !== false;
    tableSearchToggle.checked = prefs.showTableSearch !== false;
    sessionTimerToggle.checked = prefs.showSessionTimer !== false;

    for (const btn of themeButtons) {
      btn.classList.toggle('is-active', btn.dataset.theme === (prefs.theme || 'light'));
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

  enabledToggle.addEventListener('change', () => {
    save({ enabled: enabledToggle.checked });
  });

  tableSearchToggle.addEventListener('change', () => {
    save({ showTableSearch: tableSearchToggle.checked });
  });

  sessionTimerToggle.addEventListener('change', () => {
    save({ showSessionTimer: sessionTimerToggle.checked });
  });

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
})();

