# Security Policy

## Reporting a Vulnerability
If you discover a security or privacy issue in **BTU Portal Enhancer**, please **do not** open a public GitHub Issue.

Instead, report it privately via either:
- **GitHub Private Vulnerability Reporting:** use the **Report a vulnerability** button in this repository's **Security** tab, or
- **Email:** [ShazimAli.Mughal@b-tu.de](mailto:ShazimAli.Mughal@b-tu.de)

Please include:
1. A brief description of the issue and the affected URL pattern (`/qispos11/*` or `/myBTU/*`).
2. Steps to reproduce (please redact any personal data, registration numbers, grades, cookies, or `asi` tokens).

## Security & Privacy Design
- **CAS Login & 2FA Excluded:** Content scripts never run on `/cas/login*`.
- **Minimal Permissions:** Requests only `"storage"` for local UI toggle preferences (`enabled`, `theme`, `density`, `showTableSearch`, `showSessionTimer`).
- **Zero External Telemetry:** No third-party APIs, trackers, analytics, or remote scripts/fonts. Extension pages enforce `connect-src 'none'`.
- **Same-Origin Exam Tree Only:** The single `fetch()` helper in `src/qispos/qispos.js` is strictly restricted to `https://www.b-tu.de/qispos11/*` links already present in the page.
