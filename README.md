# BTU QISPOS Enhancer (Chrome Extension)

A lightweight, **privacy-first**, dependency-free Manifest V3 Chrome extension that gives the **BTU Cottbus-Senftenberg QISPOS** student portal (`https://www.b-tu.de/qispos11/*`) a clean modern UI.

**Developed by:** Shazim Ali Mughal ([xHarry26](https://github.com/xHarry26))  
**Updates, bugs & feature requests:** [Open an Issue on GitHub](https://github.com/xHarry26/btu-portal-extension/issues)

## Features (v2.3.0)
- **Unified Modern App Shell:** Fuses the legacy stacked bars into a sleek header with BTU Navy status bar, brand mark, underline tabs, and a static non-overlapping footer.
- **Light / Dark / System Theme:** Instant toggle in both the portal header and extension popup (saved locally via `chrome.storage.local`).
- **Quick-Access Bento Dashboard:** Upgrades *"Meine Funktionen / My functions"* and *"Prüfungen / Exams"* into clean action cards without hardcoding `asi` tokens.
- **Exam Registration Tree Overhaul (`prfAnmStudent`):**
  - Auto-expands collapsed category folders by default via strictly same-origin QISPOS requests.
  - **Category Tab Bar** (`All` + one tab per category with live module counts).
  - Global local module search + **Registered only** filter chip.
  - Inline course expansion (keeps scroll position, active tab, and search filter).
  - Clean emerald **Register** and crimson **Cancel** action pills, plus calm amber callouts.
- **Clean Data Tables & Local Search:** Responsive horizontal scrolling, comfortable/compact density, and instant client-side filtering.
- **Prominent DE/EN Language Toggle & Session Idle Timer:** Surfaces the native language switcher and displays a local countdown estimate from `<logout maxtime="30">`.
- **One-Click Original UI Toggle:** Turn enhancements off anytime from the extension popup.

## Zero-Data-Leak Architecture
- **Strict URL Scope:** Runs **only** on `https://www.b-tu.de/qispos11/*`. CAS login & 2FA (`/cas/login*`) are completely excluded.
- **Minimal Permissions:** Only `"storage"` for UI preference flags (`enabled`, `theme`, `density`, `showTableSearch`, `showSessionTimer`).
- **Zero External Requests:** No third-party APIs, analytics, trackers, or remote fonts/CDNs. The single same-origin `fetch` helper only requests `https://www.b-tu.de/qispos11/` links already on the page when expanding the exam tree.
- **No Personal Data Stored:** Never reads, logs, stores, or transmits grades, exam registrations, cookies, or user status text.

## Installation (Load Unpacked)
1. Open Chrome and navigate to `chrome://extensions`.
2. Turn on **Developer mode** (top-right switch).
3. Click **Load unpacked** and select this repository folder (`btu-portal-extension`).
4. Open or refresh the BTU QISPOS portal after signing in via CAS.
