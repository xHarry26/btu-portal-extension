# BTU Portal Enhancer (Chrome Extension)

A lightweight, **privacy-first**, dependency-free Manifest V3 Chrome extension with **isolated modules** for both **BTU Cottbus-Senftenberg QISPOS 11** (`https://www.b-tu.de/qispos11/*`) and **myBTU HISinOne** (`https://www.b-tu.de/myBTU/*`).

**Developed by:** Shazim Ali Mughal ([xHarry26](https://github.com/xHarry26)) · [ShazimAli.Mughal@b-tu.de](mailto:ShazimAli.Mughal@b-tu.de)  
**Updates, bugs & feature requests:** [Open an Issue on GitHub](https://github.com/xHarry26/btu-portal-extension/issues)

## Architecture (v3.0.0 — Zero Cross-Portal Interference)
Chrome injects completely separate CSS & JS bundles per portal, so QISPOS styling **never** leaks into myBTU (and vice-versa):
```text
src/
├── early.js              # Theme & preference loader (document_start)
├── shared/
│   ├── hub.css           # Floating bottom-right "BTU Hub" popover
│   └── hub.js            # 11 curated BTU Links + Mobile Apps + live Settings
├── qispos/
│   ├── qispos.css        # 100% isolated QISPOS 11 redesign (Light & Dark)
│   └── qispos.js         # Dashboard, Exam Tree auto-expand & tabs, table filter
└── mybtu/
    ├── mybtu.css         # 100% isolated non-breaking myBTU Safe Light Mode
    └── mybtu.js          # Cross-portal quick bar, PWA cleanup, heading fixes
```

## Key Features
- **Floating Bottom-Right `BTU Hub` Popover (Every Page):** Contains all **11 curated BTU links** (Exam Portal, Moodle, Project Portal, Student Service, GitLab, Web Mail, Semester Ticket, Cottbus Guide, BTU Cloud, Email Forwarding, **BTU MOFI**), **Android / iOS Campus App** links, live **Settings**, and **Feedback**.
- **QISPOS 11 Redesign (`qispos/`):** Unified header, Light/Dark/System theme, Quick-Access Bento dashboard, Exam Registration Tree auto-expand + **Category Tab Bar** + inline course expansion + *Registered only* filter chip, clean data tables, DE/EN language pill, and session idle timer.
- **myBTU Safe Polish (`mybtu/`):** Non-destructive cross-portal quick bar, hides the cluttered PWA install banner, normalizes mixed DE/EN headings (*Studierendenausweis* → *Student ID Card* in English mode), and keeps **Student Service** and the **Student ID Card** 100% legible.

## Zero-Data-Leak Guarantee
- **CAS Login & 2FA Excluded:** Never runs on `/cas/login*`.
- **Minimal Permissions:** Only `"storage"` for local UI toggle preferences.
- **No Personal Data Stored:** Never reads, logs, stores, or transmits grades, registrations, cookies, or user profile text.
- **Zero External Requests:** No third-party APIs, analytics, trackers, or remote assets.

## Installation (Load Unpacked)
1. Open Chrome and go to `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select this repository folder.
4. Refresh your QISPOS or myBTU tab after signing in via CAS.
