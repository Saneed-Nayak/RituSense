# RituSense

A private, bilingual menstrual wellness PWA built with React, TypeScript, Tailwind, IndexedDB, Recharts and an optional FastAPI/PostgreSQL service.

## Run and build

`npm install --legacy-peer-deps`, then `npm run dev` for development. `npm run build` type-checks the application and generates the production app and offline service worker. Deploy the project root on Vercel.

## Default: functional local mode

No cloud credentials are required. The personal workspace starts empty. The landing-page cycle snapshot and the phase explorer are explicitly illustrative. No health statistics are invented. Registered profiles use PBKDF2-SHA256 (310,000 iterations), a random salt, and AES-256-GCM with a fresh IV for every save. The session key lives in sessionStorage until logout or the browser session ends. Guest storage is not encrypted. Use a private profile on a trusted device; this is not a substitute for full-device security.

Local authentication is device-specific and does not verify email ownership. There is no password recovery. Clearing browser data removes local accounts. JSON and PDF exports are unencrypted. Contact feedback stays as a local draft when the server is unavailable.

## Optional hosted service

The `api/index.py` FastAPI entry point is deployed as a Python serverless function. Supply `DATABASE_URL` for a private PostgreSQL or Supabase pooler connection with TLS, and `RITU_ADMIN_TOKEN` (at least 32 random characters) on the server. Database tables are initialized on first connection. Do not expose the database credentials, admin token or database tables to the public browser client. The database user needs access only to the four `ritu_` tables. Server-side throttling protects authentication attempts. No public demo admin password exists.

The frontend discovers capability through `/api/status`. With a configured database, a signed-in user can opt into a manual encrypted backup in Settings. A login on another device can restore that backup. Backups do not silently overwrite a newer local journal: restoration happens only when no local account exists. Local account deletion and remote backup deletion are separate, clearly identified actions.

`/admin` supports authenticated aggregate counts, article editing, categories, English/Kannada translations, feedback review and a ReportLab administrative PDF. Admin queries do not expose individual journals. User reports use jsPDF entirely in the browser, including offline. Personal notes are excluded from PDFs and available in explicit JSON exports.

## Calculations and coverage

Cycle length is the difference between consecutive start dates. Ovulation cycle day = length minus assumed luteal phase (default 14); estimated date = start + day - 1. The estimated fertile window includes the five preceding days and the estimated ovulation date. A 30-day illustration yields cycle day 16. A new period is never automatically recorded from an estimate. Completed period duration requires a recorded end date. Recorded cycle averages use completed start-to-start intervals. Analytics distinguish missing data from zero observations.

Tests cover registration, encrypted session persistence, diary editing, calendar logging, calculator arithmetic, charts, reports, bilingual views, mobile layout, PWA/offline use, and privacy controls. Health education is not a diagnosis, a contraceptive method, or a confirmation of ovulation.
