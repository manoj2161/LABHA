# LABHA — Personal Finance UI

A responsive React + Tailwind CSS frontend based on the supplied LABHA Stitch design set.

## Included
- Landing page
- Login and registration pages
- Dashboard
- Transactions
- Accounts
- Budgets
- People & Settlements
- Reports
- Settings
- React Router public and protected routes
- Context API for authentication and finance data
- Responsive desktop navigation and mobile bottom navigation
- Add transaction, account, budget, and people record demo interactions

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL shown by Vite.

## Demo authentication
This is a frontend prototype. Any non-empty email and password can log in. Registration also works locally. The user session is stored in localStorage.

## Important
This project does not include a backend, database, real payment/bank connection, or production authentication. Context API stores demo data in browser memory; authentication is persisted in localStorage. Connect an Express/MongoDB backend before using it for real financial records.

## Tech
- React 18
- Vite
- Tailwind CSS 4
- React Router 6
- Context API
- lucide-react icons
