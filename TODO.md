# TODO

Ideas for binge., roughly in priority order within each section. Each item names the files to start from. Remove an item when it ships.

## Features

- [ ] **Watch parties on the TV apps.** The website has them (`src/utils/watchParty.js`, `src/components/player/useWatchParty.js`): a private Realtime channel `party:{uuid}`, broadcast `action` messages (`hello`, `state`, `play`, `pause`, `seek`, `tick`, `episode`) and presence. The TVs drive their own `<video>`, so they could keep in step on every server: join from a party link (a QR code, as the handoff does) and follow the same messages from the player (Apple TV `PlayerView`, Fire TV `player/`).
- [ ] **"I've got 90 minutes."** A time limit on Surprise me: a movie that fits, or a series whose episodes do. The catalog has no runtimes, so ask TMDB discover with `with_runtime.lte`, or check each candidate with the popup's TMDB details (`src/hooks/useTitleDetails.js`): `src/utils/surprise.js`, `SurpriseButtons` in `src/pages/Home.js`.
- [ ] **Share a title.** A Share button in the title popup: the share sheet on phones, the link copied on computers. Shared links already get a preview card with the title and backdrop (`server/routes/og.js`), and `shareLink` in `src/utils/watchParty.js` already does sheet-or-clipboard (move it to its own util): `src/components/MediaDetailsModal.js`.
- [ ] **"Ends at 11:42 PM".** Beside a movie's runtime in the title popup, and in the player's bar: when it would finish if started now (from the saved position when there is one). The runtime is already in the popup's TMDB details: `src/hooks/useTitleDetails.js`, `src/components/MediaDetailsModal.js`, `src/components/player/DesktopPlayer.js` and `MobilePlayer.js`.
- [ ] **"How was it?" when a movie ends.** Most watched films never get rated, and ratings drive the recommendations. At the credits marker or `ended`, a card like Up Next's asks for a quick star rating, saved with `saveSupabaseRating`; none for a title already rated: `src/components/player/useUpNext.js`, `UpNextCard.js`, `src/utils/data/library.js`.
- [ ] **Play a random episode.** A Shuffle pill beside "Mark season watched", for comfort rewatches: a random aired episode of the show. With spoiler-free episodes on, only from episodes the profile has watched: `src/components/title/EpisodeList.js`, `src/utils/episodeMarking.js`, `src/utils/spoilers.js`.
- [ ] **Smarter "Because you watched"** (on hold until binge. has enough users with overlapping ratings). Mix in the existing `collaborative_*_candidates` RPCs ("people who liked X also liked") as a lightly weighted extra source next to TMDB `/recommendations` (which already covers this from TMDB's audience) in `src/utils/personalization.js`.

## UI/UX

- [ ] **Sleep timer, Watch together and servers in the phone's landscape player.** In landscape `.mp-controls` is hidden (`src/styles/mobile.css`), and the landscape picker (`mp-ls-controls` in `src/components/player/MobilePlayer.js`) has only episodes and servers, behind a button shown only for series. So the sleep timer and Watch together need the phone turned upright, and a movie's server can't be changed in landscape at all. Show the button for movies too, and add the two rows to the picker.
- [ ] **The sleep timer pill shrinks on narrow computer screens.** Below 1000px Watch together keeps only its icon (`.player-pill-label` in `src/styles/player.css`); the sleep timer should too (its label while running stays), so a series title isn't cut to a few letters on a tablet held upright: `src/components/player/SleepTimer.js`.
- [ ] **Trending in the empty search box.** Before typing, the header dropdown shows only recent searches, so a new profile gets an empty box. Add a short "Trending now" list from TMDB's trending request (the spotlight already loads it, and `tmdb.js` caches it): `src/components/GlobalSearch.js`, `src/utils/searchExtras.js`.
- [ ] **Back to top on long grids.** The `?view=all` grids and Collections load page after page; after a few screens, a round arrow button (the default `--btn-*` kind) jumps back to the filters: `src/components/catalog/CatalogView.js`, `src/pages/Collections.js`.
- [ ] **"This month" on the release calendar.** After paging ahead there's no quick way back. A button beside the month arrows, shown only away from the current month: `src/components/calendar/MonthView.js`.

## Accounts, email and operations

- [ ] **Admin → Users says why someone can't sign in.** Flag accounts with no password yet (invited from Supabase's dashboard: `invited_at`, never signed in) and unconfirmed emails, with Set a new password right there. `GET /admin/users` already calls `auth.admin.listUsers` for the last sign-in: `server/routes/admin.js`, `src/pages/admin/AdminUsersPanel.js`.
- [ ] **Invites that stay out of spam.** If invites from the live site still land in spam, give the site its own domain and send from it through an email service instead of Gmail: `server/mailer.js`, `SITE_URL`, `docs/invite-only.md`.
- [ ] **Alerts before a database fills up.**
  - Run `databaseReport` (`server/utils/databaseHealth.js`) from the daily cron, and push the admins (`notifyAdmins` in `server/routes/cron.js`) when Supabase or Turso passes 80% of its plan.
  - Set `TURSO_PLATFORM_TOKEN` and `TURSO_ORG` to add Turso's monthly reads and writes.
- [ ] **Slow catalog lookups by TMDB id.** Admin → Errors shows lookups with `source_key in` 40–50 values taking over 2 seconds; that's the browse rows' catalog matching. Check the plan with `CATALOG_DEBUG=plan` and the `source_key` index: `src/utils/catalogLookup.js`, `server/data-access/query.js`, `turso/schema.sql`.

## Code cleanup

- [ ] **One text-field style again.** CLAUDE.md says one rule near the end of `src/styles/streaming.css` styles every text field as a pill (opting out with `.field-bare`). Only its textarea, placeholder and disabled parts are left: each area now styles its own fields (`.adm-field input` in `admin.css`, …), and a field outside those shows the browser's default (Admin → Users' Set password field did). Bring the shared rule back and drop the per-area copies, or update CLAUDE.md.

## Tests and reliability

- [ ] **Unit tests for the untested utils.** 33 of 91 `src/utils` modules have no test file. Next, logic that changes what users see: `catalogQueries`, `franchises`, `profileSettings`, `watchlistStatus`, `aiSearch`.
- [ ] **Run the signed-in E2E specs.** Create a dedicated test account and set `E2E_EMAIL`/`E2E_PASSWORD` (`.env`). `e2e/catalog.spec.js` (Home and Movies rows have titles from the catalog) and `e2e/profile-pin.spec.js` (PIN set → wrong PIN refused → right PIN opens; removes the PIN after) have never run signed in, nor have the older signed-in specs here.

- [ ] **Try a watch party for real.** Once `supabase/migrations/20261208120000_watch_parties.sql` is applied: two browsers signed in to two accounts, on VidRift and on CineSrc (play, pause and jumps reach the other), on a server that can't be moved (the notice and Catch up), and in the phone app (every server). So far only a stand-in channel has run it (`src/components/player/useWatchParty.test.js`).

## TV apps

## Mobile

The phone apps exist (`mobile-android/`, `mobile-ios/`; each builds with its own `scripts/build-apk.sh` / `scripts/build-ipa.sh`, and CI builds both in `mobile-apps.yml`). Next:

- [ ] **A signed iPhone app** (on hold). Without an Apple Developer account the `.ipa` has to be re-signed with a personal Apple ID (installs expire after 7 days). A paid account can sign it (ad hoc / TestFlight) in `mobile-ios/scripts/build-ipa.sh` or CI.
- [ ] **Notifications in the apps.** Web push doesn't reach the web views. Register for FCM natively on Android (APNs for the iPhone app is on hold), and have the crons (`server/routes/cron.js`) send to those tokens as well as to `push_subscriptions`.
- [ ] **Open binge. links in the iPhone app** (on hold).
  - Android does already: a verified App Link (`autoVerify` in its manifest + `public/.well-known/assetlinks.json`).
  - iOS needs the Associated Domains entitlement (`applinks:binge-26.vercel.app`) and `public/.well-known/apple-app-site-association` with the Team ID, served as `application/json` (a `headers` entry in `vercel.json`, since the file has no extension).
  - A free Apple ID's personal team can't use Associated Domains, so this waits on "A signed iPhone app".