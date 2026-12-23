# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**binge.** — watch, track and rate movies and series, plus live sports. Three apps share one account system:
- **The website** (`src/`, React 19 + React Router 7, Create React App). It's used on computers, on phones (bottom-nav layout, installable as a PWA) and in smart-TV browsers (TV mode).
- **The Apple TV app** (`tv-apple/`, SwiftUI).
- **The Fire TV / Android TV app** (`tv-android/`, Kotlin + Compose for TV).

Video plays from third-party embed servers: cross-origin iframes on the web, driven through an injected bridge script on the TVs. Browse rows are live TMDB lists matched back to our catalog. Personal picks come from a local taste-matching algorithm.

Data lives in two databases: Turso holds the media catalog, Supabase holds accounts and user data (Postgres + Auth + RLS). A secondary Express backend runs as Vercel serverless functions. It serves:
- the catalog proxy;
- everything that needs a server-side key: service-role admin calls, OMDb, Groq, OpenSubtitles, push;
- the cron jobs;
- the sports proxy.

`DIFF.md` tracks which features exist on which app.

## Commands

```bash
npm start                 # runs client (CRA dev server) + Express server concurrently
npm run start:client      # CRA dev server only (port 3000, proxies /api to :5001 — see "proxy" in package.json)
npm run server            # Express server only (server/index.js, port 5001)
npm run build             # production build (react-scripts build) — CI=true build treats warnings as errors
npm test                  # Jest/RTL in watch mode
npm run lint              # ESLint on server/, api/, scripts/, src/ and e2e/, tests included (warnings fail it)
CI=true npx react-scripts test --watchAll=false                    # run the full suite once, non-interactive
CI=true npx react-scripts test --watchAll=false src/pages/Movies.test.js    # run a single test file
npm run test:server       # server tests: every server/**/*.test.js, wherever it sits (CI runs these too)
npm run test:e2e          # Playwright, local only (see Testing notes)
```

ESLint uses the `react-app` config in `package.json`. `npm run lint` (`--max-warnings=0`, run by CI) covers everything; the build only sees part of it.
- **`src/`** is also linted by `react-scripts build`, but only the files the app imports. A `CI=true` build fails on any ESLint warning (unused vars, missing hook deps). Always do a `CI=true` build after removing code, not just a normal one.
- **Test files in `src/`** get the `react-app/jest` rules (Jest + Testing Library) through an override scoped to `src/`. Query by role, label, text or title, not with `querySelector`/`closest`/`container`. Keep one assertion per `waitFor`, and put imports above the `jest.mock` calls (babel-jest hoists the mocks anyway).
- **`e2e/`** is Playwright, so the Jest rules don't apply there (they misread `page.getByRole` and `expect(locator, message)`).
- **`server/`, `api/`, `scripts/`** are parsed as CommonJS scripts (an override). The build never looks at them.

**Keeping local code current.** Twice the Movies/TV pages came up empty because the local code was the Neon-era version: once from an API server started before a `git pull`, once from a branch cut from a stale local `main`. That database no longer accepts logins. Three guards now:
- **`npm run server` runs `node --watch`**, so a pull or branch switch restarts it with the new code.
- **`npm start` first runs `scripts/check-branch.js`** (`prestart`).
  - A branch with no commits of its own that's behind `origin/main` (`main` itself, or a branch just cut from an old `main`) is fast-forwarded, and local `main` moves along.
  - A branch with its own commits gets a note to `git merge origin/main`.
  - It's fast-forward only, never stops the start, and does nothing offline. `BINGE_NO_AUTO_UPDATE=1` turns it off.
- **The API server says at start which catalog it reached** (`Catalog: Turso (host), 23 tables`), or why it couldn't (missing or wrong `TURSO_*` in `.env.local`).

Branch from an up-to-date `main` (`git pull` on `main` first, or `git switch -c name origin/main`). A git hook doing this automatically was considered and dropped: installing hooks from `npm install` was judged too invasive.

### Data import / seeding scripts

The repo also owns the pipeline that fills the catalog tables (movies/tv_shows, **in Turso**) from external sources. These are standalone Node scripts, not part of the app runtime, and you only touch them when the task is about catalog data, not app features.
- **Movies and series** come only from the two syncs below. After each bulk sync, `scripts/backfill-catalog-fields.js` fills missing TMDB fields and `scripts/remove-adult-titles.js` deletes titles TMDB flags as adult. The old Plex and TMDB scrapers, which wrote JSON files into `data/` that nothing loaded, were deleted (2026-11-18).
- `scripts/run-supabase-sql.js` (`npm run supabase:sql`) applies `supabase/repeatable_schema.sql` + seed files.
- **Bulk sync:** `scripts/sync-tmdb-to-turso.js` (`sync-tmdb.yml`; shared TMDB helpers in `scripts/tmdb-records.js`). It works through TMDB's export by popularity, so it misses small new regional releases.
- **Language sync:** `scripts/sync-language-to-turso.js` fills that gap.
  - `npm run import:language`, default `LANGUAGES=ml`. `:preview` is a TMDB-only dry run.
  - Runs monthly on the 1st (`sync-languages.yml`, `LANGUAGES=ml`).
  - Adds every title in the language from the last 3 years + 30 days ahead, plus the all-time popular ones, and re-fetches anything released in the last 120 days.
  - **Malayalam is complete** (2026-11-19: `YEARS=120 POPULAR_PAGES=500` added 2,486 films and 7 series, every one TMDB has; 5,155 films). Run the same for another language to fill it.

## Repo layout

- `src/` — the website: `pages/`, `components/` (the pieces of the bigger screens in subfolders: `player/` for the movie/TV player's hooks, `title/` for the title popup, `home/` for Home's cards, stats, Surprise me and its spotlight and Continue Watching hooks, `catalog/` for the Movies/Series grid, `sports/` for the Sports page, `calendar/` for the Release Calendar), `hooks/`, `contexts/`, `utils/` (data access in `utils/data/`), stylesheets in `styles/` (imported once from `App.js`/`index.js`, see below).
- `server/` + `api/` — the Express backend and its Vercel function entry points.
- `scripts/` — catalog sync, checks and one-off migrations.
- `supabase/` — accounts/user-data schema (`migrations/`, `repeatable_schema.sql`, `manual/`); `turso/schema.sql` — the media catalog schema.
- `tv-apple/`, `tv-android/` — the TV apps; `mobile-ios/`, `mobile-android/` — the phone apps (the website in a native shell); `e2e/` — Playwright; `backups/`, `data/` — local-only (gitignored): catalog exports and scraper output/checkpoints. Built app files go to `dist/mobile/` (gitignored).
- `docs/` — longer write-ups: `database-split.md` (the split and its measured costs), `profile-locks.md`, `password-reset.md`, and the TV app notes `tv-apps.md`, `apple-tv.md`, `fire-tv.md`.
- `DIFF.md` — which features exist on the website (computer / phone), Apple TV and Fire TV but not the others. **Update it whenever a feature ships on only some of them** (and delete a row once every app has it).
- `TODO.md` — the feature backlog, each item naming the files to start from. Remove an item when it ships.

**Stylesheets** (`src/styles/`, imported in this order from `App.js`; the order is the cascade, so keep it):
- `App.css` (base + design tokens), then `mobile.css` (small screens), then `streaming.css` (rows, hero, cards, search, settings, shared controls, TV mode).
- Then one file per area: `player.css`, `title.css` (the `td-*` popup), `sports.css`, `profile.css`, `wrapped.css`, `admin.css`. New styles for an area go in its file; anything shared goes in `streaming.css`.
- Area files load last, so at equal specificity an area rule beats a `streaming.css` one. A few profile/title rules stay in `streaming.css` on purpose (each says why) because a later shared rule must keep beating them.

## Data & backend

### Two databases: Turso = media catalog, Supabase = accounts + user data

Nothing lives in both (see `docs/database-split.md`). The `supabase` client exported by `src/utils/supabase.js` is split:
- These go to the catalog through `/api/catalog` (`server/routes/catalog.js`): `.from()` on movies/tv_shows, the genre views, title_ratings, episode_ratings_cache and subtitle_cache, plus `rpc('search_catalog')` and `rpc('search_related')`. The route is read-only and media tables only. Its Neon-era name, `/api/neon-data`, is gone: a TV build from before 2026-11 calls it and gets no catalog, so reinstall it.
- Everything else is real Supabase.

Server code uses the same split (`server/data-access/client.js`); the TV apps send media `GET`s to `{site}/api/catalog/rest/{table}`. Never join user tables to media in SQL (they're in different databases): fetch ids, then look titles up. `.github/workflows/database-split.yml` checks weekly that nothing has drifted back.

**Turso (moved from Neon 2026-11-04).** libSQL/SQLite (`server/catalogDb.js`): `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN`, or `file:data/turso/catalog.db` for a local copy made with `turso-catalog.js pull --db file:…`. Schema in `turso/schema.sql`; maintenance with `scripts/turso-catalog.js` (`schema`, `refresh`, `rebuild-search`, `pull`). Nothing reads or syncs with Neon any more: the Neon database (the Vercel Marketplace resource `neon-binge`) and its `STORAGE_*` / `NEON_*` variables were deleted on 2026-11-18.
- **SQL dialect.** `server/data-access/query.js` turns the PostgREST-shaped specs into SQLite SQL: `?N` params, `LIKE` for ilike, Postgres's NULL ordering spelled out, titles `COLLATE NOCASE`, no `DEFAULT` in VALUES. `catalogDb.query` also accepts the routes' Postgres-flavoured SQL (`$1`, `ILIKE`), but `ANY()`, `::casts` and `NOW()` don't exist. Turso also rejects named arguments a statement doesn't use (local SQLite ignores them).
- **Turso bills rows scanned** (free plan: 500M reads / 10M writes a month), so every query needs an index.
  - Run the server with `CATALOG_DEBUG=plan` to log each query plan. `FULL SCAN` means one read per row.
  - Write `IS NOT NULL` (the translator does this for `not.is.null`). SQLite only uses the partial `WHERE poster_url IS NOT NULL` indexes for that literal form.
  - Never page with a deep random `OFFSET`: it reads every skipped row. For a random stretch, take the rows after a random id.
  - The HTTP API reports `rows_read` per statement (`POST {url}/v2/pipeline`). That's how the costs in `docs/database-split.md` were measured.
- **Stored aggregates.** Genre lists (`catalog_genres`, behind the `*_genres` views) and row counts (`catalog_stats`) are stored, and `turso-catalog.js refresh` rebuilds them after each sync. `count: 'planned'` reads the stored count. An exact filtered count is computed once, stored in `catalog_stats` (`count:<hash>`) and cleared by `refresh`.
- **Search columns.** Rows written to movies/tv_shows must carry the `search_*` columns (`withSearchColumns`; the trusted `executeQuery` path adds them for you). They're never returned to clients.

### Supabase-first, Express as a privileged fallback

This is the one thing every route/feature decision hinges on. There are two ways data gets to the frontend:

1. **Direct Supabase calls** (the default path). Most of the app calls functions in `src/utils/supabaseData.js` directly. It re-exports `src/utils/data/{account,library,progress,shared}.js`; tests `jest.spyOn` it, so keep its exports plain `export const`. These use the Supabase JS client (`src/utils/supabase.js`, anon/publishable key) straight from the browser, protected by Row Level Security policies (see `supabase/repeatable_schema.sql`).
2. **The `api` object** (`src/api.js`). A smaller set of routes go through `api.get/post/put/patch/delete(path, body)`. This first tries `executeSupabaseRoute()` (`src/utils/supabaseApi.js`, loaded on the first call and prefetched while idle, so it and the catalog code stay out of the main bundle), a client-side router that reimplements a handful of REST-shaped endpoints (search, TMDB lookups, profile) as direct Supabase queries. If that returns `null` for a path, it falls through to `requestLegacyApi()`, which hits the real Express backend at `/api/...`. `api.js` retries GETs, and the Ask binge. POST, once on a network failure.

**The Express backend** (`server/app.js` + `server/routes/*.js`) is deployed unconditionally as a Vercel serverless function (`api/index.js` re-exports `server/app`; `vercel.json` routes `/api/(.*)` to `api/[...slug].js`). Its route files:
- `catalog` — the catalog proxy (watched by `data-access/monitor.js`, see Catalog monitoring);
- `extras` — OMDb ratings, episode ratings, Ask binge., subtitles;
- `sports` — feeds, ESPN, fantasy;
- `cron`, `ops` — error reports, health checks, broadcasts;
- `og` — link previews: `vercel.json` sends link-preview bots (by user agent) asking for `/movie/:id` or `/tv-show/:id` here, a small page whose og:/twitter: tags carry the title, description and TMDB backdrop (people get the normal site);
- `admin`, `account` — service role.

There's no server route for catalog reads. Movies and series are read in the browser through `src/utils/catalogQueries.js` (the split client sends them to `/api/catalog`), with no fallback path. The old `/api/media` route was a second SQL copy of the same reads and was removed (2026-11-18).

The data layer (`src/utils/data/*`) has no second backend. Without Supabase configured, reads return nothing and writes throw "Supabase is not configured". (Jest runs that way: `.env.local` isn't loaded in tests, so mock what a test needs.)

Whether the **frontend** may fall through to Express is gated by `REACT_APP_ENABLE_LEGACY_BACKEND`, or `REACT_APP_LEGACY_API_URL` for a separately hosted backend (see `src/api.js`). Production (`vercel.json`) sets it to `true`.

**When you add or change a route, decide deliberately which path it belongs on:**
- If it only needs the anon key + RLS, implement it as a plain function in `supabaseData.js` (called directly) or as a branch in `supabaseApi.js`'s `executeSupabaseRoute` (called via `api.*`).
- If it needs the Supabase **service-role key** (anything under `supabase.auth.admin.*`: creating/deleting auth users, reading `last_sign_in_at`, etc.), it can *only* live in the Express backend (`server/routes/*.js`), because the service-role key must never reach the browser. Make the matching branch in `supabaseApi.js` return `null` so `api.js` falls through to it (see the `/admin/users*` handling for the pattern).

### CORS

`server/app.js` always allows the request's own origin. The site and API share one origin on Vercel, but browsers send `Origin` on POSTs. It also allows `CLIENT_URL` (comma-separated), Vercel deployment URLs and localhost. Disallowed origins just get no CORS headers (no 500).

### Accounts, profiles & settings

**Auth.** Supabase Auth (email/password) is the identity system.
- A Postgres trigger, `handle_auth_user_changed` (`supabase/repeatable_schema.sql`), fires on insert/update to `auth.users`. It creates or updates the matching `public.profiles` row from `raw_user_meta_data` (username, bio, `is_admin`, `is_dev`).
- Every user-owned table has its `user_id` FK to `auth.users(id)` declared `on delete cascade`. Deleting the `auth.users` row (the service-role `auth.admin.deleteUser` call) cascade-deletes the user's profile, ratings, watchlist and so on; no separate "delete profile" step is needed.
- **Deleting an account.** Users delete their own account from Account Settings: `deleteAccount(password)` in `AuthContext` → `POST /api/account/delete` (`server/routes/account.js`, service role). The route:
  1. checks the password by signing in with it (5 wrong tries per 15 min per account);
  2. refuses to delete the only admin;
  3. calls `auth.admin.deleteUser`;
  4. removes the user's files in the `avatars` bucket (Storage isn't covered by the cascade).
- **Invite-only accounts** (`docs/invite-only.md`, `server/routes/invites.js`). `/signup` without an invite is a **Request an account** form. The request goes to `account_requests` (server-only table) and emails the admin (`ACCOUNT_REQUESTS_TO`, else every admin) a review link, `/account-requests/review?token=…`, that approves or denies without signing in. Admin → Requests lists them too.
  - Approving emails a 14-day invite, `/signup?invite=…`, which opens the regular sign-up form for that address. The **server creates the account** (`POST /api/account/signup`, service role, email confirmed) and the page signs in; an uploaded avatar is saved after that, as before.
  - **Public sign-ups are off in Supabase** (Authentication → "Allow new users to sign up"), so `supabase.auth.signUp` from the browser no longer works. That also closes the hole where a raw sign-up could set `is_admin` metadata, which `handle_auth_user_changed` trusts. Admin → Users → New user goes through `POST /api/admin/users`.
  - **Email** is SMTP (`server/mailer.js`, `SMTP_*`). Without it nothing is sent: requests still list in Admin → Requests, and approving returns the invite link to pass on. Links use `SITE_URL` / Vercel's production domain, never the request's Origin.
- **Password reset** (`docs/password-reset.md`). `/forgot-password` → `POST /api/account/password-reset` (`server/routes/passwordReset.js`): the service role makes the recovery token (`auth.admin.generateLink`, nothing sent) and `server/mailer.js` emails `/reset-password?token_hash=…&type=recovery`, which signs in with `verifyOtp`. Supabase's own sender only reaches the Supabase team's addresses. Same answer whether or not the account exists; one email a minute per account (`recovery_sent_at`). Without SMTP or the service role the route says `{ fallback: true }` and the page uses Supabase's `resetPasswordForEmail`, whose redirect URL must be listed in Supabase.
- `src/contexts/AuthContext.js` wraps Supabase auth-state changes. It exposes `user` (with `isAdmin`/`isDev` resolved via `src/utils/userAccess.js`), `signIn`, `signUp`, `logout`, etc.
- `src/components/ProtectedRoute.js` gates routes, and `allowedUserTypes` restricts them by role (see `/admin` in `src/App.js`).

**Profiles** (`account_profiles`; picker at `/profiles`, editing at `/profiles/:profileId/edit`):
- **PIN locks.** Set with the `set_profile_lock` RPC and checked with `verify_profile_pin` / `list_profile_locks` (`ProfileSecurityDialog.js`, `utils/profileLocks.js`; `docs/profile-locks.md`).
  - PINs are bcrypt-hashed. Five wrong tries start a 5-minute cooldown.
  - Saving a lock asks for the account password.
  - It's a selection lock inside one account, not a security boundary.
  - **Forgot PIN?** on the lock screen: the account password removes the lock (`set_profile_lock` with no PIN) and opens the profile.
  - **Never select `pin` into the client profile list.**
- **Profile scoping.** Reads go through `scopeToProfile` in `src/utils/data/shared.js`. The default profile (or an account's only profile) also owns rows with `profile_id` null, the same rule as the TV apps. Before this, those titles showed on the TV but never on the website.
- **Maturity levels** (`src/utils/kidsMode.js`):
  - The levels are Toddler (G/TV-Y), Kids, Teens (+PG-13/TV-14) and No restrictions, picked with pills on Edit Profile.
  - `is_kids` stays the master switch; `account_profiles.settings.maturity` picks the level (Kids when missing).
  - Catalog filters take `kidsSafe` = `false` or the level (`maturityRestriction(profile)`, `ratingsFor`).
  - Only Toddler/Kids get the kids-only rows (`isChildLevel`).
  - The website lets unrated Family/Animation/Kids titles through. The TV apps leave out every unrated title on a restricted level (see TV apps).
  - **Every TMDB list goes through `resolveTmdbItems(…, { kidsSafe })`.** That covers browse rows, More Like This, franchise lists, the calendar's releases for everyone and person pages. A new call that shows titles must pass the level too; leaving it out shows everything.
  - **Website search applies them too** (2026-11-10): title and related matches through `filterSearchPayload` (`utils/searchMaturity.js`: ratings looked up by id, unrated left out, a failed lookup shows nothing); Ask binge. picks and person search pass `kidsSafe` to `resolveTmdbItems`.
- **Profile settings** (`/settings`, `src/utils/profileSettings.js`):
  - Autoplay next, previews, data saver, haptics, captions-first, spoiler-free episodes and the calendar view live in `account_profiles.settings` (jsonb) + localStorage. Components that must follow a change read them with `hooks/useProfileSetting`.
  - Audio/subtitle prefs live in `audio_pref`/`subtitle_pref`.
  - `AuthContext` hydrates both from the profile row on load. The row wins, because it's written on every change.

### Admin, monitoring & ops

- **Admin panel** (`/admin`, `src/pages/AdminHome.js` + `src/pages/admin/*`). Its tabs:
  - **Overview** — the `admin_stats()` RPC (aggregates only; refuses non-admins).
  - **Servers** — status, Check now (`POST /api/ops/health-check`), and a per-server on/off switch in `server_config` that the player honors via `fetchDisabledServers`.
  - **Sports feeds** (`AdminSportsServers.js`, under Servers) — keys `sports:ppv` / `sports:streamfree` / `sports:timstreams` (its events and the TV-channel college games). Disabled feeds are dropped before merging by `withoutDisabledFeeds` in `fetchSportsStreams`, and by `switchKeys` on the TVs.
  - **Databases** (`AdminDatabases.js`). Health and fullness of both databases, from `GET /api/ops/databases` (`server/routes/ops.js`, built by `server/utils/databaseHealth.js`, admin only), checked when the tab opens and on Check again.
    - **Health.** Each check shows up, slow (over 1.5s) or down, with its response time. Supabase: a query, Auth's `/auth/v1/health`, Storage. Turso: a catalog query.
    - **How full.** A meter list against the plan's limits; gold at 80%, red at 95%, and the row says so in words.
      - **Supabase:** database and file storage from `admin_database_stats()`, which only the service role can call (migration `20261116130000_admin_database_stats.sql`). Also its largest tables.
      - **Turso:** storage from `PRAGMA page_count × page_size` (no rows read), plus the stored catalog counts. With `TURSO_PLATFORM_TOKEN` + `TURSO_ORG`, also this month's rows read and written from Turso's Platform API, which is what it bills.
    - **Plan limits.** Free unless `SUPABASE_PLAN=pro`; Turso's plan comes from its API, else `TURSO_PLAN`. They're in `PLANS` in `databaseHealth.js`; update them when the vendors' pricing changes.
  - **Errors.**
  - **Announcements** — `site_announcements` → `AnnouncementBanner` on every page.
  - **Notifications** — `POST /api/ops/broadcast`, a push to every device.
  - **Users** (`AdminUsersPanel.js`) — search/filter, create, promote, set a new password and delete through the service-role `/api/admin/users*` routes. The old `/admin/users` page is gone; that path redirects to `/admin?tab=users`.
    - **Set a new password** (the key on a row; `PATCH /api/admin/users/:id/password`) is for someone who can't sign in. It also confirms the email, so an account invited from Supabase's dashboard (no password until the invite is accepted) works at once. Not for your own account (Account Settings).
    - **Passwords the admin types are shown as typed** (`PasswordInput`: a text field marked for browsers and password managers to leave alone). A field marked as a new password invites the browser to fill in a generated password of its own, which leaves an account nobody can sign in to.

  Admin-only server actions use `adminOnly()` from `server/middleware/supabaseAdmin.js`. Admin-only tables use the `public.is_admin()` RLS helper.
- **Error tracking** (our own, no third party). `src/utils/monitoring.js` posts ErrorBoundary crashes and uncaught errors/rejections (production only, noise-filtered, 1/min per error) to `POST /api/ops/errors` (`server/routes/ops.js`, rate-limited), which writes `error_events`. The Express error handler logs 5xx errors there too. Admins read and resolve them in the panel.
- **Catalog monitoring** (`server/data-access/monitor.js`, around every `/api/catalog` route). In production, database failures (Turso unreachable, an expired token, a missing column) and queries over 2s go to `error_events`, so a broken catalog shows under /admin → Errors instead of as silently empty rows. Each problem is logged at most once per 10 minutes per server instance. Mistakes in the request itself (a table that isn't media, a write, a bad filter) aren't logged, and neither is `PGRST116`. Previews and local servers only print (`VERCEL_ENV`).
- **Server uptime** (`checkServers` in `server/routes/cron.js`, table `server_status`):
  - Probes each embed server with TMDB id 550 every 15 min, from the reminders job (or `/api/cron/health`), and merges the last 24h of viewer reports.
  - A 401/403/429 counts as "unknown" (bot protection), not down.
  - Two consecutive failures send an admin push, plus `ALERT_WEBHOOK_URL` if set.
  - Shown on `/admin` and fed into the player's ranking ("Down right now").
  - The probe list is the player's own server list, `src/utils/embedServers.js` (plain data with no imports, loaded by the server on first use like `sportsFeeds.js`), each probed at the URL the player builds for the film. Adding or removing a server there changes both.
- **Server health for ranking.** The `stream_provider_health()` RPC (counts only, security definer) feeds `rankServers`'s `health`. A provider that's broadly down today (`summarizeHealth`) ranks last and is labelled; title-specific reports still win.

## Website

### Routing, loading & errors

- `src/App.js` is the single route table. Pages are lazy-loaded with `lazyWithReload` (`utils/lazyWithReload.js`): `React.lazy`, plus one reload (at most once a minute) when a deploy has removed the old build's chunks. Page code is prefetched on idle after load (`PAGE_LOADERS`), so switching pages doesn't wait on a download. A new page needs both entries. The sign-in pages (Login, Signup, PasswordReset) are the exception: they're in `SIGN_IN_PAGE_LOADERS`, fetched only once auth says nobody is signed in, so signed-in visits never download them. Only `Landing` is imported directly.
- Routes needing auth are wrapped in `<ProtectedRoute>`. Admin-only routes also pass `allowedUserTypes={['admin']}`.
- **Loading** shows `LoadingBar` (`components/LoadingBar.js`) in the box the content will fill: rows, grids and cards. It has a label and a bar that counts finished data requests (`trackedFetch` in `utils/loadingProgress.js`). Never use a page-centered spinner. The person page uses `.person-skel` placeholders.
- **Long grids** (the `?view=all` grids, a collection's page) show a round Back to top button bottom right after three screens (`BackToTop`, above the phone's bottom nav). It scrolls up and puts focus on the first control there (the grid's search), so a keyboard doesn't tab back through the grid.
- **Errors/offline:** an `ErrorBoundary` per route (`AppShell`), per `TitleRow` (`RowProblem` + Retry) and around `BrowseHero`; plus `OfflineBanner`.

### One responsive layout, two player layouts

- Cards and the title popup are single responsive components (`TitleCard`, `MediaDetailsModal`). The old `MediaCard`/`MobileMediaCard`, `MobileMediaDetail` and `MobileBookDetail` forks are gone.
- **The player is the one split.** `EmbedPlayer.js` renders `components/player/MobilePlayer.js` or `DesktopPlayer.js`, chosen by `useDeviceType().isMobile` (`src/hooks/useDeviceType.js`). A phone is a screen whose short side is ≤ 768 px: a landscape phone counts, a tablet doesn't, and TV mode never does. When you change a player control, change both layouts; they don't share markup.
- **The player is a black stage, and nothing of ours goes on the video.** The server's own controls are inside its iframe, along its top and bottom edges, so anything over the video covers them.
  - **Computer** (`DesktopPlayer`): our bar above the video (title, the "S1 · E1" episode picker, Mark as watched, Servers, Close), the video as big as fits at 16:9, and one quiet line for notices under it. Only in our fullscreen (F) does the bar go over the video, on hover.
  - **Phone** (`MobilePlayer`): the same in portrait. In landscape our buttons are a narrow column beside the video, in the space a 16:9 picture leaves. One of them (movies and series) opens a panel over the bottom of the video with the episodes (series), servers, sleep timer and Watch together; the portrait controls under the video are hidden in landscape.
  - Switch notices clear themselves after 15s (`NOTICE_SECONDS`), held while the pointer or focus is on them.
  - **Closing:** the X closes the player and the title popup it was opened from, back to the page underneath. Escape and a TV remote's Back (`onBack`) step back to the title popup, or close both when the popup was opened just to play (Continue Watching, previews).
  - **Never close a popup with a plain `history.back()`.** A server's own navigations inside its iframe (its Next button, its server picker) add entries to the same browser history, so one step back only stepped the server back (checked in Chromium). `MediaOverlay` closes with `goBackTo` (`utils/historyBack.js`), which jumps straight to the entry the popup was opened from (Navigation API), or back past every entry added since.
- **Phones:**
  - The bottom nav is Home · Sports · Browse · Search · Me. Browse and Me open `BottomSheet`s, and `html.has-bottom-nav` hides the top search/profile.
  - Title sheets close with a swipe down (`hooks/useSwipeDismiss`) and have a sticky Play bar.
  - The player's server picker is a bottom sheet (`MobilePlaybackPickers`).
  - Fullscreen + landscape lock only works on Android; iPhones get a "turn your phone" hint.
- **Keyboard** (`components/KeyboardShortcuts.js`, mounted in `AppShell`): spatial arrow-key focus over `.st-card, .st-game, …` (scoped to the open dialog), `/` for search, `?` for help. It stands down while an element with `data-embed-player` is mounted (the player owns the arrows).
- **Mouse-only rule:** every horizontal scroller must have real ‹ › buttons, not just swipe/trackpad scrolling. That means `TitleRow`, `BrowseHero`, `GenreScrollBar`, `CastRow`, and `HScroll` for anything new.
- **PWA:**
  - Manifest `shortcuts`: Continue Watching (`/home?jump=continue`), Sports, Search.
  - `share_target` → `/share` (`pages/ShareTarget.js`): binge./TMDB/IMDb links open the title; anything else searches.
  - **Install button** (`InstallApp`, the phone header's top right; logic in `utils/installApp.js`).
    - **On Android it downloads `binge.apk` straight away** (a link to the `mobile-latest` release, `APP_DOWNLOADS`), with a toast saying to open it and allow installs. That release only exists once a `mobile-v*` tag has been pushed (the first was `mobile-v1.0`, 2026-11-09); before that the link was a 404.
    - **On an iPhone** (and any other phone) it opens a sheet with two ways to have binge. as an app, each saying what it gets you: **Add to Home Screen** (Chrome's own dialog where offered, the `beforeinstallprompt` offer being held from startup by `captureInstallPrompt` in `App.js`, else where to find it in the browser menu; on iPhone, the Share steps) and **the phone app** (`binge.ipa`, to sideload from a computer).
    - **Hidden** on computers, in a Home Screen install (`display-mode: standalone`) and inside the phone apps (`BingeApp/` in the user agent).
    - **The sheet is portaled to `document.body`.** The phone header's `backdrop-filter` makes it the containing block for `position: fixed`, so an overlay rendered inside the header covers only the header.
- **Website TV mode** (for smart-TV browsers; the TV apps don't use it):
  - `src/utils/tvMode.js` turns on `html.tv-mode` for `BingeTV` in the UA, TV browser UAs, or `?tv=1` (`?tv=0` turns it off; remembered per device).
  - `useDeviceType` reports desktop in TV mode. A 1080p TV WebView is 960×540 CSS px and would otherwise get the phone layout.
  - In TV mode `KeyboardShortcuts` navigates *every* focusable control, not just cards. It scopes to the open player/sheet and skips hover-only UI (`.profile-hover-drawer`). It lets the player iframe take focus, so the provider gets the remote's keys, and auto-focuses the first control after navigation.
  - It also exposes `window.bingeTvBack()`: out of the video → close the top layer → history back → `false` (leave the app).
  - Title sheets focus Play on open; the player focuses its iframe on load.

### Browse rows, recommendations & release window

Movies/TV land on a Netflix-style rows view (`src/components/BrowseView.js`: a `BrowseHero` spotlight plus `TitleRow`s of `TitleCard`s). `?view=all` or `?genre=` switches those pages to the older filterable grid (`components/catalog/CatalogView.js`). Both pages are one component, `pages/CatalogPage.js`; what differs between them is their `CATALOGS` entry (`components/catalog/catalogs.js`), and `Movies.js`/`TVShows.js` just pass `mediaType`. Home uses the same components.

- **Rows come from live TMDB lists, matched back to catalog rows.** The catalog's own `popularity`/`vote_average` are a stale import snapshot, null for many big titles.
  - `src/utils/browseRows.js` defines each row as a TMDB query (`src/utils/tmdb.js`: browser-side, public `REACT_APP_TMDB_API_KEY`, 30-min sessionStorage cache keyed by path + params) plus a catalog-table fallback (`fetchCatalogBrowseRow`).
  - `src/utils/catalogLookup.js` maps TMDB ids to catalog rows via `source_key = 'tmdb:{movie|tv}:{id}'` (unique index), dedupes, and applies the release window and maturity filtering. Coverage measured ~95–100%.
  - **Hidden Gems** rows use TMDB discover with a high average and a capped vote count, feature-length only.
- **Personalization** (`src/utils/personalization.js`):
  - **History** is ratings (signed, so low ratings push similar titles down) + Continue Watching + episodes watched + watchlist, recency-weighted (0.9^rank, floor 0.25).
  - **Seeds.** The strongest recent positives become "Because you watched X" seeds, which pull TMDB `/recommendations` for that exact title. `pickBecauseRows` picks seeds of different language + genre and rotates daily.
  - **"Because you…" rows don't repeat each other** (2026-12-08; Divergent and Allegiant once showed the same row twice).
    - Each row is ordered by its own seed's TMDB ranking plus taste, not the overall score, which put the titles several seeds share first in every row.
    - No title is in two of these rows. A row whose first 10 titles are over 40% in an earlier one is skipped (a franchise is one row), and a weaker seed takes its place.
    - Top Picks' first 10 cards go to the back of each row.
    - The TV apps follow the same rules (`Personal.becauseRows` in `HomeView.swift` / `data/Personal.kt`).
  - **Taste profile.** A genre + original-language profile (language taste is a 0–1 share of history) scores candidates and orders the taste rows (`orderRowsForTaste`). `diversify` caps a run from one language or seed.
  - **Exclusions.** Titles already watched, rated, saved or hidden (`recommendation_hidden`) are left out.
- **Seasonal row** (`src/utils/seasonal.js`, TV `Data/Seasonal.swift` / `data/Seasonal.kt`; the same calendar in all three). It's one row, second on the Movies and TV pages (and on the TV apps' Movies/Series tabs), and its title and TMDB query follow the date:
  - **The calendar:** Spooky Season → Halloween Week → Thanksgiving → Christmas → New Year → Snowed In → Valentine's → Black History Month → March Madness → spring/Easter/May the 4th/Mother's Day → summer/Pride/Father's Day/Fourth of July/Shark Week → Back to School → Cozy Fall Mysteries.
  - **Priority.** Seasons are in priority order (short holidays first). One without a query for a type gives way to the next, and every day has a row for both types (tested).
  - **Kids profiles** use each season's `kids` keywords with the kids genre/certification filters.
  - **Sorting.** The row is re-sorted by the profile's taste (`sortForTaste` / `Seasonal.sorted`): top genres + language share, popularity breaks ties. The scoring is the same on all three.
  - Keyword ids are TMDB's; re-check coverage if you change one.
- **Release window** (`src/utils/releaseWindow.js`): released → shown; releasing within 30 days → shown with a "Coming Soon" badge; later → hidden. Apply it to any new browse surface.
  - **Dates for TMDB queries and the calendar are the viewer's local calendar date** (`todayIso`, `daysAgoIso`, `daysAheadIso`, `localIsoDate`). Never `toISOString().slice(0, 10)`: that's the UTC date, which made tonight's episodes vanish from the calendar from about 7pm Eastern and put tomorrow's movies in no row.
  - **Dates that move with the calendar are worked out when a row loads,** not when the module loads (a row's `fallback` and a kids row's params may be functions). A tab can stay open for days.
  - **The title popup offers Play only once a title is out** (`titleRelease`): it judges with TMDB's own date from its details request, since many new series have no date in the catalog (which counted as released), and with TMDB's production status when neither has a date. Until then it shows "Coming {date}", with the year when it's past the 30-day window.
  - **A catalog lookup that fails is never remembered** (`catalogLookup`; `fetchCatalogByTmdbIds` rejects instead of answering "nothing found"). It once hid those titles from every TMDB row until a reload.
- **Watched titles are never recommended** (`src/utils/watchedTitles.js`). Watched means rated, marked Watched/Watching, in Continue Watching, or any episode watched.
  - **Where they're left out:** every row and the spotlight on Movies/TV (`BrowseView`); Home's spotlight, Top Picks, Because you watched, Top 10, taste rows and New Movies; More Like This; Surprise me.
  - **Where they still show:** search results (title matches, synopsis matches, Ask binge. picks), the `?view=all` grid, person pages, franchises, the calendar, and the profile's own rows (Continue Watching, My List, New Episodes, Sent to you).
  - **How to filter.** Give a recommendation row `hideWatched` (`TitleRow`; it shows its loading bar until the list is known). Put a Top 10's cut in `limit`, not `.slice()`, so it's applied after watched titles drop out. Elsewhere, use `useWatchedKeys()` + `withoutWatched()`.
  - **Data and freshness.** The list is one shared copy per profile (`fetchWatchedTitleKeys`: ids only, paged past the 1000-row cap), reused for a minute. Library and episode writes announce `binge:historyChanged` (the `announcing` wrapper in `supabaseData.js`), so marking something watched takes it out of rows already on screen. Playback's 30-second progress saves don't announce.
- **Spotlight** (`BrowseHero`):
  - **Logo headline.** The headline is the title's logo art (`fetchTitleLogo`, using the popup's own cached TMDB request, for the slide on screen and the next one). The text title shows if there's no logo or it takes over 0.9s.
  - **States and motion.** `items={null}` means loading (a placeholder, no empty-headline flash). It rotates every 35s, even during trailers, and swipes on phones.
  - **Home's spotlight** mixes picks with trending titles on every visit.
  - **Its bottom melts into the page.** The art, trailer and scrim sit in `.st-hero-media`, which a mask fades out at the bottom, so whatever is behind the spotlight shows through. Never give the spotlight a solid background or a bottom scrim to a fixed colour: the page's background glows (lighter in the middle), so that left a dark band where the spotlight ended.
- **Trailers** (`src/utils/trailers.js`): hover previews (`HoverPreview.js`: 900ms hover, fine pointers only, no reduced-motion/saveData) and the spotlight billboard use muted YouTube embeds with `pointer-events: none`. They're revealed only after the YouTube JS API reports "playing" + ~2s (`whenTrailerPlaying`); otherwise YouTube's start-up chrome shows.

### Collections

`/collections` (and a Collections tab on both TV apps): ready-made sets to scroll through instead of searching, 127 in 9 topics (Around the world, Franchises, Holidays, Top lists, Moods & themes, Studios, Directors, Stars, Decades). Malayalam is one set, every Malayalam film and series, first in Around the world (2026-12-23; it was a topic of its own with 14 sets).
- **The website's page** (`pages/Collections.js`): a tile per topic (its name, its first sets' names from `topicLine`, and the first poster of its first four sets), each opening the topic's page, `/collections?group={id}`, with a card per set. A set's page (`CollectionDetail.js`) goes back to its topic. A set's description is one line on its card, so keep it to about 20 characters (it must fit 130px at 0.8rem, two cards to a row on a 360px phone; `collections.test.js` caps it at 24 and the card ends anything longer in "…").
- **One list for every app:** `public/collections.json`, written by `scripts/generate-collections.js` (edit the script, then `node scripts/generate-collections.js public/collections.json`). The website (`utils/collections.js`), Apple TV (`Data/Collections.swift`) and Fire TV (`data/Collections.kt`), both fetching it from the site, read the same file, so a new set needs no app update.
- **Always current:** every set is live TMDB queries, never a stored list. Sources are `discover` (params; `{today+30}`-style tokens are filled with the viewer's local date), `list`, `collection` (a franchise's TMDB collections, release order), `titles` and `person` (a director's credits, `minVotes` drops shorts). Titles go through `resolveTmdbItems` / `Catalog.match` like every row (release window, maturity level); `mature: true` sets are hidden on restricted profiles.
- **Paging:** a set is a feed (`createCollectionFeed` / `CollectionFeed`) that loads the next pages as the grid's end comes near, reading on past pages with nothing on binge. Feeds are kept for the tab, so a card's first page is what the set opens with. `limit` caps a list (All-time top 100).
- Ids were checked against TMDB when added (2026-11-19). Marvel is "Marvel Studios" (company 420, no animation, 80+ min, from 2008): TMDB has no MCU-only filter.

### Home

- **Continue Watching:**
  - **Season notes.** "2 episodes left in Season 3", "Season 4 starts Friday" (`utils/seasonStatus.js` / TV `Data/SeasonStatus.swift`, same rules).
  - **Finished shows are hidden** (here and on the spotlight's resume slide), using the same TMDB details. A show is finished when its newest aired episode (`last_episode_to_air`) is marked watched in `episode_progress` (`fetchWatchedAmong`) and no position is saved where the row points (`hasSavedPosition`, `utils/continueWatching.js`). New Episodes and the calendar still get the full list, so a new episode brings the show back. The TV apps apply the same rule (Apple TV `finishedShows`, Fire TV `EpisodeStore.finished`).
  - **Links carry `&t=`.** Continue Watching links include the saved second (see the web player).
- **New Episodes** row (`src/utils/newEpisodes.js`, TMDB `last_episode_to_air`).
- **Opens instantly on a return visit.** Home's stats and personal rows, its Top 10s and the Movies/Series rows are kept on the device for a week (`utils/keptCache.js`, `TitleRow keepKey`), painted at once and refreshed; signing out clears them.
- **Surprise me** (above Continue Watching, `components/home/SurpriseButtons.js`, logic in `utils/surprise.js`):
  - "Surprise me with a movie" and "… with a series" each open one title of that type.
  - The title comes from the profile's Top Picks / "Because you watched" rows, which `buildPersonalizedRows` has already filtered for maturity and the release window. Picks lean toward the top and skip Coming Soon titles, watched titles (`exclude`) and the last 6 surprises.
  - A profile with no history gets the spotlight's trending titles of that type. A type with nothing to offer loses its button.
  - Styled like the title popup's Trailer button (`st-btn td-resume-control td-play--compact`).
  - **Watching together.** On an account with other profiles, the button first asks "Just you?" (`home/WatchingWith.js`, an `AskDialog`): "Just me" is the usual surprise; choosing other profiles ("Surprise Alex and me" / "Surprise all 3 of us") picks from `buildGroupPicks` (`personalization.js`). The choice is kept for the next surprise on that visit.
    - **Picks.** Each chosen profile with a history brings its own candidates, and every candidate is scored with each profile's taste: the group score is the average less half the spread (`groupScore`), so what one would love and another dislike sinks. Anything any of them has watched (`fetchWatchedTitleKeys`) or hidden is left out. No reasons are attached ("Because you watched …" would tell one what another watched).
    - **Rating.** The picks keep to the youngest viewer's rating, the strictest maturity level in the group (`strictestRestriction` in `kidsMode.js`), for movies and series alike; the dialog says whose rating when it's stricter than yours. Home's trending titles stand in when nobody has a history, but only if the group's level is yours (they were filtered for it).
    - **Reading another profile.** The history reads (`fetchSupabaseRatings`, `fetchSupabaseWatchlist`, `fetchSupabaseContinueWatching`, `fetchEpisodeProgressCounts`, `fetchHiddenRecommendations`, `fetchWatchedTitleKeys`) take an optional `profile: { id, ownsLegacy }`; without it they read the active profile, as everywhere else. `ownsLegacy` is the default-profile rule of `scopeToProfile`.
- **Sent to you** — the household queue (`profile_shares`; RLS requires both profiles to belong to the account; read by `utils/profileShares.js`). Titles are sent from the TV apps ("Send to…"), which have the same row. The website no longer sends (2026-12-23): its title popup's share button copies the title's link instead.

### Title popup (movies, series)

`MediaDetailsModal.js` (its episode list, Previously on and More Like This are in `components/title/`) uses the `td-*` classes in `src/styles/title.css`.
- **Layout.** `td-body` is a grid of the main column and `td-aside`.
  - **Main column:** the description, then the full-width **Cast row**. On phones the Cast row comes straight after the description.
  - **`td-aside`:** the facts list (studio etc.), then **Rating & Review** for movies (`td-rate--aside`).
  - **Series** keep Rating & Review after the episode list.
  - **Wide TV:** the `td-split--tv` grid uses `display: contents`, so when you move a section, update its grid-row rules too.
  - Both popups close with `td-close td-round-btn`.
- **TMDB details** come from `src/hooks/useTitleDetails.js`: backdrop, logo art, cast, certification, trailer, seasons/episodes and watch providers in one `append_to_response` request. The TMDB id comes from `tmdbIdOf` (`source_key`/`tmdb_id` first), because `getEmbeddedId` prefers the IMDb id most movie rows also carry.
- **Where to watch** (`WhereToWatch`, under the info row): the legal services for the viewer's country, from TMDB `watch/providers`. That's JustWatch data, credited only in the row's tooltip, by decision.
  - Streaming services come first; rent/buy only shows if nothing streams.
  - There's one logo per service. `providerFamily` folds tiers, ad plans and Amazon/Apple/Roku channels, and everything YouTube (TV, Free, Premium) into plain YouTube. Amazon MX Player is hidden.
  - When a title lists only a variant, the plain service's logo is fetched from TMDB's movie + TV provider lists. Paramount+ has no plain TMDB entry in the US, so its mark comes from `utils/brandMarks.js`.
  - See *Where-to-watch logos* below for how the logos are drawn.
- **Cast row** (`CastRow`, heading "Cast"): director/creators first, then the cast, with ‹ › to scroll. Each photo links to `/person/:id` (see People). It replaced the Cast/Director lines in the facts list.
- **Episode numbers.** TMDB numbers some shows' episodes from the start of the series (One Piece's season 22 is 1089–1155), and the servers take those numbers. So the next episode comes from the season's own list, never "+1", and a number that isn't in its season but fits its place (the 40th, a row saved by position) is played as that place (`realEpisodeNumber`/`followingInSeason` in `utils/episodeMarking.js`, `EpisodeOrder` on Apple TV, `EpisodeNumbers` on Fire TV). "Season 22, episode 40" used to play an episode from 1999. "Watched up to here" on such a show marks every earlier season's real episodes from their own lists (`episodesUpToNumbered`, `EpisodeOrder.upTo`, `EpisodeNumbers.upTo`); a normal show keeps counting, with no extra requests.
- **Episodes** (`EpisodeList`):
  - **Marking by hand** (logic in `utils/episodeMarking.js`).
    - **Controls.** "Mark season watched" sits left of the season picker and toggles off when the season is done. A check per episode means "Watched up to here" (earlier seasons too); on a watched episode it unmarks just that one.
    - **Writes.** Batch writes are `markEpisodesWatched` / `unmarkEpisodesWatched` in `utils/data/progress.js`. Hand-marked rows have `watched_at` null (watched elsewhere, time unknown), so History (`fetchEpisodeHistory` skips them) and Wrapped only count what was played here. The upsert ignores rows that already exist, so real watch times are never overwritten.
    - **Resume point.** When marking catches you up past the resume point, Continue Watching + the library row move to the next aired episode.
    - **Undo.** Every change shows a note with Undo, which restores the resume point and the original watch times.
    - **Timing.** Marking waits for the episode progress to load (`progressLoaded`).
  - **Spoiler-free episodes** (Settings › Browsing, off by default; `utils/spoilers.js`). An episode past the profile's progress (the later of its furthest watched episode and the resume point; a show not started has none) gets a blurred still and "Summary hidden", until the eye button on its picture shows them (and hides them again). Showing animates: the picture eases out of its blur (a transition on the still) and the summary fades up (`td-episode-overview--revealed`); reduced motion ends both at once. The eye sits in `td-episode-overlay`, a click-through layer over the row with the row's own grid columns (a button can't hold another), so keep the two grids in step. Watched episodes and those behind the progress show as usual. The player's Up Next card blurs the next episode's still too. Episode titles stay.
  - **Previously on…** — Resume on a show after ≥14 days away first shows the last 3 TMDB episode summaries.
  - **Episode heatmap** (`EpisodeHeatmap`): all seasons via one TMDB call per 20 seasons (`append_to_response=season/N`), plus IMDb episode ratings via `/api/extras/episodes` (cached in `episode_ratings_cache`) when OMDb is configured.
- **Franchise order** (`utils/franchises.js`, `FranchiseOrder`):
  - **Ordering.** Curated MCU / Star Wars / Fast & Furious lists offer release and story order (ids verified against TMDB). MCU films sit in separate TMDB sub-collections, so the curated list wins. Any other movie uses its TMDB collection in release order. The toggle is `SlidingTabs` `st-tabs--sm`.
  - **Restricted profiles** only see the franchise's movies within their level, numbered among themselves. Movies over the level aren't listed, not even as "not on binge.", and the section hides when fewer than two are left.
  - **"Mark all watched"** sits left of the toggle, in the same pill as "Mark season watched". It marks every released movie of the franchise that's on binge. and not yet watched or rated.
    - `markMoviesWatched` (`utils/data/library.js`) sets library status `watched`, adding rows as needed, like picking Watched on each one. It returns what `undoMarkMoviesWatched` needs.
    - The popup reloads its own library row through `onLibraryChange`.
    - Unlike hand-marked episodes, these count in Wrapped for the year they're marked (library rows always carry dates).
- **Outside ratings** (`server/routes/extras.js` `/api/extras/ratings`, `src/utils/outsideRatings.js`, `OutsideRatings`):
  - OMDb (IMDb/RT/Metacritic) is looked up server-side and cached in `title_ratings` (shared; public read).
  - Cards only read that cache, in batches (`useCachedImdb`). Never spend OMDb quota per card.
  - Needs `OMDB_API_KEY`; falls back to the TMDB score.
- **The alerts bell** (`AlertsBell`, series only) and **Share** (`ShareTitleButton`) sit with the actions. Movies have no bell, by decision. Share copies the title's link (`titleLink` / `copyText` in `utils/shareLink.js`: `/movie/{id}` or `/tv-show/{id}`, whose preview card comes from `server/routes/og.js`), with a hidden-field fallback where the Clipboard API is refused, and says "Link copied". It replaced the paper-airplane "Send to another profile" menu.
- **"Ends at 11:42 PM"** (`EndsAt.js`, `utils/endsAt.js`; movies only, website only). In the popup it sits beside the runtime once the movie is out, counting from now what the Resume button has left, else the TMDB runtime. In the player's bar (`player/useEndTime.js`; the phone's portrait header) it follows the server's own length and position where it reports them, so it moves later while paused, and otherwise the TMDB runtime from when the load began, less the second it started at. Both re-check every 15 seconds.
- Image sizing goes through `src/utils/imageQuality.js` (TMDB srcsets).

### Where-to-watch logos

The logos are TMDB's app tiles with the tile removed in a canvas (`utils/providerLogos.js`, checked by eye on ~45 real tiles).
- **The steps:**
  - **Background.** It's blended in from the four edges (a Coons patch), so gradient tiles work.
  - **Rim.** The mark's anti-aliased rim takes the mark's colour, so there's no tile-coloured fringe.
  - **Frame and footer.** The tile's outer border goes, and so does a reseller's footer band ("prime video | CHANNELS", `footerTop`).
  - **Captions.** Small caption text ("Google Play", Fandango's "Stream", "The … Channel") is dropped by `removeCaptions`.
  - **Residue.** `removeResidue` drops glow smudges and isolated specks.
  - **Cut-outs.** Shapes cut out of a solid plate (YouTube's triangle, Cinemax's letters, TBS's badge) are put back by `restoreCutouts`, while letter counters stay see-through.
  - **Colour.** Black/grey parts are drawn light. A coloured mark that's dark as a whole (Roku's purple) is lightened evenly to contrast 3. Per-pixel lightening washed out Netflix's N.
  - **Size.** `displaySize` sizes logos optically: wide wordmarks shorter, narrow marks taller.
- **When removal fails**, the original tile shows. The only one left that way is Netflix's red N on the popup's navy.
- **The service worker must never answer a CORS image request with an opaque cached copy.** It taints the canvas; that's why Netflix once showed its black tile.

### People

`src/utils/people.js`, `pages/Person.js` at `/person/:id`.
- **The page** shows a photo, a life line and a bio, then the person's work on binge. as rows.
- **Data.** `fetchPerson` is one TMDB `/person/{id}?append_to_response=combined_credits` request, matched to the catalog with the profile's maturity level. `titlePeople` builds the popup's Cast row.
- **`workCredits`** decides what counts as someone's work, and it's shared with person search:
  - real scripted roles;
  - series with 3+ episodes;
  - directing means films only (one directed episode isn't their work), and creating means series;
  - most widely known first.

  A credit listed as a TV "Director" isn't a creator credit.
- **"Where you've seen {name}"**: the person page's first row, the titles of theirs this profile has watched (`onlyWatched` in `utils/watchedTitles.js` over `fetchPerson`'s `work`, best known first, so only `workCredits` count). It's on the person page only, by decision: the title popup's Cast row doesn't say where you've seen someone.

### Search

- **Catalog search** (`server/catalogSearch.js`, a port of Neon's `search_catalog`):
  - **Normalized matching.** Titles are compared normalized (`searchNorm`): lowercase, unaccented, punctuation → spaces, Indic marks kept. There's a squashed form for "xmen", and a leading the/a/an is ignored.
  - **Typo pass.** It uses trigram + word similarity, a faithful JS port of pg_trgm, checked against Postgres. Candidates are found by the query's uncommon trigrams only (`typoGrams`: the 121 in over 1% of titles, `COMMON_TRIGRAMS`, are left out but for the two least common), up to 600 by FTS rank. Searching by every trigram ranked 15–40k rows per table ("the" is in 13% of titles), 2–8s on Turso and the "Slow catalog query: rpc search_catalog" errors of 2026-12; now about a third of the rows, with the same misspellings found (276 of 300 popular titles misspelt one letter, measured on a local copy of TMDB's titles).
  - **On SQLite.** SQLite has neither, so the normalized text is stored in `search_*` columns at write time. Exact/prefix matches use B-tree indexes; substrings and typo candidates use the trigram FTS5 tables (`*_fts`, kept in step by triggers). Scoring runs in JS with the old formula.
  - **Caching.** Results are cached 10 min per server instance (`server/data-access/client.js`).
  - **Description matches** (the end of search's results) are `search_related` (`server/catalogRelated.js`): the words (minus filler like "the") looked up in the description word index `*_text_fts` (FTS5, `detail=none`, kept current by triggers; fill from scratch with `turso-catalog.js build-text-search`), within the 10,000 most popular movies/series, then only the matching rows read: ~10–26k rows read, under 1.5s cold, ~30ms warm. Asking the tables with `LIKE '%…%'` read every row's text (15s, once 112s: the "Slow catalog query" errors of 2026-11-10). Never add an open-ended `LIKE '%…%'` over a media table.
  - **Checks.** Run `node scripts/search-benchmark.js` (32/32 found on 2026-11-18, after the two book-author cases went with books). After changing `searchNorm`, run `node scripts/turso-catalog.js rebuild-search`.
- **Search UI** (`src/utils/searchExtras.js`):
  - **Header dropdown.** Top result → Movies → Series → Live games, plus TMDB person search (actors/directors, real roles only, via `workCredits`) and recent searches per profile. A person result links to their page. It ends with "See all results for …" (or "Search binge. for …" when no title matches, as for a request like "funny heist movies"), so a request always reaches the results page.
  - **`/search` page** (`pages/SearchResults.js`, rebuilt 2026-12-17 from what Netflix, Prime Video, YouTube and Spotify publish about their search). One list, no sections to choose between. The search box leads (the heading is screen-reader only) and searches as you type (`TYPE_PAUSE_MS`, replacing the address; Enter adds it to recent searches, as does staying 2.5s).
    - **Empty box:** recent searches, "Try a mood" (`MOODS`, plain-word searches) and Top searches (10 trending titles on binge., numbered).
    - **A title** (named exactly, or misspelt and read by Ask binge.): a spotlight (`BrowseHero`, "Top result"). An exact match takes it at once only when it's well known (`SPOTLIGHT_POPULARITY`); an obscure one ("Anime", a 2017 film, for "anime") only once Ask binge. says the search is for a title.
    - **A title binge. doesn't carry** (Netflix measured at least 13% of its searches are): "{title} isn't on binge." (`NotOnBinge`) and what's like it.
    - **A person:** their portrait card, linking to their page, then their work.
    - **A genre or request:** one headline of what Ask binge. understood.
    - Then **Explore** (Ask binge.'s 4–6 related searches, Netflix's "explore titles related to"), the filters, live games and the poster grid.
  - **The order** (`blendSearch` in `utils/searchBlend.js`). First titles named exactly what was typed (`titleStrength`, ignoring case, accents, punctuation and a leading the/a/an), then a person's work, then titles that start with it. The rest is one pool ranked by `searchScore` (`rankPool`): relevance (the source's weight, `SOURCE_WEIGHT`: Ask binge.'s picks, recommendations for the top title, discover, other title matches, description matches; and the place in it), plus rating, popularity and the profile's taste (`fetchTasteProfile` in `personalization.js`), which only settle close calls. For a genre or request (Ask binge.'s `intent`) the name matches join the pool, and word matches weigh less (`REQUEST_WEIGHT`), so "anime" leads with anime, not with titles called "Anime …". Each title once.
  - **Nothing moves.** The head shows at once. The rest waits for Ask binge. (0.6–2.5s measured), at most `AI_WAIT_MS` (5s); after that the rest shows without it and late picks go at the end. An answer in time is never treated as late.
  - **It never ends** (`utils/searchFeed.js`, a `createCollectionFeed` loaded as the grid's end nears). A genre or request pages through TMDB discover with the genres, keywords, language, years and runtime Ask binge. read in it (`discover` from the server). A title pages through its TMDB recommendations and similar titles, then popular titles in its genres and language (`likeTitleSources`). Nothing to go on: trending. A person's search has no feed (their page lists everything). The grid asks for the next page whenever a load ends with its end in view (`loads`), since a page of titles already shown leaves it there.
- **Search filters** (on the results page only, not the header dropdown or the browse pages):
  - Type chips (`genre-chip`) and decade / language dropdowns (`ThemedSelect`), one row (scrolling sideways on phones), from `utils/searchFilters.js`, kept in the URL as `?type=&decade=&lang=`.
  - They narrow the whole list.
  - Each only shows when the results differ on it, and a decade or language filter drops titles whose year or language isn't known.
  - Live games hide while a filter is set.
  - Language names fall back to `Intl.DisplayNames` (`languageName` in `tmdb.js`).
- **Ask binge.** (`utils/aiSearch.js`, `/api/extras/ai/picks`):
  - **Pipeline.** Groq `openai/gpt-oss-120b` (JSON mode; `openai/gpt-oss-20b` when it fails or is rate-limited, as Groq's limits are per model) suggests 20 titles. The server verifies each on TMDB (dropping hallucinations, enforcing runtime), and the client keeps only catalog matches, with reasons.
  - **What it reads in a search.** `intent` (title, person, genre or request), the title meant (`wanted`, verified on TMDB; `item` null when binge. doesn't have it), up to 2 genres and 3 themes (turned into TMDB keyword ids and a `discover` recipe per type, `discoverRecipe`; TV has no Horror/Thriller/Romance/History/Music genre), and 4–6 `related` searches. Exact-title hits are put first only when the intent is a title. Cache key `ai3:`.
  - **When it runs.** Every search of 2+ characters runs it. On the website its picks are blended into the one results list (above); on the TV apps they come first, with exact matches below.
  - **Filters.** The model also returns `languages`/`min_year`/`max_year` (today's date is in the prompt), and picks are filtered by them. TMDB discover adds current titles for language/recency requests, and `titleMatches` puts exact-title hits first.
  - Needs `GROQ_API_KEY`; rate-limited per IP and cached 1h.

### Library, ratings & stats

- **A rated title counts as watched** and belongs in "Ratings & Reviews", **not** the watchlist/library. `saveSupabaseRating` (`src/utils/data/library.js`) deletes the matching watchlist row after saving a rating. That delete is best-effort: if it fails, the save must still succeed.
- **Starting a title puts it on the list as Watching** (`markStartedWatching` in `data/library.js`, called by the player's `usePositionSync` once per title, when Continue Watching is first written: after the player has stayed open `CONTINUE_WATCHING_DELAY_SECONDS`). Not on the list: added as Watching (a series with its episode). Plan to Watch: moved to Watching. Already Watching or Watched, or rated: left alone (a rewatch doesn't undo Watched; a rated title stays in Ratings & Reviews). It announces `binge:historyChanged` only when it changed something, which also reloads the title popup's own list entry (`MediaOverlay`). Movies have the Watching status too (`getStatusOptions`). The TV apps do the same (`AppModel.markStartedWatching`, see `docs/tv-apps.md`).
- **The Profile page has three tabs:**
  - **My List** — still to watch, or in progress.
  - **Watched** — finished (`watched`) but not rated, newest first (`isFinished` / `splitFinished` in `libraryStats.js`). Rating a watched title moves it on to Ratings & Reviews.
  - **Ratings & Reviews** — called "Ratings" on phones (`pf-tab-full` / `pf-tab-short`) so all three tabs fit.
  - **Every card has the status control in its corner** (`WatchlistStatusControl`, as on the Movies/Series grid): its menu changes the status, and choosing the current one removes the title (Undo). On Ratings & Reviews it's the green Watched check: Watched again deletes the rating (`deleteSupabaseRating`), Plan to Watch or Watching deletes it and puts the title back on My List with that status (shown at once, its control disabled until saved). A list row left over from before the title was rated is reused or deleted with it.
- **`src/utils/libraryStats.js`** centralizes the dashboard math shared by Home (`ProfileStatsHeader`) and Profile. If you change what counts as watched or completed, do it here so both dashboards stay in sync.
  - `excludeRated` hides rated titles from the library view.
  - `computeWatchMinutes` counts both watchlist progress and rated titles toward watch time, deduped so that rating a title you'd already tracked doesn't double-count it.
  - `countCompleted` counts watched + rated titles.
  - **Time watched** is `formatWatchTime`: the units from the first non-zero one, plus `HH:MM:00`. For example `1y 0m 2w 0d 03:00:00` or `2d 14:30:00`; `d` always shows. It uses 365-day years, 30-day months and 7-day weeks. `describeWatchTime` spells it out for screen readers.
- **Undo after removing** (`components/UndoToast.js`; `<UndoToaster />` in `App.js` is a second sonner Toaster with id `undo`, bottom right):
  - **Where.** Removing from My List / Watched (Profile), Continue Watching (Home) or History takes the item off the page at once. So does choosing a title's current status again in the status menu on a Movies/Series grid tile or a Profile card (`?view=all`; `WatchlistStatusControl`, whose corner shows "+" or the status symbol, `StatusIcon`: bookmark, eye, green check): its "+" comes back, and "+" before the toast runs out keeps the row as Plan to Watch. There are no confirm dialogs on those removals.
  - **The toast.** It shows "Removed … · Undo" for 10s with a bar running down. The bar is a JS timer, paused on hover/focus, because the reduced-motion rule makes CSS animations end at once.
  - **When the delete runs.** When the toast expires or is dismissed. Every pending delete also runs when the page is hidden or closed.
  - **Reloads.** Pages leave out items whose removal is still pending (`isRemovalPending`).
  - History removes for the profile it was removed from.
- **History** (`/history`): remove from history (deletes continue_watching + episode_progress), and hide from recommendations (`recommendation_hidden`, honored by `personalization.js`).
- **Download my data** (Settings › Your history, under Import: `DownloadDataButton` → `src/utils/dataExport.js`):
  - **Contents.** The active profile's ratings (stars + categories), My List, watch history and episode progress, as a zip.
  - **Files.** `binge-data.json` (`format: "binge-export"`) plus `letterboxd/{ratings,watched,watchlist}.csv`: films only, Letterboxd's columns + `tmdbID`, half stars, also importable into Letterboxd.
  - **Reading.** Reads page through Supabase's 1000-row limit and enrich titles in batches of 400.
  - **Re-import.** The zip loads back in through `/import`. The JSON brings back ratings + My List for films and series (history and episodes aren't imported; book rows in exports from before books were removed are skipped), and its own Letterboxd copies are skipped so nothing counts twice.
- **History import** (`/import`, `src/utils/historyImport.js`):
  - **Sources.** Letterboxd (zip/CSVs, optional `tmdbID` column), IMDb (ratings/watchlist CSV), Trakt (JSON), Netflix (viewing-history CSV) and binge. exports.
  - **Parsing.** Files are parsed in the browser (fflate for zips) and detected by their columns.
  - **Matching.** TMDB id → IMDb `/find` → title + year search → catalog.
  - **Writing.** Batch upserts. Ratings go through `buildUniformCategories`, rounded to half stars, minimum 1★. List rows never downgrade existing ones.
  - **Existing ratings** are kept unless the user ticks "replace".

### Web player

**Servers, audio & subtitles.** Embed servers are cross-origin iframes: the app can't detect which audio track a server plays, or whether it really loaded.
- **Ranking.** `src/utils/streamPreferences.js` ranks the servers for each title from:
  1. this profile's last working server for that title (localStorage, so episode 2 starts where episode 1 ended up);
  2. community reports in `stream_reports`, aggregated by the `stream_report_summary` RPC;
  3. the default order.

  Server health (see Admin) and the admin's on/off switches also apply. So does **language coverage** (`LANGUAGE_COVERAGE` in `streamPreferences.js`, measured 2026-11-19): a server that misses most titles in the title's original language ranks lower (Vidy and VixSrc had none of 10 Malayalam films), one that has nearly all a little higher. Re-measure when servers change.
- **Code layout.** `EmbedPlayer.js` is wiring only. The logic is hooks in `src/components/player/` (`useServerChoice`, `useFailover`, `usePlaybackMessages`, `useUpNext`, `useIntroMarkers`, `usePositionSync`…) and the layouts `MobilePlayer`/`DesktopPlayer`. Behaviour is pinned by `EmbedPlayer.test.js` snapshots.
- **Reports and prefs.** It auto-reports "works" after 60s on a server and asks once "Hearing Korean audio?". The Servers panel (`PlaybackOptions.js`) switches server without leaving the video; audio and subtitle languages are set in Settings (the ranking follows them). It's called Servers, not "Audio & Subtitles", because most servers have their own menu by that name inside the video. The subtitle language is passed to servers that support it (`subtitles: true`, only where that's documented).
- **Anime: AniXo, sub or dub** (2026-11-25). For anime, the player adds **AniXo** (`anixo` in `embedServers.js`, `anime: true`), which plays by AniList id (`anixo.buzz/embed/ani/{anilistId}/{episode}/{sub|dub}`), and ranks it first unless another server last worked for the title. The website, Apple TV and Fire TV all have it.
  - **Which AniList episode.** `public/anime-map.json` (`node scripts/generate-anime-map.js public/anime-map.json`, from Fribb's anime-lists) maps TMDB ids, seasons and episode offsets to AniList entries; `utils/animeMap.js` / `player/useAnimeMatch.js` (Fire TV `data/AnimeMap.kt`). A season split over AniList entries (Frieren's season 1 holds three) is matched by offset; One Piece's series-wide entry keeps TMDB's series-wide numbers. Regenerate it now and then for new shows.
  - **Sub or dub.** The profile's default is Settings › Anime (`settings.animeTrack`, synced, so the TV reads it too); switching in the player's Servers panel (Sub / Dub) or the TV's "Sub or dub" row reloads the episode in the other version from the same second and is remembered for that show (localStorage / Fire TV Prefs).
  - **No hard sub.** AniXo relays megaplay.buzz / anikototv and has no burned-in version. ani.pm has sub, dub and hard sub but was left out by decision: it opens an ad tab on a click (at most every 5 minutes) and can't be sandboxed. Of the 13 anime sites checked (2026-11-25), only these two had an embeddable player.
  - AniXo refuses the sandbox, reports `{ source: 'jwplayer', event: 'timeupdate', currentTime, duration }` (and play/pause/ended), and takes `t=`.
  - **On the TVs** (Fire TV `data/AnimeMap.kt`, Apple TV `Data/AnimeMap.swift`; both read the same map): AniXo leads the race, a "Sub or dub" row in the player's options switches version. On Apple TV it plays through native HLS (1080p in the simulator, 2026-11-30); the race waits up to 5s for it when another server plays first, and Best quality never swaps it for a "sharper" server, which wouldn't be the version picked.
- **Captions for titles in another language** (`utils/foreignCaptions.js`; a Malayalam film for an English viewer, 2026-11-19). When a title's original language isn't the profile's subtitle language:
  - **VidLink** gets binge.'s own OpenSubtitles file through its documented `sub_file` + `sub_label` (`/api/extras/subtitles?…&format=vtt`, the file itself with `Access-Control-Allow-Origin: *`, cached once for everyone in `subtitle_cache`).
  - **VidRift** starts with subtitles off; `player/useVidriftCaptions.js` reads its track list from `vidrift:state` and switches it on with `vidrift:set { subtitle }`, re-sent until it sticks (a set before the video is ready is dropped). It stops once captions are on and never turns them back on after the viewer turns them off.
  - **CineSrc** takes the language in its URL, as before. VidSpark and VidCore find subtitles themselves (OpenSubtitles) and remember the viewer's choice.
  - Same-language titles are left alone: OpenSubtitles allows a few downloads a day.
  - Measured on 10 Malayalam films (1989–2025): every one has human-made English subtitles on OpenSubtitles (1–9 files each, none machine-translated).
- **Failover.**
  - Servers that post playback messages to the parent (`events: true`: vidsrc.ru/.su `MEDIA_DATA`, VidLink/Videasy/VixSrc `PLAYER_EVENT`, VidSpark's `source: 'vidspark-player'`) are confirmed working by real playback rather than a timer.
  - Server catalogs differ per title: a server can load fine but not have that episode, identical on the provider's own site. So if an automatically chosen `events` server reports no playback time within `FAILOVER_SECONDS`, it's marked dead for that title and the next ranked server loads, with a notice and a "try it anyway" undo.
  - **Wrong video.** `utils/runtimeCheck.js` compares the stream's length with TMDB's runtime. Off by more than max(4 min, 20%) counts as the wrong title, and the player fails over (event servers only).
    - **Judged once, when settled** (`createRuntimeWatch`, 2026-11-19, after false alarms): after 30s of playback and the same length 10s apart, so a pre-roll's or a part-loaded stream's length doesn't count.
    - **A guessed runtime** (an episode TMDB has no runtime for, so the season's typical one) only catches a video under half or over 1.8× its length, so a long finale passes.
    - **Two servers with the same "wrong" length** (within 3% or a minute) are both right and TMDB is off: the player stays (`lengthsAgree`, as the Apple TV app's `ExpectedRuntime.agree`).
    - The notice says what it measured ("15 min long; this episode runs 45 min").
    - The TV apps read the real video's length (more reliable than messages) and use the same guessed-runtime ratio and agreement check (`ExpectedRuntime`).
  - **Manually picked servers are never skipped.**
  - **VidSpark never starts by itself.** `handleFrameLoad` sends it `{ action: 'play' }` until that load reports play or pause. Some of its episodes still wait for a real click, so it ranks below the servers that autoplay: an automatically chosen one only gets `FAILOVER_SECONDS`.
- **Buffering** can't be controlled inside a cross-origin player, so it's handled around it.
  - `readPlayback()` normalizes every server's time/pause messages.
  - When a `PAUSE_AWARE` server's time stops while it's playing, a "Buffering… switch at 23:14" bar appears. It auto-switches after 30s, never for a hand-picked server.
- **Positions.**
  - **Start second.** `RESUMABLE` servers can start at a given second: CineSrc `t`, Vidy `progress`, VidLink `startAt`, VixSrc `startAt`, VidSpark `t`, VidRift's `vidrift:resume` message.
  - **Saving.** Positions are saved per profile/title/episode in `src/utils/playbackPositions.js` and synced across devices through `continue_watching.position_seconds/duration_seconds`, every ~30s and on close. The newer of local vs synced wins.
  - **The iframe URL never changes for a save.** The start second is frozen per load.
- **iframe permissions.** Embed iframes use `allow="autoplay *; fullscreen *; …"`. Without the `*`, a player that redirects to another domain loses autoplay/fullscreen.
- **Before adding or removing a server, test it embedded in an iframe on a non-provider origin and watch for real HLS/MP4 requests.** A 200 page proves nothing: vsembed.ru serves its page but shows "This media is unavailable", and vidsrc.ru is a different, working service. Test it sandboxed too, and set its `sandbox` flag (below).
- **Pop-ups are blocked by sandboxing the player** (`utils/popupSandbox.js`, `player/usePopupSandbox.js`).
  - **Why a sandbox.** The site can't see a pop-up's address or block anything inside a cross-origin player, so there's no block list. Instead, servers that tolerate it load in an iframe sandbox without `allow-popups` / `allow-top-navigation`, and the browser refuses every pop-up, pop-under and tab redirect from them and their nested ad frames.
  - **Which servers.** Retested 2026-11-16 in Chrome and in WebKit (Safari's engine), every server sandboxed and not, on three titles. A server counted as playing once its full-length `<video>` had played 5 seconds. VidRift, CineSrc, VidSpark and EmbedWave play sandboxed, and VidCore does when it plays at all. Sandboxed, every other server shows a refusal or ad page instead (Videasy's domain no longer resolves), so each server carries a tested `sandbox` flag in `embedServers.js`. Only `true` sandboxes a server; an untested one loads normally.
  - **Testing a flag.** Watch the `<video>` in every frame, not the server's messages. VidLink, VixSrc and both VidSrcs keep posting playback times behind their "disable the sandbox" page. Watch for a minute too: some players are replaced by ads or gates after the first seconds.
  - **The safety net** (event servers only). A sandboxed load counts as working only once the server reports 5 seconds of playback (`SANDBOX_PLAY_SECONDS`), not just a time. A resume position or a frozen first frame isn't playback; CineSrc once froze that way in WebKit.
    - **Reload.** A load that reports nothing within 12s, or doesn't play 5 seconds within 12s of its first time, reloads unsandboxed. If that load plays 5 seconds, the refusal is remembered on that device for 14 days.
    - **Waiting.** A pause reported after the start holds the countdown. So does a `clickToStart` server (VidSpark) that hasn't started yet: it may be waiting for the viewer's click.
  - **Also sandboxed:** the next-episode preload uses the same decision.
  - **The server lists mark them "No pop-ups"** (`NoPopupsTag` in `PlaybackOptions.js`, a shield on the phone's landscape server chips). It's the same `popupsBlocked()` the player uses, so a refusal this device learned drops the mark. For the server playing now it shows what happened on this load (`popupsBlockedNow`).
  - **Not sandboxed:** Sports. StreamFree refuses the sandbox and PPV shows "Remove sandbox attributes", and sports feeds don't report playback, so a refusal couldn't be noticed.
  - **Unsandboxed, the servers misbehave.** VidLink, CineSrc and StreamFree opened pop-ups on the first click, and 2Embed navigated the whole tab to its own site. On 2026-11-16 every click VidSpark needed opened an ad pop-up, and VidCore's gates opened adult and gambling ones.
  - **A sandbox can't stop a frame navigating itself.** On 2026-11-16, about 13s into playback, VidRift's own page sent the player to ad pages, sandboxed or not.

**Up Next / binge mode.** Servers' own auto-next is turned off in their URLs, except VidRift's, which has no switch for it (nor do VixSrc, VidSpark, VidCore and EmbedWave document one).
- **Episode changes inside VidRift** (its Next button, Episodes menu or own Up Next) are followed: it posts `vidrift:episode` just before switching, and every VidRift message carries `tmdbId`, `season` and `episode`, which also catches a missed switch (`useServerEpisode`, `readServerEpisode`).
- The site moves to that episode without reloading the player: the frame keeps the URL it loaded until a reload of ours (another episode, server or resume), and the start position isn't re-sent to it.
- For 10s after a switch, the old episode's late progress messages are ignored.

The rest of Up Next: the player shows a 10s "Up Next" card in the last 30s, at the credits marker, or on `ended` / `vidrift:nextup`, and switches episode itself so the chosen server carries over. In the last 90s the next episode preloads in a hidden 1px iframe with no autoplay permission (skipped with data saver).

**Sleep timer** (`player/useSleepTimer.js`, `SleepTimer.js`; the TV apps' choices: 15 / 30 min, 1 hour, End of episode). A pill in the computer's bar (idle, only its icon below 1000px, like Watch together's; running, "Stops in …" always shows), a row of chips on phones (also in the landscape panel).
- **Stopping.** Most servers can't be paused from outside, so when it runs out the player saves the position the way closing does (`saveNow` from `usePlaybackMessages`) and takes the player away. The video's place says so, with Resume, which reloads at the saved second.
- **End of episode** (series, on servers that report playback) turns our Up Next off and stops within 5s of the end. If VidRift moves on by itself near the end, that counts as the end. The site then moves to the next episode, so the button plays it.
- **While stopped,** `paused` keeps failover, the buffering switch, the sandbox check and Up Next from acting on the missing playback.

**Watch parties** (`utils/watchParty.js`, `player/useWatchParty.js`, `player/WatchParty.js`; website only, `DIFF.md`). "Watch together" in the player (a pill in the computer's bar, a row on phones and in the landscape panel) starts one and copies its link (`/movie/{id}?play=1&party={uuid}`, the share sheet on phones). Anyone signed in to binge. who has the link can join, and anyone in it can play, pause or jump for everyone.
- **No table.** A party is a private Supabase Realtime channel, `party:{uuid}`: broadcast `action` messages and presence (who's there). Migration `20261208120000_watch_parties.sql` (applied) lets signed-in users use `party:` channels through RLS on `realtime.messages`; on a database without it, joining fails and the console names it.
- **Messages.** `play` / `pause` / `seek` from what the viewer does (`detectLocalAction` over every reading `usePlaybackMessages` hands to `noteReading`; a load's first 12s and the echo of a command applied here don't count), `episode` on any episode change, `hello` from a newcomer answered by `state` (episode, server, second, paused) from the timekeeper, the member there longest, who also sends a `tick` every 10s so players drift back.
- **Which players move.** Only VidRift and CineSrc take commands (their documented messages), and every server in the phone apps (the frame bridge's `seek` / `play` / `pause`). On other servers the line under the video says what the others did, with Catch up (a reload at their second) on servers that can start at one, and the menu offers Switch to VidRift (a hand pick). Joining goes to the party's server when it's one of those two and this one isn't.
- **Where you are.** A newcomer starts at the party's episode and second (paused if it is), never at their own synced resume point (`usePositionSync` stands down in a party).
- **Maturity.** A profile with a level can't join a party for a title above it (`titleFitsLevel` in `kidsMode.js`): the player says so instead of playing.
- **The address** carries `party`, so a reload rejoins; closing the player or Leave takes it out. A party link opened while signed out is kept through sign-in and the profile picker (`rememberPartyLink` in `ProtectedRoute`, `takePartyLink` in `switchProfile`).

**Still watching?, binge mode, intros** (`useUpNext`, `utils/introSkips.js`): three automatic episodes in a row ask "Still watching?" (the card waits), Settings › Binge mode starts the next episode at the credits, and known intros are skipped automatically in binge mode or for a show you turned it on for (offered after two episodes skipped by hand).

**Intro/credits markers** (`utils/episodeMarkers.js`, TV `Data/EpisodeMarkers.swift`; table `episode_markers` + the `episode_marker_summary` RPC; migration `20261014120000_markers_shares.sql`, APPLIED). We don't own the video files, so markers come from two places:
- **AniSkip, for anime.** The MAL id comes via AniList, which must confirm a Japanese title of that exact name; the catalog's `original_language` is often null.
- **Viewers.** An early 15s–3.5min forward jump reports the intro, and moving on in the last 15% reports the credits. The median shows once 2+ viewers agree, and a show's usual intro covers untimed episodes.

The website can only learn and use markers on `PAUSE_AWARE` servers, and can only jump on VidRift (by message) or `RESUMABLE` servers (by reloading at the second). The Skip intro button has an X to hide it.

**Network-blocked servers.** Some networks (school/office firewalls) DNS-sinkhole embed hosts (seen: `embedindia.st` = all of PPV, `vsembed.su`, `embedsports.top`). `src/utils/hostReachability.js` probes hosts with a no-cors fetch; blocked servers are skipped and labelled in the movie/TV player and on Sports. **Never route around the block** (no VPN/DoH/proxying).

### Reminders, alerts & calendar

- **New-episode and new-season alerts** (`sendNewEpisodeAlerts`, a daily Vercel cron at `GET /api/cron/new-episodes` in `server/routes/cron.js`):
  - **Who follows a show** (`showFollowers`): a profile with it on its list (unless finished) or in its Continue Watching, unless the profile turned the bell off for it; or any profile that turned the bell on for it (`show_alerts`, migration `20261118150000_show_alerts.sql`, applied). A row saved without a profile counts as the default profile's.
  - **For every follower**, notifications on or not, into its notification inbox: an episode aired in the last 2 days, and a newly announced season. A season is "announced" when the highest season TMDB lists (specials aside) goes up since the last run (`show_seasons_seen`, server only; a show seen for the first time is only recorded). It reads "New season: Severance" / "Season 4 starts March 4, 2027." (or "is confirmed. No date yet." / "is out now."), inbox kind `episode`. Each show's TMDB details are fetched once per run.
  - **Push.** Web Push (`push_subscriptions`) goes to the devices of those profiles; a device saved without a profile counts as the default profile's. The `push`/`notificationclick` handlers are in `public/sw.js`. iPhones need the site installed to the Home Screen.
  - **Once per account.** `push_notified` claims each episode (`S2E5`) and each announced season (`announce:S3`) before anything is sent, so a re-run never repeats one.
  - **Needs** `CRON_SECRET`, the service-role key and `TMDB_API_KEY`. `VAPID_*` is needed only for the push part.
- **The bell on a series** (`AlertsBell` in the title popup, `utils/showAlerts.js`) is one tap, no menu: the switch for new-episode and new-season alerts (`aria-pressed`, rings while on, and the icon swings each time it's turned on: `td-bell--ring` in `title.css`). It's on already for a show the profile follows (list or Continue Watching); tapping it off saves a mute, tapping it on follows any show (`show_alerts`, one row per profile and show), and the daily job above applies the same rule. The website sets no "remind me to watch" reminders any more, for movies or series, by decision; movies have no bell.
- **Reminders** (`watch_reminders`, `src/utils/reminders.js`, `ReminderWatcher`). Only the TV apps set them now; the website lists them in Settings and delivers them:
  - Delivered in the app when due, and by push and email (see Email alerts) via `GET /api/cron/reminders`. The route runs with push or SMTP set up; game alerts and the uptime probe need push.
  - Vercel Hobby crons are daily, so frequent delivery needs Supabase pg_cron: `supabase/manual/schedule_reminders.sql` (fill in the site URL + CRON_SECRET, run once).
  - That job also runs the server uptime probe and the followed-team alerts.
- **Email alerts** (`email_alerts`, migration `20261118140000_email_alerts.sql`, applied; `utils/emailAlerts.js`, `EmailRemindersPrompt`; server `emailRecipients` / `sendEmailDigests` in `server/routes/cron.js`, words in `server/alertEmails.js`, sent by `server/mailer.js`):
  - **Opt-in per account, off until chosen.** One row per account (owner-only RLS; its own table because `profiles` is readable by every signed-in user). No row = never asked; `enabled = false` = said no or turned off. Settings › Notifications › "Email alerts" switches it.
  - **Asked once.** The first time an account turns a series' alerts on (`AlertsBell`, not on kids profiles), a dialog asks "Email you about new episodes too?" (`EmailRemindersPrompt`). "Email me" turns it on; "Not now", Escape or a click outside saves no. It's portaled above the title popup and keeps Escape from closing the popup too.
  - **What's sent.** Reminders, by email when due (`sendDueReminders`). Once a day, after the new-episode run, one digest per account of its unread new episodes and announcements from the last 48 hours not yet emailed (`emailed_at` on `notifications`), one per alert across profiles, at most 20 listed. Game alerts aren't emailed (stale by then). Every email links to Settings to turn them off.
  - **Needs** `SMTP_*`; without it nothing is sent and nothing is marked. Addresses come from `profiles.email`.
- **Notification inbox** (`notifications`, migrations `20261116120000_notifications_inbox.sql` and `20261118130000_notifications_realtime.sql`, both applied; `utils/notificationsInbox.js`, `hooks/useNotifications.js`, `NotificationBell`):
  - **Where.** A bell in the header, left of the profile; on phones, the top right, opening a bottom sheet. A gold dot on the bell while anything is unread, and on each unread alert. Opening an alert marks it read and follows its link; "Mark all read" does them all.
  - **What's kept.** Every alert binge. sends: new episodes (every profile, notifications on or not), due reminders, followed-team game alerts, admin broadcasts and server alerts to admins. Server code writes rows with `recordNotifications` (`server/routes/cron.js`), which never stops the push itself: a failed insert only logs.
  - **Who sees what.** A row with a `profile_id` belongs to that profile. A null one (broadcasts, server alerts) belongs to the whole account, and every profile sees it. Broadcasts go into every account's inbox, notifications on or not.
  - **Access.** RLS lets a user read their own rows and change only `read_at`; the service role writes them. The daily new-episodes cron deletes rows past 30 days.
  - **Empty or missing.** No alerts reads "All caught up". So does a Supabase without the table yet (`PGRST205`, before the migration runs), with a console hint naming the migration. Any other failed load shows "Couldn't load" with Try again.
  - **Freshness.** New alerts arrive at once through Supabase Realtime (`subscribeToInbox`: one channel per account, inserts and read marks, each reloading the list). That needs the table in the `supabase_realtime` publication (the realtime migration). Every (re)connection reloads, so nothing sent while it was down is missed. While the channel isn't connected, the list reloads every 5 minutes the tab is visible (every 30 while it is, as a safety net). It also reloads on a profile switch, and when the tab returns or the bell opens, unless the last load is under a minute old. The split client passes `channel`/`removeChannel` to Supabase (`mediaDatabase.js`).
  - **Opening a push marks it read.** `recordNotifications` returns the kept rows with their ids, and `pushPayload` gives each device the id of its own row: its profile's (a device saved without one counts as the default profile's), else the account's. So keep the rows before pushing. The service worker has no Supabase session, so `notificationclick` adds the id to the link as `?notif=`. `PushOpenedWatcher` (in `AppShell`, on every page) marks it read, takes it out of the address with `replaceState` (not a navigation, so `play=1` isn't acted on twice) and announces `INBOX_READ_EVENT`, which reloads a bell on screen.
  - **On the TV apps** (`Data/Inbox.swift`, `data/Inbox.kt`): Me → Notifications, first in the list, with a dot on the profile tab (an icon on the right of the tab bar, after Search's magnifying glass) while anything is unread. Same query and read marks as the website, so an alert read on one is read on all. Opening one plays or opens what its link names (`/movie/…`, `/tv-show/…?play=1&season=&episode=`) or switches to Sports for `/sports`; other links (admin pages, announcements') only mark it read.
- **Release calendar** (`/calendar`, `utils/releaseCalendar.js`). It's everything coming to binge., not only your shows, so it's never empty:
  - **Yours** (`followedEvents`, `mine: true`): next episodes and dated seasons of My List + Continue Watching shows, upcoming list movies, and "Renewed — date not announced". First in each day.
  - **Everyone's** (`bingeEvents`), from today to the end of the coming-soon window (30 days), matched to the catalog at the profile's maturity level, most popular first: movies (two pages of TMDB discover), new series premieres, and season premieres of the 20 most popular returning shows (one `/tv/{id}` request each; never their weekly episodes). News, soaps and talk shows are left out (`DAILY_TV`): they air every weekday. Titles you follow only come from your side, so nothing shows twice.
  - **Export.** "Add my releases to my calendar" exports only yours; every release has its own `.ics` button. The `.ics` export uses the share sheet on phones and downloads a file on computers.
  - **Month grid by default** (`components/calendar/MonthView.js`). It opens on the first month with a release, and the arrows step from this month to the last release's. Away from this month, a "This month" pill before the arrows goes straight back (focus then moves to the Next arrow). Each release day is a button; the picked day's releases are listed beside the grid, below it on phones, where days draw their releases as dots. The week starts on the locale's first day (`firstDayOfWeek`).
  - **The list of dates** is a per-profile setting: Settings › Browsing › "Release Calendar as a list" (`calendarList`). Both views share `ReleaseList`.
  - The TV apps show only your releases, as a list (`DIFF.md`).

### Wrapped & ticket book

- **Wrapped** (`/wrapped`, math in `src/utils/wrapped.js`): yearly slides styled as movie tickets (see Design rules) plus a 1080×1920 canvas share image. Watch time is estimated at 45 min per episode and 110 per movie. `/wrapped?demo=1` shows sample data in development.
- **Ticket book** (`/wrapped?view=book`, `pages/TicketBook.js`, `buildTicketBook`/`countPassport` in `utils/wrapped.js`): monthly stubs, a passport of TMDB production/origin countries, and achievement tickets. It's for phones and computers only, by decision: it isn't in the TV apps, and it's hidden in the website's TV mode (no link; `view=book` shows Wrapped).

### Sports

**The page:**
- **Feeds load straight from the browser** (`loadSportsStreams`, progressive: games show once two feeds are in). The server proxy `/api/sports/streams` is only a fallback, because the feed hosts refuse Vercel's IPs (502s since 2026-10-08).
- **Instant paint.** The last schedule is kept in localStorage (`binge.sports.schedule.v1`, 20 min).
- **Scores.** `fetchScoreboards` (`liveScores.js`) adds the ESPN score, clock, network, logos and a `close` flag to every covered game. It fetches one scoreboard per league per Eastern day, every 30s while live. ESPN `post` = FINAL (drops out of Live Now); `in` = live.
- **Cards and rows.** Cards show a score bug, "Close game" and the network. Their art (`GameArt`) copies PPV's thumbnails: each team's color glows in from its side, toned toward the dark base (PPV's colors, else ESPN's via `withScore`, kept in the name's order like logos), with the league's mark between the logos (`leagueLogos.js`, ESPN's dark-background versions) or VS where there's none. A college conference game (ESPN's `conferenceCompetition` + `groups`, carried as `conference` by the TV-channel feed, the scores and `fetchTeamLooks`) shows its conference's logo instead (`CONFERENCE_LOGOS`, all 32 D-I conferences, checked by hand). Pro leagues keep the league's mark, by decision. Team logos use ESPN's dark-background version (`500-dark`, the regular one if it fails). Games past the scoreboards' day and a half get their logos and colors from `fetchTeamLooks` (a pro league's team list, or the college football week's scoreboard; exact name match, else the only fuzzy one), so they're drawn too instead of showing PPV's picture; college basketball's team lists are too big (~1.4 MB) to load for that. The rows are Your teams · Live Now · Starting soon (3h) · leagues · 24/7. The spotlight sticks to its game while it's live.
- **Hide scores** (`binge.sports.hideScores`) masks the scores on cards, the hero and `LiveScorePanel`.
- **League names** are unified by `canonicalLeague` (NCAAF → College Football).
- **Stable game ids.** A game's id comes from the first listing's team names, so `loadSportsStreams` merges feeds in a fixed order (`FEEDS`: PPV, StreamFree, TimStreams, TV-channel games), never in arrival order. New feeds go last, so existing games keep their ids. Otherwise a game's id changed between refreshes and the player showed "not in the schedule" mid-game. The page also keeps the game being watched (and Multiview tiles) across refreshes, re-finding it with `sameGame` under its old id.
- **Player and chips.** Servers in the player are a row of buttons. Hovering a live card warms it: a preconnect to its servers' hosts and a reachability check. The chip bar fades an edge only when there's more to scroll that way.

**Merging and servers.** `src/utils/sportsProviders.js` holds the single copy of the one-entry-per-game merge: fuzzy team matching across "vs"/"at"/"@"/"-", category normalization, a ±3h window and league inference. The feed fetchers + normalizers are one ES module, `src/utils/sportsFeeds.js`. The browser imports it, and `server/routes/sports.js` `require`s it with its own timeout and PPV User-Agent, returning `{ raw }` for the client to merge. It must stay a `.js` (Vercel's build compiles that to CommonJS) and be required inside the route, not at startup: on 2026-11-06, loaded at startup as an `.mjs`, it took every `/api` route down (`sports.test.js` checks this). Each game's provider feeds are its selectable servers:
- **PPV:** `substreams` mirrors are extra servers.
- **StreamFree:** its embed has changed shape more than once, and every reader (web `sportsFeeds.js`, Fire TV `Sports.kt`, Apple TV `SportsFeed.swift`) takes all of them. Since 2026-11-26 it's one `iframe` per game plus `additional_sources`; before that `sources` (`{ quality, url, live }` objects, plain URLs before 2026-11), and `embed_url` before that. Reading only `sources` gave 0 games that day. Entries with embeds and a timestamp more than 2 days old are 24/7 channels (RedZone, Sky Sports F1, Willow).
- **TimStreams** (`tim-streams.com/api`, CORS `*`): `/live-upcoming` lists events (NBA, NFL, NHL incl. its ESPN+ games, soccer), with times in US Eastern and no offset (`easternToUnix`). VIP streams need a login and are skipped.
- **College games on TV channels** (`fetchTvChannelGamesNormalized`). Most college games are on no feed's schedule. ESPN's scoreboards (every D-I game, men's and women's basketball and FBS football) are joined with TimStreams' `/channels`: a game on a carried national network (ESPN/2/U, SEC Network, ACC Network, BTN, CBSSN, FS1/2, truTV, TNT, TBS, USA, CW, ABC, CBS, Fox, NBC) gets that channel's live stream as a server, and joins the game's listing when another feed has it. Football is listed a week ahead, like PPV (ESPN's scoreboard without a date is the current week, one request; a date range with the division filter returns nothing). Basketball is today and tomorrow.
  - **Broken channel addresses are repaired.** Since 2026-12-08 TimStreams' `/channels` lists nearly every stream without the `/` after the host (`https://prodigyliquise.ddns.netaqwidk96-2985`, 222 of 223), which made every one of these servers fail. `repairTimUrl` (web `sportsFeeds.js`, Fire TV `Sports.kt`) puts it back for a known host: one its well-formed addresses use, or `prodigyliquise.ddns.net`. Apple TV doesn't read TimStreams.
  - **Over-the-air networks** split the country on busy Saturdays and TimStreams carries one feed of each, so their games are only listed when nothing else of ours is on that network within 3 hours.
  - **Streaming-only services** (ESPN+, SECN+, ACCNX, B1G+, Peacock, FloSports) have no channel. On 2026-11-09 they were most of the gap: 25% of the next day's men's games were covered, 1% of women's.
  - **Women's games** (`isWomens`) never merge with the men's game between the same schools, and get their own id.
- **Streamed** closed in November 2026 (its site says so), and nothing of it is left on the website or the TV apps. Its old `sports:streamed*` switches may still be rows in `server_config`; nothing reads them.
- **Ranking:** the player orders servers with `rankFeeds` (`utils/sportsServerMemory.js`). The server that last worked for this game goes first, then the feed families that worked lately. "Worked" means 60s on a server; leaving within the minute or a load failure counts against it.
- PPV shows "Remove sandbox attributes" to headless/automated browsers even top-level. That isn't our iframe; verify PPV in a real browser.

**Second screen and extras:**
- **Live score panel** (`utils/liveScores.js`, `LiveScorePanel`):
  - Uses the ESPN site API, matched by league + `teamsMatch`.
  - Falls back to `/api/sports/espn`, which allows only scoreboard/summary.
  - ESPN 403s headless browsers, so test through the proxy.
  - **Two tabs, Stats then Fantasy** (`SlidingTabs`), under the score, line score and last play. The Plays tab and its play-by-play list were removed (2026-12-06). The panel opens on Stats (on Fantasy only while ESPN has no stats for the game yet); a sport without fantasy has no tabs, just the stats.
  - **Stats** (`components/sports/GameStats.js`): **Team stats** are the ones that matter per sport (`KEY_STATS` in `liveScores.js`, ESPN's stat names; ESPN's own first eight are mostly minor ones), away left and home right, each with a bar of the two teams' shares (`statShare`: clocks in seconds, "made-tried" by what was made) in their team colors. `utils/teamColors.js` picks them from ESPN's primary and alternate: whichever shows on the dark panel (3:1), else the primary lightened until it does, and the home team switches color when the two come out alike. **Leaders** pair the two teams' top player per category with ESPN headshots resized by `espnThumb`.
- **"x Players"** (`components/sports/FantasyPlayers.js`): beside the status of every live or upcoming game (cards, the spotlight, the panel), how many players on the profile's fantasy teams are in it, each counted once across leagues. The Sports page loads the rosters once (`useFantasyRosters`, the same cached league requests as "Your fantasy teams", refreshed every 5 minutes and on a change) into the `FantasyPlayers` context; a game counts from its ESPN path and team ids (`countFantasyPlayers`), so only games on ESPN's scoreboards get one.
- **Followed teams** (`followed_teams`, `utils/teams.js`): follow from the live score panel, or from Settings → the "Your teams" row on Sports.
  - **Alerts.** Starting in ≤30 min, close late, overtime, no-hitter. The rules are in `gameAlerts()` in `server/routes/cron.js`, deduped in `game_alerts_sent`.
  - **Schedule.** They run inside `/api/cron/reminders` (pg_cron, every 3 min) or `/api/cron/sports`.
- **Fantasy roster** (`FantasyRoster` under the line score in `LiveScorePanel`, `utils/fantasy.js`):
  - **Which game.** The game's ESPN path picks the ESPN Fantasy game (`football/nfl`→`ffl`, `baseball/mlb`→`flb`, `basketball/nba`→`fba`, `hockey/nhl`→`fhl`), so each league only shows during its sport. Only players on either team in the game are listed.
  - **The layout.** A matchup card (both teams, records, scores, a bar of each side's share of the points, league and week), then this game's players as rows: headshot, slot chip, pro team, injury, and points against the projection with a pace bar (green once it's beaten). Headshots come from ESPN's image combiner at thumbnail size (`playerImage`: a fantasy player id is the ESPN athlete id; a D/ST's id is negative, so it gets its team's logo), with initials if a picture fails.
  - **Signed in.**
    - Leagues are saved per profile in `fantasy_leagues` (owner RLS).
    - The private-league cookies (`espn_s2`, `SWID`) go once to `PUT /api/sports/fantasy/credentials`. It AES-256-GCM-encrypts them (`FANTASY_CREDENTIALS_KEY`, else a key derived from the service-role key) into `espn_credentials`. That table has RLS on and no policies, so only the service role can read it; the browser can only ask whether a login is saved.
    - `GET /api/sports/fantasy/:game/:leagueId` uses the saved login for the Bearer user + `profileId`.
  - **Signed out.** Both stay in localStorage and go as `x-espn-*` headers. The first signed-in load moves them to the account.
  - **Notes.** Migration `20261018120000_fantasy_leagues.sql` (applied). ESPN's API is unofficial (`lm-api-reads.fantasy.espn.com`). A fantasy `proTeamId` equals the ESPN scores team id.
- **Multiview on the website** (`?multi=id1,id2`, 2–4 games; not on phones, by decision):
  - It shares `useServerRotation` with the single-game player.
  - Cross-origin player audio can't be muted by the page, so only the first tile gets autoplay permission.
  - Each tile has a Server button listing that game's servers. A hand-picked server is never auto-switched.
  - **Resizing the main game** (Focus layout, wider than 900px; `ResizeGrip` in `sports/Multiview.js`). A grip at the end of the main game's bar (its bottom-right corner, never on the video) drags it bigger or smaller, live: each frame sets `--mv-focus` on the grid directly, so the players aren't re-rendered, and pointer capture keeps the drag over the iframes. It keeps 16:9, so dragging across or down both work. The side games take the rest of the width with the 10px gaps kept; the grid's last `1fr` row soaks up a tall main game, so the side stack stays packed. Limits: 35% of the width, and 220px for the side games (`SIDE_MIN_PX` = `--mv-side-min`), where a tile's bar moves the name to its own line (a container query). Arrow keys resize too, a double-click resets, and the size is kept per device (`binge.multiview.split`).

The TV apps merge the same feeds, interleaved so their race spans different feeds (see TV apps).

### Caching & load performance

Two independent cache layers cut catalog/image load times. Neither is a build concern, but both change how data freshness behaves, so know which one you're touching:

1. **Service worker (`public/sw.js`):**
   - **Images.** Cache-first for poster/cover images *regardless of origin*. They come from TMDB/Plex/Supabase storage, all cross-origin, so the same-origin static-asset rule can't catch them. They're held in a separate `binge-images-v*` cache with a rough insertion-order size cap. Never answer a CORS image request with an opaque copy (see Where-to-watch logos).
   - **Static assets.** Cache-first for same-origin JS/CSS/fonts.
   - **HTML.** Network-first.
   - **TMDB API responses.** Network-first in `binge-data-v1`, stored without `api_key`.
   - **No ad blocking.** A service worker never sees a cross-origin player's requests, so it can't block their ads. Pop-ups are the sandbox's job (see Web player).
   - **Any behavior change here needs a `CACHE_NAME` / `IMAGE_CACHE_NAME` version bump**, so existing clients pick it up on their next load.
2. **`src/utils/sessionCache.js`** — an in-memory, per-tab (module-level `Map`) stale-while-revalidate cache for *page-level* data.
   - **What it holds.** The Movies/TVShows catalog browse results (keyed by `buildCatalogCacheKey` over filters + sort + search + kids mode) and the Home/Profile user-data fetches (keyed by `buildUserDataCacheKey` over namespace + userId + profileId).
   - **How callers use it.** They hydrate instantly from the cache when it has an entry (skipping the loading state), then always refetch in the background and re-cache.
   - **Not persisted, by design.** It's cleared on a full reload.
   - **When the catalog can't be reached**, the `?view=all` grids (Movies, Series) keep results already cached this session, or show "Couldn't load …" with Retry. There's no bundled offline copy.

Also:
- **Smart downloads.** `utils/smartPrecache.js` warms the next episodes' TMDB data and art while idle.
- **Preconnect.** `public/index.html` carries `<link rel="preconnect">` hints for the Supabase host and the image CDNs.
- **Poster loading.** The first row of catalog/Home posters uses `loading="eager"` + `fetchPriority="high"`; everything below stays `loading="lazy"`.

## TV apps

Two native apps share the website's Supabase tables/RLS and the catalog. **Read the matching doc before changing TV code:**
- [docs/tv-apps.md](docs/tv-apps.md) — what both apps share: data and maturity, the playback bridge and race, subtitles (incl. OpenSubtitles), the live cushion, fill, Multiview, TV-only extras.
- [docs/apple-tv.md](docs/apple-tv.md) — Apple TV:
  - build and WKWebView playback;
  - what showed up on real hardware;
  - Best quality / live standby;
  - Sports, Multiview limits, memory;
  - debug launch args and tests.
- [docs/fire-tv.md](docs/fire-tv.md) — Fire TV: build, player, Fire Stick measurements and stability, focus, emulator testing.
- What differs between the apps is in `DIFF.md`.

Rules that apply every time:
- **Both apps:**
  - **Catalog rows.** They're TMDB lists matched to the catalog by `source_key`, with the site's release window.
  - **Profile scoping.** Rows are scoped by `user_id` + `profile_id`, and the default (or only) profile also sees rows with `profile_id` null.
  - **Maturity.** `Maturity` (`Models.swift` / `Models.kt`) is decoded leniently from `settings` and must never fail the profile list. Unrated titles are left out on every restricted level.
  - **Playback.** Each server page loads top-level in a hidden web view, a bridge script injected into every frame drives its `<video>`, and `StreamRace` races servers muted.
  - **Native playback is allowed.** Once a server's page has found its stream, the app may play that stream address in its own player (Apple TV's `NativeEngine` via `HybridEngine`, Fire TV's `HybridEngine`), and that path may be changed in any way that improves start time or smoothness.
  - **Hand-picked servers are never auto-switched.**
  - **Subtitles** are drawn by the app (`SubtitleLine`), not by WebKit. OpenSubtitles allows only a few downloads a day, so files are cached in `subtitle_cache`.
  - **Verify Multiview and sports on hardware.** The tvOS simulator draws one web video at a time, and sports embeds flag the Android emulator as a bot.
- **Apple TV** (`tv-apple/`, SwiftUI, no dependencies):
  - **Playback** uses tvOS's private WKWebView: sideload-only, never App Store. tvOS has no MSE, so only servers that fall back to native HLS work: VidRift, Vidy, CineSrc, and since 2026-11-19 VidSpark and Atlantic, plus AniXo for anime (2026-11-30) (checked with `-BingeProbe` in the simulator; VidCore and EmbedWave play too but lower, so they're left out). Films race four at once, the rest wait as backups; Vidy goes last for a Malayalam title (`StreamServer.byLanguage`).
  - **Project file.** `BingeTV.xcodeproj` is hand-written with a folder-synced `BingeTV/` group, so new files need no project edits. If Xcode has the project open while you edit `project.pbxproj` by hand, re-check the file afterwards.
  - **Images.** Every picture goes through `RemoteImage`/`ImageStore`, never `AsyncImage`.
  - **Keys:** `Config/Secrets.xcconfig`, built by `tv-apple/scripts/make-secrets.sh` (public keys only).
  - **Build** with `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer`.
  - **Tests:** `tv-apple/scripts/run-tests.sh` (plus `live`, `ui`). Keep the unit suites green.
- **Fire TV** (`tv-android/`, Kotlin + Compose for TV):
  - **Build:** AGP 9.5 with built-in Kotlin, Gradle 9.8.2, no wrapper. Keep the root Kotlin plugin version equal to the compose/serialization plugins.
  - **Keep heavy work off the main thread:** a Fire Stick ANRs after 5s.
  - **`/api/extras/*` answers in camelCase.** Decode it with `plainJson`, never the snake_case `json`.
  - **Focus.** A tab page must never request focus while `TabChrome.tabsFocused`. Screens that are one focusable `Box` handle Back in `onKeyEvent`.

## Phone apps (`mobile-android/`, `mobile-ios/`)

Both apps are the website's phone layout in a full-screen web view (no native screens), opening `https://binge-26.vercel.app` (`binge.url` / `BINGE_URL` on Android, `BINGE_SITE_URL` on iOS). Each folder's README covers building and installing. `mobile-android/scripts/build-apk.sh` and `mobile-ios/scripts/build-ipa.sh` write `dist/mobile/binge.apk` and `dist/mobile/binge.ipa`. CI builds both (`mobile-apps.yml`); a `mobile-v*` tag publishes them (see Testing notes).
- **What they add over the browser:**
  - **Every pop-up and tab redirect from the players is refused.** Players' frames may load anything inside themselves, but only binge.'s own top-level page may open windows or leave the site. Its links to other sites open in the phone's browser.
  - **Alerts from other origins' frames (ad traps) are dropped.**
  - **binge. links open in the Android app** (a verified App Link): `autoVerify` in its manifest + `public/.well-known/assetlinks.json`, which must list the SHA-256 of the key the APK is signed with (the Android debug key; `mobile-apps.yml` warns when a build's isn't listed). Not on iOS yet: Associated Domains need a paid Apple account.
  - **Files saved through `<a download>` blob links reach the phone.** Android saves them to Downloads; iOS opens the share sheet via `WKDownload`.
  - **The web views present as plain Chrome / Safari** (Android drops `; wv` and `X-Requested-With`, as Fire TV does). The UA ends in `BingeApp/1.0`, which must never contain `BingeTV`, the website's TV-mode trigger.
  - **The frame bridge** (`frame-bridge.js`: Android `assets/`, iOS `BingeMobile/`, identical, checked by `src/utils/frameBridge.test.js`) is injected into every frame, the servers' players included. The site (`utils/frameBridge.js`, `player/useAppBridge.js`) says hello to the player frame with a nonce, relayed down to nested frames; the frame playing the video answers every 0.5s with its time, and takes `seek` / `play` / `pause` / `captions` / `shift`. In the apps that makes every server report its time (resume, intro learning, Up Next, Skip intro jumps by seek), jumps to the saved second on servers that can't start there, and offers binge.'s captions (OpenSubtitles, drawn inside the server's frame) with the same timing fix as the TVs (`subtitle_sync`). The browser never allows any of it across sites.
- **What they don't have:** web push (web views don't get it), and a sign-in shared with the browser.
- **Android** (`MainActivity.kt`, plain `Activity`, the only dependency `androidx.webkit`; same AGP/Kotlin versions as `tv-android/`):
  - **`PageScript.kt`** runs only in the site's origin. It's injected with `addDocumentStartJavaScript` and talks over the `bingeApp` `addWebMessageListener` channel, accepting the top-level frame only. It sends outside links and `window.open` to the browser and reads blob downloads (Android WebViews can't download `blob:` themselves).
  - **Every other main-frame exit is refused, even on a tap**, because a player's ad can redirect the tab on a click. The origin rules need `scheme://host[:port]`.
  - **Tested on the emulator against a local test page:** ad alert, pop-up and tab redirect refused; outside link to the browser; download in Downloads.
- **iOS** (SwiftUI + `WKWebView`; hand-written project with a folder-synced group, like `tv-apple/`; iOS 16+):
  - **Leaving the site.** A main-frame navigation off the site opens Safari only when it's a tapped link whose `sourceFrame` is binge.'s top-level page. New windows likewise.
  - **Layout.** The web view sits below the status bar (the site's headers don't leave room for it) and runs under the home indicator (the site pads for `env(safe-area-inset-bottom)`).
  - **Signing.** There's no signing identity on this Mac, so the `.ipa` is unsigned and gets signed when it's installed (Sideloadly/AltStore with an Apple ID, or Xcode with a team).
  - **Tested in the simulator:** ad alert, pop-up and tab redirect refused; download in the share sheet.

## Design rules (web, mobile, TV)

All UI follows [impeccable](https://github.com/pbakaus/impeccable) (`skill/reference/craft-floor.md`, `operate.md`, `ios.md`):
- **No small labels above headings.** Context goes in a subtitle under the heading (`.st-page-sub`) or the hero's meta row (`.st-hero-context`).
- **No emoji or text characters as icons.** Use `@phosphor-icons/react` SVG components on the web (e.g. the Sports `CatIcon`) and SF Symbols on tvOS. A glyph like `+`/`✕` in a round button isn't reliably centered by the font, so close/add/remove buttons render `<Plus>` / `<X>` inside a flex-centered button (`td-round-btn` on the popups). Arrows inside written instructions and keyboard-key labels are fine.
- **Poster cards print no title under the poster** (by decision, 2026-12-03). The title is the first line of the card's hover/focus overlay (`.st-card-hover-title`; the calendar's renewed tiles show it in their caption), and a card without art shows it on its placeholder. Lines that aren't the title (Continue Watching's episode, "From Alex") stay under the poster. Poster sizes are the `--st-card-w` token (rows) and `.st-grid`'s column minimum.
- **No big-number / small-label stat tiles.** Profile and Home stats are one line of facts (`.pf-stats`, with Time watched as `pf-stat--time`). The admin overview is a table (`.adm-facts`).
- **Wrapped is the one exception, a deliberate showpiece: your year as movie tickets** (web `.wp-*` in `Wrapped.js`/`styles/wrapped.css`, TV `WrappedView.swift`). The user rejected an editorial-serif version, so keep it tickets.
  - Each stat is a ticket: a gold ADMIT ONE stub with a ticket number, a perforation with real notches, and a paper body.
  - Type: a Barlow Condensed marquee headline, IBM Plex Mono printed line items (mono is legitimate here because it's printed data), and a generated barcode. The last ticket gets an oxblood ADMITTED stamp.
  - Fonts: the web loads them only on that page; the TV bundles them in `BingeTV/Fonts` (Open Font License).
  - Motion: tickets "print" in with a top-to-bottom reveal and auto-advance. Honors Reduce Motion.
  - Class prefix is `wp-`.
- **No identical icon-card grids.** The TV Me tab is a native `List`.
- **Gold only marks actions, selection or state** (never taglines, section icons or captions).
- **No purple/blue gradients or frosted glass as decoration.**
- **Text fields are pills, like the search box.** What goes in them is the placeholder, plus a matching `aria-label` (no label above). One global rule near the end of `src/styles/streaming.css` styles every text-type input/textarea; inputs inside their own pill wrapper opt out with `.field-bare`. Checkboxes are one global custom style there too (white fill + dark tick when checked); never restyle them per page.
- **Every gradient eases on one curve,** from its clear (or lighter) end: 54% of the way to its other end at 26% of its length, 82% at 63%. So a fade from clear to black is `rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.54) 26%, rgba(0, 0, 0, 0.82) 63%, #000 100%`. Keep each gradient's own colours, end strengths, direction and span (a scrim that ends at 38% keeps ending there, with the stops scaled into it), and write the in-between stops out, since stops can't be shared through a variable. The sports cards' team glows do it in JS (`fadeOut` in `sports/GameCard.js`). The native `select` caret's hard-stop gradients are shapes, not fades.
- **Buttons share one set of tokens:** the `--btn-*` custom properties in the `:root` of `src/styles/App.css`. Change a button's shape or colour there and every button of that kind follows. Never hard-code a button's radius, fill, border or text colour; use the tokens (state colours, like gold for a followed team or green for watched, are the exception). The kinds:
  - **default** (`--btn-bg`, `--btn-border-*`): dark fill, thin border. `.st-btn`, genre chips, the closed search, the player's pills, sports server buttons, round arrows (`st-hero-nav`, `genre-scroll-btn`, `hs-arrow`). The poster rows' `st-row-arrow` is the exception: a bare caret with no circle, by decision (2026-12-03).
  - **outline** (`--btn-outline-*`): 2px bright border. Dropdowns (`themed-select-control`, native `select`) and the title popup's controls (`td-round-btn`, `td-status`, `td-mark-season`, `td-resume-control`).
  - **ring** (`--btn-ring-*`): round actions over artwork (`st-hero-play`, `st-preview-icon`, `st-card-playnow`, `st-skip-intro`), white on hover.
  - **primary** (`--btn-primary-*`): white. `.st-btn--primary`, and anything selected: the active chip, tab or toggle.
  - **danger** (`--btn-danger-*`): red-tinted, `.st-btn--danger`.
  - **quiet** (`--btn-quiet-*`): icon buttons in rows and menus (`pf-icon-btn`, remove/close ×), no chrome until hovered.
  - Shape: `--btn-radius` (pills) and `--btn-icon-radius` (round icon buttons). `.btn-primary` / `.btn-ghost` / `.btn-danger` / `.btn-sm` are aliases of the `.st-btn` variants (same rules in `streaming.css`); there's no `.st-btn--secondary`, use `--ghost`.
- **Reuse the existing control styles:**
  - two-way toggles and tab bars are `SlidingTabs` with `st-tab` buttons (`st-tabs st-tabs--sm` for small ones): Profile, the episode heatmap's IMDb / TMDB, Multiview's Focus / Grid, the live score panel;
  - filter chips are `GenreScrollBar` + `genre-chip` (`role="group"` + `aria-pressed`, not tablists);
  - small pill actions are `td-mark-season`;
  - secondary play-style buttons are `st-btn td-resume-control td-play--compact`.
- **Every control has its states.** Loading uses `LoadingBar` in place, not page-centered spinners. Empty states explain what to do next.
- **Dropdowns unroll with `dropdown-in`** (`streaming.css`): `animation: dropdown-in var(--exp-dropdown-time) var(--exp-dropdown-ease)`, a clip opening from the edge the menu hangs from plus a 10px slide. A menu that opens upward also sets `--dropdown-from: 10px; --dropdown-clip: inset(100% 0 0 0); --dropdown-clip-open: inset(0 -72px -72px -72px)`. It moves with the `translate` property, so a menu's own `transform` stays. Opening only: menus unmount on close. The always-mounted profile drawer does the same as a transition.
- **Verify in one batched screenshot round:** desktop plus a phone on the web, the simulator on tvOS.

## Environment variables

`.env.example` has the full list. Never print or paste secret values; set them by piping from the env file.
- **Browser-safe** (`REACT_APP_*`; the public values are in `vercel.json`):
  - `REACT_APP_SUPABASE_URL` / `REACT_APP_SUPABASE_ANON_KEY` (or `_PUBLISHABLE_KEY`) — required.
  - `REACT_APP_TMDB_API_KEY` — the browser-side TMDB calls.
  - `REACT_APP_VAPID_PUBLIC_KEY` — Web Push.
  - `REACT_APP_ENABLE_LEGACY_BACKEND` — must be `true` for anything that falls through to Express (admin account management, extras, etc.).
  - `REACT_APP_LEGACY_API_URL` — for a separately hosted backend.
- **Server-only** (never prefix with `REACT_APP_`). These aren't in `vercel.json`, which only holds non-secret values; add them in the Vercel project dashboard for production, and to the local `.env` / `.env.local` for `npm run server`.
  - **Supabase:** `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (admin create/delete account, last login, account deletion, crons).
  - **Catalog:** `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`; `TMDB_API_KEY` for server-side TMDB.
  - **Push and cron:** `CRON_SECRET`, `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` / `VAPID_SUBJECT`.
  - **Extras:**
    - `OMDB_API_KEY` — outside ratings;
    - `GROQ_API_KEY` — Ask binge.;
    - `OPENSUBTITLES_API_KEY` (+ optional `OPENSUBTITLES_USERNAME` / `PASSWORD`) — TV subtitles.
  - **Invite-only accounts:** `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` / `SMTP_FROM` (the request and approval emails, password resets and email alerts), `ACCOUNT_REQUESTS_TO` (who gets requests; else every admin), `SITE_URL` (links in them; on Vercel the production domain by default).
  - **Optional:** `FANTASY_CREDENTIALS_KEY` (else derived from the service-role key), `ALERT_WEBHOOK_URL`, `CLIENT_URL` (extra CORS origins), `CATALOG_DEBUG=plan`.
  - **Admin → Databases (optional):**
    - `TURSO_PLATFORM_TOKEN` and `TURSO_ORG`: this month's rows read/written and the real plan. The token is a Turso Platform API token from `turso auth api-tokens mint`, not the database token.
    - `TURSO_DATABASE_NAME`: only if the hostname isn't `<database>-<org>.…`.
    - `TURSO_PLAN` / `SUPABASE_PLAN`: the plans whose limits to measure against, `free` by default.
- **Scripts and tests only:** `SUPABASE_DB_URL` (`npm run supabase:sql`), and `E2E_*`.

## Testing notes

**CI** (`.github/workflows/ci.yml`, "Tests and build", meant to be the required check on `main`) runs Jest, `npm run test:server` (`node --test` on every `server/**/*.test.js`), `npm run lint` and `CI=true npm run build` on every PR. The full suite is expected to be green.

**Jest conventions.** Test files sit next to what they test (`*.test.js`), not in a separate directory.
- **Page tests** sit next to their pages (`src/pages/Movies.test.js`, `TVShows.test.js`, …) and share `src/testUtils/pageTestSetup.js`: the router mock, `setMockSearchParams`, `renderWithAuth`, the catalog mocks and `installPageTestHooks()`.
  - Each file declares `jest.mock('react-router-dom', () => require('../testUtils/pageTestSetup').routerMock, { virtual: true })`, because `jest.mock` is hoisted per file.
  - The router mock has no `useParams`. Spread it and add one when a page needs it.
  - The catalog-page tests exercise the grid under `?view=all` (the pages themselves open on TMDB rows). Their catalog mocks return the fixture list on every call rather than predicting the probe/window/sorted-page call sequence.
- **jsdom setup.** `src/setupTests.js` stubs `ResizeObserver` (jsdom has none) and sets a desktop-size window.
- **`react-router-dom` v7 can't be resolved by this Jest setup.** Test pure logic in `src/utils/*` modules, or mock the router as the page tests do.

**E2E** (`npm run test:e2e`, Playwright, `e2e/`), run locally only:
- **Coverage.** Sign-up (the Supabase call is intercepted, so no account is created), play/resume, rate (cleans up after itself), the TV remote flow, import, and axe. Also the database split (`catalog.spec.js`: Home and Movies rows have catalog titles, and `/api/catalog` never failed) and profile PINs (`profile-pin.spec.js`: wrong PIN refused, right PIN opens; removes the PIN after).
- **Accounts.** Signed-in specs need `E2E_EMAIL`/`E2E_PASSWORD` for a dedicated test account; otherwise they skip.
- **Against a preview.** `E2E_BASE_URL` points it at a deployed preview. A protected preview needs `VERCEL_AUTOMATION_BYPASS_SECRET`, set once as a cookie in `e2e/auth.setup.js`.
- The per-preview E2E workflow and the Neon preview-branch workflow were removed (2026-11-04): they failed on nearly every run, and nothing used the branches.

**Accessibility.**
- **What's in place:** a global `:focus-visible` ring, a skip link (`AppShell`), `prefers-contrast` / `prefers-reduced-motion` handling, chip bars as `role="group"` with `aria-pressed` (not tablists), and captions-first ranking (the `captionsFirst` setting).
- **The reduced-motion rule ends CSS animations at once,** so anything timed (like the undo bar) needs a JS timer.
- **axe (WCAG 2.1 AA) was clean on all main pages.** Keep it that way (`e2e/a11y.spec.js`).

**TV and data workflows:**
- **Apple TV.** `apple-tv.yml` builds the Apple TV app and runs its unit suites on a macOS runner with the newest Xcode. `tv-apple/scripts/ci-simulator.sh` boots a simulator, and `Secrets.xcconfig` is written from the repo variables because `SmokeTests` needs the keys. `run-tests.sh` exits with xcodebuild's status.
- **Fire TV.** `tv-apk.yml` runs on PRs and pushes to main that touch `tv-android/`. A `tv-v*` tag publishes the APK as `binge-tv.apk` on a GitHub Release, signed with the `TV_DEBUG_KEYSTORE` secret so it installs over earlier builds.
- **Phone apps.** `mobile-apps.yml` builds `binge.apk` (Linux, same signing secret) and an unsigned `binge.ipa` (macOS) on PRs and pushes to main that touch `mobile-android/` or `mobile-ios/`. A `mobile-v*` tag puts both on a Release of that name and replaces the `mobile-latest` release, the fixed download address (`releases/download/mobile-latest/binge.apk`). Phone releases are never marked "latest": the Fire TV stick installs from `releases/latest/download/binge-tv.apk`.
- **Migrations.** `supabase-migrations.yml` (PRs touching migrations + the 1st of every month) runs `scripts/check-supabase-migrations.js`: every public table/view/function the migrations leave behind must be exposed by Supabase's REST API. Anything removed by hand must also be dropped in a migration (see `20261029120000_record_removed_tables.sql`), or the check expects it.
- **Weekly (Mondays): database split.** `database-split.yml` checks that the site serves the catalog, and runs `scripts/check-database-split.js`: Turso holds only the catalog, and Supabase serves none of it. Keep its `MEDIA` list in sync with `turso/schema.sql`. It opens or updates an issue when it fails.
- **Catalog workflows** (`sync-tmdb.yml`, `sync-languages.yml`, `catalog-health.yml`, `database-split.yml`) need the `TURSO_DATABASE_URL`/`TURSO_AUTH_TOKEN` secrets. The syncs end with `turso-catalog.js refresh`.
- **Catalog health.** `catalog-health.yml` writes `scripts/catalog-health.js`'s report to the run summary: row counts, missing vote_average/popularity/original_language, and TMDB trending coverage by `source_key`. It fails below 90%.
- **Secret scan.** `secret-scan.yml` runs gitleaks (pinned 8.28.0) on each PR's commits with `.gitleaks.toml`. That's the default rules plus `.env*` files (not `.example`/`.test`), `server/data/database-split-backups/`, Apple TV `Secrets`/`Signing.xcconfig` and keystores. The public `REACT_APP_*` values in `vercel.json` are allowed.
- **Dependabot** (`.github/dependabot.yml`) opens grouped monthly PRs for npm (root, `scripts/`), Gradle (`tv-android`) and Actions. npm and Gradle major versions are ignored; upgrade those by hand.
