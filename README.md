# hero

A Vite + React 19 single-page app built on the **Hercules** platform (`@usehercules/*` packages + `hercules()` Vite plugin), backed by **Convex** for realtime data and **Hercules OIDC** for auth. The single page (`src/pages/Index.tsx`) is a "Redomicile.com" marketing landing page; the only live backend calls are auth/user-sync and an access-check query.

## Stack

- **Front-end:** React 19, React Router v7, TanStack Query, Tailwind v4, shadcn/ui (Radix + `class-variance-authority`), `next-themes`, `sonner`, `recharts`, `motion`, `react-hook-form` + `zod`.
- **Backend:** Convex (`convex/` directory) — schema, mutations, queries.
- **Auth:** Hercules OIDC via `@usehercules/auth` + `ConvexProviderWithHerculesAuth`.
- **Build:** Vite 7, SWC, pnpm workspace (single package).

## Runtime flow (how it works)

1. **Entry** — `src/main.tsx` mounts `<App/>` into `#root` (`index.html`).
2. **App shell** — `src/App.tsx` wraps everything in `DefaultProviders` and declares three routes: `/auth/callback`, `/` (gated), `*` → `NotFound`.
3. **Providers** — `src/components/providers/default.tsx` nests, outside-in:
   - `AuthProvider` (`providers/auth.tsx`) — `HerculesAuthProvider` configured from `VITE_HERCULES_OIDC_*`; default `redirect_uri` is `${origin}/auth/callback`.
   - `ConvexProvider` (`providers/convex.tsx`) — `ConvexReactClient(VITE_CONVEX_URL)` wrapped in `ConvexProviderWithHerculesAuth` so Convex receives the OIDC token.
   - `QueryClientProvider`, `TooltipProvider`, `ThemeProvider`, plus a `<Toaster/>`.
4. **AuthGate** — `src/pages/_components/AuthGate.tsx` is the gatekeeper around `/`:
   - `<AuthLoading>` → `LoadingScreen`
   - `<Unauthenticated>` → `SignInScreen` (calls `signinRedirect()`)
   - `<Authenticated>` → `AccessCheck`, which runs `api.access.checkAccess`. Renders `DeniedScreen` if not allowed, otherwise the page.
5. **OIDC callback** — `src/pages/auth/Callback.tsx` uses `useAuthCallback` from `@usehercules/auth/react`. On success it calls the Convex mutation `api.users.updateCurrentUser` (upsert into `users` keyed by `tokenIdentifier`) and navigates back to `/`.
6. **Backend** — `convex/`:
   - `schema.ts` — `users` table (`tokenIdentifier`, `name`, `email`) with index `by_token`.
   - `auth.config.ts` — registers the OIDC provider using `HERCULES_OIDC_AUTHORITY` and `HERCULES_OIDC_CLIENT_ID` **on the Convex deployment side** (separate from the client-side `VITE_*` vars).
   - `users.ts` — `updateCurrentUser` (mutation) and `getCurrentUser` (query).
   - `access.ts` — `checkAccess` reads `ALLOWED_EMAILS` (comma-separated allowlist) from Convex env. **Fail-safe: if `ALLOWED_EMAILS` is unset, everyone is denied.**

Aliases (in `vite.config.ts` and `tsconfig.app.json`): `@/` → `src/`, `@/convex/` → `convex/`.

```
Browser ──► HerculesAuthProvider ──► OIDC login (Hercules)
                                       │
                                       ▼
                                 /auth/callback ──► updateCurrentUser (mutation)
                                       │                    │
                                       ▼                    ▼
                                       /  ──► AuthGate ──► access.checkAccess (query)
                                                                │
                                                  allowed? ─────┼───── yes ──► <Index/>
                                                                └───── no  ──► <DeniedScreen/>
```

## Prerequisites

- Node 20+ (this repo was developed on Node 25 via Volta)
- pnpm 11+
- A Convex account (free tier is fine)
- A Hercules OIDC app — you need its `authority` URL and `client_id`, and `http://localhost:5173/auth/callback` registered as an allowed redirect URI

## Setup

Run these in the project root.

### 1. Install dependencies

```bash
pnpm install
```

Honors `pnpm-workspace.yaml` (`blockExoticSubdeps`, `minimumReleaseAge`). `@usehercules/*` packages are exempt from the release-age gate, so they install at latest.

### 2. Provision the Convex backend

```bash
npx convex dev
```

First run will:

- Prompt for a Convex account login (browser flow)
- Ask to create a new project (or link to an existing one)
- Write `CONVEX_DEPLOYMENT` and `VITE_CONVEX_URL` into `.env.local`
- Push `convex/schema.ts` and the functions in `convex/*.ts`, then watch for changes

Leave it running — it's the backend dev server.

### 3. Configure OIDC + access on the Convex deployment

Server-side env (consumed by `convex/auth.config.ts` and `convex/access.ts`):

```bash
npx convex env set HERCULES_OIDC_AUTHORITY <your-authority-url>
npx convex env set HERCULES_OIDC_CLIENT_ID  <your-client-id>
npx convex env set ALLOWED_EMAILS           "you@example.com"   # comma-separated allowlist
```

`ALLOWED_EMAILS` is non-optional in practice — without it, `checkAccess` denies everyone (see `convex/access.ts`).

### 4. Configure OIDC on the client

Create `.env.local` (gitignored) with the **same** authority + client ID, prefixed `VITE_` so Vite exposes them to the browser:

```env
VITE_HERCULES_OIDC_AUTHORITY=<your-authority-url>
VITE_HERCULES_OIDC_CLIENT_ID=<your-client-id>
# VITE_CONVEX_URL is written automatically by `npx convex dev`
```

Optional overrides consumed by `src/components/providers/auth.tsx` (sensible defaults already set):

- `VITE_HERCULES_OIDC_PROMPT` (default `select_account`)
- `VITE_HERCULES_OIDC_RESPONSE_TYPE` (default `code`)
- `VITE_HERCULES_OIDC_SCOPE` (default `openid profile email offline_access`)
- `VITE_HERCULES_OIDC_REDIRECT_URI` (default `${origin}/auth/callback`)

### 5. Start the front-end

In a second terminal:

```bash
pnpm dev
```

Vite serves on `http://localhost:5173` (host `0.0.0.0`, HMR overlay disabled — see `vite.config.ts`).

## Day-to-day

Two long-running processes: `npx convex dev` (backend, terminal 1) and `pnpm dev` (frontend, terminal 2).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server on :5173 |
| `pnpm build` | `tsc -b && vite build` |
| `pnpm preview` | Preview the production build |
| `pnpm lint` | ESLint (uses `@convex-dev/eslint-plugin` and `@usehercules/eslint-plugin`) |
| `pnpm prettier-fix` | Format with Prettier |
| `pnpm prettier-check` | Check formatting |
| `npx convex dev` | Convex backend dev (watch + push) |
| `npx convex env list` | Inspect Convex deployment env vars |
| `npx convex dashboard` | Open the Convex web dashboard |

## Verifying the setup

You're fully wired up when, in a fresh browser:

1. `http://localhost:5173/` shows the `SignInScreen` ("Private Preview"), not a blank page or error.
2. Clicking **Sign In to Access** redirects to the Hercules OIDC login.
3. After login you bounce through `/auth/callback` (Spinner) and land on the Redomicile landing page (Hero + IndexCards + Jurisdiction comparison, etc.).
4. The Convex dashboard's `users` table has a row with your email — confirms `updateCurrentUser` ran.
5. Removing your email from `ALLOWED_EMAILS` and refreshing yields `DeniedScreen` — confirms `access.checkAccess` is wired up.

## Troubleshooting

- **Stuck on `DeniedScreen` after sign-in** → `ALLOWED_EMAILS` is missing or doesn't include your email. Check `npx convex env list`.
- **OIDC redirect fails / 400** → `http://localhost:5173/auth/callback` isn't registered on the Hercules OIDC app, or the `client_id` on the client doesn't match the one on Convex.
- **Blank page / console errors about `VITE_CONVEX_URL`** → `npx convex dev` didn't finish writing `.env.local`. Re-run it and wait for the deployment URL to appear.
- **Convex auth errors (`UNAUTHENTICATED`)** → `HERCULES_OIDC_AUTHORITY` / `HERCULES_OIDC_CLIENT_ID` on the Convex deployment don't match the client-side `VITE_*` values. They must be identical.
