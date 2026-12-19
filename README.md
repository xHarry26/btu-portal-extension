# BTU Portal Enhancer (Chrome Extension)

A lightweight, **privacy-first**, dependency-free Manifest V3 Chrome extension that gives the **BTU Cottbus-Senftenberg QISPOS 11** portal (`https://www.b-tu.de/qispos11/*`) a clean modern UI and adds a floating **BTU Hub** popover on **myBTU** (`https://www.b-tu.de/myBTU/*`).

> **Disclaimer:** Unofficial student project — not affiliated with, endorsed by, or maintained by BTU Cottbus-Senftenberg.

**Developed by:** Shazim Ali Mughal ([xHarry26](https://github.com/xHarry26)) · [ShazimAli.Mughal@b-tu.de](mailto:ShazimAli.Mughal@b-tu.de)  
**Updates, bugs & feature requests:** [Open an Issue on GitHub](https://github.com/xHarry26/btu-portal-extension/issues)

## Architecture (v3.2.0)
```text
src/
├── early.js              # Theme & preference loader (document_start)
├── shared/
│   ├── hub.css           # Bottom-right "BTU Hub" popover (QISPOS + myBTU)
│   └── hub.js            # 11 curated BTU Links + Mobile Apps + live Settings
└── qispos/
    ├── qispos.css        # 100% isolated QISPOS 11 redesign (Light & Dark)
    └── qispos.js         # Dashboard, Exam Tree auto-expand & tabs, table filter
```

## Key Features
- **Floating Bottom-Right `BTU Hub` Popover:** All **11 curated BTU links** (Exam Portal, Moodle, Project Portal, Student Service, GitLab, Web Mail, Semester Ticket, Cottbus Guide, BTU Cloud, Email Forwarding, **BTU MOFI**), **Android / iOS Campus App** links, live **Settings**, and **Feedback**.
- **QISPOS 11 Redesign (`qispos/`):** Unified header, Light/Dark/System theme, Quick-Access Bento dashboard, Exam Registration Tree auto-expand + **Category Tab Bar** + inline course expansion + *Registered only* filter chip, clean data tables, DE/EN language pill, and session idle timer.
- **myBTU Native UI Preserved:** Keeps myBTU's original layout untouched with only the floating `BTU Hub` popover (`/myBTU/pages/cm/stu/onlineRequest/*` excluded).

## Privacy & Security
- **CAS Login & 2FA Excluded:** Never runs on `/cas/login*`.
- **Minimal Permissions:** Only `"storage"` for local UI toggle preferences.
- **No Personal Data Stored:** Never reads, logs, stores, or transmits grades, registrations, cookies, or user profile text.
- **Zero External Requests:** No third-party APIs, analytics, trackers, or remote assets.

See [SECURITY.md](SECURITY.md) to report a security issue privately.

## Installation (Load Unpacked)
1. Open Chrome and go to `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select this repository folder.
4. Refresh your QISPOS or myBTU tab after signing in via CAS.

## License
Released under the [MIT License](LICENSE).
