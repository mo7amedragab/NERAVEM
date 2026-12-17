# NERAVEM

Bilingual (Arabic RTL / English LTR) web engineering showcase and client project portal built with React 19, TypeScript, Vite, Tailwind CSS v4, and optional Firebase Authentication + Cloud Firestore inquiry tracking.

## Prerequisites

- **Node.js** `>= 20`
- **npm** `>= 10`

## Getting Started

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Scripts

- `npm run dev` — Start Vite development server on port 3000
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript typechecking (`tsc --noEmit`)

## Configuration

- Update direct inquiry channels (`CONTACT_EMAIL`, `CONTACT_PHONE`, `CONTACT_WHATSAPP`) in `src/config/contact.ts` before deploying to production.
- Firebase config lives in `firebase-applet-config.json`; Authentication and Firestore SDKs are dynamically imported only when signing in or submitting authenticated project briefs.
