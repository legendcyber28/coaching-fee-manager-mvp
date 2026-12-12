# Build Coaching Fee Manager

Next.js app with a Postgres-compatible data layer (`postgres` driver). The live copy runs on Render with a Neon database.

## Requirements

- Node.js 20 or newer
- A Google Cloud OAuth client (for the Google sign-in) with `<APP_URL>/api/auth/callback` as an allowed redirect
- Postgres for production; the prototype also works against the app's own storage layer as configured in `lib/`

## Setup

```
npm install
cp .env.example .env    # fill in your own values
npm run dev
```

## Environment

| Variable | Purpose |
| --- | --- |
| `APP_URL` | Exact deployed origin. Must match the OAuth redirect. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in. |
| `SESSION_SECRET` | Session signing secret, 32+ characters. |
| `INSTITUTE_NAME` | Shown in the app header and receipts. |

`.env` is git-ignored; nothing secret is committed. On Render, set these in the dashboard.

## Production

```
npm run build
npm start
```

`render.yaml` in the repository is the deploy descriptor used for the live service.

## Tests

`npm test` runs the test suite in `tests/`.

## Note

This repository is the Google Drive mini version of the product: each teacher signs in with Google and the app keeps that teacher's data in a spreadsheet inside their own Drive. The current live product is the migrated version with the Super Admin console; the two share this code base's history, not an identical feature set.
