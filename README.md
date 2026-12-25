# BTU Portal Enhancer

**A privacy-first, zero-dependency Manifest V3 Chrome extension for BTU Cottbus-Senftenberg student portals.**

Modernizes **QISPOS 11** (`b-tu.de/qispos11`) and **myBTU HISinOne** (`b-tu.de/myBTU`) using two strictly isolated UI modules — with full Light/Dark/System themes, keyboard navigation, cached module metadata, and a shared quick-access **BTU Hub**.

> **Disclaimer:** This is an independent, unofficial student project and is not affiliated with, endorsed by, or maintained by Brandenburg University of Technology Cottbus-Senftenberg (BTU).

---

## Preview

| Light Mode | Dark Mode |
| :---: | :---: |
| ![QISPOS 11 Exam Registration — Light Mode](docs/screenshots/qispos-light.png) | ![QISPOS 11 Exam Registration — Dark Mode](docs/screenshots/qispos-dark.png) |
| *QISPOS 11 Exam Tree (Light)* | *QISPOS 11 Exam Tree (Dark)* |
| ![myBTU HISinOne — Light Mode](docs/screenshots/mybtu-light.png) | ![myBTU HISinOne with BTU Hub — Dark Mode](docs/screenshots/mybtu-dark.png) |
| *myBTU HISinOne (Light)* | *myBTU HISinOne & BTU Hub (Dark)* |

---

## Highlights

| Module | Scope | Core Capabilities |
| :--- | :--- | :--- |
| **QISPOS 11** | `https://www.b-tu.de/qispos11/*` | Modern Light/Dark/System shell, Exam Tree auto-expand & category tabs, cached `/modul/<code>` badges & `(i)` hover previews, auto-loaded exam & grade tables with direct PDF links, local table filter, session idle timer |
| **myBTU HISinOne** | `https://www.b-tu.de/myBTU/*` | Independent Light/Dark/System theme, collapsible *All myBTU Services* panel, `Ctrl+K` Quick Jump palette, minimal Student ID Card + Privacy blur toggle, Contact Data & downloadable `[PDF]` certificate cards, Online Requests styling |
| **BTU Hub & Popup** | Shared (QISPOS + myBTU) | Floating bottom-right popover with 11 curated BTU links (including BTU MOFI), Android/iOS Campus App shortcuts, live per-portal settings, and German/English localization |

---

## Features

### QISPOS 11 (`src/qispos/`)
- **Adaptive Themes & Density:** Light, deep obsidian Dark, and OS-matched System modes with crisp low-radius styling and Comfortable/Compact table density.
- **Exam Registration Tree:**
  - Automatically expands subcategories so every course is immediately searchable.
  - Category tab bar, inline course expansion, persistent search filter across refreshes, and a *Registered only* filter chip.
  - Fetches public `/modul/<code>` catalog metadata (Lecturer, Frequency of Offer, Language, Participant Limit, Mandatory Prerequisites, and right-aligned `MCA`/`MAP` + `ECTS`/`LP` badges) with a 7-day local `chrome.storage.local` cache and compact `(i)` hover previews.
- **Direct Exam & Grade Tables:** Auto-loads registered exams and grade overviews directly under the degree picker with grouped **Download PDF ↗** and **Open full table →** controls.
- **Productivity & Localization:** Instant client-side table filtering, local session inactivity countdown, and full DE/EN UI support synchronized with QISPOS's language toggle.

### myBTU HISinOne (`src/mybtu/`)
- **Isolated Controls:** Independent enable toggle and Light/Dark/System theme separate from QISPOS. Disabling myBTU enhancements cleanly hides all injected elements and restores the native UI without a page reload.
- **Fast Navigation:** Collapsible *All myBTU Services* bar (grouped into *Documents & Study*, *Direct Requests*, and *Communication & Portals*) plus a global `Ctrl+K` Quick Jump command palette.
- **Student ID Card & Privacy Mode:** Refined Student ID Card layout in Light and Dark mode with a one-click **Blur ID Card** toggle (hover to temporarily reveal) for safe screen sharing.
- **Student Service & Requests Polish:** Clean underline tabs, readable dark-mode tables and modals, full-height Contact Data cards without inner scrollbars, downloadable `[PDF]` certificate cards, Online Requests dark styling, and removal of PWA install banners and debug footers.

### Shared BTU Hub (`src/shared/`)
- Floating bottom-right **BTU Hub** popover providing quick access to 11 official & student resources: Exam Portal, Moodle, Project Portal, Student Service, GitLab, Web Mail, Semester Ticket, Cottbus Guide, BTU Cloud, Email Forwarding, **BTU MOFI**, and the BTU Campus Android/iOS apps.

---

## Installation

1. Clone or download this repository:
   ```bash
   git clone https://github.com/xHarry26/btu-portal-extension.git
   ```
2. Open Chrome (or any Chromium-based browser) and navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the cloned repository directory.
5. Sign in via CAS and refresh your QISPOS 11 or myBTU tab.

To update later, pull the latest changes and click **Reload** on the extension card in `chrome://extensions`.

---

## Privacy & Security

This extension is built around strict **zero-data-leak** principles:

- **Authentication Excluded:** Content scripts never run on `/cas/login*` or any 2FA/authentication page.
- **Minimal Permissions:** Requests only `"storage"` to persist local UI toggles and cache public `/modul/<code>` catalog entries.
- **No Personal Data Access:** Never reads, stores, logs, or transmits student names, matriculation numbers, grades, registrations, cookies, or session tokens.
- **Same-Origin Only:** Zero third-party APIs, analytics, trackers, or external CDNs. Extension pages enforce `connect-src 'none'`.

To report a security issue privately, please see [SECURITY.md](SECURITY.md).

---

## Architecture

```text
├── manifest.json             # Manifest V3 definition (strictly isolated portal scopes)
├── popup/
│   ├── popup.html            # Toolbar popup with independent QISPOS & myBTU controls
│   ├── popup.css             # Popup stylesheet
│   └── popup.js              # Local preference storage controller
└── src/
    ├── early.js              # Pre-paint theme & preference bootstrapper (document_start)
    ├── shared/
    │   ├── hub.css           # Floating bottom-right "BTU Hub" styles
    │   └── hub.js            # Curated BTU links, mobile apps & live settings
    ├── qispos/
    │   ├── qispos.css        # Isolated QISPOS 11 stylesheet (Light & Dark)
    │   └── qispos.js         # Dashboard, Exam Tree, module metadata & auto-loaded tables
    └── mybtu/
        ├── mybtu.css         # Isolated myBTU HISinOne stylesheet (Light & Dark)
        └── mybtu.js          # Services bar, Ctrl+K palette, ID Card privacy & Student Service UI
```

---

## Feedback & Contributing

Bug reports, UI polish suggestions, and feature requests are welcome via [GitHub Issues](https://github.com/xHarry26/btu-portal-extension/issues).  
Please make sure to **redact any personal details** (name, matriculation number, address, or `asi` URL tokens) before attaching screenshots.

## Author & License

Developed by **Shazim Ali Mughal** ([@xHarry26](https://github.com/xHarry26)) · [ShazimAli.Mughal@b-tu.de](mailto:ShazimAli.Mughal@b-tu.de)  
Released under the [MIT License](LICENSE).
