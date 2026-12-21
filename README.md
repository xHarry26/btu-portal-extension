# BTU Portal Enhancer (Chrome Extension)

A lightweight, **privacy-first**, zero-dependency Manifest V3 Chrome extension that modernizes the **BTU Cottbus-Senftenberg** student portals with two completely isolated UI modules — **QISPOS 11** (`https://www.b-tu.de/qispos11/*`) and **myBTU HISinOne** (`https://www.b-tu.de/myBTU/*`) — plus a shared floating **BTU Hub**.

> **Disclaimer:** Unofficial student project — not affiliated with, endorsed by, or maintained by BTU Cottbus-Senftenberg.

**Developed by:** Shazim Ali Mughal ([xHarry26](https://github.com/xHarry26)) · [ShazimAli.Mughal@b-tu.de](mailto:ShazimAli.Mughal@b-tu.de)  
**Updates, bugs & feature requests:** [Open an Issue on GitHub](https://github.com/xHarry26/btu-portal-extension/issues)

---

## Features

### 1. QISPOS 11 Redesign (`https://www.b-tu.de/qispos11/*`)
- **Modern App Shell & Themes:** Clean BTU Navy/Blue light mode, deep obsidian dark mode, and automatic **System** theme following OS preferences — with crisp, sharper corners (`3–7px`) and WCAG AA+ contrast.
- **Quick-Access Dashboard:** Card-based overview of Exams, Studying, and Documentation on the logged-in portal homepage (automatically skipped on the logged-out CAS page).
- **Exam Registration Tree Overhaul:**
  - **Auto-Expand Categories:** Automatically loads and opens all exam subcategories so everything is immediately searchable.
  - **Category Tab Bar:** Switch cleanly between module categories in a tabbed view.
  - **Inline Course Expansion & Persistence:** Expand courses inline and keep your active search filter across page refreshes.
  - **Live Module Badges (Cached Locally):** Fetches public `/modul/<code>` catalog details to display **Credits**, **Mandatory Prerequisites** (`YES-count` / `NO`), and **Module Examination** right on the exam tree, with a loading indicator and 7-day local `chrome.storage.local` cache.
  - **`(i)` Hover Preview:** Hover the info icon next to a module to preview its module description in a compact popup without leaving the page.
  - **Registered-Only Filter:** One-click chip to filter to registered exams only.
- **One-Click Registered Exams & Grade Overview:** Auto-loads the underlying exam/grade tables directly beneath the degree picker with grouped **Download PDF ↗** and **Open full table →** buttons — no more clicking through nested `(i)` icons.
- **Local Table Search & Density:** Instant client-side filtering on data tables plus **Comfortable / Compact** density toggle.
- **Session Idle Timer & DE/EN Support:** Live local countdown of QISPOS session inactivity and full German/English UI localization that respects the portal's language switcher.

### 2. myBTU HISinOne Redesign (`https://www.b-tu.de/myBTU/*`)
- **Independent Controls & Themes:** Toggle myBTU enhancements and **Light / Dark / System** theme completely independently from QISPOS 11. Toggling OFF cleanly hides all injected elements and restores the native portal live.
- **Compact Collapsible "All myBTU Services":** Direct shortcuts grouped into *Documents & Study*, *Direct Requests*, and *Communication & Portals* — collapsed by default with saved open/closed state.
- **Quick Jump Palette (`Ctrl+K`):** Keyboard-driven command palette to jump straight to any myBTU service or QISPOS.
- **Elegant Student ID Card & Privacy Mode:**
  - Clean, minimal Student ID Card layout in both Light and Dark mode.
  - **Blur ID Card** toggle (in the card header, `BTU Hub`, and extension popup) to blur personal ID details when sharing your screen — hover to temporarily reveal.
- **Student Service & Online Requests Polish:**
  - Modern underline tabs, clean tables, and styled action buttons across *My Study Programmes*, *Pictures*, *Contact Data*, *Bills and Payments*, *Notices / Certificates*, *Personal Agreements*, and *Online Requests*.
  - **Contact Data Cards:** Removes cramped inner scrollbars so addresses, emails, and phone numbers are fully visible.
  - **Downloadable Certificate Cards:** Turns `[PDF]` links into clean file cards with `PDF ↗` badges.
  - **Clean Popups & Clutter Removal:** Styled dark-mode user profile (`SM`) modal, hides the "Install HISinOne as app" nag bar and cluster node debug footer, fixes literal escaped `<strong>` tags on the Student ID Card, and normalizes mixed German/English headings.

### 3. Shared Bottom-Right `BTU Hub` & Extension Popup
- **11 Curated BTU Links:** Exam Portal (QISPOS), Moodle Portal, Project Portal, Student Service (myBTU), GitLab Account, Web Mail, Semester Ticket, Cottbus Guide, BTU Cloud, Email Forwarding, and **BTU MOFI**.
- **BTU Campus Mobile Apps:** Quick links to the official Android and iOS Campus Apps.
- **Live Settings & Feedback:** Toggle QISPOS and myBTU themes, density, search bar, session timer, and ID Privacy Mode directly from the toolbar popup or `BTU Hub`, with direct links to GitHub Issues and email feedback.

---

## Architecture (`v4.5.5`)
```text
├── manifest.json             # Manifest V3 config (strictly isolated content scripts)
├── popup/
│   ├── popup.html            # Master extension popup (independent QISPOS & myBTU sections)
│   ├── popup.css             # Popup styles
│   └── popup.js              # Local preference sync (chrome.storage.local)
└── src/
    ├── early.js              # Per-portal theme & preference loader (document_start)
    ├── shared/
    │   ├── hub.css           # Bottom-right "BTU Hub" popover (QISPOS + myBTU)
    │   └── hub.js            # 11 curated BTU Links + Mobile Apps + live Settings
    ├── qispos/
    │   ├── qispos.css        # 100% isolated QISPOS 11 redesign (Light & Dark)
    │   └── qispos.js         # Dashboard, Exam Tree, module badges/hover, auto-loaded tables
    └── mybtu/
        ├── mybtu.css         # 100% isolated myBTU HISinOne redesign (Light & Dark)
        └── mybtu.js          # Services bar, Ctrl+K Quick Jump, ID Card & Privacy, Student Service UI
```

---

## Privacy & Security
- **CAS Login & 2FA Completely Excluded:** Never runs on `/cas/login*` or any authentication page.
- **Minimal Permissions:** Requests only `"storage"` for local UI toggles and public `/modul/<code>` catalog badge caching.
- **Zero Personal Data Collected:** Never reads, logs, stores, or transmits your name, registration number, grades, exam registrations, cookies, or session tokens.
- **Same-Origin Only:** Zero third-party APIs, analytics, trackers, or external fonts/CDNs. All extension pages enforce `connect-src 'none'`.

See [SECURITY.md](SECURITY.md) to report a security issue privately.

---

## Installation (Load Unpacked)
1. Download or clone this repository.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the repository folder.
5. Sign in via CAS and refresh your QISPOS 11 or myBTU tab.

## License
Released under the [MIT License](LICENSE).
