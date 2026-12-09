# TODO

Ideas for binge., roughly in priority order within each section. Each item names the files to start from. Remove an item when it ships.

## Features

- [ ] **Watch parties on the TV apps.** The website has them (`src/utils/watchParty.js`, `src/components/player/useWatchParty.js`): a private Realtime channel `party:{uuid}`, broadcast `action` messages (`hello`, `state`, `play`, `pause`, `seek`, `tick`, `episode`) and presence. The TVs drive their own `<video>`, so they could keep in step on every server: join from a party link (a QR code, as the handoff does) and follow the same messages from the player (Apple TV `PlayerView`, Fire TV `player/`).
- [ ] **"I've got 90 minutes."** A time limit on Surprise me: a movie that fits, or a series whose episodes do. The catalog has no runtimes, so ask TMDB discover with `with_runtime.lte`, or check each candidate with the popup's TMDB details (`src/hooks/useTitleDetails.js`): `src/utils/surprise.js`, `SurpriseButtons` in `src/pages/Home.js`.
- [ ] **Smarter "Because you watched"** (on hold until binge. has enough users with overlapping ratings). Mix in the existing `collaborative_*_candidates` RPCs ("people who liked X also liked") as a lightly weighted extra source next to TMDB `/recommendations` (which already covers this from TMDB's audience) in `src/utils/personalization.js`.

## UI/UX

## Accounts, email and operations

- [ ] **Invites that stay out of spam.** If invites from the live site still land in spam, give the site its own domain and send from it through an email service instead of Gmail: `server/mailer.js`, `SITE_URL`, `docs/invite-only.md`.p
- [ ] **Alerts before a database fills up.**
  - Run `databaseReport` (`server/utils/databaseHealth.js`) from the daily cron, and push the admins (`notifyAdmins` in `server/routes/cron.js`) when Supabase or Turso passes 80% of its plan.
  - Set `TURSO_PLATFORM_TOKEN` and `TURSO_ORG` to add Turso's monthly reads and writes.
- [ ] **Slow catalog lookups by TMDB id.** Admin → Errors shows lookups with `source_key in` 40–50 values taking over 2 seconds; that's the browse rows' catalog matching. Check the plan with `CATALOG_DEBUG=plan` and the `source_key` index: `src/utils/catalogLookup.js`, `server/data-access/query.js`, `turso/schema.sql`.

## Code cleanup

## Tests and reliability

- [ ] **Unit tests for the untested utils.** 35 of 90 `src/utils` modules have no test file. Next, logic that changes what users see: `recommendations`, `catalogQueries`, `franchises`, `profileSettings`, `watchlistStatus`, `aiSearch`.
- [ ] **Run the signed-in E2E specs.Create a dedicated test account and set `E2E_EMAIL`/`E2E_PASSWORD` (`.env`). `e2e/catalog.spec.js` (Home and Movies rows have titles from the catalog) and `e2e/profile-pin.spec.js` (PIN set → wrong PIN refused → right PIN opens; removes the PIN after) have never run signed in, nor have the older signed-in specs here.

## TV apps

## Mobile

The phone apps exist (`mobile-android/`, `mobile-ios/`; each builds with its own `scripts/build-apk.sh` / `scripts/build-ipa.sh`, and CI builds both in `mobile-apps.yml`). Next:

- [ ] **A signed iPhone app** (on hold). Without an Apple Developer account the `.ipa` has to be re-signed with a personal Apple ID (installs expire after 7 days). A paid account can sign it (ad hoc / TestFlight) in `mobile-ios/scripts/build-ipa.sh` or CI.
- [ ] **Notifications in the apps.** Web push doesn't reach the web views. Register for FCM natively on Android (APNs for the iPhone app is on hold), and have the crons (`server/routes/cron.js`) send to those tokens as well as to `push_subscriptions`.
- [ ] **Open binge. links in the iPhone app** (on hold).
  - Android does already: a verified App Link (`autoVerify` in its manifest + `public/.well-known/assetlinks.json`).
  - iOS needs the Associated Domains entitlement (`applinks:binge-26.vercel.app`) and `public/.well-known/apple-app-site-association` with the Team ID, served as `application/json` (a `headers` entry in `vercel.json`, since the file has no extension).
  - A free Apple ID's personal team can't use Associated Domains, so this waits on "A signed iPhone app".