# Golden Dubai Jewelers — Next.js Store Tracker

Migrated from the supplied Node/SQLite/vanilla JS project to Next.js 15 App Router, React 19, Prisma 6 (MongoDB), Tailwind CSS 3 and locally maintained shadcn/ui-style primitives (Radix Dialog/Slot, CVA, Lucide). The original USD currency, business rules, and gold/black visual identity are retained. The application is a React single-page dashboard within the Next.js App Router, matching the original tab-based navigation.

## Start locally

Node.js 22.5+ and a MongoDB Atlas database (or MongoDB replica set) are required. Use an empty database for first-time setup. From this directory:

```bash
cp .env.example .env
# Edit .env: paste your MongoDB connection string into DATABASE_URL.
npm install
npm run db:push
npm run dev
```

Open http://localhost:3000 and create your owner account. Ensure your Atlas network access and database user permissions allow the app to connect. URL-encode special characters in the password. Do not commit `.env`. Prisma MongoDB uses `db push`, not SQL migrations. No SQLite data was supplied in the original ZIP; existing SQLite records are not automatically imported.

Production: run `npm run build` and `npm start`. Set `COOKIE_SECURE=true` on HTTPS deployments. Complete initial owner setup privately before exposing the site. Add rate limiting at the hosting/reverse-proxy layer before public deployment; use a strong password and secure MongoDB backups.

## Features and permissions

- Setup, login/logout, password change, hashed passwords and session tokens, cookie-based authentication.
- Repairs: create/edit/delete (admin delete), ticket number suggestion, search, status filters, due-date warning, charge/cost/profit, history, customer/store print copies.
- Gold purchases: customer ID, date/search filters, multiple items, automatic rates, per-item amounts and totals, edit/delete (admin delete).
- Admin reports: date presets and ranges, repair revenue/cost/profit, gold paid and weight by karat, repair/gold CSV exports with spreadsheet formula escaping.
- Employees: create/edit roles, passwords and active status. Employees cannot see repair cost or cost history; API enforces admin restrictions.
- Settings: six karat prices. Employee UI only contains repairs and gold buying.

## Tests

`npm test` executes nine dependency-free service/domain tests against a Prisma-shaped in-memory adapter. This is not a real database or browser test. All nine passed during packaging. JavaScript and JSX syntax was also checked via TypeScript transpilation.

For browser and real MongoDB testing, use a **fresh disposable database** in `.env` (not the production database). Push the schema first:

```bash
npm install
npm run db:push
npx playwright install chromium
npm run test:e2e
npm run build
```

The included Playwright scenario covers setup, login, repairs, settings, gold buying, reports and CSV, staff permissions, mobile viewport, password change and logout. It creates test records and is designed for a fresh database. It has not been executed in the packaging environment because npm registry DNS and a real MongoDB connection were unavailable. Therefore Prisma schema generation, actual database queries, Next.js production build, visual rendering, printing and browser E2E are unverified until run locally.
