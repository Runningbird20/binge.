# Migration Guide: BingeTV (FOS Native → VegaScript)

## App Summary
- **Source**: /Users/cristalwilliams/binge./tv-android
- **Type**: FOS Native (Kotlin, + Jetpack Compose)
- **UI Framework**: Compose (Compose for TV: `androidx.tv:tv-material` 1.1.0 + Compose foundation/ui)
- **Package**: com.binge.tv
- **Source files**: 53 Java/Kotlin files, 0 XML layouts
- **Screens**: 23 (screen:MainActivity, screen:SignInScreen, screen:ProfilePicker, screen:PinEntryScreen, screen:Shell, screen:HomeScreen, screen:BrowseScreen, screen:CollectionsScreen, screen:SportsScreen, screen:SearchScreen, screen:MeScreen, screen:TitleScreen, screen:PlayerScreen, screen:MultiviewScreen, screen:HistoryScreen, screen:CalendarScreen, screen:SettingsScreen, screen:WrappedScreen, screen:LibraryScreen, screen:NotificationsScreen, screen:PersonScreen, screen:CollectionScreen, screen:AmbientHost; see Framework Classification for why the router's destinations are screens)
- **Non-UI components**: 1 (application:BingeApplication)
- **Persistence stores**: 3 (persistence:Prefs, persistence:Supabase, persistence:SubtitleSync)
- **Test code**: none detected
- **Content-data files**: no content-data files detected
- **Unit list**: analysis/.verify/source-units/

## Template Variables
- app_name: BingeTV
- package_name: com.binge.tv

## Inventory
| unit_id | unit_type | source_file | status (filled by later steps) |
|---|---|---|---|
| screen:MainActivity | screen | app/src/main/java/com/binge/tv/MainActivity.kt | partial |
| screen:SignInScreen | screen | app/src/main/java/com/binge/tv/ui/App.kt | partial |
| screen:ProfilePicker | screen | app/src/main/java/com/binge/tv/ui/App.kt | partial |
| screen:PinEntryScreen | screen | app/src/main/java/com/binge/tv/ui/PinEntry.kt | partial |
| screen:Shell | screen | app/src/main/java/com/binge/tv/ui/App.kt | partial |
| screen:HomeScreen | screen | app/src/main/java/com/binge/tv/ui/Home.kt | partial |
| screen:BrowseScreen | screen | app/src/main/java/com/binge/tv/ui/Home.kt | partial |
| screen:CollectionsScreen | screen | app/src/main/java/com/binge/tv/ui/Collections.kt | partial |
| screen:SportsScreen | screen | app/src/main/java/com/binge/tv/ui/Sports.kt | partial |
| screen:SearchScreen | screen | app/src/main/java/com/binge/tv/ui/Search.kt | partial |
| screen:MeScreen | screen | app/src/main/java/com/binge/tv/ui/Me.kt | partial |
| screen:TitleScreen | screen | app/src/main/java/com/binge/tv/ui/Title.kt | partial |
| screen:PlayerScreen | screen | app/src/main/java/com/binge/tv/ui/Player.kt | partial |
| screen:MultiviewScreen | screen | app/src/main/java/com/binge/tv/ui/Multiview.kt | partial |
| screen:HistoryScreen | screen | app/src/main/java/com/binge/tv/ui/Me.kt | partial |
| screen:CalendarScreen | screen | app/src/main/java/com/binge/tv/ui/Me.kt | pending |
| screen:SettingsScreen | screen | app/src/main/java/com/binge/tv/ui/Me.kt | pending |
| screen:WrappedScreen | screen | app/src/main/java/com/binge/tv/ui/Wrapped.kt | pending |
| screen:LibraryScreen | screen | app/src/main/java/com/binge/tv/ui/Me.kt | pending |
| screen:NotificationsScreen | screen | app/src/main/java/com/binge/tv/ui/Me.kt | pending |
| screen:PersonScreen | screen | app/src/main/java/com/binge/tv/ui/People.kt | pending |
| screen:CollectionScreen | screen | app/src/main/java/com/binge/tv/ui/Collections.kt | pending |
| screen:AmbientHost | screen | app/src/main/java/com/binge/tv/ui/Ambient.kt | pending |
| application:BingeApplication | application | app/src/main/java/com/binge/tv/MainActivity.kt | pending |
| persistence:Prefs | persistence | app/src/main/java/com/binge/tv/data/Prefs.kt | pending |
| persistence:Supabase | persistence | app/src/main/java/com/binge/tv/data/Supabase.kt | pending |
| persistence:SubtitleSync | persistence | app/src/main/java/com/binge/tv/data/SubtitleSync.kt | pending |
| dependency:activity-compose | dependency | app/build.gradle.kts | pending |
| dependency:coil-compose | dependency | app/build.gradle.kts | pending |
| dependency:foundation | dependency | app/build.gradle.kts | pending |
| dependency:kotlinx-coroutines-android | dependency | app/build.gradle.kts | pending |
| dependency:kotlinx-serialization-json | dependency | app/build.gradle.kts | pending |
| dependency:lifecycle-runtime-compose | dependency | app/build.gradle.kts | pending |
| dependency:material-icons-extended | dependency | app/build.gradle.kts | pending |
| dependency:media3-datasource-okhttp | dependency | app/build.gradle.kts | pending |
| dependency:media3-exoplayer | dependency | app/build.gradle.kts | pending |
| dependency:media3-exoplayer-dash | dependency | app/build.gradle.kts | pending |
| dependency:media3-exoplayer-hls | dependency | app/build.gradle.kts | pending |
| dependency:media3-ui | dependency | app/build.gradle.kts | pending |
| dependency:okhttp | dependency | app/build.gradle.kts | pending |
| dependency:tv-material | dependency | app/build.gradle.kts | pending |
| dependency:ui | dependency | app/build.gradle.kts | pending |
| dependency:webkit | dependency | app/build.gradle.kts | pending |
| dependency:compose-bom | dependency | app/build.gradle.kts | pending |
| shared_module:BingeTheme | shared_module | app/src/main/java/com/binge/tv/ui/Theme.kt | mapped |
| shared_module:AppModel | shared_module | app/src/main/java/com/binge/tv/data/AppModel.kt | mapped |
| shared_module:TeamCenter | shared_module | app/src/main/java/com/binge/tv/data/Teams.kt | mapped |
| shared_module:Nav | shared_module | app/src/main/java/com/binge/tv/ui/App.kt | partial |
| shared_module:PlayerLifecycle | shared_module | app/src/main/java/com/binge/tv/ui/Player.kt | mapped |
| shared_module:Warmup | shared_module | app/src/main/java/com/binge/tv/player/StreamRace.kt | partial |
| shared_module:Ambient | shared_module | app/src/main/java/com/binge/tv/ui/Ambient.kt | mapped |
| shared_module:ServerSwitches | shared_module | app/src/main/java/com/binge/tv/data/Extras.kt | mapped |
| shared_module:PlaybackPrefs | shared_module | app/src/main/java/com/binge/tv/data/Prefs.kt | partial |
| shared_module:DisplayMatch | shared_module | app/src/main/java/com/binge/tv/data/Viewing.kt | partial |
| shared_module:DebugLaunch | shared_module | app/src/main/java/com/binge/tv/Debug.kt | partial |
| shared_module:Performance | shared_module | app/src/main/java/com/binge/tv/data/Performance.kt | manual_review |
| shared_module:ProfileLocks | shared_module | app/src/main/java/com/binge/tv/data/ProfileLocks.kt | mapped |
| shared_module:SharedServerStats | shared_module | app/src/main/java/com/binge/tv/data/Viewing.kt | partial |
| shared_module:HomeSnapshot | shared_module | app/src/main/java/com/binge/tv/data/HomeSnapshot.kt | partial |
| shared_module:Catalog | shared_module | app/src/main/java/com/binge/tv/data/Catalog.kt | mapped |
| shared_module:Tmdb | shared_module | app/src/main/java/com/binge/tv/data/Tmdb.kt | mapped |
| shared_module:Net | shared_module | app/src/main/java/com/binge/tv/data/Net.kt | partial |
| shared_module:WatchedTitles | shared_module | app/src/main/java/com/binge/tv/data/Library.kt | mapped |
| shared_module:EpisodeNumbers | shared_module | app/src/main/java/com/binge/tv/data/Library.kt | mapped |
| shared_module:EpisodeMarking | shared_module | app/src/main/java/com/binge/tv/data/Library.kt | mapped |
| shared_module:EpisodeStore | shared_module | app/src/main/java/com/binge/tv/data/Library.kt | mapped |
| shared_module:ScoreVisibility | shared_module | app/src/main/java/com/binge/tv/data/Library.kt | mapped |
| shared_module:SeasonStatus | shared_module | app/src/main/java/com/binge/tv/data/SeasonStatus.kt | partial |
| shared_module:IsoDate | shared_module | app/src/main/java/com/binge/tv/data/Models.kt | mapped |
| shared_module:ReleaseWindow | shared_module | app/src/main/java/com/binge/tv/data/Models.kt | mapped |
| shared_module:Maturity | shared_module | app/src/main/java/com/binge/tv/data/Models.kt | mapped |
| shared_module:Scoreboard | shared_module | app/src/main/java/com/binge/tv/data/Sports.kt | mapped |
| shared_module:MemoryGuard | shared_module | app/src/main/java/com/binge/tv/player/MemoryGuard.kt | manual_review |
| shared_module:QualityPreference | shared_module | app/src/main/java/com/binge/tv/data/Prefs.kt | partial |
| shared_module:StreamServer | shared_module | app/src/main/java/com/binge/tv/player/Servers.kt | partial |
| shared_module:ServerPlan | shared_module | app/src/main/java/com/binge/tv/player/Servers.kt | mapped |
| shared_module:ServerSpeed | shared_module | app/src/main/java/com/binge/tv/player/Servers.kt | mapped |
| shared_module:StreamRace | shared_module | app/src/main/java/com/binge/tv/player/StreamRace.kt | partial |
| shared_module:ExpectedRuntime | shared_module | app/src/main/java/com/binge/tv/player/StreamRace.kt | mapped |
| shared_module:SportsMemory | shared_module | app/src/main/java/com/binge/tv/player/StreamRace.kt | mapped |
| shared_module:Perf | shared_module | app/src/main/java/com/binge/tv/player/StreamRace.kt | mapped |
| shared_module:NativePlayback | shared_module | app/src/main/java/com/binge/tv/player/StreamRace.kt | mapped |
| shared_module:Engine | shared_module | app/src/main/java/com/binge/tv/player/WebEngine.kt | mapped |
| shared_module:HybridEngine | shared_module | app/src/main/java/com/binge/tv/player/HybridEngine.kt | partial |
| shared_module:AdBlock | shared_module | app/src/main/java/com/binge/tv/player/WebEngine.kt | partial |
| shared_module:WebEngine | shared_module | app/src/main/java/com/binge/tv/player/WebEngine.kt | manual_review |
| shared_module:Bridge | shared_module | app/src/main/java/com/binge/tv/player/Bridge.kt | partial |
| shared_module:NativeEngine | shared_module | app/src/main/java/com/binge/tv/player/NativeEngine.kt | manual_review |
| shared_module:AnimeMap | shared_module | app/src/main/java/com/binge/tv/data/AnimeMap.kt | mapped |
| shared_module:AnimeTrack | shared_module | app/src/main/java/com/binge/tv/data/AnimeMap.kt | mapped |
| shared_module:OriginalLanguage | shared_module | app/src/main/java/com/binge/tv/data/Extras.kt | mapped |
| shared_module:AccountProfile | shared_module | app/src/main/java/com/binge/tv/data/Models.kt | mapped |
| shared_module:TabChrome | shared_module | app/src/main/java/com/binge/tv/ui/App.kt | mapped |
| shared_module:Inbox | shared_module | app/src/main/java/com/binge/tv/data/Inbox.kt | mapped |
| shared_module:Rows | shared_module | app/src/main/java/com/binge/tv/data/Catalog.kt | mapped |
| shared_module:Personal | shared_module | app/src/main/java/com/binge/tv/data/Personal.kt | mapped |
| shared_module:Surprise | shared_module | app/src/main/java/com/binge/tv/data/Surprise.kt | mapped |
| shared_module:Reminders | shared_module | app/src/main/java/com/binge/tv/data/Library.kt | partial |
| shared_module:Announcements | shared_module | app/src/main/java/com/binge/tv/data/Ops.kt | mapped |
| shared_module:CrashReporter | shared_module | app/src/main/java/com/binge/tv/data/Ops.kt | partial |
| shared_module:Seasonal | shared_module | app/src/main/java/com/binge/tv/data/Seasonal.kt | mapped |
| shared_module:Collections | shared_module | app/src/main/java/com/binge/tv/data/Collections.kt | mapped |
| shared_module:SportsFeed | shared_module | app/src/main/java/com/binge/tv/data/Sports.kt | partial |
| shared_module:AskBinge | shared_module | app/src/main/java/com/binge/tv/data/Extras.kt | mapped |
| shared_module:RecentSearches | shared_module | app/src/main/java/com/binge/tv/data/Library.kt | mapped |
| shared_module:People | shared_module | app/src/main/java/com/binge/tv/data/People.kt | mapped |
| shared_module:OutsideRatings | shared_module | app/src/main/java/com/binge/tv/data/Extras.kt | mapped |
| shared_module:Franchises | shared_module | app/src/main/java/com/binge/tv/data/Extras.kt | mapped |
| shared_module:Heatmap | shared_module | app/src/main/java/com/binge/tv/ui/Heatmap.kt | mapped |
| shared_module:PlayerModel | shared_module | app/src/main/java/com/binge/tv/player/PlayerModel.kt | partial |
| shared_module:NowPlaying | shared_module | app/src/main/java/com/binge/tv/player/NowPlaying.kt | partial |
| shared_module:Binge | shared_module | app/src/main/java/com/binge/tv/data/Viewing.kt | mapped |
| shared_module:IntroSkips | shared_module | app/src/main/java/com/binge/tv/data/Viewing.kt | mapped |
| shared_module:EpisodeMarkerStore | shared_module | app/src/main/java/com/binge/tv/data/Markers.kt | mapped |
| shared_module:AniSkip | shared_module | app/src/main/java/com/binge/tv/data/Markers.kt | partial |
| shared_module:ExternalSubtitles | shared_module | app/src/main/java/com/binge/tv/data/Extras.kt | mapped |
| shared_module:TitleCaptions | shared_module | app/src/main/java/com/binge/tv/data/Prefs.kt | mapped |
| shared_module:MultiviewTile | shared_module | app/src/main/java/com/binge/tv/ui/Multiview.kt | partial |
| shared_module:MultiviewCapacity | shared_module | app/src/main/java/com/binge/tv/ui/Multiview.kt | mapped |

Step 1 scan notes (candidates only, no units yet):
- No Fragments, Services, BroadcastReceivers, Workers, ContentProviders, DI, JNI/NDK/AIDL or Retrofit interfaces found.
- `dependency:compose-bom` is `implementation(composeBom)` (`platform("androidx.compose:compose-bom:2026.09.00")`, app/build.gradle.kts:81-82); the verifier's list does not include it (analyzer gap row, answered "continue as is").
- API signal candidates for Step 7c: TMDB (`data/Tmdb.kt:87`), ESPN scoreboards (`data/Sports.kt:50`, `:318`), PPV (`data/Sports.kt:175`), TimStreams (`data/Sports.kt:255`, `:313`), StreamFree (`data/Sports.kt:373`), Supabase auth/rest and the site's catalog proxy (`data/Supabase.kt:73`, `:84`, `:154`), AniSkip (`data/Markers.kt:98`), AniList GraphQL (`data/Markers.kt:123`).
- No localized string directories (`res/values-*`): single-locale source.

## Integration Detection

Overviews checked (`list_documents` KB, vega_os, `port_tv_app_to_vega_*_overview`): media_controls, content_launcher, content_personalization, iap, quick_subscribe, live_tv, aps. Signals were run against `app/src/main/AndroidManifest.xml`, `build.gradle.kts`, `app/build.gradle.kts`, `app/libs/` (absent) and every `.kt` file.

### Detected: Media Controls
- **Overview**: `port_tv_app_to_vega_media_controls_overview.md`
- **Signals found**: `import android.media.session.MediaSession` + `PlaybackState` in `app/src/main/java/com/binge/tv/player/NowPlaying.kt:4-5` (explicit MediaSession, Pattern B). The session sets `MediaMetadata` (title, display subtitle, art URI, duration when not live) at `NowPlaying.kt:24-29`, actions PLAY/PAUSE/PLAY_PAUSE/STOP, plus SEEK_TO/FAST_FORWARD/REWIND when not live and SKIP_TO_NEXT when a next episode exists (`NowPlaying.kt:39-43`), and callbacks onPlay/onPause/onStop/onSeekTo/onFastForward (+10s)/onRewind (-10s)/onSkipToNext (`NowPlaying.kt:56-62`).
- **Not found**: `requestAudioFocus`/`AudioManager` (no audio-focus code), `com.amazon.permission.media.session.voicecommandcontrol`, `com.amazon.voice.supports_background_media_session`.
- **Sub-topic files to load when the player is analyzed (Step 5)**: `port_tv_app_to_vega_media_controls_provider_setup.md` (always), `port_tv_app_to_vega_media_controls_testing.md` (always), `port_tv_app_to_vega_media_controls_w3c_media_bridge.md` (if the Vega player uses `@amazon-devices/react-native-w3cmedia`). Not needed: voice_commands, audio_focus, client_discovery.
- **Vega setup requirements**: packages `@amazon-devices/kepler-media-controls` (`~1.0.17`) and `@amazon-devices/kepler-media-types` (`~1.0.0`); manifest: append `com.amazon.category.kepler.media` to the interactive component's `categories`, add `[[extras]]` `key = "interface.provider"` with `interface_name = "com.amazon.kepler.media.IMediaPlaybackServer"`, `command_options` and `features` matching the FOS actions above (exact values settled in Step 10 from `port_tv_app_to_vega_media_controls_provider_setup.md`); imports `IMediaControlHandlerAsync`, `MediaControlServerComponentAsync`, `MediaSessionState`, `PlaybackStatus` from `@amazon-devices/kepler-media-controls`, `MediaId` from `@amazon-devices/kepler-media-types`, `useComponentInstance` from `@amazon-devices/react-native-kepler`. Either the full `IMediaControlHandlerAsync` handler or W3C Media's `player.setMediaControlFocus()`, never both.
- **Manual steps**: verify `interface_name`, `command_options` and `features` character for character against the Vega media-controls attributes page; verify `IMediaMetadata` field names and the `handleSeek` parameter type; test remote and Alexa transport commands on a device.
- **Inter-integration prerequisites**: none.

### Not detected
- **Content Launcher** (`port_tv_app_to_vega_content_launcher_overview.md`): no Comrade capability broadcasts, PLAY/SIGNIN intents, PARTNER_ID, VSK directives or content deep-link intent filters (the only intent filter is MAIN + LEANBACK_LAUNCHER + LAUNCHER, `AndroidManifest.xml:28-34`).
- **Content Personalization** (`port_tv_app_to_vega_content_personalization_overview.md`): no `com.amazon.tv.developer.sdk.content`, Amazon*Receiver or data-integration service.
- **IAP** (`port_tv_app_to_vega_iap_overview.md`): no `com.amazon.device.iap`, `PurchasingService` or appstore SDK.
- **Quick Subscribe** (`port_tv_app_to_vega_quick_subscribe_overview.md`): no `quicksignup` feature or user-profile-access calls.
- **Live TV** (`port_tv_app_to_vega_live_tv_overview.md`): no TvInputService, TvContract, PreviewPrograms, tvprovider or JobScheduler/WorkManager.
- **APS** (`port_tv_app_to_vega_aps_overview.md`): no `com.amazon.device.ads`, `DTBAd*` or `AdRegistration`. The one hit, `"amazon-adsystem.com"` at `app/src/main/java/com/binge/tv/player/WebEngine.kt:125`, is an entry in the player's ad-host block list, not an ad integration.

### Inter-integration dependencies
None missing: Media Controls has no prerequisite integration.

`{detected_integrations}` = [media_controls]

## Framework Classification

**Framework**: Compose TV. Gradle: `androidx.tv:tv-material:1.1.0`, `androidx.compose.ui:ui`, `androidx.compose.foundation:foundation`, `androidx.compose.material:material-icons-extended` under the Compose BOM 2026.09.00 (`app/build.gradle.kts:81-90`). No Leanback, Material Components or AppCompat. The player also uses Media3 ExoPlayer (`media3-exoplayer`, `-hls`, `-dash`, `-ui`) inside an `AndroidView`. Metrics KBs for Step 5: `fos_native_compose_tv_layout_metrics.md` for every screen, plus `fos_native_media3_ui_layout_metrics.md` for PlayerScreen and MultiviewScreen if Step 5 finds media3-ui views there.

**Why 23 screens, not 1.** `PAGES.md` and the verifier list one screen, `MainActivity` (the only Activity; `setContent { BingeTheme { BingeApp() } }`, `MainActivity.kt:97-100`). The app has no Compose `NavHost` (the Step 1 NavHost grep is empty), but it routes with its own router, which is the same thing the plan's Definitions count as screens ("One Activity hosting a Compose NavHost with N routes = N screens"):
- **Phase gate** `BingeApp()` (`ui/App.kt:142-160`): `when (AppModel.phase)` → LOADING (inline wordmark), SIGNED_OUT → `SignInScreen()`, CHOOSING_PROFILE → `ProfilePicker()`, READY → `Shell()`. `ProfilePicker` returns `PinEntryScreen(it)` instead when `AppModel.pinProfile` is set (`ui/App.kt:439`).
- **Tabs** in `Shell()` (`ui/App.kt:197-201`, `241-247`): home → `HomeScreen()`, movies → `BrowseScreen(MediaKind.MOVIE)`, series → `BrowseScreen(MediaKind.TV)`, collections → `CollectionsScreen()`, sports → `SportsScreen()` (not on kids profiles), search → `SearchScreen()`, me → `MeScreen()`.
- **Stack** `Nav.stack` of `sealed class Screen` (`ui/App.kt:81-113`) rendered by `ScreenFor` (`ui/App.kt:373-386`): Detail → `TitleScreen`, Player → `PlayerScreen`, Multiview → `MultiviewScreen`, History → `HistoryScreen`, Calendar → `CalendarScreen`, Settings → `SettingsScreen`, Wrapped → `WrappedScreen`, Library → `LibraryScreen`, Notifications → `NotificationsScreen`, Person → `PersonScreen`, Collection → `CollectionScreen`.
- **Overlay** `AmbientHost()` (`ui/Ambient.kt:69`), drawn over everything by `BingeApp` (`ui/App.kt:152`): the full-screen ambient (screensaver) view.

Every one of these composables appears in Step 1's `@Composable` grep, with the source file in the Inventory. `MainActivity` stays a screen unit (the verifier's id); its section covers the Activity and the `BingeApp` phase gate. `BrowseScreen` is one unit for two tabs (Movies, Series), since it is one composable taking a `MediaKind`. Small dialogs and sheets (`ActionSheet`, the game-alert banner) are components inside their host screens' sections, not screens.

| Screen (unit_id) | Source | Scaffold found | Screen type | Vega pattern |
|---|---|---|---|---|
| screen:MainActivity | `MainActivity.kt:35-111` + `ui/App.kt:142-160` | `Box` + `when (AppModel.phase)` | generic-screen (root navigator) | App root: theme provider + conditional render of the phase's screen, ambient overlay and banner on top |
| screen:SignInScreen | `ui/App.kt:392-433` | `Row`/`Column`, `TvTextField` ×2, `ActionButton` | generic-screen (form) | Centered form: `TextInput`s (virtual keyboard) + `Pressable` button |
| screen:ProfilePicker | `ui/App.kt:438-465` | `Column` + `Row` of `ProfileAvatar` | generic-screen | Horizontal row of focusable avatars |
| screen:PinEntryScreen | `ui/PinEntry.kt:66-134` | `Column`, `PinBox` row, `KeypadKey` grid | generic-screen (keypad) | PIN boxes + on-screen keypad of `Pressable`s |
| screen:Shell | `ui/App.kt:196-371` | `TabRow` (tv-material) + content `Box` + stack overlay | tabs | `TVFocusGuideView` top tab strip + `Pressable` tabs; content region swapped by tab; stacked pages drawn over it |
| screen:HomeScreen | `ui/Home.kt:97-242` | `LazyColumn` of `Hero` + `TitleRow`s | rows (with carousel hero) | Vertical `FlatList` of horizontal rows, hero spotlight first |
| screen:BrowseScreen | `ui/Home.kt:244-282` | `LazyColumn` of `Hero` + `TitleRow`s | rows (with carousel hero) | Same as Home |
| screen:CollectionsScreen | `ui/Collections.kt:52-94` | `LazyColumn` of `LazyRow`s | rows | Vertical `FlatList` of horizontal rows |
| screen:SportsScreen | `ui/Sports.kt:118-310` | `LazyColumn`, `Spotlight`, `LazyRow`s | rows (with carousel hero) | Vertical `FlatList` of rows, spotlight first |
| screen:SearchScreen | `ui/Search.kt:54-228` | `TvTextField` + `LazyVerticalGrid` | search-results | `TextInput` + `FlatList` grid |
| screen:MeScreen | `ui/Me.kt:98-147` | `LazyColumn` of `MeRow` | rows (menu list) | Vertical `FlatList` of menu rows |
| screen:TitleScreen | `ui/Title.kt:76-352` | backdrop `Art` + details + `LazyColumn`/`LazyRow` | details-hero | `ScrollView`: hero art, description, action buttons, related rows |
| screen:PlayerScreen | `ui/Player.kt:102-231` | `AndroidView` video surface + overlays | media-player | Full-screen video + controls overlay |
| screen:MultiviewScreen | `ui/Multiview.kt:300-473` | grid of `AndroidView` tiles | media-player (multi) | Several video surfaces in a grid + per-tile controls |
| screen:HistoryScreen | `ui/Me.kt:280-339` | `LazyVerticalGrid` | vertical-grid | `FlatList` with `numColumns` |
| screen:CalendarScreen | `ui/Me.kt:354-397` | `LazyColumn` of `LazyRow`s | rows | Vertical `FlatList` of rows |
| screen:SettingsScreen | `ui/Me.kt:409-444` | `LazyColumn` of `SettingRow` | settings | `FlatList` with toggle/selection items |
| screen:WrappedScreen | `ui/Wrapped.kt:93-160` | animated `TicketView` pages | carousel | Paged, auto-advancing ticket pages |
| screen:LibraryScreen | `ui/Me.kt:469-519` | `LazyVerticalGrid` | vertical-grid | `FlatList` with `numColumns` |
| screen:NotificationsScreen | `ui/Me.kt:183-249` | `LazyColumn` of `AlertRow` | rows (list) | Vertical `FlatList` |
| screen:PersonScreen | `ui/People.kt:74-115` | photo `Art` + bio + `TitleRow`s in `LazyColumn` | details-hero | `ScrollView`: portrait + bio + rows of work |
| screen:CollectionScreen | `ui/Collections.kt:119-160` | `LazyVerticalGrid` | vertical-grid | `FlatList` with `numColumns` |
| screen:AmbientHost | `ui/Ambient.kt:69-125` | `AmbientView` (rotating titles) | carousel | Full-screen overlay cycling backdrops |

Cross-check: `PAGES.md` lists no Activity, Fragment or Dialog beyond `MainActivity`. Its system-event handlers map to these screens: session-expired (`data/AppModel.kt`, `data/Supabase.kt`, `ui/App.kt`, `ui/Me.kt`) → the SIGNED_OUT phase / SignInScreen; parental-control (`ui/App.kt`, `ui/PinEntry.kt`) → PinEntryScreen; maintenance (`data/Seasonal.kt`) is checked in Step 4b.

## Screen: MainActivity (Activity)
- **unit_id**: screen:MainActivity
- **Purpose**: The app's only Activity. It hosts the whole Compose app and is the root navigator. Its `setContent` (MainActivity.kt:97-107) applies `BingeTheme` and renders `BingeApp` (`ui/App.kt:142-160`), the phase gate that picks one of a loading wordmark, sign-in, the profile picker or the tab shell. The ambient-mode overlay and a followed-team game-alert banner sit on top of every phase. It also keeps the screen awake while a video, Multiview or ambient mode shows (MainActivity.kt:101-106), gives Back-twice-within-1.2-s as an escape that always leaves a video (:113-130), pauses and saves the player when the app leaves the foreground (:132-141), and gives back preloads and memory when the system is short (:143-161).
- **Screen Type**: generic-screen (root navigator)
- **Vega Layout Pattern**: root component (`AppRegistry` entry) that renders the phase gate; the phases are their own screens (SignInScreen, ProfilePicker, Shell), and AmbientHost is an overlay above them
- **Layout**: Compose (inline), inside a code-built `FrameLayout` (MainActivity.kt:90-110); no XML layout
- **Navigation Params**: none. The phase gate passes no params: each target reads `AppModel` (phase, profile, session).
- **Components**: `FrameLayout` root (MainActivity.kt:90) holding `warmHost`, a near-invisible `FrameLayout` (alpha 0.01, `inert()`, MainActivity.kt:92-94) where `Warmup` preloads the next video's server pages, and a `ComposeView` (:95-109); Compose `Box` (App.kt:145); `Wordmark` text (App.kt:187-190); `GameAlertBanner` (App.kt:163-173), a `Column` of three `Text`s; `AmbientHost` (App.kt:152)
- **Android APIs**:
  - `ComponentActivity` + `ComposeView.setContent` (MainActivity.kt:75, :95-108) → the React Native root component. `rewrite`.
  - `Activity.onPause` / `onResume` → `PlayerLifecycle.current?.onAppPause()` / `onAppResume()` (:133-141) → `AppState` change to `inactive`/`background` and back to `active` (`port_tv_app_to_vega_native_app_lifecycle_mapping.md`). `rewrite`. Pause on `inactive` too (Voice Search overlay, per that KB file).
  - `Activity.onStop` → `Warmup.cancel()` (:143-146) → `AppState` `background`. `rewrite`.
  - `Activity.onDestroy` → cancel and drop the warm host (:158-161) → root unmount cleanup (`useEffect` cleanup). `rewrite`.
  - `dispatchKeyEvent` + `KEYCODE_BACK` (:117-130): every key calls `Ambient.touch()`; a second Back key-up within 1200 ms calls `PlayerLifecycle.exit` when a player is open → `GENERIC_DPAD_HANDLING`: `BackHandler` for Back (`port_tv_app_to_vega_native_behavior_patterns_mapping.md`); the any-key ambient reset needs a root `useTVEventHandler`. `rewrite`.
  - `WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON` added/cleared on `awake` (:102-106) → no KB mapping (KB grep for `FLAG_KEEP_SCREEN_ON|KEEP_SCREEN_ON|keepScreenOn` returned nothing). `manual_review` [TM candidate: keep the display awake while `awake` is true], confidence low.
  - `onTrimMemory(TRIM_MEMORY_RUNNING_LOW)` → `Warmup.cancel()` + `PlayerLifecycle.current?.trimMemory()` (:149-156) → no KB mapping (grep for `onTrimMemory|ComponentCallbacks2|onLowMemory` returned nothing). `manual_review`, confidence low.
  - `Looper.myQueue().addIdleHandler` (:84-89) warming the web engine (`WebView(this).destroy()`) and the player (`ExoPlayer.Builder(this).build().release()`) once the first screen is up → no KB mapping (grep for `IdleHandler|addIdleHandler` returned nothing). `manual_review`, confidence low. The third thing it does, prefetching the admin server switches (`ServerSwitches.disabledServers()`, :87), is plain logic: `rewrite` as a fetch after the first render.
  - `WebView.setWebContentsDebuggingEnabled(true)` in debug builds (:80) → developer-only. `manual_review` (not user-visible), confidence low.
  - `FrameLayout` warm host with preloaded WebViews (:90-94) → part of the playback race (the WebView bridge already listed under Manual work in NextSteps). `manual_review`, confidence low.
  - `DisplayMatch.activity` (:78), `DebugLaunch.read(intent)` (:79) → app-owned support classes, traced under `## Shared Logic`.
- **Data Models**: no remote fetch of its own. Reads `AppModel.phase` (enum `Phase { LOADING, SIGNED_OUT, CHOOSING_PROFILE, READY }`, App.kt:146-151), `AppModel.profile?.id`, `AppModel.isSignedIn` (App.kt:155-156); `TeamCenter.banner: GameAlert?` with `headline: String` and `detail: String` (App.kt:158, :169-170); `Prefs.version` and `PlaybackPrefs.largeText` (MainActivity.kt:99-100); `Ambient.showing`, `Nav.stack` (:102). The one network call started here is `ServerSwitches.disabledServers()` (MainActivity.kt:87): `GET {SUPABASE_URL}/rest/v1/server_config` (see `analysis/API.md`), no content shown.
- **Text Input**: none
- **Behavior Patterns**:
  - `GENERIC_DPAD_HANDLING` (P1): `dispatchKeyEvent` + `KEYCODE_BACK` (MainActivity.kt:117-130) → `BackHandler` registered at the root for the double-Back player escape; `useTVEventHandler` at the root for `Ambient.touch()` on every key. No global key interceptor beyond those two.
  - No other pattern from `fos_native_behavior_patterns.md` matches this file.
- **Sidebar Collapse Check**: n/a. MainActivity draws no sidebar or rail; the app's navigation is a top tab bar inside Shell.
- **Commented-Code Audit**: none. The comments in MainActivity.kt (:45-47, :55-56, :68-74, :81-83, :91, :98, :101, :113-115, :132, :148) and App.kt:153-154 explain live code.
- **Navigation Audit**:
  - → screen:SignInScreen — `AppModel.phase == SIGNED_OUT` — `ui/App.kt:148`
  - → screen:ProfilePicker — `AppModel.phase == CHOOSING_PROFILE` — `ui/App.kt:149`
  - → screen:Shell — `AppModel.phase == READY` — `ui/App.kt:150`
  - → screen:AmbientHost — composed above every phase; it shows itself when `Ambient.showing` — `ui/App.kt:152`
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme(largeText = PlaybackPrefs.largeText)` (`ui/Theme.kt:55-67`, applied at MainActivity.kt:100): tv-material3 `MaterialTheme` with `darkColorScheme(...)`. The window's XML theme is the framework `@android:style/Theme.Black.NoTitleBar.Fullscreen` (AndroidManifest.xml:19); the app defines no styles of its own (no `res/values*` styles).
  - **Parent chain**: n/a (Compose). The window theme is a framework theme with no app-defined level.
  - **Resolved attributes**:
    - `colorScheme.primary` → #FFFFFF; `onPrimary` → #000000 — `ui/Theme.kt:58`
    - `colorScheme.background` → #0B0D12 (`Palette.background`) — `ui/Theme.kt:24`, `:58`
    - `colorScheme.surface` → #12151D (`Palette.surface`) — `ui/Theme.kt:25`, `:58`
    - `colorScheme.onSurface` / `onBackground` → #FFFFFF — `ui/Theme.kt:59`
    - `colorScheme.secondary` → #F5C451 (`Palette.gold`) — `ui/Theme.kt:27`, `:59`
    - `LocalContentColor` → #FFFFFF — `ui/Theme.kt:63`
    - `LocalDensity.fontScale` → 1.3 when `PlaybackPrefs.largeText`, else 1.0 (density unchanged) — `ui/Theme.kt:62`
    - window background → `Theme.Black` black (framework default; not listed in the Compose TV metrics KB). It is never seen: the Compose root paints #0B0D12 over the whole window (App.kt:145).
    - title bar → none; fullscreen (`Theme.Black.NoTitleBar.Fullscreen`, AndroidManifest.xml:19)
    - brand/header color → n/a (this screen has no header region)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark), from Theme Resolution
  - **ActionBar/Toolbar**: absent (no title bar; fullscreen)
  - **Screen background color**: #0B0D12 (`Palette.background`, App.kt:145)
  - **Brand/header color**: n/a
  - **Layout structure & placement**: `FrameLayout` (match parent) → [1] `warmHost` `FrameLayout` (match parent, alpha 0.01, not focusable: `inert()`), [2] `ComposeView` (match parent), painted on top. Inside Compose: `Box` (fill screen, background #0B0D12) → [a] the phase's content, [b] `AmbientHost` (full-screen overlay, App.kt:152), [c] `GameAlertBanner` aligned top-end (App.kt:158), painted last.
  - **Per-element geometry**:
    - LOADING phase: `Box` fill screen, content centered (App.kt:147) → `Wordmark(40.sp)`: the text "binge.", 40sp, centered horizontally and vertically.
    - `GameAlertBanner` (App.kt:165-168): outer padding top 24dp and end 30dp from the screen's top-right corner; box width 360dp, height wraps; corner radius 12dp; inner padding 16dp horizontal, 12dp vertical; children stacked vertically with 4dp gaps.
  - **Cell/tile geometry**: n/a (no list or grid)
  - **Colors**: #0B0D12 screen background; `GameAlertBanner` background #12151D at 96% opacity, border 1dp #F5C451; text #FFFFFF; detail text #FFFFFF at 62% opacity (`Palette.muted`, Theme.kt:28); "Your team · in Sports" #F5C451
  - **Fonts**:
    - Wordmark (App.kt:188-189): `Type.hero` with overrides → 40sp, Bold, italic, system serif (`FontFamily.Serif`), line height 38sp (`Type.hero`, Theme.kt:44), #FFFFFF
    - Banner headline: `Type.callout` bold → 13sp, line height 18sp, Bold, default family (Theme.kt:49), max 2 lines
    - Banner detail: `Type.caption` → 11sp, line height 15sp (Theme.kt:50), max 2 lines, shown only when `detail` is not empty
    - Banner footer: `Type.caption` → 11sp, line height 15sp, #F5C451, text "Your team · in Sports"
  - **Button styles**: none
  - **Focus states**: none. Nothing on this screen takes focus; the banner is not focusable.
- **Asset Bindings**:

  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | (none) | The wordmark is text in the system serif font; the banner has no image | — | — |

  The launcher icon (`raster_asset:ic_launcher`) and banner (`raster_asset:banner`) belong to the manifest (Step 10), not to this screen.
- **Vega Screen**: `BingeApp` in `src/App.tsx` (root)
- **Data Inventory**:
  - LOADING: [1] item — Item 1: title="binge.", value="binge.", source="static text (App.kt:188)"
  - GameAlertBanner: [0 or 1] banner, shown while `TeamCenter.banner` is set — Item 1: headline="{alert.headline}", detail="{alert.detail}" (omitted when empty), footer="Your team · in Sports", source="TeamCenter (followed teams, checked every minute while a profile is open, App.kt:153-157)"
  - Verify: one `when` branch renders at a time (App.kt:146-151), so exactly one phase view shows.
- **Confidence**: medium
- **Vega Implementation Notes**:
  - `src/App.tsx` renders `BingeApp`: the theme tokens from `shared_module:BingeTheme`, then the phase gate switching on `AppModel.phase`, `AmbientHost` above it, and `GameAlertBanner` absolutely positioned at top 24 / right 30, width 360 (dp values, scaled per `fos_native_dp_scale_rule.md` in EXECUTE).
  - Call `AppModel.start()` once on mount (App.kt:144). Start `TeamCenter` when the phase is READY and someone is signed in; stop it otherwise; re-run when the phase or the profile id changes (App.kt:155-157).
  - Large text: Vega has no `LocalDensity` override, so carry `fontScale` (1.3 or 1.0) in the theme and multiply every text size by it.
  - Root `useTVEventHandler`: call `Ambient.touch()` on every key event (MainActivity.kt:118).
  - Double-Back escape: a root `BackHandler` that, when a player is open (`PlayerLifecycle.exit` set) and the previous Back was under 1200 ms ago, calls `exit()` and consumes the event; otherwise it records the time and lets the screen's own `BackHandler` act (MainActivity.kt:119-128).
  - `AppState`: on `inactive`/`background` call `PlayerLifecycle.current?.onAppPause()`, on `background` also `Warmup.cancel()`; on `active` call `onAppResume()` (MainActivity.kt:133-146).
  - After the first render, fetch `ServerSwitches.disabledServers()` (MainActivity.kt:87).
  - `manual_review`: keep the screen awake while a player, Multiview or ambient mode is showing; the low-memory trim; the idle-time web and player warm-up; the hidden warm host for preloads (part of the playback race).
  - Shared modules this screen calls: `AppModel`, `TeamCenter`, `Nav`, `PlayerLifecycle`, `Warmup`, `Ambient`, `ServerSwitches`, `Prefs`, `PlaybackPrefs`, `DisplayMatch`, `DebugLaunch`, `BingeTheme` (see `## Shared Logic`).

## Screen: SignInScreen (Composable)
- **unit_id**: screen:SignInScreen
- **Purpose**: Signs in to the binge. account with email and password, against the same Supabase project the website uses (`AppModel.signIn` → `Supabase.signIn`, AppModel.kt:61-64). It shows while `AppModel.phase == SIGNED_OUT` (App.kt:148). There is no sign-up here: the left column tells new people to create an account on the website first (App.kt:412). When the build has no Supabase/TMDB keys, the screen opens with an error saying so (App.kt:396).
- **Screen Type**: generic-screen (form)
- **Vega Layout Pattern**: generic-screen: a full-screen row with a text column on the left and a form card on the right; the form is two `TextInput`s (virtual keyboard) and one `Pressable` button
- **Layout**: Compose (inline), `ui/App.kt:391-432`; no XML layout
- **Navigation Params**: none. The phase gate in screen:MainActivity renders it with no arguments (App.kt:148).
- **Components**:
  - `Row` (fill screen) holding two `Column`s (App.kt:408-430)
  - `Wordmark(48.sp)` (App.kt:410; the composable is App.kt:187-190), two `Text`s (:411-412)
  - the form card `Column` (:414): a `Text` title (:415), two `TvTextField`s (:416-421; the composable is ui/Components.kt:237-332), an error `Row` with an `Icon` and a `Text` (:422-427), an `ActionButton` (:428; the composable is ui/Components.kt:196-218)
  - `TvTextField` and `ActionButton` are UI composables shared by other screens. They are read with this screen (Step 5 item 1: "read the composable and any composables it calls that render UI") and described in full here, at their first use; later screens refer back to this section.
- **Android APIs**:
  - `FocusRequester` + `requestFocus()`: focus starts on the email field (App.kt:398, :431, wrapped in `runCatching`), and the keyboard's Next on the email field moves focus to the password field (:399, :418) → `PROGRAMMATIC_FOCUS` (P1): `FocusManager.focus(tag)` (`fos_native_behavior_patterns.md`). `rewrite`.
  - `KeyboardOptions(keyboardType = KeyboardType.Email, imeAction = ImeAction.Next)` and `(KeyboardType.Password, ImeAction.Done)` (App.kt:417, :420) and `PasswordVisualTransformation()` (:421) → React Native `TextInput` props `keyboardType="email-address"`, `returnKeyType`, `secureTextEntry`. The Vega KB documents `TextInput` with `onSubmitEditing` and the keyboard service, but not these three props (KB grep for `keyboardType|returnKeyType|secureTextEntry` found only `vega_virtual_keyboard.md`, which uses none of them). `rewrite`, confidence medium: check each on the Virtual Device.
  - `KeyboardActions(onNext = …)` / `(onDone = { submit() })` (App.kt:418, :421) → `TextInput` `onSubmitEditing` (`vega_virtual_keyboard.md`). `rewrite`.
  - `rememberCoroutineScope()` + `launch` around `AppModel.signIn` (App.kt:397, :403-406) → an `async` handler with `try/catch/finally`. `rewrite`.
  - `Icon(Icons.Rounded.ErrorOutline)` (App.kt:424, import App.kt:30; library `androidx.compose.material:material-icons-extended`, build.gradle.kts:85) → a JSX icon component drawn with `react-native-svg` (`port_tv_app_to_vega_native_dependency_mapping.md`: material-icons-extended → "custom JSX icon components (via foundation IMAGE_MAP / react-native-svg)"). See Asset Bindings.
  - In `TvTextField` (ui/Components.kt):
    - `LocalSoftwareKeyboardController.show()` / `hide()` (:263, :273) → on Vega the keyboard appears when a `TextInput` gets focus, and `Keyboard.dismiss()` closes it (`vega_virtual_keyboard.md`). `rewrite`.
    - `ViewCompat.getRootWindowInsets(view).isVisible(WindowInsetsCompat.Type.ime())`, polled every 150 ms while typing (:274-280) → `Keyboard.addListener('keyboardDidHide', …)` / `Keyboard.isVisible()` (`vega_virtual_keyboard.md`). `rewrite`.
    - `BackHandler(enabled = typing)` (:282) and `onPreviewKeyEvent` consuming `KEYCODE_BACK` while typing (:302-305) → `GENERIC_DPAD_HANDLING` (P1): `BackHandler` (`fos_native_behavior_patterns.md`). `rewrite`.
    - `onPreviewKeyEvent` with `KEYCODE_DPAD_UP` / `KEYCODE_DPAD_DOWN` → `focusManager.moveFocus(Up/Down)` (:306-310) → `DPAD_KEY_OVERRIDE` (P1): `useTVEventHandler`. `rewrite`.
    - `onPreviewKeyEvent` with `KEYCODE_DPAD_CENTER` / `KEYCODE_ENTER` key-up → start typing (:311-314) → `GENERIC_DPAD_HANDLING` (P1): the field's `Pressable` `onPress`. `rewrite`.
    - `onFocusChanged` (:291-296) → `COMPOSE_FOCUS_MANAGEMENT` (P1): `onFocus` / `onBlur` props. `rewrite`.
    - `BasicTextField(singleLine, readOnly = !typing, cursorBrush, decorationBox)` (:285-331) → `TextInput` inside a styled `View`. `rewrite`.
    - `android.util.Log.i` in debug builds (:260, :278, :292, :301) → developer logging only: `console.log` under `__DEV__`, or drop. `rewrite`.
  - In `ActionButton` (ui/Components.kt):
    - tv-material3 `Button` with `ButtonDefaults.shape/scale/colors` and `contentPadding` (:200-211) → a `Pressable` with focus styles (`androidx.tv:tv-material` → drop, replaced by custom JSX: `port_tv_app_to_vega_native_dependency_mapping.md`). `rewrite`.
    - `Modifier.rememberFocus()` (:201) → `FocusMemory` in shared_module:Nav.
    - `Performance.focusScale(1.06f)` (:203) → shared_module:Performance.
- **Data Models**:
  - Sign-in request (`analysis/AUTH.md`, from data/Supabase.kt:66-67, :81-87): `POST {SUPABASE_URL}/auth/v1/token?grant_type=password`, header `apikey: {SUPABASE_KEY}`, JSON body `{ "email": email.trim(), "password": password }` (the trim is AppModel.kt:62).
  - Response: `access_token`, `refresh_token`, `expires_in`, `user.id`, `user.email`, kept as the `AuthSession` in `SharedPreferences` file `binge.auth`, key `session` (persistence unit Supabase, Step 7).
  - Error text shown in the error row is the thrown message (App.kt:404). From `analysis/AUTH.md` (data/Supabase.kt:178-187):
    - `invalid_credentials` / `invalid_grant` → "That email and password don't match a binge. account."
    - `email_not_confirmed` → "Confirm your email first. Check your inbox for the link from binge."
    - otherwise the response's `msg` / `message` / `error_description`;
    - otherwise "binge. is having trouble right now. Try again in a moment." (status 500 and up) or "Something went wrong ({status})."
  - Screen state (App.kt:393-396): `email: String`, `password: String`, `busy: Boolean`, `error: String?` (starts as the missing-settings message when `Config.isConfigured` is false).
  - No trivial data classes traced from this screen.
- **Text Input**:
  - Two fields: Email (`keyboardType` email, return key Next) and Password (masked, return key Done). Both single-line (Components.kt:286).
  - Vega: the system virtual keyboard. The manifest needs `[[wants.service]] id = "com.amazon.inputmethod.service"`; the keyboard appears when a `TextInput` gets focus; `Keyboard.dismiss()`, `Keyboard.isVisible()`, and `keyboardDidShow` / `keyboardDidHide` listeners are available (`vega_virtual_keyboard.md`).
  - **FOS behaviour to keep** (`TvTextField`, ui/Components.kt:237-332): focusing a field does not open the keyboard ("focusing it doesn't pop the keyboard over the page; OK opens it", :237-238). The field is read-only until OK/Enter is released on it (:313). Typing ends when the keyboard closes (seen through the insets poll, :279), on Back (:282, :302-305), when focus leaves the field (:296), or on the keyboard's own action key (:283-284, unless the caller passed its own actions). Ending hides the keyboard (:263). ▲/▼ always move between controls, even while typing (:306-310).
  - Because Vega opens the keyboard on `TextInput` focus (`vega_virtual_keyboard.md`), the field is a focusable `Pressable` drawn as the field; OK on it mounts or focuses the `TextInput` (opening the keyboard), and `keyboardDidHide`, Back or blur ends typing and returns focus to the `Pressable`.
  - The FOS code notes that Fire TV's keyboard has no Enter key and eats the first Back to close itself (:266-269). The Vega KB says nothing about the Vega keyboard's Back; check it on the Virtual Device.
- **Behavior Patterns**:
  - `PROGRAMMATIC_FOCUS` (P1): `FocusRequester.requestFocus()` on launch (App.kt:431) and on the email field's Next (:418) → `FocusManager.focus(tag)`.
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): `FocusRequester` (App.kt:398-399) + `onFocusChanged` (Components.kt:291) + focusable controls → `onFocus` / `onBlur` props and `FocusManager`.
  - `GENERIC_DPAD_HANDLING` (P1): OK/Enter starts typing (Components.kt:311-314); Back ends typing (:282, :302-305) → `Pressable` `onPress` + `BackHandler`.
  - `DPAD_KEY_OVERRIDE` (P1): ▲/▼ forced to move focus out of a field (Components.kt:306-310) → `useTVEventHandler`.
  - No other pattern from `fos_native_behavior_patterns.md` matches this screen.
- **Sidebar Collapse Check**: n/a. The screen has no sidebar or rail; it shows before the tab shell exists.
- **Commented-Code Audit**: none. App.kt:391-432 has no comments. The comments in the composables it uses (ui/Components.kt:196, :205-206, :237-238, :249-250, :254, :266-269, :294-295, :298, :300) explain live code.
- **Navigation Audit**: no outgoing navigation. This composable makes no navigation call. A successful `AppModel.signIn` calls `loadProfiles()` (AppModel.kt:63), which sets `AppModel.phase` to `CHOOSING_PROFILE` (:88, :93) or `READY` (:133); the phase gate in screen:MainActivity then shows ProfilePicker or Shell (App.kt:149-150; those edges are recorded under screen:MainActivity).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied once for the whole app in screen:MainActivity (MainActivity.kt:100). This screen sets no theme of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (`Palette.background`, painted by the root `Box`, App.kt:145)
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): the default colour of the "Sign in" title (App.kt:415 sets none)
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.surface` #12151D, `Palette.muted` #FFFFFF at 62%, `Palette.error` #FFB4A8 (Theme.kt:25, :28, :30)
    - window background, title bar, brand/header colour → as screen:MainActivity (no header on this screen)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark), from Theme Resolution
  - **ActionBar/Toolbar**: absent
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: `Row` filling the screen, 60dp padding left and right, children centered vertically, 60dp between them (App.kt:408) → [1] text `Column`, takes the remaining width (`weight(1f)`), children 14dp apart (:409): Wordmark, tagline, account note; [2] form card `Column`, 360dp wide, height wraps, children 14dp apart (:414): title, Email field, Password field, error row (only while `error` is set), Sign in button.
  - **Per-element geometry**:
    - Form card (App.kt:414): width 360dp; background #12151D; corner radius 18dp; padding 28dp on all sides.
    - `TvTextField` (Components.kt:290, :317-329): full card width; corner radius 10dp; padding 14dp left/right, 11dp top/bottom; content centered vertically; no leading icon on this screen (`leading` unset).
    - Error row (App.kt:423-426): icon 16×16dp, then 6dp, then the message; centered vertically.
    - `ActionButton` (App.kt:428, Components.kt:200-217): full card width (`fillMaxWidth`); corner radius 8dp (:202); padding 18dp left/right, 9dp top/bottom (:211); label centered (`centered = true` puts a weighted spacer on each side, :213, :216); no icon here. Height: the tv-material Button's 40dp (`fos_native_compose_tv_layout_metrics.md`, Compose TV Button `height` 40dp); the app sets no height.
  - **Cell/tile geometry**: n/a (no list or grid)
  - **Colors**:
    - screen #0B0D12; card #12151D
    - tagline and account note #FFFFFF at 62% (`Palette.muted`)
    - title "Sign in" #FFFFFF
    - field background #FFFFFF at 7% unfocused, 16% focused; focused border 2dp #FFFFFF (Components.kt:319-320)
    - field text #FFFFFF; placeholder #FFFFFF at 62%; cursor #FFFFFF while typing, transparent otherwise (Components.kt:287-288, :326)
    - error icon tint and error text #FFB4A8 (App.kt:424-425)
    - button: unfocused background #FFFFFF at 24% (primary), text #FFFFFF; focused background #FFFFFF, text #000000 (Components.kt:207-209)
  - **Fonts**:
    - Wordmark (App.kt:187-190, size 48sp at :410): `Type.hero` with overrides → 48sp, Bold, italic, system serif (`FontFamily.Serif`), line height 38sp (kept from `Type.hero`, Theme.kt:44), #FFFFFF, text "binge."
    - Tagline (App.kt:411): `Type.headline` with Normal weight → 16sp, Normal, default line height (Theme.kt:47 sets none)
    - Account note (App.kt:412): `Type.callout` → 13sp, line height 18sp (Theme.kt:49)
    - Title (App.kt:415): `Type.page` with 22sp → 22sp, ExtraBold, line height 32sp (Theme.kt:45)
    - Field text and placeholder (Components.kt:287, :326): `Type.headline` with Normal weight → 16sp, Normal
    - Error message (App.kt:425): `Type.callout` → 13sp, line height 18sp
    - Button label (Components.kt:215): `Type.headline` with 14sp → 14sp, SemiBold, one line, ends in "…" when too long
  - **Button styles**: `ActionButton` primary, centered, full width: shape radius 8dp, padding 18/9dp, unfocused #FFFFFF 24% fill with white text, focused solid white with black text, focused scale 1.06 (1.045 with "Lighter effects": `Performance.focusScale`, data/Performance.kt:26). Enabled only when the email has non-blank text, the password is not empty and no sign-in is running (App.kt:428). The disabled colours are tv-material 1.1.0's `ButtonDefaults.colors` defaults, which the app does not override and the metrics KB does not list: `manual_review`, read them from the library in EXECUTE instead of guessing.
  - **Focus states**:
    - `TvTextField`: background goes from 7% to 16% white and a 2dp white border appears (Components.kt:319-320); while typing, a white cursor shows (:288).
    - `ActionButton`: solid white with black text and scale 1.06 (1.045 light) (Components.kt:203, :209).
    - Focus order: Email → Password → (error row is not focusable) → Sign in; ▲/▼ move between them (Components.kt:306-310). Focus starts on Email (App.kt:431).
- **Asset Bindings**:

  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Error row icon (App.kt:424) | `Icons.Rounded.ErrorOutline` (Compose Material Icons, `material-icons-extended`, build.gradle.kts:85) | `framework_resident`: a library vector, not in the app's `res/`. Transcribe the real `Rounded.ErrorOutline` path from the material-icons-extended version the compose BOM 2026.09.00 resolves (build.gradle.kts:81); do not draw a substitute | SVG icon component (`react-native-svg`), 16×16, tint #FFB4A8 |

  The wordmark is text in the system serif font; the screen has no raster images.
- **Vega Screen**: `SignInScreen` in `src/screens/SignInScreen.tsx`
- **Data Inventory**:
  - Text column: [3] items — Item 1: wordmark "binge." (App.kt:188); Item 2: "Movies, series and live sports, picked for you." (App.kt:411); Item 3: "New here? Create an account at {siteHost} on your phone or computer, then sign in here." (App.kt:412), where `siteHost` is the site URL's host (data/Net.kt:26-27), from the build setting `binge.url` / `BINGE_URL`, default `https://binge-26.vercel.app` (app/build.gradle.kts:24, :39), so "binge-26.vercel.app" by default.
  - Form card: Item 1: title "Sign in" (App.kt:415); Item 2: field with placeholder "Email" (:416); Item 3: field with placeholder "Password", masked (:419-421); Item 4: error row, shown while `error` is set, text = the error (:422-426): the missing-settings message "This build is missing its settings. Build it from the repo with .env present." (:396) or a sign-in error from Data Models; Item 5: button "Sign in", "Signing in…" while busy (:428).
  - Verify: the card shows 4 children without an error and 5 with one.
- **Confidence**: medium
- **Vega Implementation Notes**:
  - `submit()` (App.kt:400-407): do nothing if the email is blank, the password is empty or a sign-in is running; else set `busy`, clear `error`, `await AppModel.signIn(email, password)`; on a thrown error show its message; always clear `busy`.
  - The email field's submit (Next) moves focus to the password field (App.kt:418); the password field's submit (Done) calls `submit()` (:421).
  - On mount, focus the email field's `Pressable` (not its `TextInput`, which would open the keyboard: `vega_virtual_keyboard.md`) with `FocusManager.focus` (App.kt:431).
  - Build `TvTextField` and `ActionButton` once as shared UI components (other screens use them too), with the geometry, colours, focus states and typing rules above.
  - Initial `error`: the missing-settings message when `Config.isConfigured` is false (data/Net.kt:28: Supabase URL starts with "http", Supabase key and TMDB key not empty).
  - Large text multiplies every font size here by the theme's `fontScale` (see screen:MainActivity).
  - `manual_review`: the disabled button colours (tv-material defaults, not in the KB); whether the Vega keyboard eats the first Back, as the Fire TV keyboard does (Components.kt:266-269).
  - Check on the Virtual Device: `keyboardType="email-address"`, `secureTextEntry` and `returnKeyType` (not in the Vega KB).
  - Shared modules this screen calls: `AppModel` (`signIn`), `Net` (`Config.isConfigured`, `Config.siteHost`), `Performance` (`focusScale`), `Nav` (`FocusMemory` through `rememberFocus`), `BingeTheme` (see `## Shared Logic`). No new support class is reached: 7b found nothing outside the visited set.

## Screen: ProfilePicker (Composable)
- **unit_id**: screen:ProfilePicker
- **Purpose**: "Who's watching?": picks one of the account's profiles (the website's `account_profiles`). It shows while `AppModel.phase == CHOOSING_PROFILE` (App.kt:149): after sign-in when the account has more than one profile or any profile has a PIN (AppModel.kt:74-75, :88), when the profile list failed to load (:92-93), and when someone switches profile from the app (`switchProfile`, :137-143). Picking a locked profile asks for its PIN first; the PIN pad replaces this screen while `AppModel.pinProfile` is set (App.kt:439). It also offers Sign out.
- **Screen Type**: generic-screen (picker)
- **Vega Layout Pattern**: generic-screen: a centred column with a heading, one horizontal row of focusable profile tiles (or a retry view), an optional notice line and a pill button
- **Layout**: Compose (inline), `ui/App.kt:436-464`, with `ProfileAvatar` (App.kt:466-480); no XML layout
- **Navigation Params**: none. The phase gate renders it with no arguments (App.kt:149); it reads `AppModel`.
- **Components**:
  - `Column` (fill screen, centred) (App.kt:442)
  - `Text` heading "Who's watching?" (:443), `Spacer` 34dp (:444)
  - either `ProblemView` (:446; the composable is ui/Components.kt:156-163: an `Icon`, a `Text` and a `Pill`) or a `Row` of tv-material3 clickable `Surface`s, one per profile, each holding a `ProfileAvatar` (:447-458)
  - `ProfileAvatar` (App.kt:466-480): a `Column` with a coloured `Box` (initial `Text` + coil `AsyncImage`) and a `Row` (name `Text`, lock `Icon`, `Badge`)
  - `Badge` (ui/Components.kt:76-80)
  - optional `Text` notice (:459), `Spacer` 30dp (:460), `Pill` "Sign out" (:461; the composable is ui/Components.kt:165-194)
  - `Pill`, `Badge`, `ProblemView` and `ProfileAvatar` are UI composables shared with other screens, read with this screen (Step 5 item 1) and described in full here at their first use. `ActionButton` / `TvTextField` are described under screen:SignInScreen.
- **Android APIs**:
  - `FocusRequester` + `requestFocus()` on the tile of the last-used profile, re-run whenever the number of profiles changes (App.kt:441, :448, :452, :463; `runCatching`, since no tile carries it while the retry view shows) → `PROGRAMMATIC_FOCUS` (P1): `FocusManager.focus(tag)` (`fos_native_behavior_patterns.md`). `rewrite`.
  - tv-material3 `Surface(onClick, shape, colors, scale)` with `ClickableSurfaceDefaults` (App.kt:450-456) → a `Pressable` with focus styles (`androidx.tv:tv-material` → drop, custom JSX: `port_tv_app_to_vega_native_dependency_mapping.md`). `rewrite`.
  - `rememberCoroutineScope()` + `launch` for `pick`, `loadProfiles`, `signOut` (App.kt:440, :446, :451, :461) → `async` handlers. `rewrite`.
  - coil `AsyncImage(model = url, contentScale = Crop)` (App.kt:472; `io.coil-kt:coil-compose:2.7.0`, build.gradle.kts:90) → React Native `<Image source={{ uri }} resizeMode="cover">` (`port_tv_app_to_vega_native_dependency_mapping.md`: coil-compose → "RN built-in `<Image source={{uri}}>`"). `rewrite`.
  - `Icon(Icons.Rounded.Lock)` (App.kt:476, import :19) and, in `ProblemView`, `Icon(Icons.Rounded.WifiOff)` (Components.kt:159, import :4) → JSX icon components drawn with `react-native-svg` (material-icons-extended mapping, same KB file). See Asset Bindings.
  - In `Pill` (ui/Components.kt): tv-material3 `Button` with `onLongClick`, `ButtonDefaults.shape/scale/colors/border` and `contentPadding` (:178-189) → a `Pressable` (`onPress`, `onLongPress`) with focus styles. `rewrite`. `Modifier.rememberFocus()` (:179) → `FocusMemory` (shared_module:Nav); `Performance.focusScale(1.06f)` (:181) → shared_module:Performance.
- **Data Models**:
  - Profiles: `AppModel.profiles: List<AccountProfile>` (shared_module:AccountProfile), loaded by `AppModel.loadProfiles()`: `GET {SUPABASE_URL}/rest/v1/account_profiles?select=id,name,avatar_url,avatar_color,is_kids,is_default,audio_pref,subtitle_pref,settings&account_id=eq.{userId}&order=is_default.desc,created_at.asc`, Bearer (AppModel.kt:81-83; `analysis/API.md` account_profiles row). The default profile comes first, then the rest oldest first.
  - Locks: `AppModel.lockedProfileIds: Set<String>` from `ProfileLocks.lockedIds()` (RPC `list_profile_locks`; shared_module:ProfileLocks), read on load (AppModel.kt:84) and again on every pick (:102).
  - Last profile: `AppModel.lastProfileId`, the stored string under `lastProfile.{userId}` (AppModel.kt:47-48; `Prefs`, persistence unit, Step 7), written when a profile is chosen (:132).
  - Messages: `AppModel.profileLoadError: String?` (the load's error message, :92); `AppModel.lockCheckError: String?` = "Couldn't check whether {name} has a PIN. Try again." (:105).
  - No trivial data classes traced from this screen.
- **Text Input**: none
- **Behavior Patterns**:
  - `PROGRAMMATIC_FOCUS` (P1): `FocusRequester.requestFocus()` on the last-used profile's tile (App.kt:452, :463) → `FocusManager.focus(tag)`.
  - No other pattern from `fos_native_behavior_patterns.md` matches: the screen has no key handler, `onFocusChanged` or `focusable` of its own (only one `FocusRequester`, below the `COMPOSE_FOCUS_MANAGEMENT` threshold of two matches). Focus moves between tiles and the pill by default spatial navigation.
- **Sidebar Collapse Check**: n/a. No sidebar or rail.
- **Commented-Code Audit**: none. App.kt:434 ("MARK: Profiles") is a section label; the comments in the composables it uses (ui/Components.kt:165-166) and in `AppModel` (AppModel.kt:35-36, :74-75, :85, :97-98, :141) explain live code.
- **Navigation Audit**:
  - → screen:PinEntryScreen — `AppModel.pinProfile != null` (set by `AppModel.pick` for a locked profile, AppModel.kt:108) — `ui/App.kt:439`
  - Picking an unlocked profile calls `choose` (AppModel.kt:108, :129-135), which sets `phase = READY` (:133); Sign out sets `phase = SIGNED_OUT` (:71). The phase gate in screen:MainActivity then shows Shell or SignInScreen (App.kt:150, :148; edges recorded there).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (root `Box`, App.kt:145)
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): the colour of the heading (App.kt:443) and the profile names (:475), which set none
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.gold` #F5C451, `Palette.muted` #FFFFFF at 62% (Theme.kt:27-28)
    - window background, title bar, brand/header colour → as screen:MainActivity
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: `Column` filling the screen, children centred horizontally, the group centred vertically (App.kt:442) → [1] heading; [2] 34dp gap; [3] the profile row (tiles 28dp apart, App.kt:447) or `ProblemView`; [4] the lock-check notice, 14dp above it, only while set (:459); [5] 30dp gap; [6] "Sign out" pill.
  - **Per-element geometry**:
    - Profile tile (`Surface`, App.kt:450-456): corner radius 16dp; no fill in either state; wraps `ProfileAvatar` at size 110dp.
    - `ProfileAvatar(size = 110dp)` (App.kt:469-478): `Column`, 6dp padding on all sides, children centred, 8dp apart → picture `Box` 110×110dp, corner radius 16% of the size (17.6dp), contents centred → name row (children centred vertically, 6dp apart): name, lock icon 14×14dp (only when locked), `Badge` (only when the level has a label).
    - `Badge` (Components.kt:78-79): pill (`CircleShape`), padding 6dp left/right, 2dp top/bottom.
    - `ProblemView` (Components.kt:158-162): full width, 40dp padding top and bottom, children centred, 14dp apart → icon 34×34dp, message 460dp wide (centred text), "Try again" pill.
    - `Pill` (Components.kt:178-192): pill shape (`CircleShape`); padding 18dp left/right, 8dp top/bottom; optional icon 16dp + 6dp (none here). Height: the tv-material Button's 40dp (`fos_native_compose_tv_layout_metrics.md`, Compose TV Button `height` 40dp); the app sets none.
  - **Cell/tile geometry**: profile tiles in one row, 28dp apart (App.kt:447); each tile is as wide as the wider of its picture (110dp) and its name row, plus 6dp padding each side, so at least 122dp; no wrapping or scrolling (a plain `Row`).
  - **Colors**:
    - screen #0B0D12; heading and names #FFFFFF
    - picture background: the profile's `avatar_color` (`#RRGGBB`, "#" optional; parsed as hex with alpha forced opaque), else #3B4A7A when missing or not hex (App.kt:468); the initial letter #FFFFFF (:471)
    - lock icon #FFFFFF at 62% (`Palette.muted`, :476)
    - `Badge`: background #F5C451, text #000000 (Components.kt:78-79)
    - notice text #FFFFFF at 62% (:459)
    - `ProblemView` icon #F5C451 (Components.kt:159); message #FFFFFF
    - `Pill` (Components.kt:183-188): unselected background #FFFFFF at 8%, text #FFFFFF; selected background #F5C451 at 18%, text #F5C451, border 1dp #F5C451 at 60%; focused background #FFFFFF, text #000000; disabled background #FFFFFF at 4%, text #FFFFFF at 35%
  - **Fonts**:
    - Heading (App.kt:443): `Type.hero` → 34sp, ExtraBold, line height 38sp (Theme.kt:44)
    - Initial letter (App.kt:471): `Type.hero` with size 42% of the picture → 46.2sp at 110dp, ExtraBold, line height 38sp
    - Name (App.kt:475): `Type.headline` → 16sp, SemiBold (Theme.kt:47)
    - `Badge` (Components.kt:78): `Type.caption` with ExtraBold and letter spacing 0.5sp → 11sp, line height 15sp, upper-cased
    - Notice (App.kt:459): `Type.callout` → 13sp, line height 18sp
    - `ProblemView` message (Components.kt:160): `Type.headline` → 16sp SemiBold, centred
    - `Pill` label (Components.kt:192): `Type.callout` → 13sp, line height 18sp, SemiBold (Bold when selected), one line
  - **Button styles**: `Pill` "Sign out" and "Try again": unselected, enabled, as in Colors; focused scale 1.06 (1.045 with "Lighter effects", `Performance.focusScale`, data/Performance.kt:26).
  - **Focus states**:
    - Profile tile: scale 1.1 on focus (1.075 with "Lighter effects") (App.kt:455); fill stays transparent (:454). The app sets no border or glow. The KB's Compose TV Surface section lists only scale 1.0 and radius 8dp, while its FocusDefaults section lists a 3dp `border`-token focus border and an 8dp glow (`fos_native_compose_tv_layout_metrics.md`); which of these tv-material 1.1.0's `ClickableSurfaceDefaults` draws is not settled by the KB: `manual_review`, read it from the library in EXECUTE.
    - `Pill`: solid white with black text, scale 1.06 (Components.kt:181, :185).
    - Initial focus: the tile of the last-used profile, else the first tile (App.kt:448, :463).
- **Asset Bindings**:

  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Profile picture (App.kt:472) | remote image at `avatar_url` (a site-relative path gets the site URL in front: shared_module:AccountProfile) | remote URL from the profile row, not an app asset | `<Image source={{ uri: avatarImageUrl }} resizeMode="cover">` over the coloured box |
  | Lock mark (App.kt:476) | `Icons.Rounded.Lock` (material-icons-extended, build.gradle.kts:85) | `framework_resident`: library vector, not in `res/`; transcribe the real `Rounded.Lock` path from the version compose BOM 2026.09.00 resolves (build.gradle.kts:81) | SVG icon component, 14×14, tint #FFFFFF 62%, accessibility label "Locked with a PIN" |
  | Retry view icon (Components.kt:159) | `Icons.Rounded.WifiOff` (material-icons-extended) | `framework_resident`, as above (`Rounded.WifiOff`) | SVG icon component, 34×34, tint #F5C451 |

- **Vega Screen**: `ProfilePicker` in `src/screens/ProfilePicker.tsx`
- **Data Inventory**:
  - Heading: [1] item — "Who's watching?" (App.kt:443)
  - Profile row: [N] tiles, N = the account's profiles from `account_profiles` (runtime data, not bundled), in the order default first, then oldest first (AppModel.kt:82) — each tile: picture = the `avatar_url` image when set, drawn over a box in `avatar_color` (else #3B4A7A) with the name's first character upper-cased; name = `name`; lock mark when the profile's id is in `lockedProfileIds`; badge = the level's label upper-cased ("TODDLER", "KIDS", "TEENS"; none for No restrictions) (`Maturity`, data/Models.kt:160-164).
  - Retry view (instead of the row, while `profileLoadError` is set): message = the load error's text; button "Try again" (Components.kt:161) → `AppModel.loadProfiles()` (App.kt:446).
  - Notice: [0 or 1] — "Couldn't check whether {name} has a PIN. Try again." (AppModel.kt:105)
  - Button: "Sign out" (App.kt:461) → `AppModel.signOut()`: `POST /auth/v1/logout`, the saved session removed (`analysis/AUTH.md`), saved Home rows cleared (`HomeSnapshot.clear()`), profile state reset, `phase = SIGNED_OUT` (AppModel.kt:66-72).
  - Verify: the row has one tile per profile returned; the retry view and the row never show together (App.kt:446-447).
- **Confidence**: medium
- **Vega Implementation Notes**:
  - When `AppModel.pinProfile` is set, render `PinEntryScreen` for it instead of this screen (App.kt:439).
  - Tile press → `AppModel.pick(profile)` (App.kt:451): it re-reads the locks; on failure it sets the notice and stays; a locked profile sets `pinProfile` (PIN pad); otherwise `choose` sets the profile, stores it as the last one, sets `phase = READY` and refreshes My List (AppModel.kt:99-109, :129-135).
  - Focus the last-used profile's tile on mount and whenever the profile count changes (App.kt:448, :463).
  - Build `Pill`, `Badge`, `ProblemView` and `ProfileAvatar` once as shared UI components (other screens use them), with the geometry, colours and focus states above. `ProfileAvatar` takes the picture size (110dp here) and scales the corner radius (16%) and the initial (42%) from it.
  - Large text multiplies every font size by the theme's `fontScale` (see screen:MainActivity).
  - `manual_review`: the tile's focus border/glow (not set by the app; tv-material defaults not settled by the KB).
  - Shared modules this screen calls: `AppModel` (`profiles`, `lastProfileId`, `lockedProfileIds`, `profileLoadError`, `lockCheckError`, `pinProfile`, `pick`, `loadProfiles`, `signOut`), `AccountProfile`, `Maturity` (`label`), `Performance` (`focusScale`), `Nav` (`FocusMemory` through `Pill`), `BingeTheme` (see `## Shared Logic`). 7b reached one new support class, `AccountProfile`, recorded under `## Shared Logic`; `ProfileLocks`, `HomeSnapshot`, `Prefs` and `Supabase` are reached through `AppModel` and already recorded.

## Screen: PinEntryScreen (Composable)
- **unit_id**: screen:PinEntryScreen
- **Purpose**: Unlocks a profile that has a PIN. "The same screen as the website's, with an on-screen keypad (and the remote's number keys, where it has them). The PIN is checked on the server as soon as the fourth digit is in; Back returns to the profiles" (PinEntry.kt:60-63). It replaces the profile picker while `AppModel.pinProfile` is set (App.kt:439), which `AppModel.pick` does for a locked profile (AppModel.kt:108).
- **Screen Type**: generic-screen (PIN pad)
- **Vega Layout Pattern**: generic-screen: a centred column over a vertical gradient: two lines of text, four PIN boxes, an error line, a 4×3 keypad of focusable keys and a pill button
- **Layout**: Compose (inline), `ui/PinEntry.kt:64-175` (`PinEntryScreen` :64-133, `PinBox` :135-152, `KeypadKey` :154-175); no XML layout
- **Navigation Params**: `profile: AccountProfile` (PinEntry.kt:66), passed from `AppModel.pinProfile` (App.kt:439). Only its `id` is used: the typed digits reset and the first key takes focus again when it changes (:68, :132). The profile's name is not shown.
- **Components**:
  - `Column` (fill screen, centred, gradient background, key handler) (PinEntry.kt:93-104)
  - `Text` × 2 (:105, :107), `Spacer`s (:106, :108, :116, :129)
  - `Row` of 4 `PinBox`es (:109-114): each a `Box` with an optional dot `Box` (:135-152)
  - error `Text` (:115)
  - keypad `Column` of 4 `Row`s (:117-128): 10 `KeypadKey`s (tv-material3 clickable `Surface` with a `Text` digit, or an `Icon` for delete, :154-175) and one empty `Spacer` key slot (:124)
  - `Pill` "Back to profiles" (:130; described under screen:ProfilePicker)
- **Android APIs**:
  - `BackHandler { AppModel.pinProfile = null }` (PinEntry.kt:91) → `GENERIC_DPAD_HANDLING` (P1): `BackHandler` (`fos_native_behavior_patterns.md`; `port_tv_app_to_vega_native_behavior_patterns_mapping.md`: "back is `BackHandler`"). `rewrite`.
  - `onPreviewKeyEvent` on key-down: the remote's or a keyboard's digit keys `Key.Zero`…`Key.Nine` and `Key.NumPad0`…`Key.NumPad9` type a digit (:53-58, :99); `Key.Backspace` / `Key.Delete` delete the last one (:100) → no KB mapping: Vega's remote-button reference lists no digit, Backspace or Delete keys (`vega_remote_control_buttons.md`), and no KB file names a `useTVEventHandler` event type for them. `manual_review`, confidence low: check on the Virtual Device whether such keys reach the app; the on-screen keypad covers the same input.
  - `FocusRequester` + `requestFocus()` on the "1" key when the screen opens and when the profile changes (:71, :120, :132; `runCatching`) → `PROGRAMMATIC_FOCUS` (P1): `FocusManager.focus(tag)`. `rewrite`.
  - `Brush.verticalGradient` for the screen background (:96) and each PIN box (:146) → the `experimental_backgroundImage` style on a `View` with a CSS `linear-gradient()`. This migration targets RN 0.83 (router, Scaffolding & Dependency Coherence Policy: "this migration targets RN `0.83`"), and `vega_supported_libraries_and_services.md` says "`@amazon-devices/react-linear-gradient` is available on RN 0.72 only … On RN 0.83, draw a linear gradient with the built-in `experimental_backgroundImage` style prop" (recipe: the RN 0.72 → 0.83 upgrade guide's "Component Migration: LinearGradient → experimental_backgroundImage"). `rewrite`.
  - `Modifier.semantics { contentDescription = "{n} of 4 digits entered" }` on the PIN row (:111) and `contentDescription = "Delete"` on the delete icon (:172) → `aria-label` (`vega_a11y_aria_labels_descriptions.md`: "Prefer ARIA-style props"; "`aria-label` — label a component directly"). `rewrite`.
  - tv-material3 `Surface(onClick, shape, colors, scale)` with `ClickableSurfaceDefaults` for each key (:158-168) → `Pressable` with focus styles (`androidx.tv:tv-material` → drop, custom JSX: `port_tv_app_to_vega_native_dependency_mapping.md`). `rewrite`.
  - `rememberCoroutineScope()` + `launch` around `AppModel.unlock` (:67, :80-87) → an `async` handler. `rewrite`.
  - `remember(profile.id) { mutableStateOf("") }` (:68) → `useState` reset when `profile.id` changes (`useEffect`, or key the screen by the profile id). `rewrite`.
  - `Icon(Icons.AutoMirrored.Rounded.Backspace)` (:172, import :18) → JSX icon component with `react-native-svg` (material-icons-extended mapping, `port_tv_app_to_vega_native_dependency_mapping.md`). See Asset Bindings.
- **Data Models**:
  - `ProfileLocks.PIN_LENGTH = 4` (shared_module:ProfileLocks, ProfileLocks.kt:10): the number of boxes and when the check runs (PinEntry.kt:74, :77, :111, :113).
  - `AppModel.unlock(pin)` (AppModel.kt:117-127) → `ProfileLocks.verify(profileId, pin)`: `POST {SUPABASE_URL}/rest/v1/rpc/verify_profile_pin` with `{ target_profile, entered_pin }`, Bearer; true only when the body is `true`. "Five wrong tries lock the profile for five minutes (the server then answers false)" (ProfileLocks.kt:32-35).
  - `AppModel.UnlockResult` (AppModel.kt:111-115), a trivial result type (no unit): `Unlocked`; `WrongPin`; `Failed(message: String)`, where the message is "Pick a profile first." (no profile waiting, :118), the error's own message, or "Signed out.", when the session had ended and the app signed out (`handle(e)`, :125), or "Couldn't check the PIN. Try again." (:125).
  - Screen state (PinEntry.kt:68-70): `digits: String` (0-4 characters), `checking: Boolean`, `error: String?`.
- **Text Input**: none. Digits come from the on-screen keypad (and the remote's number keys where they reach the app); no text field or system keyboard.
- **Behavior Patterns**:
  - `GENERIC_DPAD_HANDLING` (P1): `BackHandler` (PinEntry.kt:91) → `BackHandler`. OK on a key is the key's `onPress`.
  - `PROGRAMMATIC_FOCUS` (P1): `FocusRequester.requestFocus()` on the "1" key (:132) → `FocusManager.focus(tag)`.
  - No other pattern from `fos_native_behavior_patterns.md` matches: the key handler (:97-101) handles number and delete keys, not the D-pad (`DPAD_KEY_OVERRIDE` is `KEYCODE_DPAD_*`), and there is one `FocusRequester` with no `onFocusChanged` (below the `COMPOSE_FOCUS_MANAGEMENT` threshold).
- **Sidebar Collapse Check**: n/a. No sidebar or rail.
- **Commented-Code Audit**: none. The comments at PinEntry.kt:60-63 and :154 explain live code; the file has no commented-out code.
- **Navigation Audit**:
  - → screen:ProfilePicker — Back, or the "Back to profiles" pill, sets `AppModel.pinProfile = null`, and the picker renders again (App.kt:439) — `ui/PinEntry.kt:91`, `ui/PinEntry.kt:130`
  - A right PIN: `AppModel.unlock` clears `pinProfile` and calls `choose`, which sets `phase = READY` (AppModel.kt:121-122, :133); the phase gate in screen:MainActivity then shows Shell (App.kt:150; recorded there). If the check finds the session ended, `handle` sets `phase = SIGNED_OUT` (AppModel.kt:125, :158) and the gate shows SignInScreen (App.kt:148).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → its own gradient, #1A2030 at the top to #0B0D12 (`Palette.background`) at 60% of the height (PinEntry.kt:96), over the root's #0B0D12 (App.kt:145)
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): the colour of the heading (:107), which sets none
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.muted` #FFFFFF at 62%, `Palette.raised` #1A1F2B, `Palette.background` #0B0D12 (Theme.kt:24, :26, :28); the file's own `ErrorOrange` #E87C03 (PinEntry.kt:52)
    - window background, title bar, brand/header colour → as screen:MainActivity
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent
  - **Screen background color**: vertical gradient #1A2030 (top) → #0B0D12 at 60% of the height, #0B0D12 below that (PinEntry.kt:96)
  - **Brand/header color**: n/a
  - **Layout structure & placement**: `Column` filling the screen, children centred horizontally, the group centred vertically (PinEntry.kt:93-104) → [1] "Profile Lock is currently on."; [2] 8dp gap; [3] "Enter your pin to access this profile." (centred text); [4] 22dp gap; [5] PIN row, 4 boxes 12dp apart (:109-114); [6] error line, 10dp below the boxes, always one line tall (a single space when there is no error, :115); [7] 12dp gap; [8] keypad: 4 rows 8dp apart, keys 8dp apart in each row (:117-128): 1 2 3 / 4 5 6 / 7 8 9 / (empty slot) 0 delete; [9] 16dp gap; [10] "Back to profiles" pill.
  - **Per-element geometry**:
    - `PinBox` (:136-151): 52dp wide, 66dp tall; corner radius 8dp; contents centred; the dot when filled: 11×11dp circle.
    - `KeypadKey` (:157-174): 72dp wide, 40dp tall; corner radius 8dp; label or icon centred. The empty slot in the last row is the same 72×40dp (:124), so 0 sits under 8 and delete under 9.
    - Keypad: 3 × 72dp + 2 × 8dp = 232dp wide; 4 × 40dp + 3 × 8dp = 184dp tall.
    - `Pill`: as described under screen:ProfilePicker.
  - **Cell/tile geometry**: the keypad grid above (fixed 4×3, no scrolling)
  - **Colors**:
    - first line #FFFFFF at 62% (`Palette.muted`, :105); heading #FFFFFF
    - `PinBox` (:137-147): background vertical gradient #151A26 (top) → #0D1018 (bottom); border #FFFFFF 2dp on the box the next digit goes into (while not checking); else #E87C03 1dp while an error shows; else #FFFFFF at 32%, 1dp; dot #FFFFFF
    - error text #E87C03 (:115)
    - `KeypadKey` (:162-167): background #1A1F2B (`Palette.raised`), label/icon #FFFFFF; focused background #FFFFFF, label/icon #0B0D12
  - **Fonts**:
    - First line (:105): `Type.body` → 14sp, line height 20sp (Theme.kt:48)
    - Heading (:107): `Type.hero` → 34sp, ExtraBold, line height 38sp (Theme.kt:44), centred
    - Error line (:115): `Type.callout` → 13sp, line height 18sp (Theme.kt:49)
    - Key digit (:171): `Type.section` with 20sp → 20sp, SemiBold (Theme.kt:46 sets no line height)
    - `Pill` label: as screen:ProfilePicker
  - **Button styles**: `KeypadKey` (colours above, focused scale 1.08, or 1.06 with "Lighter effects": `Performance.focusScale`, :168). Delete key icon: `Icons.AutoMirrored.Rounded.Backspace` with no size set (:172), so tv-material3 `Icon`'s default size, which the KB does not list: read it from the library in EXECUTE. `Pill` "Back to profiles" as under screen:ProfilePicker.
  - **Focus states**:
    - `KeypadKey`: solid white with #0B0D12 content, scale 1.08 (1.06 light). The app sets no border or glow; as for the profile tiles (screen:ProfilePicker), whether tv-material 1.1.0's `ClickableSurfaceDefaults` adds one is not settled by the KB: `manual_review`.
    - `Pill`: as screen:ProfilePicker.
    - Initial focus: the "1" key (:120, :132). Focus moves over the keypad and the pill by default spatial navigation.
- **Asset Bindings**:

  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Delete key (PinEntry.kt:172) | `Icons.AutoMirrored.Rounded.Backspace` (material-icons-extended, build.gradle.kts:85; import PinEntry.kt:18) | `framework_resident`: library vector, not in `res/`; transcribe the real `AutoMirrored.Rounded.Backspace` path from the version compose BOM 2026.09.00 resolves (build.gradle.kts:81). It is auto-mirrored: flip it in right-to-left layouts | SVG icon component, #FFFFFF (#0B0D12 focused), `aria-label` "Delete" |

  The PIN boxes, dots and backgrounds are drawn shapes and gradients (`shape`), not images.
- **Vega Screen**: `PinEntryScreen` in `src/screens/PinEntryScreen.tsx`
- **Data Inventory**:
  - Text: [3] items — "Profile Lock is currently on." (PinEntry.kt:105); "Enter your pin to access this profile." (:107); "Back to profiles" (:130)
  - PIN row: [4] boxes (`PIN_LENGTH`), a dot in each of the first `digits.length`; accessibility label "{digits.length} of 4 digits entered" (:111)
  - Keypad: [10] keys — "1" "2" "3" / "4" "5" "6" / "7" "8" "9" / (empty slot) "0" Delete (:118-127)
  - Error line: [0 or 1] — "Incorrect PIN. After five wrong tries, wait five minutes." (:83), or the `Failed` message (:84; see Data Models)
  - Verify: 4 boxes, 10 keys plus one empty slot, one pill.
- **Confidence**: medium
- **Vega Implementation Notes**:
  - `type(digit)` (PinEntry.kt:73-88): ignore while checking or when 4 digits are in; clear the error; add the digit; at the fourth digit set `checking`, call `await AppModel.unlock(pin)`: `Unlocked` → nothing (the phase change shows Shell); `WrongPin` → error "Incorrect PIN. After five wrong tries, wait five minutes." and clear the digits; `Failed(message)` → error = message and clear the digits; then clear `checking`.
  - `deleteLast()` (:89): unless checking, drop the last digit and clear the error.
  - Back (`BackHandler`) and the pill both set `AppModel.pinProfile = null` (:91, :130).
  - Box state (:113, :138-142): filled = index < digits.length; current = index == digits.length and not checking; failed = an error shows; the border is white 2dp when current, else orange when failed, else white 32%.
  - Reset `digits` and focus the "1" key whenever `profile.id` changes (:68, :132).
  - Large text multiplies every font size by the theme's `fontScale` (see screen:MainActivity).
  - `manual_review`: the remote's number keys and Backspace/Delete (not in Vega's remote-button list); the delete icon's default size and the keys' default focus border/glow (tv-material defaults not in the KB).
  - Shared modules this screen calls: `AppModel` (`unlock`, `pinProfile`), `ProfileLocks` (`PIN_LENGTH`), `AccountProfile` (the argument), `Performance` (`focusScale`), `Nav` (`FocusMemory` through `Pill`), `BingeTheme` (see `## Shared Logic`). 7b reached no new support class: `AppModel.UnlockResult` is a trivial result type, recorded above in Data Models.

## Screen: Shell (Composable)
- **unit_id**: screen:Shell
- **Purpose**: The signed-in app: a top tab bar (Home, Movies, Series, Collections, Sports, Search, Me) over the selected tab's page, with pages pushed on `Nav.stack` (title pages, the player, Multiview, Me's pages) drawn over the tabs. It shows while `AppModel.phase == READY` (App.kt:150). It owns the app's Back order with no page open (App.kt:224-232), moves focus between the tab bar and the page, fades the tab bar out once a page scrolls down (App.kt:251-255), and refreshes the notification inbox for the dot on the Me tab (App.kt:204-207).
- **Screen Type**: tabs (Framework Classification: top tab strip, content swapped by tab, stacked pages drawn over it)
- **Vega Layout Pattern**: a full-screen `View` holding the selected tab's page, a `TVFocusGuideView` top tab strip of `Pressable` tabs drawn over its top, and the pushed pages drawn over both (Framework Classification row for screen:Shell)
- **Layout**: Compose (inline), `ui/App.kt:192-344` (`TabSpec` :192, `Shell` :194-344), with `TabAvatar` (:175-184), `debugOpen` (:347-370) and `ScreenFor` (:372-387); no XML layout
- **Navigation Params**:
  - Tabs: `BrowseScreen(kind)` gets `MediaKind.MOVIE` (Movies) or `MediaKind.TV` (Series) (App.kt:242-243); the other tab screens take none (:241, :244-247).
  - Pages (`ScreenFor`, :373-386, from the `Screen` route set, App.kt:81-93, shared_module:Nav): `TitleScreen(title: Title, active: Boolean)`, `PlayerScreen(request: PlayRequest)`, `MultiviewScreen(games: List<SportGame>)`, `PersonScreen(id: Int, name: String)`, `CollectionScreen(set: CollectionSet)`; `HistoryScreen`, `CalendarScreen`, `SettingsScreen`, `WrappedScreen`, `LibraryScreen`, `NotificationsScreen` take none. `active` is true only for the top page (:316).
  - These are objects, not primitives: the FOS router keeps them in memory on `Nav.stack`. The destinations' own sections record what each reads from them and what each looks up itself.
- **Components**:
  - root `Box` (fill screen) (App.kt:234)
  - the tab page: a `key(selected)` block around a `Box` (fill screen, focus requester, `focusRestorer`, focus listener) holding one tab screen (:238-250)
  - the tab bar: a `Box` (full width, fading, gradient) holding a tv-material3 `TabRow` with a `PillIndicator` and a 6dp `Spacer` separator, and one `Tab` per tab (:251-308): a `Text` label; for Search a `Box` with an `Icon`; for Me a `Box` with `TabAvatar` (a 26dp round `Box` with an initial `Text` and a coil `AsyncImage`, :178-183) and an unread dot `Box` (:299)
  - pushed pages: one `Box` (fill screen) per `Nav.stack` entry, each holding its `ScreenFor` screen (:315-323)
- **Android APIs**:
  - tv-material3 `TabRow` / `Tab` / `TabRowDefaults.PillIndicator` / `TabDefaults.pillIndicatorTabColors` (App.kt:258-306) → `TVFocusGuideView` holding `Pressable` tabs with focus-driven selection (`TAB_SELECTION`'s Vega approach, `fos_native_behavior_patterns.md`; `androidx.tv:tv-material` → drop, custom JSX: `port_tv_app_to_vega_native_dependency_mapping.md`). `rewrite`.
  - `Modifier.focusRestorer` on the tab page (:239) and on the `TabRow` (:260) → `TVFocusGuideView` `autoFocus` ("first focusable child on first visit, last focused child on return", `vega_focus_management_api.md`). `rewrite`.
  - `Modifier.focusGroup().focusProperties { exit = { FocusRequester.Cancel } }` on the top page and `focusProperties { canFocus = false }` on pages under it (:320) → `TVFocusGuideView` with `trapFocusUp/Down/Left/Right` around the top page (`vega_focus_management_api.md`); pages under it are covered and unreachable. `rewrite`, confidence medium: check on the device that nothing under the top page takes focus.
  - `FocusRequester` + `requestFocus()` (:218, :221, :227, :231, :265, :281, :329, :341-342) → `FocusManager.focus(tag)` (`PROGRAMMATIC_FOCUS`). "The Vega platform does not provide built-in focus restoration. Use `useFocusEffect` from React Navigation with `FocusManager.focus()` to restore focus when returning to a screen"; "`FocusManager.focus()` fails on mount → Add `setTimeout` delay in `useEffect`" (`vega_focus_management_api.md`). `rewrite`.
  - `onFocusChanged` on the tab page and the `TabRow` (:239, :260) → `onFocus` / `onBlur` (`COMPOSE_FOCUS_MANAGEMENT`). `rewrite`.
  - `onPreviewKeyEvent` on the `TabRow` for `KEYCODE_DPAD_DOWN` (:262-269) → `DPAD_KEY_OVERRIDE` (P1): `useTVEventHandler`. `rewrite`.
  - `LocalFocusManager.moveFocus(FocusDirection.Down)` (:219, :266) → default spatial navigation (do nothing and let the press move focus). `rewrite`.
  - `BackHandler` × 3 (:225-232, :313) → `BackHandler` (`GENERIC_DPAD_HANDLING`). `rewrite`.
  - `animateFloatAsState` for the tab bar's alpha (:251) → `Animated` on `opacity` (the Vega approach `fos_native_behavior_patterns.md` gives for Compose enter/exit fades, `ANIMATED_VISIBILITY`). The app sets no animation spec, so Compose's default spring applies; the KB gives no Vega curve for it. `rewrite`, match the feel on the device.
  - `Brush.verticalGradient` behind the tab bar (:254) → `experimental_backgroundImage` with a CSS `linear-gradient()` (this migration targets RN 0.83; `vega_supported_libraries_and_services.md`). `rewrite`.
  - `Modifier.semantics { contentDescription }` on the Search and Me tabs (:290, :293-295) → `aria-label` (`vega_a11y_aria_labels_descriptions.md`). `rewrite`.
  - `Modifier.alpha`, `background`, `padding`, `clip(CircleShape)`, `border` → `View` styles. `rewrite`.
  - `androidx.compose.runtime.key(selected)` (:238) → the React `key` prop on the tab page (a new page per tab). `rewrite`.
  - `LaunchedEffect` loops: inbox refresh every 300 s (:205-207), the content-focus retry (:326-332), the return focus (:336-343), `openTab` (:208-215) → `useEffect` with timers. `rewrite`.
  - coil `AsyncImage` in `TabAvatar` (:182) → `<Image source={{ uri }} resizeMode="cover">` (coil-compose mapping, `port_tv_app_to_vega_native_dependency_mapping.md`). `rewrite`.
  - `Icon(Icons.Rounded.Search)` (:291, import :22) → SVG icon component (material-icons-extended mapping). See Asset Bindings.
  - `debugOpen()` (:203, :347-370) reads `DebugLaunch.embed` / `open` / `play` (debug launch arguments only) → part of the existing debug-launch `manual_review` (shared_module:DebugLaunch).
- **Data Models**:
  - `TabSpec(id: String, label: String)` (App.kt:192), a trivial type (no unit). The tab list (:197-201): `home` "Home", `movies` "Movies", `series` "Series", `collections` "Collections", `sports` "Sports" (only when `!AppModel.isKids`), `search` "Search", `me` = the profile's name, else "Me".
  - `AppModel.isKids` (the profile's level is Toddler or Kids, AppModel.kt:45), `AppModel.profile` (shared_module:AccountProfile: `id`, `name`, `avatarColor`, `avatarImageUrl`).
  - `Inbox.unreadIds` from `Inbox.refresh()`: `GET {SUPABASE_URL}/rest/v1/notifications?select=id,kind,title,body,url,created_at,read_at&user_id=eq.{userId}&created_at=gte.{now − 30 days}&order=created_at.desc&limit=100&or=(profile_id.eq.{profileId},profile_id.is.null)` (shared_module:Inbox; `analysis/API.md` notifications row). Only whether any alert is unread is shown here (the dot).
  - `Nav.stack: List<Screen>`, `Nav.returns`, `Nav.restore` (shared_module:Nav); `TabChrome.atTop`, `openTab`, `pageEntry` (shared_module:TabChrome).
  - Debug only (`debugOpen`): `Catalog.titles(kind, [id])` and `Tmdb.get<TmdbDetails>("{movie|tv}/{tmdbId}")` (its `backdropPath`, `originalLanguage`) to open or play a title from launch arguments (App.kt:355-369); models `Title`, `MediaKind`, `PlayRequest`.
- **Text Input**: none (the Search tab's field belongs to screen:SearchScreen)
- **Behavior Patterns**:
  - `TAB_SELECTION` (P1): a tab bar whose selection follows focus (`Tab(onFocus = { selected = index })`, App.kt:280) → "Horizontal tab bar with focus-driven selection". The KB's heuristic names the View `TabLayout`; this is tv-material's Compose `TabRow` with the same behaviour.
  - `GENERIC_DPAD_HANDLING` (P1): three `BackHandler`s (App.kt:225-232, :313) → `BackHandler`, keeping their order (below). OK on a tab is its `onPress` (:281).
  - `DPAD_KEY_OVERRIDE` (P1): ▼ on the tab bar is taken over (App.kt:262-269) → `useTVEventHandler`.
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): `FocusRequester`s + `onFocusChanged` + `focusRestorer` / `focusGroup` / `focusProperties` (:218-221, :239, :260, :320) → `FocusManager` + `onFocus` / `onBlur` + `TVFocusGuideView`.
  - `PROGRAMMATIC_FOCUS` (P1): `requestFocus()` on tabs and the page (:227, :231, :265, :281, :329, :341-342) → `FocusManager.focus(tag)`.
  - The tab bar fade is `animateFloatAsState`, not `AnimatedVisibility`, so `ANIMATED_VISIBILITY` does not match by its heuristic; its Vega approach (`Animated` fade) is used for the fade anyway (Android APIs above). `LAZY_LIST_FOCUS_RESTORE` does not match: the `focusRestorer`s here are on a `Box` and the `TabRow`, not a lazy list.
- **Sidebar Collapse Check**: n/a. The shell's navigation is a top tab bar (tv-material `TabRow`), not a left sidebar or rail (`analysis/NAV.md`: "The shell is a TOP tab bar … not a left rail or drawer"). The bar fades out instead of collapsing (Visual Specification).
- **Commented-Code Audit**: none. The comments at App.kt:175-176, :204, :220, :224, :230, :235-237, :261, :287-288, :297, :310-312, :314, :317-318, :325, :333-335 and :347 explain live code; there is no commented-out code in App.kt:174-387.
- **Navigation Audit**:
  - → screen:HomeScreen — tab "home" selected (focus on the Home tab, :280) — `ui/App.kt:241`
  - → screen:BrowseScreen — tab "movies" (`MediaKind.MOVIE`) — `ui/App.kt:242`; tab "series" (`MediaKind.TV`) — `ui/App.kt:243`
  - → screen:CollectionsScreen — tab "collections" — `ui/App.kt:244`
  - → screen:SportsScreen — tab "sports" (not on kids profiles, :199) — `ui/App.kt:245`
  - → screen:SearchScreen — tab "search" — `ui/App.kt:246`
  - → screen:MeScreen — tab "me" — `ui/App.kt:247`
  - → screen:TitleScreen — `Screen.Detail` on `Nav.stack` (pushed by `Nav.open`) — `ui/App.kt:375`
  - → screen:PlayerScreen — `Screen.Player` on `Nav.stack` (pushed by `Nav.play`) — `ui/App.kt:376`
  - → screen:MultiviewScreen — `Screen.Multiview` — `ui/App.kt:377`
  - → screen:HistoryScreen — `Screen.History` — `ui/App.kt:378`
  - → screen:CalendarScreen — `Screen.Calendar` — `ui/App.kt:379`
  - → screen:SettingsScreen — `Screen.Settings` — `ui/App.kt:380`
  - → screen:WrappedScreen — `Screen.Wrapped` — `ui/App.kt:381`
  - → screen:LibraryScreen — `Screen.Library` — `ui/App.kt:382`
  - → screen:NotificationsScreen — `Screen.Notifications` — `ui/App.kt:383`
  - → screen:PersonScreen — `Screen.Person` — `ui/App.kt:384`
  - → screen:CollectionScreen — `Screen.Collection` — `ui/App.kt:385`
  - The pages are pushed by the tab screens and pages (recorded in their own sections); the shell renders whatever is on `Nav.stack`. Its own pushes are debug-only (`debugOpen`: `Nav.play` :352, :369; `Nav.open` :366).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (root `Box`, App.kt:145); each pushed page paints its own: #0B0D12, or #000000 for the player and Multiview (App.kt:319)
    - `LocalContentColor` → #FFFFFF (Theme.kt:63)
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.background` #0B0D12, `Palette.gold` #F5C451 (Theme.kt:24, :27)
    - window background, title bar → as screen:MainActivity; brand/header colour → n/a (the tab bar has no brand colour; it is a gradient scrim, below)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent. The tab bar (below) is the shell's only chrome.
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: root `Box` (fill screen), painted in this order: [1] the selected tab's page (fill screen, :239); [2] the tab bar, full width at the top, its row centred horizontally (:252-257); [3] each `Nav.stack` page in order, fill screen, the last on top (:315-323). An inactive player page under another page is not drawn (:321).
  - **Per-element geometry**:
    - Tab bar container (:253-255): full width; height = its padding + the tab row; 14dp padding at the top, 18dp at the bottom; the `TabRow` centred.
    - `TabRow` (:258-275): tabs in one row, 6dp apart (the separator `Spacer`, :270; overrides the KB's 0dp `tab_spacing`). The row's own height comes from its tabs; the app sets none.
    - Text tab (:302-303): label with 14dp padding left/right, 6dp top/bottom.
    - Search tab (:278, :290-291): 28dp extra space before it (`padding(start = 28.dp)` on the tab), "so the bar reads as five tabs plus two tools" (:287-288); a 20×20dp icon with 12dp padding left/right, 6dp top/bottom.
    - Me tab (:293-300): 8dp padding left/right, 3dp top/bottom around `TabAvatar`: a 26×26dp circle (:180), its initial centred; the unread dot 8×8dp circle with a 1dp border, at the top-right corner of the padded box (:299).
    - Tab height: the app sets none; the KB's Compose TV TabRow `tab_height` is 48dp (`fos_native_compose_tv_layout_metrics.md`). The tabs' own content is shorter (6dp + text + 6dp), so whether tv-material 1.1.0's `Tab` enforces 48dp is to be read from the library in EXECUTE: `manual_review`.
    - `PillIndicator` (:271-274): a pill behind the selected tab, the tab's size (`currentTabPosition`). Its exact corner radius is tv-material's, not in the KB: `manual_review`, read from the library.
    - Pushed pages: fill screen (:319).
  - **Cell/tile geometry**: n/a (tabs only; the pages' own grids are in their sections)
  - **Colors**:
    - tab bar background: vertical gradient #0B0D12 at 85% (top) → transparent (bottom) (:254)
    - tab bar opacity: 1 while the bar has focus or the page is at its top (`TabChrome.atTop`), else 0, animated (:251, :253)
    - pill indicator: #FFFFFF while the tab row has focus, #FFFFFF at 16% otherwise (:272-273)
    - tab content (:282-285): #FFFFFF at 70%; selected #FFFFFF; focused (selected or not) #000000
    - `TabAvatar`: the profile's `avatar_color` (hex, alpha forced opaque), else #3B4A7A (:179); initial #FFFFFF (:181)
    - unread dot: #F5C451 fill, 1dp #0B0D12 border (:299)
    - pushed pages: #0B0D12, or #000000 for the player and Multiview (:319)
  - **Fonts**:
    - Text tab label (:302): `Type.callout` with SemiBold and 14sp → 14sp, SemiBold, line height 18sp (Theme.kt:49)
    - `TabAvatar` initial (:181): `Type.caption` with Bold and 12sp → 12sp, Bold, line height 15sp (Theme.kt:50); the first character of the profile name, else "M", upper-cased
  - **Button styles**: tabs as in Colors; no other buttons.
  - **Focus states**:
    - Tab: content turns #000000 and the pill indicator turns solid #FFFFFF behind the selected tab, which is the focused one (focus selects, :280). No scale is set by the app.
    - Tab bar entry: focus lands on the selected tab (`focusRestorer` with that tab's requester, :260); reaching the bar fades it in and scrolls the page to its top (`TabChrome.scrollToTop`, :260).
    - Leaving the bar with ▼: `TabChrome.pageEntry()` if the page set one and it took focus; else the page's last-focused element (`focusRestorer`, :239, :264-265); else the next control below (:266).
- **Asset Bindings**:

  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Search tab (App.kt:291) | `Icons.Rounded.Search` (material-icons-extended, build.gradle.kts:85; import App.kt:22) | `framework_resident`: library vector, not in `res/`; transcribe the real `Rounded.Search` path from the version compose BOM 2026.09.00 resolves (build.gradle.kts:81) | SVG icon component, 20×20, colour per the tab's state, `aria-label` "Search" |
  | Me tab picture (App.kt:182) | remote image at `avatar_url` (shared_module:AccountProfile `avatarImageUrl`) | remote URL from the profile row, not an app asset | `<Image source={{ uri }} resizeMode="cover">` in the 26dp circle |

  The unread dot, pill indicator and gradient are drawn shapes (`shape`), not images.
- **Vega Screen**: `Shell` in `src/screens/Shell.tsx`
- **Data Inventory**:
  - Tab bar: [7] tabs, [6] on kids profiles — "Home", "Movies", "Series", "Collections", "Sports" (not on kids profiles), Search (icon, label "Search"), Me (the profile's avatar; label "{profile name}", plus ", new notifications" while any alert is unread) (App.kt:197-201, :290-303).
  - Unread dot: [0 or 1], shown while `Inbox.unreadIds` is not empty (:298).
  - Page area: the selected tab's screen [1], then [0…n] pushed pages from `Nav.stack`.
  - Verify: 7 tabs (6 for a Toddler or Kids profile); exactly one tab screen composed at a time (`key(selected)`, :238-249).
- **Confidence**: medium
- **Vega Implementation Notes**:
  - Selected tab (:202): the index of the debug launch tab, else 0 (Home); reset when the profile changes.
  - Back order with no page open (App.kt:224-232; `analysis/NAV.md`): focus inside a tab → focus that tab in the bar; on another tab's bar → select Home and focus it; on Home's bar → not handled, so the app exits. With a page open → `Nav.pop()` (:313), registered before the pages' own handlers so a page's Back (a player menu, a sheet) runs first; on Vega, register the shell's handler first so later page handlers take precedence, and check the order on the device.
  - ▼ on the tab bar (:262-269): call `TabChrome.pageEntry` if set; if it did not take focus, focus the page (its last-focused element); if nothing there takes focus, let the press move down.
  - OK on a tab moves focus into the page (:281). Focusing a tab selects it (:280).
  - After a tab change, try to focus the page every 250 ms, up to 40 times (10 s), until the page or the bar has focus or a page is pushed (:326-332).
  - When a page closes (`Nav.returns` bumped), wait 80 ms, focus what opened it (`Nav.restore`), else the tab page (:336-343). Vega has no built-in focus restoration (`vega_focus_management_api.md`), so keep the opener's ref per pushed page as `Nav` does.
  - `TabChrome.openTab` (:208-215): clear it, pop every page, select that tab (if it exists for this profile).
  - Inbox: `Inbox.refresh()` when the profile changes and every 300 s after (:205-207).
  - The tab bar: opacity 1 while it has focus or `TabChrome.atTop`, else 0, animated (:251). Gaining focus bumps `TabChrome.scrollToTop` and sets `TabChrome.tabsFocused` (:260).
  - Pushed pages: all stay mounted under the top one (so their state and focus come back), except an inactive player, which is unmounted (:321). The KB's WebView anti-patterns list both several `<WebView>` instances ("Each is separate Chromium process") and unmounting a WebView ("losing all state") (`port_tv_app_to_vega_platform_integrations_mapping.md` §9). The FOS rule trades one for the other: at most one player's pages exist, and a covered player starts again when it returns to the top, as on Fire TV. Keep the FOS rule; note it with the playback race's device checks.
  - `manual_review`: the tab height and pill-indicator radius (tv-material defaults not settled by the KB); the debug launch arguments (`debugOpen`, with shared_module:DebugLaunch).
  - Large text multiplies every font size by the theme's `fontScale` (see screen:MainActivity).
  - Shared modules this screen calls: `AppModel` (`isKids`, `profile`), `AccountProfile`, `Nav` (`stack`, `pop`, `open`, `play`, `returns`, `restore`), `TabChrome`, `Inbox`, `DebugLaunch`, `Catalog`, `Tmdb`, `StreamServer` (debug path), `BingeTheme` (see `## Shared Logic`). 7b added `TabChrome` and `Inbox`; `TabSpec` is a trivial type recorded in Data Models.

## Screen: HomeScreen (Composable)
- **unit_id**: screen:HomeScreen
- **Purpose**: The Home tab (Shell's first tab, App.kt:241). A vertical page of: a spotlight (one of the profile's picks or a trending title, with Play and More info), the admin announcement, due reminders, "Surprise me" buttons, "Continue Watching for {name}" (OK resumes, hold OK for a menu), then the rows (New Episodes, Sent to you, Top Picks, My List, the seven general TMDB rows with "Because you…" rows woven in). It opens on the last Home saved to disk, then refreshes everything in the background (Home.kt:126-161). Watched titles never appear in the recommendation rows.
- **Screen Type**: rows (with hero spotlight)
- **Vega Layout Pattern**: Vertical `FlatList` of horizontal rows, hero spotlight first (Framework Classification row, guide line 169). Horizontal rows: `FlatList horizontal` (`port_tv_app_to_vega_native_ui_components_mapping.md`: Compose `TvLazyRow` → `Carousel` or `FlatList horizontal`; `TvLazyColumn` → `FlatList`).
- **Layout**: Compose (inline): `HomeScreen` ui/Home.kt:96-241, with `ReportTop` :74-83, `Hero` :281-332, `HeroSkeleton` :334-337, `ContinueRow` :339-366, `ContinueCard` :368-382, `ActionSheet` :386-410, `SurpriseButtons` :412-427, `preload` :429-436; shared UI in ui/Components.kt (`Art` :60-74, `Badge` :76-80, `SectionTitle` :82-88, `FocusCard` :90-114, `PosterCard` :116-123, `TitleRow` :125-140, `RowSkeleton` :142-154, `ProblemView` :157, `Pill` :169, `ActionButton` :199, `ProgressBar` :220-225), ui/Theme.kt (`PivotScroll` :69-99), ui/People.kt (`AnnouncementBanner` :115-134, `ReminderBanner` :136-150)
- **Navigation Params**:
  - → screen:TitleScreen: a `Title` object (`Nav.open(title)`); → screen:PlayerScreen: a `PlayRequest` object `{ title, season, episode, position }` (`Nav.play`). Objects, not primitives, as in screen:Shell: the FOS router keeps them on `Nav.stack` in memory.
  - Play requests built here: `ContinueItem.playRequest` (Home.kt:71-72) = `{ title, season: TV ? (season ?? 1) : null, episode: TV ? (episode ?? 1) : null, position }`; the spotlight's Play (Home.kt:323-325) = the same shape from `AppModel.resumePoint(title)` (`currentSeason ?? 1`, `currentEpisode ?? 1` for TV, `positionSeconds`; a title never started has no resume point, so S1E1 / the start).
  - A reminder's Open looks the title up first: `Catalog.titles(MediaKind.of(mediaType), [mediaId])[mediaId]` (Home.kt:201-202); not found or an error → nothing opens.
- **Components**:
  - `PivotScroll(fraction = 0.22)` (Home.kt:192) around a `LazyColumn` (fill screen, `focusRestorer()`, bottom padding 40dp, :193) of items, in order:
    1. `hero`: `Hero(hero, listState)`, else `HeroSkeleton()` (:194)
    2. `announcement`: `AnnouncementBanner()` (:195; renders nothing without an announcement)
    3. `reminders`: `ReminderBanner` when reminders are due (:196-208)
    4. `surprise`: `SurpriseButtons` once loaded or when rows exist (:209-211)
    5. `continue`: `ContinueRow("Continue Watching for $name", …)` when it has items (:212-214); `name` = the profile's name, else "you" (:116)
    6. the feed rows, one `TitleRow` each, keyed by row id (:215-217)
    7. three `RowSkeleton()`s while loading with no rows (:218), else `ProblemView("Couldn't load your rows. Check the TV's internet connection.")` with Try again → `load()` when loading finished with no rows and no Continue Watching (:219-221)
  - `ActionSheet` (a Compose `Dialog`) over the page for the held Continue Watching card, with three `Pill`s (:225-240).
  - `Hero` (:284-332): `Box` (full width, 340dp) of `Art` (backdrop), two gradient `Box`es, and a bottom-left `Column` of the logo image (coil `AsyncImage`) or the title `Text` or a 56dp placeholder `Box`, the meta line `Text`, the overview `Text`, and a `Row` of `ActionButton`s "Play" (primary, PlayArrow, only with a `tmdbId`) and "More info" (Info).
  - `ContinueRow` (:340-366): `SectionTitle`, `PivotScroll(offset = 40dp)` around a `LazyRow` of `ContinueCard`s, and a hint `Text` "OK to resume · hold OK for details".
  - `ContinueCard` (:369-382): `FocusCard` (216×122dp) of `Art` (backdrop, else poster), a bottom scrim, a bottom-left `Column` (name, "S{s}:E{e}" + season note, `ProgressBar`), and a top-right `Badge("New {episode}")`.
  - `TitleRow` (Components.kt:126-140): `SectionTitle` (when the row has a heading), `PivotScroll(offset = 40dp)` around a `LazyRow` of `PosterCard`s (116×174dp `FocusCard` of `Art` + an optional top-left `Badge`).
  - `SurpriseButtons` (:415-427): a `Row` of up to two `Pill`s with icons (Movie, Tv).
  - `AnnouncementBanner` (People.kt:117-134): `Row` of an `Icon`, a `Column` (message, link line) and a "Dismiss" `Pill`. `ReminderBanner` (People.kt:138-150): up to 3 `Row`s of an `Icon`, a `Text` and two `Pill`s ("Open" selected, "Dismiss").
  - `RowSkeleton` (Components.kt:143-154), `HeroSkeleton` (:335-337): plain coloured boxes.
- **Android APIs**:
  - `LazyColumn` + `focusRestorer()` (:193) → vertical `FlatList`; focus restore per `LAZY_LIST_FOCUS_RESTORE` (below). `rewrite`.
  - `LazyRow` (Components.kt:130, Home.kt:353) → `FlatList horizontal` with `keyExtractor` = title id (`port_tv_app_to_vega_native_ui_components_mapping.md`). `rewrite`.
  - `PivotScroll` = `LocalBringIntoViewSpec` with a custom `BringIntoViewSpec` (Theme.kt:76-99): no KB mapping (KB grep for `BringIntoView|pivot|scrollToIndex|viewPosition` in the behavior-pattern docs returned nothing). The behaviour is reproducible with `FlatList` `scrollToOffset` from each item's `onFocus` (rows: put the focused card's left edge 40dp from the row's left; page: leave an item alone when it is fully inside [24dp from the top, 64dp from the bottom], else put its top at 22% of the list's height), 120 ms linear. `manual_review` (focus-driven scrolling must be checked on device against the Vega focus engine's own scrolling), confidence low.
  - `LazyListState.animateScrollToItem(0)` (Hero :304 after 60 ms when the spotlight's buttons gain focus; `ReportTop` :81 when `TabChrome.scrollToTop` changes) → `FlatList.scrollToOffset({ offset: 0, animated: true })`. `rewrite`.
  - `LazyListState.firstVisibleItemIndex` / `firstVisibleItemScrollOffset` (`ReportTop` :76-80: `TabChrome.atTop` = first item index 0 and offset < 60) → `FlatList` `onScroll` (`SCROLL_LISTENER`: `contentOffset.y < 60`). `rewrite`.
  - tv-material3 `Card` with `onLongClick`, `CardDefaults.scale/border/glow/colors/shape` (`FocusCard`, Components.kt:102-113) → `Pressable` with focus styles (`port_tv_app_to_vega_native_ui_components_mapping.md`: Compose `Card` → `Pressable` with focus styles) and `MATERIAL_CARD_FOCUS` scale. The long press: `onLongPress` on `Pressable` (same doc: `setOnLongClickListener` → `onLongPress`); Vega sends no long-press key event, so if `onLongPress` does not fire from the remote, use the long-press pattern of `port_tv_app_to_vega_focus_management_mapping.md` (first key-down to key-up of `select`/`kpenter`/`enter`, 500 ms, the `Pressable` default, since the app sets no threshold of its own). `rewrite`.
  - `androidx.compose.ui.window.Dialog` (`ActionSheet`, :389) → `Modal` (`port_tv_app_to_vega_native_ui_components_mapping.md`: `AlertDialog` / `PopupWindow` → `Modal`). `rewrite`. The dialog's dim scrim is the framework default; the app sets none and the KB has no value → `manual_review` (scrim colour), confidence low.
  - `onPreviewKeyEvent` on the sheet (:396-399): swallow OK (`KEYCODE_DPAD_CENTER`, `KEYCODE_ENTER`, `KEYCODE_NUMPAD_ENTER`) until a fresh key-down (`repeatCount == 0`) arrives inside the sheet → `DPAD_KEY_OVERRIDE`: `useTVEventHandler` on `select`/`kpenter`/`enter`, armed only by a key-down (`eventKeyAction` 0) that follows a key-up seen while the sheet is open; before that, presses do not reach the pills. `rewrite`.
  - `LocalFocusManager.moveFocus(FocusDirection.Enter)` after 80 ms (:408) → the first pill gets `hasTVPreferredFocus`, or `FocusManager.focus(tag)` in a `setTimeout` (vega_focus_management_api.md:132, focus on mount needs a delay). `rewrite`.
  - `FocusRequester` + `requestFocus()` 150 ms after a removal (`ContinueRow` :343-349) → `PROGRAMMATIC_FOCUS`: `FocusManager.focus(tag)` in a `setTimeout(150)`. `rewrite`.
  - `Modifier.onFocusChanged` (Hero :304; `FocusCard` :104) → `onFocus`. `rewrite`.
  - `Modifier.rememberFocus()` (`FocusCard` :104) → `FocusMemory` in shared_module:Nav. `Performance.focusScale(1.08f)`, `Performance.light` (:107, :111) → shared_module:Performance.
  - coil `SubcomposeAsyncImage` with loading/error fallbacks (`Art`, Components.kt:63-66) and `AsyncImage` (the logo, Home.kt:311) → React Native `Image` with `source={{ uri }}`; the fallback card shows while `onLoad` has not fired or after `onError` (`port_tv_app_to_vega_native_ui_components_mapping.md`: `Coil` → `Image`). `rewrite`.
  - `Brush.horizontalGradient` / `verticalGradient` (Hero :306-307, `ContinueCard` :372, `Fallback` :71) → `experimental_backgroundImage` with CSS `linear-gradient()` (RN 0.83, fixed for this port; see the note in VEGA_TODO.md). `rewrite`.
  - `Icon(Icons.Rounded.*)` (PlayArrow, Info, Movie, Tv, Close, Warning, Notifications) → SVG icon components (`react-native-svg`; material-icons-extended mapping in `port_tv_app_to_vega_native_dependency_mapping.md`). See Asset Bindings.
  - coroutines (`async` in `coroutineScope`, `launch`, `delay`, `Job.cancel`) → `Promise.all`, async handlers, `setTimeout`/`clearTimeout`. `rewrite`.
  - `remember`/`mutableStateOf` + the module-level `HomeCache` object (:85-94) → component state plus a module-level cache object that survives the tab being left and re-entered. `rewrite`.
- **Data Models**:
  - Remote data, all through shared modules (endpoints there):
    - General rows: shared_module:Rows `home(kids)` → shared_module:Catalog `loadAll`: TMDB lists `GET https://api.themoviedb.org/3/{path}` (`trending/tv/day`, `trending/movie/day`, `discover/tv` K-dramas, `movie/top_rated`, `discover/movie` Hidden Gems, `discover/tv` Anime, `tv/top_rated`; kids: `discover/movie` ×2, `discover/tv` ×2) matched to the catalog by `GET {BINGE_URL}/api/catalog/rest/{movies|tv_shows}?select=id,title,year,genre,overview,poster_url,source_key,age_rating,original_language&source_key=in.(…)` (API.md:166-167; fixtures `analysis/fixtures/trending_tv_day.json`, `trending_movie_day.json`, `discover_movie.json`, `api_catalog_rest_movies.json`, `api_catalog_rest_tv_shows.json`). Response fields → UI: TMDB `results[].id` / `poster_path` / `backdrop_path` → the card's art and the catalog match; catalog `title` → the card's name (fallback card, spotlight headline), `year`, `age_rating`, `genre` → the spotlight's meta line, `overview` → the spotlight's text.
    - Personal rows: shared_module:AppModel `continueWatching()` (`/rest/v1/continue_watching`), `myList()` (watchlist), `lovedTitles()`, `ratedIds()`, `sharedWithMe()` (`profile_shares`), `removeFromContinue`, `resumePoint`; shared_module:WatchedTitles `load()`; shared_module:Personal `build` (TMDB `{movie|tv}/{id}/recommendations` per seed); shared_module:Reminders `list(dueOnly = true)` / `dismiss` (`/rest/v1/watch_reminders`); shared_module:Announcements (`/rest/v1/site_announcements`, fixture `rest_v1_site_announcements.json` = `[]`). No fixtures for the Supabase user tables (API.md:167, confidence low there).
    - The spotlight's logo: `GET https://api.themoviedb.org/3/{movie|tv}/{tmdbId}?append_to_response=credits,images&include_image_language=en,null` (the title page's own request, so it is cached for it) → `TmdbDetails.logoPath` = the first `images.logos[]` with `iso_639_1 == "en"`, else the first logo, `file_path` (Tmdb.kt:60-61) → `https://image.tmdb.org/t/p/w1280{file_path}`.
  - Models (trivial, kept here):
    - `Title { kind, dbId, name, year?, overview?, genre?, ageRating?, poster?, backdrop?, tmdbId?, comingSoon = false, badge?, originalLanguage? }`; `id = "{kind.raw}:{dbId}"`; `metaLine` = year, age rating and the first two comma-separated genres (trimmed), empties dropped, joined with two spaces, "·", two spaces (Models.kt:21-43).
    - `ContinueItem { title, season?, episode?, position?, duration?, newEpisode?, seasonNote?, finished = false }`; `id = title.id`; `progress = position / duration` clamped 0-1 when both are set and duration > 0, else null; `episodeLabel = "S{season}:E{episode}"` for a series with both, else null (Models.kt:124-142).
    - `LoadedRow { id, title, items: Title[] }` (Catalog.kt:10); `Personal.Rows` (shared_module:Personal); `Reminder { id, mediaType, mediaId, title, remindAt }` (shared_module:Reminders); `Announcement` (shared_module:Announcements); `ContinueRow` from `resumePoint` (`currentSeason`, `currentEpisode`, `positionSeconds`; shared_module:AppModel).
    - `HomeCache` (:85-94): `continueItems`, `myList`, `personal`, `shared`, `rows`, `spotlight`, `profileId`; all cleared but `myList`/`personal`/`shared` when the profile changes (:99).
  - Load (`load()`, :126-161):
    1. With no rows yet, show `HomeSnapshot.read(profileId, maturity)` (shared_module:HomeSnapshot) and pick a spotlight.
    2. `loading` = no rows. In parallel: the general rows, Continue Watching (error → `[]`), My List (error → `[]`), loved titles, rated ids, watched keys, due reminders.
    3. Continue Watching first; then watched keys; then, only while no page is open over Home (`Nav.stack` empty), `Warmup.prepare(first unfinished item's playRequest)`.
    4. My List; the general rows (`loading = false`); due reminders.
    5. `exclude` = rated ids + Continue Watching ids + My List ids + watched keys; `personal = Personal.build(continueItems, loved, exclude, maturity, profile name)`; pick a spotlight.
    6. `Ambient.titles` = (Continue Watching titles + Top Picks + My List + the first general row) with a backdrop, distinct by id, first 20; `Ambient.resume` = the first unfinished Continue Watching item (shared_module:Ambient).
    7. `shared = AppModel.sharedWithMe()`; `HomeSnapshot.write(profileId, maturity, { savedAt: now, continueItems, myList, personal, shared, rows })`.
  - Runs on entering and whenever the profile id changes (:163). When `Nav.returns` goes up (back from a page), Continue Watching and the watched keys reload (:165-170).
  - Spotlight (`pickSpotlight`, :119-124): once per visit; a random title from (Top Picks' first 10 with a backdrop + the first 6 of each of the first two general rows with a backdrop) minus watched titles. Shown spotlight (:184): that, else the first Top Pick with a backdrop not watched, else the first item with a backdrop of the first general row (after watched titles are removed), else `HeroSkeleton`.
  - Feed order (:173-183): New Episodes (`new-episodes`); "Sent to you" (`sent-to-you`, when any); Top Picks minus watched (dropped if empty); "My List" (`my-list`, when any); then the general rows minus watched (empty rows dropped), with the next "Because you…" row (minus watched) after each general row at an even index (0, 2, 4, 6); then any "Because" rows left. Continue Watching shows only unfinished items (:173).
- **Text Input**: none
- **Behavior Patterns**:
  - `LAZY_LIST_FOCUS_RESTORE` (P1): `LazyColumn` + `focusRestorer` (:193) → `lastFocusedIndex` ref + `useFocusEffect` + `FocusManager.focus()` (`port_tv_app_to_vega_native_behavior_patterns_mapping.md`). Coming back from a page also restores the exact card through `FocusMemory` (shared_module:Nav).
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): `FocusRequester` + `onFocusChanged` + focusable cards (Home.kt:304, :343, :355; Components.kt:104) → `FocusManager` + `onFocus`/`onBlur`.
  - `PROGRAMMATIC_FOCUS` (P1): `refocus.requestFocus()` after "Remove from row" (:347) and the sheet's first action (:408) → `FocusManager.focus(tag)` after a `setTimeout`.
  - `MATERIAL_CARD_FOCUS` (P1, the Compose form): every card scales and gets a white border on focus (Components.kt:107-112) → `Animated` scale on `onFocus`/`onBlur` + `borderWidth`/`borderColor` (Focus Contract: `overflow: 'visible'`, `zIndex` 1 when focused).
  - `DPAD_KEY_OVERRIDE` (P1): the sheet's OK guard (:396-399) → `useTVEventHandler`.
  - `SCROLL_LISTENER` (P2): `ReportTop` (:76-82) → `FlatList` `onScroll`.
  - Resting on a card: 1000 ms on a card of an own row (`top-picks`, `my-list`, `sent-to-you`, `new-episodes`, `because-*`) calls `preload(title)` (:186-190, :216); 700 ms on a Continue Watching card calls `Warmup.prepare(item.playRequest)` (:357-359). A new focus cancels the pending one. `preload` (:431-436): skip titles without a `tmdbId` or coming soon; else `Warmup.prepare` of the resume point (shared_module:Warmup). Timers in `onFocus` → `setTimeout`/`clearTimeout`.
  - Spotlight logo (:289-302): a 900 ms timer; the logo shows when found, the text title when there is none or after 900 ms, a 56dp empty box before that (so the text never flashes first).
- **Sidebar Collapse Check**: n/a: no left sidebar or rail; the tab bar is a top bar owned by screen:Shell.
- **Commented-Code Audit**: none. The comments at Home.kt:74, :85, :106, :118, :128, :145-146, :164, :172, :185, :231-233, :282, :286-288, :303, :314, :320, :346, :357, :386, :391-393, :407, :412-413, :429-430, Components.kt:60, :90-91, :108-109, Theme.kt:69-73, :81-83, :88-89, People.kt:115, :127, :136 explain live code.
- **Navigation Audit**:
  - → screen:PlayerScreen — spotlight "Play" (`Nav.play`, after `AppModel.resumePoint`) — `ui/Home.kt:325`
  - → screen:TitleScreen — spotlight "More info" (`Nav.open`) — `ui/Home.kt:328`
  - → screen:TitleScreen — reminder "Open" (after `Reminders.dismiss` and the catalog lookup) — `ui/Home.kt:202`
  - → screen:TitleScreen — a "Surprise me with a movie/series" pill (`Surprise.pick(pool)?.let(Nav::open)`) — `ui/Home.kt:424`
  - → screen:PlayerScreen — OK on a Continue Watching card (`Nav.play(item.playRequest)`) — `ui/Home.kt:356`
  - → screen:TitleScreen — OK on a poster card in any feed row (`TitleRow(row, Nav::open)`; the card calls `onOpen(title)`, Components.kt:118) — `ui/Home.kt:216`
  - → screen:PlayerScreen — sheet "Resume" (`Nav.play(item.playRequest)`) — `ui/Home.kt:227`
  - → screen:TitleScreen — sheet "Details & episodes" (series) / "Details" (movie) (`Nav.open(item.title)`) — `ui/Home.kt:228`
  - Not navigation: holding OK on a Continue Watching card opens the in-page `ActionSheet` (:213, :225); "Remove from row" edits the row in place (:229-238); the announcement's and reminder's "Dismiss" only hide them (People.kt:132, Home.kt:204-207); the `ProblemView`'s Try again reloads (:220). The routes: `Nav.open` pushes `Screen.Detail` → screen:TitleScreen and `Nav.play` pushes `Screen.Player` → screen:PlayerScreen (App.kt:375-376, recorded in screen:Shell).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (`Palette.background`, Theme.kt:24), drawn by screen:Shell's root (Home draws none of its own)
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): text that sets no colour (spotlight headline, row names on cards, banners' messages, icons without a tint)
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.surface` #12151D, `Palette.raised` #1A1F2B, `Palette.gold` #F5C451, `Palette.muted` #FFFFFF at 62% (Theme.kt:25-28)
    - `Dimens.edge` 40dp, `rowGap` 20dp, `posterW`×`posterH` 116×174dp, `wideW`×`wideH` 216×122dp (Theme.kt:34-41)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (screen:Shell's tab bar floats over the top of the page and fades out once the page scrolls, through `TabChrome.atTop`)
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: one vertical list filling the screen, bottom padding 40dp, no top padding (the spotlight starts at the top edge under the tab bar). Items in the order of Components. Within the spotlight, paint order bottom to top: backdrop, horizontal scrim, vertical scrim, text column (bottom-left).
  - **Per-element geometry**:
    - Spotlight (`Hero`, :304-331): full width × 340dp. Backdrop fills it (crop). Text column: bottom-left, 40dp from the left, 12dp from the bottom, at most 430dp wide, children 8dp apart: headline (logo image at most 340dp wide and 110dp tall, fitted, anchored left-centre; or the title text, max 2 lines, "…"; or a 56dp-high empty box), meta line, overview (max 3 lines, "…"), button row (4dp extra top padding, buttons 12dp apart).
    - `ActionButton` (Components.kt:199-218, described in screen:SignInScreen): corner radius 8dp; padding 18dp left/right, 9dp top/bottom; height the tv-material Button's 40dp (`fos_native_compose_tv_layout_metrics.md`; the app sets none); icon 18×18dp then an 8dp gap, then the label (one line, "…"); not centred here (`centered` false), so as wide as its content.
    - `HeroSkeleton` (:335-337): full width × 340dp, #12151D.
    - `AnnouncementBanner` (People.kt:121-133): outer padding 40dp left/right, 10dp top/bottom; full width; corner radius 14dp; fill #1A1F2B; inner padding 16dp; children centred vertically, 14dp apart: icon 20×20dp, the text column (takes the rest), "Dismiss" `Pill`.
    - `ReminderBanner` (People.kt:139-149): outer padding 40dp left/right, 6dp top/bottom; banners 8dp apart; each: full width, radius 14dp, fill #1A1F2B, padding 14dp, children centred vertically, 14dp apart: icon 20×20dp, text (takes the rest, one line, "…"), "Open" `Pill` (selected), "Dismiss" `Pill`.
    - `SurpriseButtons` (:422-426): row with padding 40dp left/right, 6dp top, 4dp bottom; pills 12dp apart.
    - `Pill` (Components.kt:169-192): as recorded in screen:ProfilePicker (pill, padding 18dp × 8dp, icon 16dp + 6dp gap, 40dp high).
    - `SectionTitle` (Components.kt:83-88): row with padding 40dp left/right, children bottom-aligned, 10dp apart: heading, optional subtitle (none here).
    - Row of cards (`TitleRow`, `ContinueRow`): content padding 40dp left/right, 14dp top/bottom; cards 20dp apart.
    - Continue Watching hint (:364): padding 40dp left, 16dp bottom.
    - `RowSkeleton` (Components.kt:144-153): padding 40dp left/right, 10dp top/bottom; a 130×16dp bar (radius 4dp, #1A1F2B); 14dp gap; a row of 7 boxes 116×174dp (radius 8dp, #12151D), 20dp apart (the wide variant, 4 boxes 216×122dp, is not used on Home).
    - `ProblemView`: as recorded in screen:ProfilePicker.
    - `ActionSheet` (:395-406): centred dialog; column with fill #1A1F2B, radius 16dp, padding 22dp, at least 260dp wide; children 10dp apart: heading (max 2 lines, "…"), a 2dp spacer, the three pills (stacked).
  - **Cell/tile geometry**:
    - Poster card (`PosterCard`, Components.kt:117-122): 116dp wide × 174dp (width × 1.5); corner radius 8dp; fill #12151D under the art; the poster fills it (crop); optional `Badge` top-left with 6dp padding: the title's `badge` ("New S2:E5", "From Alex"…), else "Coming soon" when coming soon. No caption under the card.
    - Continue Watching card (`ContinueCard`, :369-381): 216×122dp, radius 8dp, fill #12151D; backdrop (else poster) fills it (crop); a scrim over the whole card; bottom-left column with 10dp padding, children 3dp apart: name (one line, "…"), episode line (one line, "…", series only), progress bar (full width of the column, 3dp high, only with a known position and duration); `Badge("New {newEpisode}")` top-right with 6dp padding when set.
    - Spacing between cards: 20dp (`Dimens.rowGap`, dp, scaled).
  - **Colors**:
    - spotlight horizontal scrim (:306): left to right #0B0D12 at 95% → #0B0D12 at 25% (middle) → transparent; vertical scrim (:307): transparent until 50% of the height, then to #0B0D12 at the bottom. Per CLAUDE.md's design rules every gradient eases on one curve; the Fire TV app draws these two linear, so keep them as the source draws them.
    - Continue Watching card scrim (:372): transparent until 35% of the height, then to #000000 at 88% at the bottom.
    - Fallback card while art loads or without art (Components.kt:71-72): vertical gradient #1A1F2B → #12151D, the name centred in #FFFFFF at 62%, padding 8dp.
    - headline, overview: #FFFFFF (overview at 85%); meta line, hint, episode line, announcement link line: #FFFFFF at 62%
    - row heading (`SectionTitle`): #FFFFFF at 92%
    - progress bar (Components.kt:222-223): track #FFFFFF at 25%, fill #F5C451, round ends
    - `Badge`: fill #F5C451, text #000000
    - announcement icon: #FF8A80 for level "critical", else #FFFFFF; Warning icon for "critical" or "warning", else Info (People.kt:123-124)
    - card focus border #FFFFFF; glow #FFFFFF at 45%
  - **Fonts**:
    - spotlight title (:313): `Type.hero` → 34sp, ExtraBold, line height 38sp (Theme.kt:44)
    - meta line, overview (:317-318): `Type.callout` → 13sp, line height 18sp (Theme.kt:49)
    - row heading (Components.kt:85): `Type.section` → 18sp, SemiBold (Theme.kt:46)
    - Continue Watching card name (:374): `Type.headline` at 13sp → 13sp, SemiBold
    - episode line (:376), hint (:364), announcement link line (People.kt:129): `Type.caption` → 11sp, line height 15sp (Theme.kt:50)
    - announcement message, reminder text (People.kt:126, :144): `Type.headline` → 16sp, SemiBold (Theme.kt:47)
    - sheet heading (:403): `Type.section` → 18sp, SemiBold
    - fallback card name (Components.kt:72): `Type.callout`, centred
    - `Badge`, `Pill`, `ActionButton`, `ProblemView` text: as recorded in screen:ProfilePicker / screen:SignInScreen
    - family: system default everywhere on this screen
  - **Button styles**: `ActionButton` (Components.kt:202-211): "Play" (`primary`) unfocused fill #FFFFFF at 24%, "More info" unfocused fill #FFFFFF at 14%; both white label and icon, focused fill #FFFFFF with #000000 label and icon, radius 8dp, no elevation, label as written (no case change). `Pill` (default, and "Open" selected): as screen:ProfilePicker.
  - **Focus states**:
    - Poster and Continue Watching cards (`FocusCard`): scale 1.08 (1.06 with Lighter effects: `Performance.focusScale`); a 3dp #FFFFFF border following the 8dp corners; a #FFFFFF 45% glow of 14dp elevation, none with Lighter effects (Components.kt:107-112). Unfocused border, pressed scale and the change's timing: tv-material Card defaults the app does not set; the KB gives no Card values → `manual_review` (same item as VEGA_TODO's "Library defaults the app doesn't set").
    - `ActionButton`: solid white with black label, scale 1.06 (1.045 with Lighter effects) (Components.kt:203, :209). `Pill`: as screen:ProfilePicker.
    - Focus on a spotlight button scrolls the page back to the top (60 ms, then animated).
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Spotlight backdrop, card art (Hero :305, PosterCard Components.kt:119, ContinueCard :371) | runtime TMDB image URLs (`Title.backdrop` w1280 resized to `original` for the spotlight; `Title.poster` w500 or the catalog's `poster_url`), loaded with coil | n/a (remote content, not an app asset) | `Image` with `source={{ uri }}` from the data |
  | Spotlight logo (:311) | runtime TMDB logo URL (w1280) | n/a (remote content) | `Image` with `source={{ uri }}`, `resizeMode="contain"` |
  | Play button icon (:321), sheet "Resume" (:227) | `Icons.Rounded.PlayArrow` (material-icons-extended, build.gradle.kts:85) | `framework_resident`: library vector, not in `res/`; transcribe the real `Rounded.PlayArrow` path from the version compose BOM 2026.09.00 resolves (build.gradle.kts:81) | SVG icon component, 18dp in the button (white, black when focused), 16dp in the pill |
  | More info (:328), sheet "Details" (:228), announcement (People.kt:123) | `Icons.Rounded.Info` | `framework_resident`, as above (`Rounded.Info`) | SVG icon component: 18dp in the button, 16dp in the pill, 20dp in the banner (#FFFFFF) |
  | Surprise me with a movie (:417) | `Icons.Rounded.Movie` | `framework_resident`, as above (`Rounded.Movie`) | SVG icon component, 16dp |
  | Surprise me with a series (:418) | `Icons.Rounded.Tv` | `framework_resident`, as above (`Rounded.Tv`) | SVG icon component, 16dp |
  | Sheet "Remove from row" (:229) | `Icons.Rounded.Close` | `framework_resident`, as above (`Rounded.Close`) | SVG icon component, 16dp |
  | Announcement, warning level (People.kt:123) | `Icons.Rounded.Warning` | `framework_resident`, as above (`Rounded.Warning`) | SVG icon component, 20dp, tint #FF8A80 (critical) or #FFFFFF |
  | Reminder (People.kt:143) | `Icons.Rounded.Notifications` | `framework_resident`, as above (`Rounded.Notifications`) | SVG icon component, 20dp, #FFFFFF |
  | `ProblemView` icon | `Icons.Rounded.WifiOff` | `framework_resident`, as in screen:ProfilePicker | SVG icon component, 34dp, #F5C451 |
- **Vega Screen**: `HomeScreen` (`src/screens/HomeScreen.tsx`), with `Hero`, `ContinueRow`, `ContinueCard`, `ActionSheet`, `SurpriseButtons` in the same file or `src/components/home/`; the shared `TitleRow`, `PosterCard`, `FocusCard`, `Art`, `SectionTitle`, `RowSkeleton`, `ProgressBar`, `AnnouncementBanner`, `ReminderBanner` in `src/components/`.
- **Data Inventory**:
  - Spotlight: [1] item: one title chosen at runtime (random, see Data Models), with "Play" (only with a `tmdbId`) and "More info".
  - Announcement: [0-1] item: the newest active, not dismissed `site_announcements` row (captured fixture `[]` → none).
  - Reminders: [0-3] banners: due `watch_reminders` rows, text "{title} is ready to watch.", buttons "Open", "Dismiss".
  - Surprise me: [0-2] pills: "Surprise me with a movie", "Surprise me with a series", each only when its pool is not empty (shared_module:Surprise).
  - Continue Watching for {name}: [0-60] cards: unfinished `continue_watching` rows (limit 60, shared_module:AppModel); hint "OK to resume · hold OK for details".
  - New Episodes: [n] cards (Continue Watching items with a new episode, badge "New {episode}"), when any.
  - Sent to you: [0-40] cards (`profile_shares`, badge "From {name}" / "From family"), when any.
  - Top Picks for {name, else "You"}: [5-24] cards, when at least 5 (shared_module:Personal), minus watched.
  - My List: [0-500] cards (`watchlist`), when any.
  - General rows (shared_module:Rows `home`, not kids): "Trending Series", "Trending Movies", "Popular K-Dramas", "Top Rated Movies", "Hidden Gems", "Anime", "Top Rated Series": [7] rows, each one TMDB page (up to 20) matched to the catalog, minus watched; an empty row is dropped. With the captured fixtures: "Trending Series" 20 items, "Trending Movies" 18 (API.md:166). Kids profiles: "Family Movies", "Animated Movies", "Kids Series", "Cartoons" [4] rows.
  - Because you {watched|liked} {title}: [0-4] rows, 5+ cards each (shared_module:Personal), after general rows 1, 3, 5 and 7, the rest at the end.
  - Loading: [3] skeleton rows; failure: [1] `ProblemView` "Couldn't load your rows. Check the TV's internet connection." with "Try again".
  - Sheet: heading = the title's name; [3] pills "Resume", "Details & episodes" (series) or "Details" (movie), "Remove from row".
  - Verify: the counts above follow the source's own limits (`take(3)` People.kt:140; Personal `take(24)`, 5 minimum; `BECAUSE_LIMIT` 4; Continue Watching limit 60; `kinds` 2).
- **Confidence**: medium (the personal rows have no captured fixtures; pivot scrolling, the long press and the card's library defaults need checking on device)
- **Vega Implementation Notes**:
  - Keep the module-level cache (`HomeCache`) and the disk snapshot (shared_module:HomeSnapshot): Home must paint at once from them, then refresh. Reset the cache when the profile id changes, exactly as :99 does (rows, Continue Watching and spotlight cleared; My List, personal and shared kept until the load replaces them).
  - Keep the load order of :135-160: Continue Watching and the watched keys are applied before the slower rows; `Warmup.prepare` only when no page is open over Home; `Personal.build` runs after everything it excludes is known.
  - Remove from row: work out the neighbour to focus from the visible (unfinished) list before removing (next, else previous), remove locally, then call `AppModel.removeFromContinue` without waiting; focus the neighbour 150 ms later.
  - The sheet must not act on the OK press that opened it: ignore `select` until a key-down that follows a key-up seen while the sheet is open (the FOS app arms on the first key-down with `repeatCount == 0`; on Vega the held key keeps sending key-down events with `eventKeyAction` 0, so the key-up is the reliable marker). Back closes the sheet (`Modal` `onRequestClose`).
  - Rows render cards without titles under them (the name is on the fallback only), as the source does.
  - Rows and their cards: give each card `onFocus` handlers for the rest timers; cancel the pending timer on the next focus and on unmount.
  - `ReportTop`: report `atTop` from `onScroll` (offset under 60) and scroll to the top when `TabChrome.scrollToTop` goes up (shared_module:TabChrome).

## Screen: BrowseScreen (Composable)
- **unit_id**: screen:BrowseScreen
- **Purpose**: The Movies tab and the Series tab (one composable, `kind` = `MediaKind.MOVIE` or `MediaKind.TV`; Shell App.kt:242-243). A spotlight (the first title with a backdrop in the first row), the admin announcement, then the tab's TMDB rows: Popular Now, this time of year's row (second, ordered by the profile's taste), New Releases or New Episodes This Week, Top Rated, K-Dramas (series) and the genre rows. Watched titles are left out of every row and the spotlight (Home.kt:256-257).
- **Screen Type**: rows (with hero spotlight)
- **Vega Layout Pattern**: Vertical `FlatList` of horizontal rows, hero spotlight first (Framework Classification row, guide line 170: "Same as Home"). Horizontal rows: `FlatList horizontal` (`port_tv_app_to_vega_native_ui_components_mapping.md`).
- **Layout**: Compose (inline): `BrowseScreen` ui/Home.kt:243-277 and `BrowseCache` :279. Everything it draws is described in screen:HomeScreen: `ReportTop` (Home.kt:74-83), `Hero` / `HeroSkeleton` (:281-337), `AnnouncementBanner` (People.kt:115-134), `TitleRow` / `PosterCard` / `FocusCard` / `Art` / `Badge` / `SectionTitle` / `RowSkeleton` / `ProblemView` (ui/Components.kt), `PivotScroll` (ui/Theme.kt:69-99).
- **Navigation Params**:
  - → screen:TitleScreen: a `Title` object (`Nav.open(title)`); → screen:PlayerScreen: a `PlayRequest` object from the spotlight's Play (built from `AppModel.resumePoint`, as in screen:HomeScreen). Objects, not primitives, as in screen:Shell: the FOS router keeps them on `Nav.stack` in memory.
  - The screen itself takes `kind: MediaKind` from screen:Shell (Movies → `MOVIE`, Series → `TV`).
- **Components**:
  - `PivotScroll(fraction = 0.22)` (Home.kt:266) around a `LazyColumn` (fill screen, `focusRestorer()`, bottom padding 40dp, :267) of, in order:
    1. `hero`: `Hero(title, listState)` for the first title with a backdrop in the first row, else `HeroSkeleton()` (:268)
    2. `announcement`: `AnnouncementBanner()` (:269)
    3. one `TitleRow(row, Nav::open)` per row, keyed by row id (:270)
    4. three `RowSkeleton()`s while loading with no rows (:271), else, loaded with no rows, `ProblemView("Couldn't load movies right now.")` (Movies) or `ProblemView("Couldn't load series right now.")` (Series) with Try again → `load()` (:272-274)
  - No Continue Watching, no Surprise me, no reminders, no rest-to-preload on cards (the `TitleRow` here gets no `onFocus`, :270); the spotlight's Play still resolves the resume point when pressed (Hero, Home.kt:321-326).
- **Android APIs**: the same as screen:HomeScreen for what it draws: `LazyColumn` + `focusRestorer` → vertical `FlatList` (`LAZY_LIST_FOCUS_RESTORE`); `LazyRow` → `FlatList horizontal`; `PivotScroll` (`BringIntoViewSpec`, no KB mapping → `manual_review`, as recorded there); `animateScrollToItem(0)` → `scrollToOffset`; tv-material `Card` / `Button` → `Pressable` with focus styles; coil → `Image`; gradients → `experimental_backgroundImage`; Material icons → SVG components. Its own: coroutines `async` in `coroutineScope` (Home.kt:252-263) → `Promise.all` / awaits in order; `remember(kind)` state + the module-level `BrowseCache` (:279) → component state + a module-level map keyed by kind. All `rewrite`.
- **Data Models**:
  - Remote data, all through shared modules:
    - Rows: shared_module:Rows `browse(kind, AppModel.isKids)` → shared_module:Catalog `loadAll(…, AppModel.maturity)`: TMDB lists `GET https://api.themoviedb.org/3/{path}` (Movies: `movie/popular`, the seasonal `discover/movie`, `movie/now_playing`, `movie/top_rated`, eight `discover/movie` genre rows; Series: `tv/popular`, the seasonal `discover/tv`, `tv/on_the_air`, `tv/top_rated`, `discover/tv` K-dramas, seven `discover/tv` genre rows; kids profiles: the kids rows of that kind, with the seasonal row second when the season has kids params), matched to the catalog by `GET {BINGE_URL}/api/catalog/rest/{movies|tv_shows}?select=id,title,year,genre,overview,poster_url,source_key,age_rating,original_language&source_key=in.(…)` (API.md:169; fixtures `analysis/fixtures/movie_popular.json`, `tv_popular.json`, `discover_movie.json`, `api_catalog_rest_movies.json`, `api_catalog_rest_tv_shows.json`). These lists carry no `media_type`; the kind comes from the row's `RowSpec`. Movies carry `title` / `release_date`, series `name` / `first_air_date` (API.md:169). Response fields → UI as in screen:HomeScreen (`poster_path` / `backdrop_path` → art; catalog `title`, `year`, `age_rating`, `genre`, `overview` → the spotlight).
    - Watched filter: shared_module:WatchedTitles `load()` then `withoutInRows` (rows left empty are dropped).
    - Taste for the seasonal row: shared_module:AppModel `continueWatching()` (error → `[]`) titles followed by `lovedTitles()`, through `Seasonal.Taste.of` (shared_module:Seasonal).
    - The spotlight's logo request: as screen:HomeScreen.
  - Models: `Title`, `LoadedRow` (as recorded in screen:HomeScreen); `MediaKind` (`raw` `movie` / `tv_show`, `tmdbPath` `movie` / `tv`, Models.kt:11-13).
  - `BrowseCache` (:279): `rows: Map<MediaKind, LoadedRow[]>`, in memory for the app's run.
  - Load (`load()`, :250-264): `loading = true`; in parallel Continue Watching, loved titles, watched keys; `rows` = the loaded rows minus watched titles (waits for the watched keys); `loading = false` (the rows show now); then rows whose id starts with `seasonal-` are re-ordered with `Seasonal.sorted(items, Seasonal.Taste.of(continue titles + loved titles))`; `BrowseCache.rows[kind] = rows`.
  - When it loads (:245-246, :265): the rows start from `BrowseCache.rows[kind]`; `load()` runs on entering the tab, or when the profile id changes, only if there are no rows. The cache is keyed by kind alone and nothing clears it (BrowseCache is private to Home.kt; no other reference), so after a profile switch the tab keeps showing the rows loaded for the earlier profile, with that profile's watched filter and maturity level, until the app restarts. Home's own cache does reset on a profile change (Home.kt:99). The port keeps the FOS behaviour; it is flagged in VEGA_TODO.md for a decision.
  - Spotlight (:268): the first title with a backdrop in the first row after the watched filter (Popular Now, or the first kids row); not random, not refreshed per visit.
- **Text Input**: none
- **Behavior Patterns**:
  - `LAZY_LIST_FOCUS_RESTORE` (P1): `LazyColumn` + `focusRestorer` (:267) → `lastFocusedIndex` ref + `useFocusEffect` + `FocusManager.focus()` (`port_tv_app_to_vega_native_behavior_patterns_mapping.md`).
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): `onFocusChanged` on the spotlight and the cards (Hero Home.kt:304, `FocusCard` Components.kt:104) → `onFocus`/`onBlur`.
  - `MATERIAL_CARD_FOCUS` (P1, the Compose form): the cards' focus scale and white border, as screen:HomeScreen.
  - `SCROLL_LISTENER` (P2): `ReportTop` (:249) → `FlatList` `onScroll`.
  - Spotlight logo: the 900 ms headline rule, as screen:HomeScreen.
- **Sidebar Collapse Check**: n/a: no left sidebar or rail; the tab bar is a top bar owned by screen:Shell.
- **Commented-Code Audit**: none. The comments at Home.kt:256, :259, :281-282 explain live code.
- **Navigation Audit**:
  - → screen:PlayerScreen — spotlight "Play" (`Nav.play`, after `AppModel.resumePoint`; `Hero`, shown at Home.kt:268) — `ui/Home.kt:325`
  - → screen:TitleScreen — spotlight "More info" (`Nav.open`; `Hero`, shown at Home.kt:268) — `ui/Home.kt:328`
  - → screen:TitleScreen — OK on a poster card in any row (`TitleRow(it, Nav::open)`; the card calls `onOpen(title)`, Components.kt:118) — `ui/Home.kt:270`
  - Not navigation: the announcement's Dismiss (People.kt:132), the `ProblemView`'s Try again (Home.kt:273). The routes: `Nav.open` pushes `Screen.Detail` → screen:TitleScreen, `Nav.play` pushes `Screen.Player` → screen:PlayerScreen (App.kt:375-376, recorded in screen:Shell).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (`Palette.background`, Theme.kt:24), drawn by screen:Shell's root
    - `LocalContentColor` → #FFFFFF (Theme.kt:63)
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.surface` #12151D, `Palette.raised` #1A1F2B, `Palette.gold` #F5C451, `Palette.muted` #FFFFFF at 62% (Theme.kt:25-28); `Dimens` edge 40dp, rowGap 20dp, poster 116×174dp (Theme.kt:34-41)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (screen:Shell's tab bar floats over the top and fades out as the page scrolls)
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: one vertical list filling the screen, bottom padding 40dp, no top padding; items in the order of Components. The spotlight's own stacking (backdrop, two scrims, text column) as screen:HomeScreen.
  - **Per-element geometry**: spotlight full width × 340dp (text column 40dp from the left, 12dp from the bottom, at most 430dp wide); `HeroSkeleton` full width × 340dp #12151D; `AnnouncementBanner`; row heading (`SectionTitle`, 40dp side padding); row content padding 40dp left/right, 14dp top/bottom; `RowSkeleton`; `ProblemView`: all exactly as recorded in screen:HomeScreen (same composables, same arguments).
  - **Cell/tile geometry**: one cell type, the poster card (`PosterCard`): 116×174dp, radius 8dp, fill #12151D, the poster cropped to fill, optional top-left `Badge` 6dp in (the title's `badge`, else "Coming soon" when coming soon); cards 20dp apart (`Dimens.rowGap`, dp). As recorded in screen:HomeScreen.
  - **Colors**: as screen:HomeScreen (spotlight scrims #0B0D12 95% → 25% → transparent left to right and transparent → #0B0D12 from half height; headline/overview #FFFFFF, overview at 85%; meta line #FFFFFF 62%; row heading #FFFFFF 92%; `Badge` #F5C451 with #000000 text; fallback card #1A1F2B → #12151D with the name at 62%; focus border #FFFFFF, glow #FFFFFF 45%).
  - **Fonts**: as screen:HomeScreen (spotlight title `Type.hero` 34sp ExtraBold, line height 38sp; meta line and overview `Type.callout` 13sp / 18sp; row heading `Type.section` 18sp SemiBold; system font).
  - **Button styles**: the spotlight's `ActionButton`s "Play" (primary, unfocused #FFFFFF 24%) and "More info" (unfocused #FFFFFF 14%), radius 8dp, focused #FFFFFF with #000000 label, as screen:HomeScreen.
  - **Focus states**: poster cards scale 1.08 (1.06 with Lighter effects), 3dp #FFFFFF border, #FFFFFF 45% glow of 14dp (none with Lighter effects); `ActionButton` solid white, scale 1.06 (1.045); focus on a spotlight button scrolls the page to the top. Unfocused card border and pressed scale: tv-material defaults → `manual_review`, as screen:HomeScreen.
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Spotlight backdrop and logo, poster art | runtime TMDB image URLs (as screen:HomeScreen) | n/a (remote content, not an app asset) | `Image` with `source={{ uri }}` from the data |
  | Play button icon (Home.kt:321) | `Icons.Rounded.PlayArrow` (material-icons-extended, build.gradle.kts:85) | `framework_resident`: library vector, not in `res/`; transcribe the real `Rounded.PlayArrow` path from the version compose BOM 2026.09.00 resolves (build.gradle.kts:81) | SVG icon component, 18dp |
  | More info icon (:328), announcement (People.kt:123) | `Icons.Rounded.Info` | `framework_resident`, as above | SVG icon component, 18dp (button), 20dp (banner) |
  | Announcement, warning level (People.kt:123) | `Icons.Rounded.Warning` | `framework_resident`, as above | SVG icon component, 20dp, #FF8A80 (critical) or #FFFFFF |
  | `ProblemView` icon | `Icons.Rounded.WifiOff` | `framework_resident`, as in screen:ProfilePicker | SVG icon component, 34dp, #F5C451 |
- **Vega Screen**: `BrowseScreen` (`src/screens/BrowseScreen.tsx`, prop `kind: 'movie' | 'tv'`), using the shared `Hero`, `TitleRow`, `RowSkeleton`, `AnnouncementBanner`, `ProblemView` built for screen:HomeScreen.
- **Data Inventory** (not a kids profile; with a kids profile, the kids rows of that kind):
  - Spotlight: [1] item: the first title with a backdrop in the first row.
  - Announcement: [0-1] item (captured fixture `[]` → none).
  - Movies tab rows, in order (shared_module:Rows `browse(MOVIE)`): "Popular Now", the seasonal row (title from shared_module:Seasonal; on 2026-12-23 the `christmas` season: "Countdown to Christmas"), "New Releases", "Top Rated", "Action", "Comedy", "Horror", "Sci-Fi", "Romance", "Thrillers", "Animation", "Documentaries": [12] rows (11 when no season applies), each one TMDB page (up to 20) matched to the catalog, minus watched; an empty row is dropped. The captured `movie_popular` / `tv_popular` fixtures hold one page of 20 results each (API.md:169), before catalog matching and the watched filter.
  - Series tab rows (`browse(TV)`): "Popular Now", the seasonal row ("Countdown to Christmas" on 2026-12-23), "New Episodes This Week", "Top Rated", "K-Dramas", "Crime", "Comedy", "Drama", "Sci-Fi & Fantasy", "Animation", "Reality", "Documentaries": [12] rows (11 without a season).
  - Kids, Movies: "Family Movies", the seasonal row (when the season has kids params; on 2026-12-23 christmas has them), "Animated Movies": [2-3] rows. Kids, Series: "Kids Series", the seasonal row, "Cartoons": [2-3] rows.
  - Loading: [3] skeleton rows; failure: [1] `ProblemView` "Couldn't load movies right now." / "Couldn't load series right now." with "Try again".
  - Verify: the row lists and their order come from Catalog.kt:98-134 and Seasonal.kt:80-168, 226-235; nothing is added by this screen.
- **Confidence**: medium (pivot scrolling and the card's library defaults need checking on device, as on Home; the cache-across-profiles behaviour needs a decision)
- **Vega Implementation Notes**:
  - Share the spotlight, rows, skeleton and banner components with screen:HomeScreen; this screen only differs in what it loads and in having no Continue Watching, Surprise me, reminders or rest-to-preload.
  - Show the rows as soon as they are filtered for watched titles, then replace them once the seasonal row is re-ordered by taste (two renders, as :257-261).
  - Keep `BrowseCache` keyed by kind, as the FOS app does, unless the user decides to reset it on a profile switch like Home's cache (VEGA_TODO.md).
  - The seasonal row's title and query depend on the device's local date when the tab loads (shared_module:Seasonal); a tab kept in the cache does not change its seasonal row until the app restarts, as on Fire TV.

## Screen: CollectionsScreen (Composable)
- **unit_id**: screen:CollectionsScreen
- **Purpose**: The Collections tab (Shell, App.kt:244): "every ready-made set, a row per group (Malayalam, Franchises, Holidays…). Selecting one opens it as a grid that keeps loading as you scroll" (ui/Collections.kt:48-50). A heading and subtitle, then one row of set cards per group; each card shows the set's first three posters fanned out, its name and its line. Sets marked `mature` are hidden on a restricted profile.
- **Screen Type**: rows
- **Vega Layout Pattern**: Vertical `FlatList` of horizontal rows (`port_tv_app_to_vega_native_ui_components_mapping.md`: Compose `TvLazyColumn` → `FlatList`, `TvLazyRow` → `Carousel` or `FlatList horizontal`); no spotlight.
- **Layout**: Compose (inline): `CollectionsScreen` ui/Collections.kt:48-92, `CollectionCard` :94-115; shared UI described in screen:HomeScreen (`ReportTop`, `PivotScroll`, `SectionTitle`, `FocusCard`, `Art`, `RowSkeleton`) and screen:ProfilePicker (`ProblemView`).
- **Navigation Params**:
  - → screen:CollectionScreen: a `CollectionSet` object (`Nav.push(Screen.Collection(set))`), held on `Nav.stack` in memory as in screen:Shell. The destination gets the set's feed from `Collections.feed(set, maturity)`, the same object this card already filled (shared_module:Collections keeps one per set and level).
- **Components**:
  - `PivotScroll(fraction = 0.3)` (:67) around a `LazyColumn` (fill screen, `focusRestorer()`, padding 70dp top, 40dp bottom, :68) of:
    1. `head`: a `Column` with two `Text`s, "Collections" and "Ready-made sets to scroll through. New releases join them on their own." (:69-74)
    2. when the list is loaded: one item per visible group (keyed by group id): a `Column` of `SectionTitle(group.title)` and `PivotScroll(offset = 40dp)` around a `LazyRow` of `CollectionCard`s keyed by set id (:77-86)
    3. when loading failed: `ProblemView("Couldn't load the collections right now.")`, Try again → load again (:87)
    4. otherwise (loading): three `RowSkeleton()`s (:88)
  - `CollectionCard` (:96-115): a `FocusCard` holding a `Column` of a `Box` with up to three poster `Box`es (each with `Art`) or one empty placeholder `Box`, then two `Text`s (name, subtitle).
- **Android APIs**:
  - `LazyColumn` + `focusRestorer()` → vertical `FlatList`; `LazyRow` → `FlatList horizontal` keyed by set id; `PivotScroll` (`BringIntoViewSpec`) → focus-driven `scrollToOffset`, `manual_review` as recorded in screen:HomeScreen. `rewrite`.
  - tv-material `Card` (`FocusCard`) → `Pressable` with focus styles (Compose `Card` → `Pressable`, `port_tv_app_to_vega_native_ui_components_mapping.md`). `rewrite`.
  - `Modifier.offset` + `zIndex` + `scale` on the posters (:105) → absolute-positioned `View`s with `left`, `zIndex` and `transform: [{ scale }]` (scale about the centre, Compose's default pivot). `rewrite`.
  - `LaunchedEffect(attempt)` (:58-65) → `useEffect` on an attempt counter; `remember(set.id, maturity)` + `LaunchedEffect(feed)` (:97-98) → `useMemo` + `useEffect` that calls `loadMore()` once when the feed is empty. `rewrite`.
  - `DebugLaunch.collection` (:63-64): a debug launch extra that opens a set → shared_module:DebugLaunch (`manual_review`: debug launches have no Vega form, as recorded there).
  - coil (`Art`) → `Image` with `source={{ uri }}`. `rewrite`.
- **Data Models**:
  - Endpoint: `GET {BINGE_URL}/collections.json` (`Collections.load()`, data/Collections.kt:61-65; `DebugLaunch.collectionsUrl` replaces the URL in debug launches), no auth; fixture `analysis/fixtures/collections_json.json` (API.md:170): `{ version, groups[9]{ id, title }, collections[127]{ id, group, title, subtitle, sources[], order?, limit?, mature? } }` → `CollectionsFile` (shared_module:Collections). Fields → UI: `groups[].title` → the row heading; `collections[].title` → the card's name; `subtitle` → the card's line; `group` → which row; `mature` → hidden on a restricted profile.
  - Each card's posters: the set's feed (`Collections.feed(set, AppModel.maturity)`, `loadMore()` once when empty), which reads the set's TMDB sources and matches them to the catalog (shared_module:Collections; API.md:171; fixtures `discover_movie.json`, `trending_movie_week.json`, `collection_86311.json`, `person_525_movie_credits.json`, `movie_1003596.json`). The card shows `feed.items[0..2].poster`.
  - `restricted` = `AppModel.maturity != Maturity.ALL` (:66) → `file.visible(restricted)`.
  - State: `file` (null while loading), `failed`, `attempt` (Try again bumps it). `Collections.load()` caches the list for the app's run after the first success.
- **Text Input**: none
- **Behavior Patterns**:
  - `LAZY_LIST_FOCUS_RESTORE` (P1): `LazyColumn` + `focusRestorer` (:68) → `lastFocusedIndex` ref + `useFocusEffect` + `FocusManager.focus()`. Coming back from a set restores the card through `FocusMemory` (shared_module:Nav).
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): focusable cards with `onFocusChanged` (`FocusCard`) → `onFocus`/`onBlur`.
  - `MATERIAL_CARD_FOCUS` (P1, the Compose form): card scale and white border (`FocusCard`).
  - `SCROLL_LISTENER` (P2): `ReportTop` (:57) → `FlatList` `onScroll`.
  - Each card starts loading its set when it is first composed (`LazyRow` composes the cards on screen and a few beyond), so scrolling a row loads the sets coming into view.
- **Sidebar Collapse Check**: n/a: no left sidebar or rail; the tab bar is a top bar owned by screen:Shell.
- **Commented-Code Audit**: none. The comments at :48-50, :62, :94 explain live code. :62-64 ("Debug: --es collection <id> opens that set") is live code behind a debug launch extra, recorded under Android APIs, not commented-out code.
- **Navigation Audit**:
  - → screen:CollectionScreen — OK on a set card (`Nav.push(Screen.Collection(set))`) — `ui/Collections.kt:99`
  - → screen:CollectionScreen — debug launch extra `collection` naming a set, once the list loads (`Nav.push(Screen.Collection(it))`) — `ui/Collections.kt:64` (debug launches are `manual_review`, shared_module:DebugLaunch)
  - Not navigation: Try again reloads the list (:87). `Screen.Collection` → screen:CollectionScreen is recorded in screen:Shell (App.kt:385).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (`Palette.background`, Theme.kt:24), drawn by screen:Shell's root
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): the heading and the card's name
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.surface` #12151D, `Palette.raised` #1A1F2B, `Palette.muted` #FFFFFF at 62% (Theme.kt:25-28); `Dimens.edge` 40dp, `rowGap` 20dp (Theme.kt:35-36)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (screen:Shell's tab bar floats over the top; the list starts 70dp down, :68)
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: one vertical list filling the screen, padding 70dp top and 40dp bottom: the heading block, then the group rows (or the skeletons / the retry view). Focused items settle 30% down the list (`PivotScroll` fraction 0.3, with the 24dp top / 64dp bottom no-move zone of `PivotScroll`).
  - **Per-element geometry**:
    - Heading block (:70): padding 40dp left/right, 14dp bottom; title and subtitle 6dp apart.
    - Group row: `SectionTitle` (40dp side padding, as screen:HomeScreen); the cards' row: content padding 40dp left/right, 14dp top/bottom, cards 20dp apart.
    - `RowSkeleton`, `ProblemView`: as screen:HomeScreen / screen:ProfilePicker.
  - **Cell/tile geometry**: one cell type, the set card (`CollectionCard`, :99-114):
    - box 250×214dp, corner radius 12dp, fill #12151D (`FocusCard` container colour), inner padding 12dp, children stacked 8dp apart.
    - poster fan: a box the card's inner width × 120dp. Up to three posters, each 80×120dp, corner radius 6dp, fill #1A1F2B under the art, cropped to fill: the first at x 0, the second at x 56dp, the third at x 112dp; the first on top (z 3, 2, 1); scaled 1.0, 0.92, 0.84 about each poster's centre. No posters yet → one empty 80×120dp box, radius 6dp, #1A1F2B.
    - name: one line, "…"; subtitle: up to 2 lines, "…".
    - spacing between cards: 20dp (`Dimens.rowGap`, dp).
  - **Colors**: heading and name #FFFFFF; subtitle and the heading's line #FFFFFF at 62%; card #12151D; poster placeholders #1A1F2B; row heading #FFFFFF at 92%; focus border #FFFFFF, glow #FFFFFF at 45%; poster fallback (no art) #1A1F2B → #12151D with the title at 62% (`Art`).
  - **Fonts**:
    - "Collections" (:71): `Type.hero` → 34sp, ExtraBold, line height 38sp (Theme.kt:44)
    - subtitle line (:72): `Type.callout` → 13sp, line height 18sp (Theme.kt:49)
    - row heading: `Type.section` → 18sp, SemiBold (Theme.kt:46)
    - card name (:111): `Type.callout` with SemiBold → 13sp, SemiBold, line height 18sp
    - card subtitle (:112): `Type.caption` → 11sp, line height 15sp (Theme.kt:50)
    - family: system default
  - **Button styles**: none of its own (`ProblemView`'s "Try again" `Pill`, as screen:ProfilePicker).
  - **Focus states**: set card (`FocusCard` with a 12dp shape): scale 1.08 (1.06 with Lighter effects), a 3dp #FFFFFF border following the 12dp corners, a #FFFFFF 45% glow of 14dp elevation (none with Lighter effects) (Components.kt:107-112). Unfocused border and pressed scale: tv-material defaults → `manual_review`, as screen:HomeScreen.
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Card posters (:107) | runtime TMDB poster URLs (`Title.poster`, w500, else the catalog's `poster_url`) | n/a (remote content, not an app asset) | `Image` with `source={{ uri }}` from the feed |
  | `ProblemView` icon | `Icons.Rounded.WifiOff` (material-icons-extended, build.gradle.kts:85) | `framework_resident`, as in screen:ProfilePicker | SVG icon component, 34dp, #F5C451 |
- **Vega Screen**: `CollectionsScreen` (`src/screens/CollectionsScreen.tsx`) with `CollectionCard` (`src/components/CollectionCard.tsx`).
- **Data Inventory**:
  - Heading: "Collections"; line: "Ready-made sets to scroll through. New releases join them on their own."
  - Rows: [9] groups in file order, cards = sets in file order (captured `collections_json`; no restriction / restricted profile):
    - "Around the world": 15 / 15 (first: Malayalam, Bollywood, Tamil cinema)
    - "Franchises": 41 / 32 (Marvel Studios, DC, Star Wars…)
    - "Holidays": 6 / 5 (Christmas, Halloween, Thanksgiving…)
    - "Top lists": 5 / 5 (All-time top 100, Top rated series, Trending this week…)
    - "Moods & themes": 31 / 24 (Superheroes, Heists, Time travel…)
    - "Studios": 9 / 7 (Pixar, Studio Ghibli, Disney Animation…)
    - "Directors": 7 / 4 (Christopher Nolan, Quentin Tarantino, Steven Spielberg…)
    - "Stars": 8 / 8 (Shah Rukh Khan, Rajinikanth, Vijay…)
    - "Decades": 5 / 5 (The 70s, The 80s, The 90s…)
    - Total 127 cards (105 on a restricted profile). Each card: [0-3] posters from its feed.
  - Loading: [3] skeleton rows; failure: [1] `ProblemView` "Couldn't load the collections right now." with "Try again".
  - Verify: counts read from the captured file, which the app downloads at run time; a new set on the site shows without an app update.
- **Confidence**: medium (pivot scrolling and the card's library defaults, as on Home; the poster fan's scale pivot to check against the Fire TV look)
- **Vega Implementation Notes**:
  - The list comes from the site at run time: never bundle or re-type `collections.json`; render whatever groups and sets it holds, in its order.
  - Keep one feed per set and maturity level for the app's run (shared_module:Collections), so the card's posters and the set page share their titles.
  - The Fire TV tab is a row per group with all sets; it does not follow the website's newer topic-tile page (CLAUDE.md, Collections). Port the Fire TV layout.

## Screen: SportsScreen (Composable)
- **unit_id**: screen:SportsScreen
- **Purpose**: The Sports tab (Shell, App.kt:245; left out on kids profiles, App.kt:199). "Mirrors the website's / Apple TV's Sports page: spotlight game, category chips, a row per league, 24/7 channels and ESPN scores. Games play right here: a game's feeds are raced like movie servers" (ui/Sports.kt:114-116). From top to bottom:
  - a spotlight on a game that is on now;
  - a line for messages;
  - the Multiview bar while games are picked;
  - the admin announcement;
  - chips: Hide scores, then the sports;
  - "Your teams" (ESPN scores for followed teams);
  - "Live Now";
  - one row per league with games live or starting within 24 hours;
  - "24/7 Sports Channels";
  - "Scores" (every ESPN scoreboard game).

  OK on a live game plays it. OK on an upcoming one says when it starts. Holding OK on a game opens Watch / Add to Multiview; holding OK on a score opens Follow / Unfollow for its teams. The schedule refreshes every 30 seconds while nothing is open on top.
- **Screen Type**: rows (with carousel hero), as classified in Step 4. The "hero" here is one featured game (`Spotlight`), not a rotating carousel.
- **Vega Layout Pattern**: Vertical `FlatList` of rows, spotlight first (Step 4): a spotlight and horizontal rows (`port_tv_app_to_vega_native_ui_components_mapping.md`: Compose `TvLazyColumn` → `FlatList`, `TvLazyRow` → `Carousel` or `FlatList horizontal`), as screen:HomeScreen.
- **Layout**: Compose (inline): `SportsScreen` ui/Sports.kt:117-309, `GameRow` :311-322, `SportArt` :324-352, `StatusPill` :354-361, `ScoreChip` :363-371, `GameCard` :373-396, `Spotlight` :398-414, `ScoreCard` :416-437, `sportIcon` :82-96, `liveRequest` :98-99, `whenLabel` :101-110, `SportsCache` :112. Shared UI:
  - described in screen:HomeScreen: `ReportTop`, `PivotScroll`, `SectionTitle`, `FocusCard`, `ActionSheet`, `AnnouncementBanner`;
  - described in screen:ProfilePicker: `Pill`;
  - described in screen:SignInScreen: `ActionButton`;
  - described here at its first use: `Spinner` (ui/Player.kt:232-239).
- **Navigation Params**:
  - → screen:PlayerScreen: a `PlayRequest` object from `liveRequest(game, servers)` (:98-99): `title` = `Title(MediaKind.MOVIE, 0, game.title)`, `liveStreams` = the game's servers from `SportsFeed.servers(game)`, `subtitle` = "LIVE · {league}", `game` = the `SportGame`. It is passed through `Nav.play`, an object held on `Nav.stack` in memory as in screen:Shell, not primitives. The player races `liveStreams` instead of movie servers (`PlayRequest.isLive`, player/Servers.kt:28).
  - → screen:MultiviewScreen: the picked `SportGame` list, 2 to 4 games (`Nav.push(Screen.Multiview(multi))`), held on `Nav.stack` in memory. The destination asks `SportsFeed.servers(game, limit)` for each tile's servers (Multiview.kt:123).
- **Components**:
  - `ReportTop(listState)` (:132): reports `atTop` and scrolls to the top on request (shared_module:TabChrome), as screen:HomeScreen.
  - `PivotScroll(fraction = 0.22)` (:210) around a `LazyColumn` (fill screen, `focusRestorer()`, bottom padding 40dp, :211) of items, in order:
    1. `spotlight` (:212-216): `Spotlight(featured, …)` when there is a featured game; else, before the first load, a placeholder `Box` (full width, 320dp, #12151D); else a 70dp `Spacer`.
    2. `message` (:217): the current message, when there is one.
    3. `multi` (:218-226): the Multiview bar, while games are picked. It holds a grid icon; the picked titles joined by "  ·  "; `Pill` "Watch {n} at once" (selected, play icon, enabled at 2+, opens Multiview); `Pill` "Clear" (empties the pick).
    4. `announcement` (:227): `AnnouncementBanner()` (renders nothing without an announcement).
    5. `chips` (:228-239): `PivotScroll(offset = 40dp)` around a `LazyRow` of `Pill`s. First "Hide scores" (or "Scores hidden", selected, while hidden), which flips the setting. Then, only when there are 2+ sports besides "All": "All" and each sport, selected when it is the current one, each sport with its icon (`sportIcon`).
    6. `your-teams` (:241-260), when the profile follows teams (`TeamCenter.teams`) and the chip is "All": `SectionTitle("Your teams", the teams' abbreviations, else names, joined by "  ·  ")`. Below it either "No games today for your teams. You'll get a banner when one starts or gets close.", or a row of `ScoreCard`s (key `yt:{event id}`) for every scoreboard game with a followed team, ordered live, upcoming, final.
    7. `live` (:261), when there are live games that aren't 24/7: `GameRow("Live Now · {count}")`.
    8. one `GameRow` per league (:262-265), keyed `league:{name}`, for games live or starting within 24 hours (not 24/7). The subtitle is "{n} live now" when any is live, else "Next: {whenLabel(first start)}".
    9. `channels` (:266): `GameRow("24/7 Sports Channels")` of the 24/7 games.
    10. `scores` (:267-283), when the chip is "All" and any scoreboard has games: `SectionTitle("Scores")` and a row of `ScoreCard`s for every scoreboard game (key: event id), ordered live, upcoming, final.
    11. (:284-287) when loaded with no playable game but some scores: "Couldn't load the game streams just now. Scores are below; streams usually come back within a minute."
    12. (:288) when loaded with neither: "No games right now. Check back closer to game time."
  - `GameRow(heading, subtitle, games, …)` (:311-322): `SectionTitle(heading, subtitle)` and `PivotScroll(offset = 40dp)` around a `LazyRow` of `GameCard`s keyed by game id. OK → `activate`, hold → the game's menu, focus → `prewarm`.
  - `GameCard` (:373-396): a `FocusCard` (232×178dp). Its top part (130dp) is `SportArt` with `StatusPill` top-left, the Multiview grid badge top-right when the game is picked, and the `ScoreChip` bottom-left when ESPN has the game and it has started. While the game is starting, a 16dp `Spinner` sits bottom-right. Its bottom part is the title and "{league}  ·  {n} server(s)".
  - `Spotlight` (:398-414): 320dp high, full width. `SportArt(large)`, a left-to-right shade, a bottom fade, and bottom-left the `StatusPill` (+ `ScoreChip`), the title, "{league}  ·  {n} server(s)", and two `ActionButton`s: "Watch live" (or "Starting…") and "Add to Multiview" (or "In Multiview").
  - `SportArt(game, large)` (:324-352), one of three looks:
    - with both team logos: the two team colours split diagonally, then away logo, "vs", home logo;
    - with a poster: the poster shown whole over a two-colour gradient;
    - otherwise: the gradient with the sport's icon.
  - `StatusPill` (:354-361): "24/7", "LIVE" (with a white dot), or the start ("Today 7:30 PM", "Tomorrow 1:00 PM", "Sat 3:30 PM") or "Soon".
  - `ScoreChip` (:363-371): "{away abbr} {away score} – {home score} {home abbr} {status}", or with scores hidden "{away abbr} vs {home abbr} {status}".
  - `ScoreCard` (:416-437): a `FocusCard` (220×124dp). The header has a red live dot, ESPN's short status ("Final", "Q3 4:12", "8:00 PM ET") and a gold play icon when binge. has streams for it. Then one row per team (away, then home): logo, name, score. Scores are hidden before the start and while scores are hidden; a losing team's name is dimmed once final.
  - Two `ActionSheet`s (the press-and-hold menu, Home.kt:389, as screen:HomeScreen):
    - a score's (:292-302): heading = the event's short name, else "Follow a team"; per team a `Pill` "Follow {name}" (filled star) or "Unfollow {name}" (outlined star);
    - a game's (:303-308): heading = the game's title; "Watch" (live games only, play icon) and "Add to Multiview" / "Remove from Multiview" (grid icon).
  - `Spinner(size, color = white)` (ui/Player.kt:232-239): a 270° arc, stroke 10% of the size with round caps, turning once every 900 ms, linearly, without end.
- **Android APIs**:
  - `LazyColumn` / `LazyRow` → `FlatList` / `FlatList horizontal` (ui components mapping). `rewrite`.
  - `Modifier.focusRestorer()` (:211) → the `LAZY_LIST_FOCUS_RESTORE` recipe (see Behavior Patterns). `rewrite`.
  - `FocusCard` (tv-material3 `Card` with `onLongClick` and `onFocusChanged`) and `Pill` (tv-material3 `Button` with `onLongClick`) → `Pressable` with focus styles, `onFocus`, `onLongPress`, as screen:HomeScreen / screen:ProfilePicker. Vega sends no long-press key event; if `onLongPress` does not fire from the remote, use the 500 ms key-down-to-key-up pattern of `port_tv_app_to_vega_focus_management_mapping.md` (VEGA_TODO "Holding OK"). `rewrite`.
  - `androidx.compose.ui.window.Dialog` (through `ActionSheet`) → `Modal` (ui components mapping: `AlertDialog` / `PopupWindow` → `Modal`). `rewrite`. Scrim colour: `manual_review`, as screen:HomeScreen.
  - coil `AsyncImage` (team logos, posters) → `Image` with `source={{ uri }}` (ui components mapping: `Coil` → `Image`). `ContentScale.Fit` → `resizeMode="contain"`. `rewrite`.
  - `Brush.linearGradient` / `horizontalGradient` / `verticalGradient` (:331, :341, :347, :402-403) → `experimental_backgroundImage` with `linear-gradient()`. `rewrite`.
    - Compose's default `linearGradient` runs from the box's top-left corner to its bottom-right corner, along the diagonal. CSS `to bottom right` does not do that on a non-square box: it puts the 50% line through the other two corners.
    - So use the angle `90° + atan(height / width)` from the measured size (`onLayout`). That is ≈ 119.3deg for the card's 232×130dp art, and ≈ 108.4deg for a 960×320dp spotlight.
  - `Icons.Rounded.*` (material-icons-extended, build.gradle.kts:85) → `framework_resident`: SVG components transcribed from the icon set's real paths (see Asset Bindings). `androidx.tv.material3.Icon` default tint → the content colour #FFFFFF. `rewrite`.
  - `Canvas` + `drawArc` + `rememberInfiniteTransition` (`Spinner`, Player.kt:233-238). No KB entry covers Compose `Canvas` or infinite transitions; a grep for `Canvas|drawArc|infiniteRepeatable` in the port KB found only the orchestrator. The nearest mapping is `ProgressBar` → `ActivityIndicator` (ui components mapping), but that is the platform's own spinner, not this one.
    - To keep the app's look: draw the 270° arc with react-native-svg (`Path` or `Circle` with a dash), stroke 10% of the size, `strokeLinecap="round"`.
    - Rotate it with `Animated.loop(Animated.timing(…, { duration: 900, easing: Easing.linear, useNativeDriver: true }))` on `transform: rotate` only. The behavior patterns mapping's RN 0.83 rule says not to mix drivers on one `Animated.View` (SIGABRT).
    - `rewrite`.
  - Compose state (`remember { mutableStateOf }`, `remember(boards)`, `LaunchedEffect(Unit)`, `rememberCoroutineScope`) → `useState`, `useMemo`, `useEffect`, async functions (`port_tv_app_to_vega_native_state_management_mapping.md`). `rewrite`. Two details:
    - The refresh loop (:187-208) → a `useEffect` whose async loop ends in its cleanup.
    - `Job.cancel()` on the pending warm-up (:163, :174) → clear its timer and ignore its result (an "active" flag), since a JS promise can't be cancelled.
  - `SportsCache` (`private object`, :112) → module-level variables: the last games and scoreboards, kept while the app runs. `rewrite`.
  - `java.text.SimpleDateFormat("h:mm a" / "EEE h:mm a", Locale.US)` and `java.util.Calendar` `DAY_OF_YEAR` / `YEAR` (`whenLabel`, :101-110) → `Date` and `Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })` / `{ weekday: 'short', … }`. `rewrite`. No KB entry covers date formatting, and Hermes' `Intl` support on Vega is unconfirmed (as for shared_module:PlaybackPrefs and shared_module:IsoDate), so check on the device.
  - `System.currentTimeMillis()` → `Date.now()`. `rewrite`.
  - `PivotScroll` (ui/Theme.kt:69-99, `BringIntoViewSpec`) → no KB mapping: `manual_review`, as screen:HomeScreen (VEGA_TODO "Where focus scrolls to").
  - Debug launches (`DebugLaunch.live`, `DebugLaunch.multi`, :198-205) → shared_module:DebugLaunch (`manual_review`: launch arguments).
- **Data Models**:
  - Remote data comes through shared modules (each records its endpoints; Step 7c credits this screen through these names):
    - shared_module:SportsFeed → PPV `GET https://api.ppv.st/api/streams`; StreamFree `GET https://streamfree.top/api/v1/streams`; TimStreams `GET https://tim-streams.com/api/live-upcoming` and `GET https://tim-streams.com/api/channels`; ESPN college scoreboards `GET https://site.api.espn.com/apis/site/v2/sports/{football/college-football | basketball/mens-college-basketball | basketball/womens-college-basketball}/scoreboard?…`.
    - shared_module:Scoreboard → `GET https://site.api.espn.com/apis/site/v2/sports/{league.path}/scoreboard` for the 9 leagues of `League.all` (:193).
    - shared_module:TeamCenter → `GET {SUPABASE_URL}/rest/v1/followed_teams` (`teams`), insert/delete through `toggle`.
    - shared_module:Announcements (through `AnnouncementBanner`) and shared_module:ServerSwitches (`server_config`, inside the feed).
  - `SportGame` (fields and rules in shared_module:SportsFeed) → the UI:
    - `title` → card and spotlight title, menu heading, Multiview bar;
    - `league` → row grouping, the card's line, "LIVE · {league}";
    - `streams.size` → "{n} server(s)";
    - `category` → chips and the icon art;
    - `isLive` / `is247` / `startsAt` → `StatusPill`, row membership and order;
    - `logos` [home, away] → the art's logos (away drawn first);
    - `colors` → the art's two colours;
    - `poster` → the art's poster;
    - `teamTokens` → matching to ESPN events.
  - `Scoreboard.Event` (shared_module:Scoreboard) → the UI:
    - `status.type.shortDetail` → status text;
    - `status.type.state` ("pre" / "in" / "post") → `isLive`, `isFinal`, whether scores show;
    - `competitors[]` → `away` / `home`, each with `team.abbreviation` (chip), `name` (card row), `score`, `winner` (dimming), `team.logo` (22dp logo), `team.id` (follow);
    - `shortName` → the follow sheet's heading and messages;
    - `sortRank` → order.
  - `FollowedTeam { teamName, teamAbbr? }` (shared_module:TeamCenter) → the "Your teams" subtitle.
  - `PlayRequest` (player/Servers.kt:16-30; the player's model, recorded with screen:PlayerScreen) → built by `liveRequest` as under Navigation Params.
  - Fixtures (`analysis/fixtures/`):
    - `api_streams.json` (PPV: 12 categories, 77 streams), `api_v1_streams.json` (StreamFree: 26 streams), `api_live_upcoming.json` (TimStreams: 20 events), `api_channels.json` (TimStreams: 218 channels) (API.md, SportsScreen row);
    - `apis_site_v2_sports_football_nfl_scoreboard.json` (16 games, all "pre"), `apis_site_v2_sports_basketball_nba_scoreboard.json` (15, all "pre"), `apis_site_v2_sports_basketball_mens_college_basketball_scoreboard.json` (2: 1 "in", 1 "pre").
- **Text Input**: none
- **Behavior Patterns**:
  - `LAZY_LIST_FOCUS_RESTORE` (P1): `LazyColumn` + `focusRestorer` (:211) → `lastFocusedIndex` ref + `useFocusEffect` + `FocusManager.focus()`. Coming back from the player or Multiview restores the exact card through `FocusMemory` (shared_module:Nav, `FocusCard`'s `rememberFocus`).
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): focusable cards with `onFocusChanged` (`FocusCard`, Components.kt:104; `onFocus` = `prewarm`, :318) → `onFocus`/`onBlur`.
  - `MATERIAL_CARD_FOCUS` (P1, the Compose form): card scale and white border (`FocusCard`) → `Animated` scale + `borderWidth`/`borderColor` (Focus Contract).
  - `PROGRAMMATIC_FOCUS` and `DPAD_KEY_OVERRIDE` (P1), inside `ActionSheet` (its first action takes focus, and its OK guard), as screen:HomeScreen.
  - `SCROLL_LISTENER` (P2): `ReportTop` (:132) → `FlatList` `onScroll`.
  - Resting on a live game card: after 900 ms, `SportsFeed.servers(game)` and `Warmup.prepare(liveRequest(game, servers))`, so Play is near-instant (:171-180). A new focus or a press cancels the pending one. After every refresh the featured game is prewarmed too (:197).
  - The refresh loop (:187-208):
    - While any page is open on top (`Nav.stack` not empty), it checks again every 5 s and does nothing: "the refresh competes with the video for the TV's CPU" (:189-190).
    - Otherwise it loads the feed and all 9 scoreboards at once, stores them (also in `SportsCache`), marks the page loaded, prewarms the featured game, acts on the debug extras, and waits 30 s.
    - The first paint uses `SportsCache` when it has games, so returning to the tab shows the last schedule at once.
- **Sidebar Collapse Check**: n/a: no left sidebar or rail; the tab bar is a top bar owned by screen:Shell.
- **Commented-Code Audit**: none. The comments at :114-116, :127, :144-145, :156, :171, :189-190, :231, :240, :339-340 and :365 explain live code; no statement, handler or UI block is commented out.
- **Navigation Audit**:
  - → screen:PlayerScreen — `play(game)` (:161-170), which resolves the game's servers and opens the player, or says "Couldn't find a stream for {title} right now." when there are none. Its triggers: OK on a live game card (`activate`, :185, via :318); "Watch live" in the spotlight (:213); "Watch" in a game's menu (:305); OK on a score card whose game binge. has (:253-254, :276-277); the debug extra `live` (:199). — `ui/Sports.kt:168`
  - → screen:MultiviewScreen — "Watch {n} at once" in the Multiview bar, enabled with 2+ games (`Nav.push(Screen.Multiview(multi))`) — `ui/Sports.kt:223`
  - → screen:MultiviewScreen — debug launch extra `multi`, when 2+ live or 24/7 games match its words — `ui/Sports.kt:204` (debug launches are `manual_review`, shared_module:DebugLaunch)
  - Not navigation:
    - OK on a game that hasn't started shows "{title} starts {Today 7:30 PM | …}." (:185).
    - OK on a score card without a game shows "That game has ended." or "No streams for {short name} yet." (+ " They usually appear shortly before start." in the Scores row) (:254, :277).
    - Chips filter the page in place. "Hide scores" flips a setting.
    - "Add to Multiview" / "Clear" change the pick.
    - Holding OK opens a menu (`ActionSheet`, a dialog, not a screen).
    - Follow / Unfollow calls `TeamCenter.toggle` (:298).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (`Palette.background`, Theme.kt:24), drawn by screen:Shell's root; the spotlight's shading fades to it
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): titles, icons without a tint
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.surface` #12151D, `Palette.raised` #1A1F2B, `Palette.gold` #F5C451, `Palette.muted` #FFFFFF at 62%, `Palette.live` #E5383B (Theme.kt:25-30); `Dimens.edge` 40dp, `rowGap` 20dp (Theme.kt:35-36)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (screen:Shell's tab bar floats over the top; the spotlight, or a 70dp spacer when there is none, sits under it)
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: one vertical list filling the screen, bottom padding 40dp, items stacked in the order under Components. Rows are a heading line (`SectionTitle`) over a horizontal list. In the spotlight, later layers paint on top: art, then the left shade, then the bottom fade, then the text column. In a card's art, the art is drawn first, then the top row and the bottom row.
  - **Per-element geometry**:
    - Spotlight (:400-413):
      - box: full width × 320dp;
      - left shade: horizontal gradient, #0B0D12 at 95% → #0B0D12 at 35% → transparent, evenly spaced;
      - bottom fade: vertical, transparent from the top to 50%, then → #0B0D12 at 100%;
      - text column: anchored bottom-left, padding 40dp left and 14dp bottom, at most 450dp wide, children 8dp apart:
        - the pills row (8dp apart);
        - the title, at most 2 lines with "…";
        - the meta line;
        - the buttons row (12dp apart, 4dp top padding).
    - Spotlight art (`SportArt` large):
      - logos: row anchored centre-right with 90dp right padding, 26dp apart, logos 100×100dp;
      - poster: anchored centre-right, 40dp right padding, at most 430dp wide, 240dp high, corners 10dp, shown whole (`Fit`). In RN give the `Image` an explicit width of `min(430, 240 × aspect)` from its loaded size;
      - icon: 70dp, centred.
    - Card art (`SportArt`): logos row centred, 12dp apart, logos 46×46dp; poster filling the 232×130dp box, shown whole; icon 36dp centred.
    - Diagonal split (logos): the two colours with a hard edge from 49% to 51% along the diagonal (stops 0→first, 0.49→first, 0.51→second, 1→second). Otherwise a smooth first → second diagonal gradient. The colours are the game's first two `colors` (6-digit hex), else #26304A and #121620.
    - "vs" between logos: see Fonts; colour #FFFFFF at 85%.
    - `StatusPill`: fully rounded, padding 7dp × 3dp, children centred, 4dp apart; the live dot is 5×5dp white.
    - `ScoreChip`: fully rounded, padding 7dp × 3dp, one line.
    - Message line (:217): padding 40dp left/right, 6dp top/bottom.
    - Multiview bar (:219-225): outer padding 40dp left/right, 6dp top/bottom; full width; fill #12151D, corners 12dp; inner padding 16dp × 10dp; children centred vertically, 10dp apart. Grid icon 18×18dp, the titles (one line, "…", take the rest), then the two pills.
    - Chips row (:230): content padding 40dp left/right, 10dp top/bottom; pills 8dp apart.
    - Game rows, "Your teams" and Scores rows (:250, :272, :317): `SectionTitle` (padding 40dp left/right; heading and subtitle bottom-aligned, 10dp apart), then content padding 40dp left/right, 14dp top/bottom, cards 20dp apart.
    - "No games today…" line (:247-248): padding 40dp × 10dp. "Couldn't load the game streams…" (:285-286): padding 40dp × 6dp. "No games right now…" (:288): padding 40dp on all sides.
    - Loading placeholder (:214): full width × 320dp, #12151D.
    - `ActionSheet`: centred dialog, fill #1A1F2B, corners 16dp, padding 22dp, at least 260dp wide, children 10dp apart: heading (at most 2 lines), a 2dp spacer, the pills stacked (as screen:HomeScreen).
  - **Cell/tile geometry**:
    - Game card (`GameCard`, :374-395):
      - box: 232×178dp, `FocusCard` with its default 8dp corners and #12151D container;
      - top: art box full width × 130dp;
      - top row: padding 8dp, centred vertically: `StatusPill` left, a spacer, the Multiview badge right when picked (`GridView` icon 14×14dp tinted #F5C451, padding 4dp, on a black 60% circle, 22dp overall);
      - bottom row: anchored bottom-left, full width, padding 8dp, centred vertically: `ScoreChip` left (event found and not "pre"), a spacer, `Spinner` 16dp right while this game is starting;
      - info: full width, fill #12151D, padding 9dp × 6dp, filling the remaining 48dp: title (one line, "…"), then "{league}  ·  {n} server" / "servers" (one line);
      - no hover overlay.
    - Score card (`ScoreCard`, :418-435):
      - box: 220×124dp, `FocusCard` default 8dp corners; column filling it, fill #12151D, padding 12dp × 10dp, children 6dp apart;
      - header row (centred, 6dp apart): a live dot 7×7dp #E5383B (live only), the status (one line, takes the rest), a `PlayArrow` icon 16dp #F5C451 (accessibility label "Watch") when binge. has streams;
      - then away and home rows (centred, 8dp apart): logo 22×22dp when there is one, name (one line, takes the rest), score.
    - Pills (chips, Multiview bar, sheets): as screen:ProfilePicker (pill, padding 18dp × 8dp, icon 16dp + 6dp gap, 40dp high).
    - Spotlight buttons: `ActionButton` as screen:SignInScreen / screen:HomeScreen (radius 8dp, padding 18dp × 9dp, icon 18dp + 8dp gap).
  - **Colors**:
    - #0B0D12 background (shading targets);
    - #12151D card info area, score card, Multiview bar, loading placeholder;
    - #1A1F2B sheets;
    - #FFFFFF titles, names, pill and chip text, live dot;
    - #FFFFFF at 92% row headings (`SectionTitle`, Components.kt:85);
    - #FFFFFF at 62% (`Palette.muted`) row subtitles, card meta line, the spotlight's meta line, score status (not live), empty-state lines;
    - #FFFFFF at 55% a losing team's name once final (scores showing);
    - #FFFFFF at 85% "vs" and the sport icon over art;
    - #F5C451 the message line, the Multiview badge, the score card's play icon, selected pills;
    - #E5383B the live pill fill, the live dot and the live status text on score cards;
    - black at 70% an upcoming game's pill, at 75% the score chip, at 60% the Multiview badge's circle;
    - art fallback #26304A / #121620.
    - The losing team's row also gets a transparent background (:428), which shows nothing.
  - **Fonts**:
    - spotlight title (:406): `Type.hero` at 30sp → 30sp, ExtraBold, line height 38sp (Theme.kt:44)
    - spotlight meta line (:407), message (:217), Multiview titles (:222): `Type.callout` SemiBold → 13sp, line height 18sp
    - card title (:391): `Type.callout` SemiBold → 13sp / 18sp; card meta (:392): `Type.caption` → 11sp, line height 15sp (Theme.kt:50)
    - `StatusPill` (:359): `Type.caption` ExtraBold → 11sp / 15sp; `ScoreChip` (:369): `Type.caption` Bold → 11sp / 15sp
    - "vs" (:335): `Type.headline` ExtraBold → 16sp (Theme.kt:47)
    - score card status (:422): `Type.caption` SemiBold → 11sp / 15sp; team name (:430): `Type.headline` at 14sp → 14sp, SemiBold; score (:432): `Type.section` ExtraBold → 18sp (Theme.kt:46)
    - row heading: `Type.section` → 18sp, SemiBold; row subtitle: `Type.callout` → 13sp / 18sp (Components.kt:85-86)
    - "No games today…", "Couldn't load the game streams…" (:247, :285): `Type.callout` → 13sp / 18sp; "No games right now…" (:288): `Type.headline` → 16sp, SemiBold
    - `Pill`, `ActionButton`, `AnnouncementBanner`, sheet heading: as screen:ProfilePicker / screen:SignInScreen / screen:HomeScreen
    - family: system default everywhere on this screen
  - **Button styles**:
    - `ActionButton` "Watch live" (`primary`): unfocused fill #FFFFFF at 24%. "Add to Multiview" / "In Multiview": unfocused #FFFFFF at 14%. Both have a white label and icon; focused they are solid white with a black label and icon. Radius 8dp, no elevation, labels as written (Components.kt:202-211).
    - `Pill`s (default; "Scores hidden", the current sport and "Watch {n} at once" selected; "Watch {n} at once" disabled below 2 games): as screen:ProfilePicker.
  - **Focus states**:
    - Game and score cards (`FocusCard`): scale 1.08 (1.06 with Lighter effects: `Performance.focusScale`); a 3dp #FFFFFF border following the 8dp corners; a #FFFFFF 45% glow of 14dp elevation, none with Lighter effects (Components.kt:107-112). Unfocused border, pressed scale and timing: tv-material Card defaults the app does not set → `manual_review`, as screen:HomeScreen.
    - `ActionButton`: solid white with a black label, scale 1.06 (1.045 with Lighter effects). `Pill`: focused background #FFFFFF, text #000000 (as screen:ProfilePicker).
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Team logos in game art and the spotlight (:334, :336) | runtime `SportGame.logos` URLs (StreamFree `team1/team2.logo`, ESPN team `logo` in TV-channel games) | n/a (remote content, not an app asset) | `Image` with `source={{ uri }}` |
  | Game posters (:342) | runtime `SportGame.poster` URLs (PPV `poster`, StreamFree `thumbnail_url`, TimStreams `logo`) | n/a (remote content) | `Image` with `source={{ uri }}`, `resizeMode="contain"` |
  | Score card team logos (:429) | runtime ESPN `team.logo` URLs | n/a (remote content) | `Image` with `source={{ uri }}` |
  | Sport icons on chips and art (`sportIcon`, :82-96) | `Icons.Rounded.SportsFootball` (American Football), `SportsBasketball` (Basketball), `SportsSoccer` (Soccer), `SportsBaseball` (Baseball), `SportsHockey` (Hockey), `SportsMma` (Combat Sports), `SportsTennis` (Tennis), `SportsGolf` (Golf), `SportsMotorsports` (Racing), `SportsRugby` (Rugby, Australian Football), `SportsCricket` (Cricket), `SportsVolleyball` (Volleyball), `EmojiEvents` (any other) (material-icons-extended, build.gradle.kts:85) | `framework_resident` | SVG icon components, one per name, chosen by category with the same table |
  | Multiview bar icon, card badge, menu, "Add to Multiview" (:221, :382, :306, :410) | `Icons.Rounded.GridView` | `framework_resident` | SVG icon component |
  | "Watch live", "Watch {n} at once", "Watch", score card play mark (:409, :223, :305, :423) | `Icons.Rounded.PlayArrow` | `framework_resident` | SVG icon component |
  | "In Multiview" (:410) | `Icons.Rounded.Check` | `framework_resident` | SVG icon component |
  | "Follow {team}" / "Unfollow {team}" (:296) | `Icons.Rounded.Star` / `Icons.Rounded.StarBorder` | `framework_resident` | SVG icon components |
  | Live dots, pill and chip backgrounds, Multiview badge circle | drawn shapes (`CircleShape`, `RoundedCornerShape`) | `shape` | styled `View`s |
  | `Spinner` (ui/Player.kt:236-237) | drawn arc (`Canvas.drawArc`) | `shape` | react-native-svg arc with a native-driver rotation |
  | `AnnouncementBanner` icon | as screen:HomeScreen | as screen:HomeScreen | as screen:HomeScreen |
- **Vega Screen**: `SportsScreen` (`src/screens/SportsScreen.tsx`) with `GameRow`, `GameCard`, `ScoreCard`, `Spotlight`, `SportArt`, `StatusPill`, `ScoreChip` as its own components, and `Spinner` as a shared UI component (the player uses it too).
- **Data Inventory**:
  - Spotlight: 0 or 1 game.
    - The featured game is the first live, non-24/7 game that ESPN doesn't call final, preferring one ESPN shows live with logos or a poster; then any with a poster or logos; then the first of them; then the first live game.
    - Before the first load it is a 320dp placeholder; with no game it is a 70dp spacer.
    - Buttons: "Watch live" / "Starting…", "Add to Multiview" / "In Multiview".
  - Message line: 0 or 1, one of:
    - "Couldn't find a stream for {title} right now."
    - "Multiview holds up to 4 games."
    - "Added. Add one more game to watch them together."
    - "{title} starts {when}."
    - "That game has ended."
    - "No streams for {short name ?? "this game"} yet." (+ " They usually appear shortly before start." from the Scores row)
  - Multiview bar: 0 or 1, with 2 pills: "Watch {n} at once", "Clear".
  - Chips: 1 + (0, or 1 + the number of sports): "Hide scores" / "Scores hidden", then "All" and the playable games' sports (not "Other"), sorted A→Z, when there are 2+ of them.
  - Rows, in this order, each only when it has content:
    - "Your teams" (subtitle: the teams);
    - "Live Now · {n}";
    - one row per league, sorted by most live games first, then by earliest start; inside, live games first, then by start;
    - "24/7 Sports Channels";
    - "Scores".
  - Empty states: "No games today for your teams. You'll get a banner when one starts or gets close."; "Couldn't load the game streams just now. Scores are below; streams usually come back within a minute."; "No games right now. Check back closer to game time."
  - Menus:
    - a game's: "Watch" (live games only), and "Add to Multiview" or "Remove from Multiview";
    - a score's: per team (away, then home) "Follow {name}" or "Unfollow {name}". Opened from the Scores row only when signed in and the league is known; always from "Your teams".
  - Card and row counts come from the live feeds and change by the minute. The fixtures above are one sample, before the merge, the 24-hour window and the playable filter: PPV 77 streams, StreamFree 26, TimStreams 20 events, ESPN 16 NFL + 15 NBA games.
  - Verify: one `GameCard` per merged playable game in its row; one `ScoreCard` per scoreboard event.
- **Confidence**: medium (pivot scrolling and the card's library defaults, as on Home; holding OK on Vega; `Intl` date formatting to check on the device; the feed merge's speed on the JS thread)
- **Vega Implementation Notes**:
  - Everything comes from the live feeds at run time: never bundle or re-type the fixtures. Render what the merge returns, in its order.
  - Derived lists (:134-142, recomputed on each render):
    - `playable` = games with streams;
    - `categories` = "All" + their sports minus "Other", sorted;
    - `filtered` = `playable` in the chosen sport;
    - `liveGames` = live and not 24/7;
    - league rows = not 24/7 and (live or starting within 24 hours), grouped by `league`;
    - `channels` = 24/7.
  - Matching ESPN events to games (:144-155): build the token map once per scoreboard refresh (`useMemo` on the boards). "Was redone for every card on every frame, which froze the Sports page on a Fire TV" (:144-145). An event's tokens come from `SportsFeed.tokens([first name, second name], "")` over its two competitors' `displayName ?? shortDisplayName`. A game matches when its `teamTokens` are equal.
  - `play` (:161-170): ignored while another game is starting. It cancels the pending warm-up, marks the game as starting (the card's spinner, "Starting…"), clears the message, resolves the servers, then opens the player or shows the message.
  - `toggleMulti` (:181-184): remove when picked; else refuse past 4 with "Multiview holds up to 4 games."; else add. After the first pick: "Added. Add one more game to watch them together."
  - `whenLabel` (:101-110) gives "Today h:mm a", "Tomorrow h:mm a", else "EEE h:mm a" (en-US). It compares day-of-year numbers within the same year, so on December 31 a game on January 1 reads its weekday ("Fri 1:00 PM" for January 1, 2027), not "Tomorrow". Port it as written.
  - "Hide scores" (shared_module:ScoreVisibility, key `sports.hideScores`) is read on every render (`Prefs.version >= 0` subscribes to setting changes, :233, :366, :425). In RN, subscribe the screen to the settings store so the chip, the chips on cards and the score cards update together.
  - "Your teams" and following: `TeamCenter.followed(team id, league path)` picks the events, and `TeamCenter.isFollowing` / `toggle` drive the menu. ESPN team ids are per league, so always pass the league path. Following needs a signed-in account (API.md: followed teams are a content gap without sign-in).
  - The Sports tab never appears on a kids profile (screen:Shell); nothing here checks the maturity level.
  - Build `Spinner` once as a shared UI component; screen:PlayerScreen uses it too.
  - Shared modules this screen calls: `SportsFeed` (`load`, `servers`, `tokens`), `Scoreboard` (`load`, `League.all`), `TeamCenter` (`teams`, `followed`, `isFollowing`, `toggle`), `ScoreVisibility` (`hidden`, `KEY`), `Warmup` (`prepare`), `Nav` (`play`, `push`, `stack`, `FocusMemory`), `AppModel` (`isSignedIn`), `DebugLaunch` (`live`, `multi`), `TabChrome` (`ReportTop`), `Announcements` (through `AnnouncementBanner`), `Performance` (`focusScale`, `light`), `BingeTheme`.
  - 7b reached one new support class, `SportsFeed` (with its models `SportGame` and `SportStream`), recorded under `## Shared Logic`. Its calls lead to `Net`, `ServerSwitches`, `SportsMemory` and `StreamServer`, already recorded. `PlayRequest` is the player's model (screen:PlayerScreen). `Prefs` is the persistence unit (Step 7).

## Screen: SearchScreen (Composable)
- **unit_id**: screen:SearchScreen
- **Purpose**: The Search tab (Shell, App.kt:246; the magnifier icon in the tab bar).
  - **Empty box:** the profile's recent searches on this TV and a grid of trending titles.
  - **Typing:** matching live and upcoming games first, then Ask binge.'s picks with the site's one-line summary and each pick's reason, then the plain title matches.
  - "Every search goes through Ask binge. (exact titles first, and requests like "new Malayalam movies"); plain title matches show while it thinks. Games too (as on the website): live ones and today's, matched by team, title or league" (ui/Search.kt:84-86).
  - When the keyboard closes, focus moves to the first game or result.
- **Screen Type**: search-results (as classified in Step 4)
- **Vega Layout Pattern**: `TextInput` + `FlatList` grid (Step 4): `FlatList` with `numColumns` = 7 (`port_tv_app_to_vega_native_ui_components_mapping.md`: `VerticalGridView` / `VerticalGridSupportFragment` → `FlatList` with `numColumns`; Compose `LazyVerticalGrid` is the same pattern). Full-width items (the box, headings, the games row, recent searches) are their own full-width rows, so the list is built as rows: a full-width row, or up to 7 posters.
- **Layout**: Compose (inline): `SearchScreen` ui/Search.kt:53-227, `SearchCache` :51. Shared UI:
  - described in screen:SignInScreen: `TvTextField`;
  - described in screen:HomeScreen: `PivotScroll`, `PosterCard`, `FocusCard`, `Art`, `Badge`;
  - described in screen:ProfilePicker: `Pill`;
  - described in screen:SportsScreen: `GameCard`, `SportArt`, `StatusPill`, `Spinner`.
- **Navigation Params**:
  - → screen:TitleScreen: a `Title` object (`Nav.open(title)`), held on `Nav.stack` in memory as in screen:Shell.
  - → screen:PlayerScreen: a `PlayRequest` object from `liveRequest(game, servers)` (ui/Sports.kt:98-99; fields as in screen:SportsScreen), through `Nav.play`.
- **Components**:
  - `PivotScroll(fraction = 0.3)` (:168) around a `LazyVerticalGrid` (7 fixed columns, fill screen, `focusRestorer()`, padding 40dp left/right, 70dp top, 40dp bottom; columns 20dp apart, lines 22dp apart; :169-173). Its items, in order:
    1. Full width (:174-181): a `Column` (10dp apart) of `TvTextField` and, while the box is empty, a hint.
       - `TvTextField`: 560dp wide; placeholder "Movies, series, actors, or a mood"; keyboard action Search; leading `Search` icon; `onDone` = `afterTyping`.
       - The hint: "Press the microphone on the remote to say a title, an actor, or what you're in the mood for — like “a funny movie under two hours”."
    2. Full width, when games match (:182-193): the heading "Games" and a `LazyRow` of up to 12 `GameCard`s.
       - The cards have no ESPN event (no score chip) and are never marked as in Multiview. The card's spinner shows while its game starts.
       - OK plays the game; holding OK and resting do nothing.
       - The first card can take focus from `afterTyping`.
    3. Full width, while the box has text (:194-203), one of:
       - while Ask binge. thinks: a 18dp `Spinner` and "Finding the best matches…";
       - with picks: the site's summary, else "Best matches";
       - after an Ask binge. error when there are no title matches and no games: the error text and a `Pill` "Try again" (asks again).
    4. Ask binge.'s picks (:204-209), keyed `ai:{id}`. Each is a `Column` (5dp apart) of a `PosterCard` (OK → the title page) and its reason under it: at most 2 lines, left out when empty or "Title match".
    5. Full width "More titles" (:210), when there are picks and other titles.
    6. Full width "Nothing on binge. matches “{text}”." (:211-213), when the box has text and nothing is searching, loading or failed, and there are no titles, picks or games.
    7. Full width "Recent searches" (:214-222), while the box is empty and there are recent searches. A `LazyRow` (10dp apart) has a `Pill` per search, which puts it back in the box, and a `Pill` "Clear" with an X icon, which empties the list.
    8. Full width "Trending searches" (:223), while the box is empty and trending titles have loaded.
    9. The titles (:224): the trending titles while the box is empty, else the title matches that aren't among Ask binge.'s picks. One `PosterCard` each, OK → the title page.
  - `SearchCache` (:51): the trending list, kept while the app runs.
- **Android APIs**:
  - `LazyVerticalGrid(GridCells.Fixed(7))` with `GridItemSpan(maxLineSpan)` → `FlatList` with `numColumns={7}` (ui components mapping). Full-width items have no span in RN, so the list's data is a sequence of full-width rows and rows of up to 7 posters. `rewrite`.
  - `LazyRow` (games, recent searches) → `FlatList horizontal`. `rewrite`.
  - `TvTextField` (Compose `BasicTextField`, `KeyboardOptions(imeAction = ImeAction.Search)`, the field's own focus and keyboard handling) → the focusable-box-plus-`TextInput` recipe of screen:SignInScreen, with `returnKeyType="search"`, and `onSubmitEditing`, `keyboardDidHide`, Back and blur all ending typing and calling `afterTyping`. See Text Input. `rewrite`.
  - `FocusRequester.requestFocus()` on the first game, the first result and the box (:150, :156, :161), and `onFocusChanged` on the box (:176) → `FocusManager.focus(ref)` and `onFocus`/`onBlur` (focus management mapping; `PROGRAMMATIC_FOCUS`). `rewrite`.
  - `snapshotFlow { gridState.firstVisibleItemIndex == 0 }` → `TabChrome.atTop`, and `TabChrome.scrollToTop` → `animateScrollToItem(0)` (:67-68) → `FlatList` `onViewableItemsChanged` or `onScroll` for "at top", and `scrollToOffset({ offset: 0, animated: true })` (shared_module:TabChrome; `SCROLL_LISTENER`). This screen tests the first visible item, not the scroll offset under 60 that `ReportTop` uses. `rewrite`.
  - Compose state, `LaunchedEffect(text)` (restarted on each change of the box), `rememberCoroutineScope` → `useState` and a `useEffect` on the trimmed text whose cleanup cancels the pending timers and ignores late results (state-management mapping). `delay` → `setTimeout`. `rewrite`.
  - `Modifier.focusRestorer()` (:170) → `LAZY_LIST_FOCUS_RESTORE`. `rewrite`.
  - `Regex("\\s+")` split and `System.currentTimeMillis()` → `split(/\s+/)`, `Date.now()`. `rewrite`.
  - `BuildConfig.DEBUG` + `android.util.Log.i` (:165) → `if (__DEV__) console.log(…)`. `rewrite`.
  - `PivotScroll` → no KB mapping: `manual_review`, as screen:HomeScreen.
  - `Icons.Rounded.Search`, `Close` → `framework_resident` SVG components (see Asset Bindings).
- **Data Models**:
  - Remote data comes through shared modules (Step 7c credits this screen through these names):
    - shared_module:Catalog `search(text, maturity)` → TMDB `GET https://api.themoviedb.org/3/search/multi` (`include_adult=false`), matched to the catalog through the site's `/api/catalog` proxy. Fixture `analysis/fixtures/search_multi.json` (9 movies, 4 series, 7 people, each person with `known_for`).
    - shared_module:AskBinge `ask(text, maturity)` → `POST {siteUrl}/api/extras/ai/picks` `{q}`, answering `{summary, picks[]{tmdbId, mediaType "movie" | "tv_show", why}, error}`. Fixture `analysis/fixtures/api_extras_ai_picks.json` (25 picks, movies and series).
    - shared_module:Catalog `load(RowSpec("s-m", "", MOVIE, "trending/movie/week"))` and `load(RowSpec("s-t", "", TV, "trending/tv/week"))` → TMDB `GET /trending/movie/week` and `/trending/tv/week`, matched to the catalog. Fixture `trending_movie_week.json`; there is none for `trending/tv/week` (`trending_tv_day.json` has the same shape).
    - shared_module:SportsFeed `recent()` (the last schedule, reused for 2 minutes) and `servers(game)`.
    - shared_module:RecentSearches (stored on this TV through `Prefs`).
  - `Title` → the UI: `poster` → the card's art; `name` → the art's fallback text; `badge` / `comingSoon` → the card's badge; `id` → keys and de-duplication against the picks.
  - Ask binge. picks → `[Title, why?]`: the reason under the poster.
  - `SportGame` → `GameCard` as screen:SportsScreen. The game filter reads `title`, `league`, `category`, `alwaysLive`, `isLive` and `startsAt`.
- **Text Input**:
  - One field, the search box: single line, keyboard action Search (:176-177).
  - Vega: the system virtual keyboard (manifest `[[wants.service]] id = "com.amazon.inputmethod.service"`; it opens when a `TextInput` gets focus; `Keyboard.dismiss()`, `keyboardDidShow` / `keyboardDidHide`; `vega_virtual_keyboard.md`).
  - **FOS behaviour to keep** (as screen:SignInScreen's `TvTextField`): focusing the box doesn't open the keyboard; OK opens it. Typing ends when the keyboard closes, on Back, when focus leaves, or on the keyboard's Search key. Ending typing calls `afterTyping`, which moves focus to the results (Behavior Patterns).
  - On Vega the box is a focusable `Pressable` drawn as the field, whose OK opens the `TextInput`, as screen:SignInScreen.
  - The hint asks for the remote's microphone. Fire TV's keyboard takes voice input. The Vega KB lists the Alexa/Voice button only as "press and hold to activate voice input" (`vega_remote_control_buttons.md`) and says nothing about it filling a focused text field. Check on the device. The hint is copied as written either way.
- **Behavior Patterns**:
  - `LAZY_LIST_FOCUS_RESTORE` (P1): `LazyVerticalGrid` + `focusRestorer` (:170) → `lastFocusedIndex` ref + `useFocusEffect` + `FocusManager.focus()`. Coming back from a title page restores the poster through `FocusMemory` (shared_module:Nav, via `FocusCard`).
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): `FocusRequester`s and `onFocusChanged` (:140-143, :176) → `FocusManager` + `onFocus`/`onBlur`.
  - `PROGRAMMATIC_FOCUS` (P1), `afterTyping` (:144-167):
    - When games match: try to focus the first game after 250, 400, 600 and 900 ms (each try followed by a 60 ms check), stopping once focus has left the box.
    - Otherwise, with no result yet: focus the box again after 250 ms.
    - Otherwise: try the first result (the first pick, else the first title) the same way.
    - Why it retries: "Fire TV hands focus back from its keyboard window a moment after it closes (and puts it on the box): ask again until it moves" (:157-158). Keep the retries on Vega and check on the device whether they are needed.
  - `MATERIAL_CARD_FOCUS` (P1, the Compose form): posters and game cards scale and get a white border (`FocusCard`).
  - `SCROLL_LISTENER` (P2): the at-top report and scroll-to-top (:67-68), as under Android APIs.
  - Searching (:109-123), restarted from the start on every change of the trimmed text:
    1. Empty → clear the title matches and the picks, and stop.
    2. Otherwise mark it as searching and clear the picks, summary and error. Wait 350 ms, so typing on cancels it.
    3. Title matches = `Catalog.search(text, maturity)` (a failure gives none). Searching ends.
    4. With 2+ characters: wait 250 ms, then `ask(text)`.
    5. Wait 2.5 s more. If anything was found (titles or picks), add the text to recent searches and reload them.
  - `ask(q)` (:71-82):
    1. Sets loading on and clears the error.
    2. Calls `AskBinge.ask(q, maturity)`. When the box still holds `q`, it shows the picks and summary. With no picks and no title matches, the error is "Nothing on binge. fits that yet. Try saying it another way."
    3. On failure, the error is a `BingeException`'s message (written for people: "Only messages written for people reach the screen", :78), else "Ask binge. isn't answering right now."
    4. Then loading goes off.
    5. A search cancelled by more typing rethrows the cancellation before loading goes off (:76), so loading stays on until the next `ask` finishes. If the box then holds one character (too short for Ask binge.), "Finding the best matches…" stays up. Fire TV behaviour, copied as written.
  - Games (:89-98), restarted on every change:
    - under 3 characters → none;
    - otherwise after 350 ms: the box's words (lowercased, split on spaces), and from `SportsFeed.recent()` (a failure gives none) the games that aren't always-on channels, are live or start within 12 hours, and contain every word in "{title} {league} {category}" (lowercased). At most 12.
  - `playGame` (:99-107): ignored while a game is starting. It marks this one as starting, resolves its servers, then opens the player; with no servers it does nothing.
  - Trending (:124-133), once, when `SearchCache` is empty:
    - Loads trending movies and trending series of the week at the same time, with the profile's maturity level.
    - Interleaves them series first, then movie, index by index, "so the grid isn't all movies first" (:130).
    - Keeps them in `SearchCache` for the rest of the run. The cache is never cleared, also not on a profile switch, so another profile sees the first profile's list. This is the same as the Movies/Series rows (VEGA_TODO's open decision).
- **Sidebar Collapse Check**: n/a: no left sidebar or rail; the tab bar is a top bar owned by screen:Shell.
- **Commented-Code Audit**: none. The comments at :56, :78, :84-86, :117, :130, :137-138, :146 and :157-158 explain live code. `Icons.Rounded.AutoAwesome` is imported (:20) and never used, which is an unused import, not commented-out code.
- **Navigation Audit**:
  - → screen:TitleScreen — OK on an Ask binge. pick's poster (`PosterCard(title, Nav::open)`) — `ui/Search.kt:206`
  - → screen:TitleScreen — OK on a trending title or a title match (`PosterCard(it, Nav::open)`) — `ui/Search.kt:224`
  - → screen:PlayerScreen — OK on a game card, once its servers resolve (`playGame` → `Nav.play(liveRequest(game, servers))`) — `ui/Search.kt:105`
  - Not navigation:
    - a recent search puts its text back in the box (:218); "Clear" empties the list (:219);
    - "Try again" asks Ask binge. again (:200);
    - holding OK on a game card does nothing (:188).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (`Palette.background`, Theme.kt:24), drawn by screen:Shell's root
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): headings without their own colour, the box's text
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.muted` #FFFFFF at 62%, `Palette.surface` #12151D (Theme.kt:25-28); `Dimens.edge` 40dp, `rowGap` 20dp, `posterW` 116dp, `posterH` 174dp (Theme.kt:35-38)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (screen:Shell's tab bar floats over the top; the grid starts 70dp down)
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: one vertical 7-column grid filling the screen, items in the order under Components. Full-width items take a whole line; posters fill the columns left to right.
  - **Per-element geometry**:
    - Grid: padding 40dp left/right, 70dp top, 40dp bottom; columns 20dp apart; lines 22dp apart. Each column is (960 − 80 − 6 × 20) / 7 ≈ 108.6dp on the 960dp-wide screen.
    - Search box block: children 10dp apart. The box is 560dp wide, with `TvTextField`'s geometry from screen:SignInScreen (corners 10dp, padding 14dp left/right and 11dp top/bottom, content centred vertically), plus the leading icon: 18×18dp, then a 10dp gap (Components.kt:324). The hint has no padding of its own and wraps across the grid's width.
    - "Games" block: the heading, then a row with 10dp top/bottom padding, cards 20dp apart and no side padding (the grid's 40dp applies).
    - Status line while loading: the spinner (18dp) and text centred vertically, 10dp apart. The error line: text and "Try again" pill centred vertically, 12dp apart.
    - Pick cell: poster, then 5dp, then the reason.
    - "More titles": 8dp top padding. "Nothing on binge. matches…": 30dp top padding.
    - "Recent searches" block: the heading, then 8dp, then the pills row (10dp apart).
  - **Cell/tile geometry**:
    - Poster cell (`PosterCard`, Components.kt:117-122):
      - asks for 116×174dp, but Compose's `width()` gives way to the 108.6dp column, so in this grid it is ≈ 108.6dp wide and 174dp high. The height is not limited. Reproduce it: the card takes the column's width and keeps 174dp.
      - `FocusCard` with 8dp corners and #12151D container. `Art` fills it.
      - top-left `Badge` (padding 6dp) with the title's badge, else "Coming soon" for a coming-soon title, as screen:HomeScreen.
    - Pick cell: the poster cell plus the reason, at most 2 lines, width of the column.
    - Game card: `GameCard` as screen:SportsScreen (232×178dp, 130dp art, info area), without a score chip or Multiview badge.
    - Pills: as screen:ProfilePicker.
  - **Colors**:
    - #FFFFFF typed text, headings ("Best matches" or the summary, "More titles", "Recent searches", "Trending searches");
    - #FFFFFF at 92% "Games" (:184);
    - #FFFFFF at 62% (`Palette.muted`): the hint, placeholder, leading icon, loading text, error text, reasons, "Nothing on binge. matches…";
    - the box: #FFFFFF at 7% unfocused, 16% focused, with a 2dp #FFFFFF border focused (screen:SignInScreen);
    - cards and pills as their screens.
  - **Fonts**:
    - typed text and placeholder (Components.kt:287, :326): `Type.headline` at Normal weight → 16sp, Normal (Theme.kt:47)
    - hint, loading text, error text (:178, :196, :199): `Type.callout` → 13sp, line height 18sp (Theme.kt:49)
    - headings "Games", summary / "Best matches", "More titles", "Recent searches", "Trending searches" (:184, :197, :210, :216, :223): `Type.section` → 18sp, SemiBold (Theme.kt:46)
    - reasons (:207): `Type.caption` → 11sp, line height 15sp (Theme.kt:50)
    - "Nothing on binge. matches…" (:212): `Type.headline` → 16sp, SemiBold
    - `Pill`, `Badge`, `GameCard` text: as screen:ProfilePicker / screen:HomeScreen / screen:SportsScreen
    - family: system default everywhere on this screen
  - **Button styles**: `Pill`s (recent searches, "Clear" with its X icon, "Try again"): default style, as screen:ProfilePicker.
  - **Focus states**:
    - Posters and game cards (`FocusCard`): scale 1.08 (1.06 with Lighter effects); a 3dp #FFFFFF border on the 8dp corners; a #FFFFFF 45% glow of 14dp elevation, none with Lighter effects (Components.kt:107-112). The defaults the app doesn't set → `manual_review`, as screen:HomeScreen.
    - The box: background 7% → 16% white and a 2dp white border (screen:SignInScreen); a white cursor while typing.
    - `Pill`: as screen:ProfilePicker.
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Posters (:206, :224) | runtime TMDB poster URLs (`Title.poster`, else the catalog's `poster_url`) | n/a (remote content, not an app asset) | `Image` with `source={{ uri }}` |
  | Game card art (:188) | runtime logo / poster URLs and the sport icons | as screen:SportsScreen | as screen:SportsScreen |
  | Search box icon (:177) | `Icons.Rounded.Search` (material-icons-extended, build.gradle.kts:85) | `framework_resident` | SVG icon component, 18dp, #FFFFFF at 62% |
  | "Clear" pill icon (:219) | `Icons.Rounded.Close` | `framework_resident` | SVG icon component, 16dp (as the `Pill` icon) |
  | Loading spinner (:196) | drawn arc (`Spinner`, ui/Player.kt:232-239) | `shape` | the shared `Spinner` (screen:SportsScreen) |
- **Vega Screen**: `SearchScreen` (`src/screens/SearchScreen.tsx`)
- **Data Inventory**:
  - Box empty:
    - the box and the hint;
    - "Recent searches": 0 to 8 pills (`RecentSearches.LIMIT`) and "Clear";
    - "Trending searches": the week's trending series and movies interleaved, after catalog matching and the maturity filter. The fixture `trending_movie_week.json` has one page of 20 movies before matching, and the series list has no fixture.
  - Box with text:
    - "Games": 0 to 12 cards;
    - the status line (loading, the summary or "Best matches", or the error with "Try again");
    - Ask binge.'s picks: those of the site's picks binge. carries (the fixture has 25 before matching), each with its reason;
    - "More titles";
    - the title matches not among the picks (the fixture `search_multi.json` gives 9 movies, 4 series and the `known_for` titles of 7 people, before matching);
    - or "Nothing on binge. matches “{text}”."
  - Fixed text: "Movies, series, actors, or a mood"; the microphone hint; "Games"; "Finding the best matches…"; "Best matches"; "More titles"; "Recent searches"; "Clear"; "Trending searches"; "Try again"; "Nothing on binge. fits that yet. Try saying it another way."; "Ask binge. isn't answering right now."; "Couldn't get picks just now." (from shared_module:AskBinge); "Nothing on binge. matches “{text}”."
  - Verify: one poster per pick and per remaining title; one game card per matched game.
- **Confidence**: medium (the keyboard and focus hand-back on Vega, voice into the box, pivot scrolling, and the card's library defaults)
- **Vega Implementation Notes**:
  - Results come from the live services at run time: never bundle or re-type the fixtures.
  - Displayed list (:135-139): `showing` = trending when the box is empty, else the title matches minus the picks' ids. The first result is the first pick, else the first of `showing`.
  - Keep the timings: 350 ms before searching titles and games, 250 ms more before Ask binge., 2.5 s more before saving a recent search.
  - Keep the stale-answer check in `ask` (only apply picks when the box still holds that text), and port the stuck-loading quirk as written (Behavior Patterns).
  - The poster width in this grid is the column's (≈ 108.6dp), not 116dp (Cell/tile geometry).
  - Build the box with screen:SignInScreen's text-field component, adding the leading icon.
  - Shared modules this screen calls: `Catalog` (`search`, `load`), `AskBinge` (`ask`), `RecentSearches` (`list`, `add`, `clear`), `SportsFeed` (`recent`, `servers`), `AppModel` (`profile`, `maturity`), `Nav` (`open`, `play`, `FocusMemory`), `TabChrome` (`atTop`, `scrollToTop`), `Performance` (`focusScale`, `light` through `FocusCard`), `BingeTheme`.
  - 7b reached two new support classes, `AskBinge` and `RecentSearches`, recorded under `## Shared Logic`. Their calls lead to `Net`, `Catalog` and the persistence units `Supabase` (`toJson`) and `Prefs`, already recorded or kept for Step 7. `RowSpec` and `Title` are Catalog's models.

## Screen: MeScreen (Composable)
- **unit_id**: screen:MeScreen
- **Purpose**: The Me tab (screen:Shell's last tab, the profile avatar; NAV.md:114). On the left: the active profile's avatar and name, "Signed in as {email}", Switch profile, Sign out, and at the bottom Quit binge. (with a confirm sheet) and the app version. On the right: "a plain list, like Android TV settings: no tile grid" (ui/Me.kt:130) of six rows that open the stacked pages Notifications, My List & Ratings, History, Calendar, Wrapped and Playback & accessibility, then a line saying account settings are on the website. Focus enters on the list (Notifications), "never on Sign out or Quit" (:101).
- **Screen Type**: rows (menu list), as classified in Step 4 (`LazyColumn` of `MeRow`)
- **Vega Layout Pattern**: Vertical `FlatList` of menu rows (Step 4), beside a fixed left `View` column
- **Layout**: Compose (inline): `MeScreen` ui/Me.kt:96-145, `MeRow` :147-165; shared UI described in screen:ProfilePicker (`ProfileAvatar` App.kt:466-480, `Pill` Components.kt:165-194) and screen:HomeScreen (`ActionSheet` Home.kt:386-410). `PageHeader` (:168-175) is not used here; it is described with the first Me page that uses it.
- **Navigation Params**:
  - → screen:NotificationsScreen, screen:LibraryScreen, screen:HistoryScreen, screen:CalendarScreen, screen:WrappedScreen, screen:SettingsScreen: none. Each is a parameterless `Screen` object pushed on `Nav.stack` (`Nav.push(Screen.X)`), as in screen:Shell; each page loads its own data.
- **Components**:
  - Root `Row` filling the screen (:113), two children 46dp apart:
    1. Left `Column`, 250dp wide, children 14dp apart (:114-128): `ProfileAvatar(profile, 90dp)` when a profile is active (:115); `Text` "Signed in as {email}" when the session has an email (:116); `Pill` "Switch profile" (People icon) when the account has more than one profile (:117); `Pill` "Sign out" (Logout icon) when signed in (:118); a `Spacer` taking the remaining height (:119); `Pill` "Quit binge." (PowerSettingsNew icon) (:122); the `ActionSheet` "Quit binge.?" while `confirmQuit` is set, holding a `Text` and two `Pill`s, "Quit" (PowerSettingsNew icon) and "Cancel" (:123-127); `Text` "binge. for Fire TV {version}" (:128).
    2. Right `LazyColumn`, taking the rest of the width, rows 6dp apart, 30dp bottom content padding (:131): six `MeRow`s and a closing `Text` (:132-142).
  - `MeRow` (:150-165): a tv-material3 `ListItem` (`selected = false`) with a leading 20dp icon, the title as headline, and a trailing `Row` of an optional 7dp gold dot, the detail text and a 18dp ChevronRight icon.
- **Android APIs**:
  - tv-material3 `ListItem` / `ListItemDefaults.colors` / `ListItemDefaults.shape` (:151-164) → a `Pressable` row with focus styles (`androidx.tv:tv-material` → drop, custom JSX, as the other tv-material widgets in this guide; the KB has no `ListItem` entry: `kbgrep '\bListItem\b'` over the whole KB matched nothing). `rewrite`. Its library defaults that the app does not set (height, padding, gaps between the parts, unfocused content colour, focus scale/border/glow) → `manual_review`: read them from tv-material in EXECUTE, as for the other tv-material defaults.
  - `LazyColumn` + `focusRestorer { listFirst }` + `focusRequester(listGroup)` (:131) → vertical `FlatList` (`port_tv_app_to_vega_native_ui_components_mapping.md`: `LazyColumn` → `FlatList`) inside a `TVFocusGuideView` with `autoFocus` (first focusable child on first visit, last focused on return; `vega_focus_management_api.md`, as screen:Shell). `rewrite`.
  - `Modifier.focusRestorer { listFirst }` on the root `Row` (:113) → the same `autoFocus` guide, falling back to the Notifications row. `rewrite`.
  - `onFocusChanged` on the left column (:114) and on the list (:131) → `onFocus` on a `TVFocusGuideView` around each: the first time focus lands in the left column before the list has had it, focus moves to the Notifications row. `rewrite`.
  - `FocusRequester.requestFocus()` in `LaunchedEffect(Unit)`, three tries 120ms apart, skipped while `TabChrome.tabsFocused` (:112) → `FocusManager.focus` on the Notifications row after mount, with the same retries and the same skip. `rewrite`; check on the device whether one call is enough.
  - `DisposableEffect` setting `TabChrome.pageEntry` (:108-111) → `useEffect` that sets `TabChrome.pageEntry` to "focus the list's guide" and clears it on unmount (shared_module:TabChrome). `rewrite`.
  - `LaunchedEffect(Unit) { TabChrome.atTop = true }` (:100) → `useEffect` on mount. `rewrite`.
  - `rememberCoroutineScope().launch { AppModel.signOut() }` (:99, :118) → an `async` press handler (`signOut()` returns a promise). `rewrite`.
  - `Activity.finishAndRemoveTask()` via `LocalContext.current as? Activity` (:121, :125): leaves the app from its only Activity → `BackHandler.exitApp()` (the app-exit call in `port_tv_app_to_vega_remote_control_input_mapping.md`; `port_tv_app_to_vega_native_navigation_mapping.md`'s `Activity.finish()` → `navigation.goBack()` is for leaving a screen, not the app). The "remove the task from recents" half has no KB mapping → `manual_review` (device check that the app closes back to the home screen and opens signed in next time).
  - `BuildConfig.VERSION_NAME` (:128; build.gradle.kts:38, "2.0") → the app's version from `package.json`, set with `--build-version` at build time (`port_tv_app_to_vega_app_versioning_mapping.md`; at run time read from `package.json` / `manifest.toml`, `vega_system_info_api.md:73`, as recorded in shared_module:CrashReporter's notes on `BuildConfig`).
  - `Modifier.rememberFocus()` (MeRow :152) → `FocusMemory` (shared_module:Nav), so coming back from a page refocuses the row that opened it. `rewrite`.
  - Material icons (`Icons.Rounded.*`, `Icons.AutoMirrored.Rounded.Logout`) → SVG icon components (Asset Bindings). `rewrite`.
- **Data Models**:
  - No fetch of its own. It reads app state:
    - `AppModel.profile: AccountProfile?` (`name`, `avatarColor`, `avatarImageUrl`, `maturity.label`) → the avatar (shared_module:AppModel; `AccountProfile` in `## Shared Logic`).
    - `AppModel.session?.email: String?` (`AuthSession.email`, data/Supabase.kt:27, read from the sign-in response's `user.email`, :97) → "Signed in as {email}".
    - `AppModel.profiles.size` → Switch profile shown when > 1; `AppModel.isSignedIn` (`session != null`, AppModel.kt:46) → Sign out shown.
    - `Inbox.unreadIds.size` → the Notifications row's detail and dot; `InboxAlert.DAYS` = 30 (data/Inbox.kt:33). The unread ids come from the shell's `Inbox.refresh()`: `GET {SUPABASE_URL}/rest/v1/notifications?select=id,kind,title,body,url,created_at,read_at&user_id=eq.{userId}&created_at=gte.{now − 30 days}…` (shared_module:Inbox; recorded in screen:Shell). Field → UI: the count of alerts with `read_at` null → "{n} unread" and the gold dot.
    - `Config.siteHost` → the closing line: the host of the site URL (data/Net.kt:26-27), from the build setting `binge.url` / `BINGE_URL`, default `https://binge-26.vercel.app` (app/build.gradle.kts:24, :39), so "binge-26.vercel.app" by default (shared_module:Net).
  - Actions: `AppModel.switchProfile()` (phase CHOOSING_PROFILE → the root shows screen:ProfilePicker; AppModel.kt:137-143); `AppModel.signOut()` (`Supabase.signOut()`, `HomeSnapshot.clear()`, state reset, phase SIGNED_OUT → screen:SignInScreen; AppModel.kt:66-72). Both are phase changes in shared_module:AppModel that the root gate in screen:MainActivity follows, not navigation calls of this screen.
  - Local state: `confirmQuit` (the quit sheet is open), `entered` (focus has been in the list once).
- **Text Input**: none
- **Behavior Patterns**:
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): `FocusRequester`s (`listFirst`, `listGroup`) + `onFocusChanged` on both columns (:102-114, :131) → `onFocus` / `onBlur` props and `FocusManager`.
  - `PROGRAMMATIC_FOCUS` (P1): `listFirst.requestFocus()` on open (three tries, :112) and when focus first reaches the left column (:114); `listGroup.requestFocus()` as the page entry from the tab bar (:109) → `FocusManager.focus(tag)`.
  - `LAZY_LIST_FOCUS_RESTORE` (P1): `LazyColumn` + `focusRestorer` (:131) → `lastFocusedIndex` ref + `useFocusEffect` + `FocusManager.focus()` (`port_tv_app_to_vega_native_behavior_patterns_mapping.md`). Coming back from a page also restores through `FocusMemory` (shared_module:Nav).
  - Entering from the tab bar (▼): screen:Shell calls `TabChrome.pageEntry`, which focuses the list on the row last used there (else Notifications), never the left column's first control (Sign out) (:104-105, :109).
  - The tab bar stays shown on this page (`TabChrome.atTop = true`, :100): the page does not scroll as a whole.
  - The quit sheet: Back or Cancel closes it (`onDismiss`, :123, :126); Quit leaves the app; the session stays saved, so the next launch opens signed in ("You'll stay signed in.").
- **Sidebar Collapse Check**: n/a: no navigation sidebar or rail. The left column is a fixed 250dp block of profile controls with no collapse behaviour, and the tab bar is a top bar owned by screen:Shell.
- **Commented-Code Audit**: none. The comments at :101, :104-105, :120, :130 and :149 explain live code.
- **Navigation Audit**:
  - → screen:NotificationsScreen — OK on the "Notifications" row (`Nav.push(Screen.Notifications)`) — `ui/Me.kt:135`
  - → screen:LibraryScreen — OK on the "My List & Ratings" row (`Nav.push(Screen.Library)`) — `ui/Me.kt:137`
  - → screen:HistoryScreen — OK on the "History" row (`Nav.push(Screen.History)`) — `ui/Me.kt:138`
  - → screen:CalendarScreen — OK on the "Calendar" row (`Nav.push(Screen.Calendar)`) — `ui/Me.kt:139`
  - → screen:WrappedScreen — OK on the "Wrapped" row (`Nav.push(Screen.Wrapped)`) — `ui/Me.kt:140`
  - → screen:SettingsScreen — OK on the "Playback & accessibility" row (`Nav.push(Screen.Settings)`) — `ui/Me.kt:141`
  - Not navigation: "Switch profile" and "Sign out" change `AppModel.phase` (the root gate in screen:MainActivity then shows screen:ProfilePicker or screen:SignInScreen); "Quit binge." opens the in-page `ActionSheet`; "Quit" leaves the app; "Cancel" closes the sheet. Each `Screen.X` → screen mapping is recorded in screen:Shell.
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #0B0D12 (`Palette.background`, Theme.kt:24), drawn by screen:Shell's root
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): the avatar's name; the `ListItem` sets its own content colours (below)
    - `colorScheme.onSurface` #FFFFFF, `surface` #12151D (Theme.kt:57-59)
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.raised` #1A1F2B, `Palette.gold` #F5C451, `Palette.muted` #FFFFFF at 62% (Theme.kt:26-28); `Dimens.edge` 40dp (Theme.kt:35)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (screen:Shell's tab bar floats over the top; the page starts 80dp down, :113)
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: a horizontal row filling the screen with padding 40dp left/right and 80dp top (no bottom padding), children 46dp apart, both top-aligned. Left: a 250dp column, children left-aligned and 14dp apart; the spacer pushes "Quit binge." and the version line to the column's bottom. Right: the list, taking the rest of the width (960 − 40 − 40 − 250 − 46 = 584dp on a 960dp-wide screen), scrolling on its own. The quit sheet is a centred dialog over everything.
  - **Per-element geometry**:
    - `ProfileAvatar(90dp)` (App.kt:469-478, as screen:ProfilePicker at size 90): a column with 6dp padding on all sides, children centred and 8dp apart → picture box 90×90dp, corner radius 16% (14.4dp), contents centred; the name row (children centred vertically, 6dp apart): name, then `Badge` when the level has a label. No lock icon here (`locked` defaults to false).
    - "Signed in as {email}" (:116): wraps within 250dp.
    - `Pill`s "Switch profile", "Sign out", "Quit binge." (as screen:ProfilePicker): pill shape, padding 18dp left/right, 8dp top/bottom, icon 16dp + 6dp gap, height 40dp (tv-material Button, `fos_native_compose_tv_layout_metrics.md`); width wraps the label.
    - Version line (:128): padding 10dp top, 24dp bottom.
    - List (:131): rows 6dp apart; content padding 30dp at the bottom only.
    - Closing line (:142): padding 10dp top, 4dp left.
    - `ActionSheet` "Quit binge.?" (as screen:HomeScreen): centred dialog; column with fill #1A1F2B, radius 16dp, padding 22dp, at least 260dp wide; children 10dp apart: heading (max 2 lines, "…"), a 2dp spacer, then "You'll stay signed in.", the "Quit" pill and the "Cancel" pill, stacked.
  - **Cell/tile geometry**: one cell type, the menu row (`MeRow`, :150-165):
    - box: full list width (584dp); corner radius 10dp (`ListItemDefaults.shape(RoundedCornerShape(10.dp))`, :163). Height, inner padding and the gaps between the leading icon, headline and trailing part are tv-material3 `ListItem` defaults the app does not set and the KB does not list → `manual_review` (read from the library in EXECUTE).
    - leading: icon 20×20dp (:161). Headline: one line of text.
    - trailing `Row`, centred vertically (:154-159): the gold dot 7×7dp (circle) with 8dp right padding, only when there are unread alerts; the detail text; the ChevronRight icon 18×18dp, directly after the detail (no gap set).
    - spacing between rows: 6dp (dp).
  - **Colors**:
    - row background #FFFFFF at 5% (#FFFFFF0D); focused #FFFFFF (:162)
    - row content (headline, icons, chevron) focused #000000 (:162); unfocused: the `ListItem`'s default content colour → `manual_review` (not set by the app)
    - row detail: the row's current content colour at 62% (:157), so #000000 at 62% when focused
    - unread dot #F5C451 (`Palette.gold`, :156), in both states
    - "Signed in as", the version line, the closing line, "You'll stay signed in.": #FFFFFF at 62% (`Palette.muted`)
    - avatar: the profile's `avatar_color`, else #3B4A7A; initial and name #FFFFFF (as screen:ProfilePicker); `Badge` #F5C451 with #000000 text
    - `Pill`s and `ActionSheet`: as screen:ProfilePicker and screen:HomeScreen
  - **Fonts**:
    - row title (:153): `Type.headline` → 16sp, SemiBold (Theme.kt:47)
    - row detail (:157): `Type.callout` → 13sp, line height 18sp (Theme.kt:49)
    - "Signed in as {email}" (:116), "You'll stay signed in." (:124): `Type.callout` → 13sp, line height 18sp
    - version line (:128), closing line (:142): `Type.caption` → 11sp, line height 15sp (Theme.kt:50)
    - avatar initial: `Type.hero` at 42% of the size → 37.8sp, ExtraBold, line height 38sp (App.kt:471); avatar name: `Type.headline` → 16sp, SemiBold (App.kt:475); `Badge` as screen:ProfilePicker
    - `Pill` labels: `Type.callout` SemiBold → 13sp (as screen:ProfilePicker); `ActionSheet` heading as screen:HomeScreen
    - family: system default
  - **Button styles**: `Pill`s "Switch profile", "Sign out", "Quit binge.", "Quit", "Cancel": unselected, enabled, as screen:ProfilePicker (background #FFFFFF at 8%, text #FFFFFF; focused #FFFFFF with #000000 text, scale 1.06, 1.045 with "Lighter effects"). Menu rows: as Colors / Focus states.
  - **Focus states**:
    - menu row: background #FFFFFF at 5% → #FFFFFF; headline, icons and chevron → #000000; detail → #000000 at 62%. Scale, border and glow on focus: tv-material3 `ListItem` defaults → `manual_review` (not set by the app; the KB lists no `ListItem` metrics).
    - `Pill`s: as screen:ProfilePicker.
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Avatar picture (App.kt:472) | runtime `avatar_image_url` (`AccountProfile.avatarImageUrl`) | n/a (remote content, not an app asset) | `Image` with `source={{ uri }}`, cropped to fill, over the coloured box |
  | "Switch profile" pill icon (:117) | `Icons.Rounded.People` (material-icons-extended, build.gradle.kts:85) | `framework_resident`, as in screen:ProfilePicker | SVG icon component, 16dp |
  | "Sign out" pill icon (:118) | `Icons.AutoMirrored.Rounded.Logout` | `framework_resident` | SVG icon component, 16dp |
  | "Quit binge." and "Quit" pill icons (:122, :125) | `Icons.Rounded.PowerSettingsNew` | `framework_resident` | SVG icon component, 16dp |
  | Notifications row icon (:134) | `Icons.Rounded.Notifications` | `framework_resident` | SVG icon component, 20dp |
  | My List & Ratings row icon (:137) | `Icons.Rounded.Bookmarks` | `framework_resident` | SVG icon component, 20dp |
  | History row icon (:138) | `Icons.Rounded.History` | `framework_resident` | SVG icon component, 20dp |
  | Calendar row icon (:139) | `Icons.Rounded.CalendarMonth` | `framework_resident` | SVG icon component, 20dp |
  | Wrapped row icon (:140) | `Icons.Rounded.AutoAwesome` | `framework_resident` | SVG icon component, 20dp |
  | Playback & accessibility row icon (:141) | `Icons.Rounded.ClosedCaption` | `framework_resident` | SVG icon component, 20dp |
  | Row chevron (:158) | `Icons.Rounded.ChevronRight` | `framework_resident` | SVG icon component, 18dp |
  | Unread dot (:156) | none (a 7dp `CircleShape` box) | `shape` | `View`, 7×7, fully rounded, #F5C451 |
- **Vega Screen**: `MeScreen` (`src/screens/MeScreen.tsx`) with `MeRow` in the same file; the shared `ProfileAvatar`, `Pill`, `ActionSheet` from `src/components/`.
- **Data Inventory**:
  - Left column: up to [7] items, in order:
    - Item 1: avatar, value = the active profile's initial, picture, name and level badge, source = `AppModel.profile` (only when a profile is active)
    - Item 2: title = "Signed in as {email}", source = `AppModel.session.email` (only when there is an email)
    - Item 3: Pill "Switch profile" (only when the account has 2+ profiles)
    - Item 4: Pill "Sign out" (only when signed in)
    - Item 5: Pill "Quit binge."
    - Item 6: title = "binge. for Fire TV {version}", value = "binge. for Fire TV 2.0" (versionName "2.0", build.gradle.kts:38)
  - Quit sheet: [4] items: heading "Quit binge.?"; "You'll stay signed in."; Pill "Quit"; Pill "Cancel".
  - List: [7] items (6 rows + 1 line), verified against :132-142:
    - Item 1: title = "Notifications", detail = "{n} unread" when n > 0, else "Alerts from the last 30 days", dot when n > 0, source = `Inbox.unreadIds`
    - Item 2: title = "My List & Ratings", detail = "What you saved and what you rated"
    - Item 3: title = "History", detail = "Everything you've started"
    - Item 4: title = "Calendar", detail = "Upcoming episodes and releases"
    - Item 5: title = "Wrapped", detail = "Your year on binge."
    - Item 6: title = "Playback & accessibility", detail = "Quality, audio, subtitles, larger text"
    - Item 7: line = "Account settings are on {siteHost}.", value = "Account settings are on binge-26.vercel.app." with the default build setting
  - Verify: 6 `item { MeRow(…) }` calls + 1 `item { Text(…) }` = 7 list items.
- **Confidence**: medium (the tv-material3 `ListItem` defaults for row height, padding, unfocused colour and focus scale are not in the KB; leaving the app is `BackHandler.exitApp()`, to check on the device)
- **Vega Implementation Notes**:
  - Build `MeRow` as a `Pressable` row: leading 20dp icon, title, then on the right the optional gold dot, the detail and an 18dp chevron; 10dp corners; #FFFFFF at 5% at rest, solid white with black content when focused. Take the height, padding, gaps, unfocused content colour and focus scale from tv-material3's `ListItem` defaults (EXECUTE `manual_review`), not from a guess.
  - Focus: on open, focus the Notifications row (three tries 120ms apart, not while the tab bar has focus); ▼ from the tab bar goes to the list's last-used row; the first time focus reaches the left column before the list, send it to Notifications. Use `TVFocusGuideView` `autoFocus` on the list and `FocusManager.focus` for the explicit moves.
  - "Quit": `BackHandler.exitApp()`. Keep the confirm sheet and its words. The session stays in storage, so the next launch opens signed in.
  - The version line reads the app's own version (`package.json`, set with `--build-version`); never hard-code "2.0".
  - The closing line names the configured site host, not a fixed string.
  - Sign out and Switch profile only change `AppModel.phase`; the root gate (screen:MainActivity) swaps the screen.

## Screen: TitleScreen (Composable)
- **unit_id**: screen:TitleScreen
- **Purpose**: A movie's or series' page, pushed over the tabs by `Nav.open` (`Screen.Detail`, App.kt:375). Over the title's full-screen backdrop: its logo (or name), a meta line, outside ratings and your own stars, the tagline, the description, "Starring …", and the actions: Play/Resume, My List, Rate, Send to… and a release reminder. For a series, below that: "Previously on…" when you come back after 14+ days, the season chips with "Mark season watched", the episodes (hold OK to mark watched or play) and an episode-ratings heatmap. Then the Cast row (each photo opens that person's page), the movie's franchise in order, and More Like This. Rating, the episode menu and sending are sheets over the page.
- **Screen Type**: details-hero, as classified in Step 4 (backdrop `Art` + details + `LazyColumn` / `LazyRow`)
- **Vega Layout Pattern**: `ScrollView`: hero art, description, action buttons, related rows (Step 4); built as a vertical `FlatList` of sections over a full-screen backdrop `Image`, the rows inside it horizontal `FlatList`s
- **Layout**: Compose (inline): `TitleScreen` ui/Title.kt:75-351, `metaLine` :353-361, `loadPreviously` :363-373, `EpisodeStrip` :375-398, `OutsideRatingsRow` :400-407, `FranchiseSection` :409-422; `EpisodeHeatmap` ui/Heatmap.kt:50-86 and `CastRow` ui/People.kt:50-70, UI composables first used here and described in this section; shared UI described in screen:SignInScreen (`ActionButton`), screen:ProfilePicker (`Pill`, `Badge`) and screen:HomeScreen (`Art`, `FocusCard`, `TitleRow`, `SectionTitle`, `ProgressBar`, `PivotScroll`, `ActionSheet`).
- **Navigation Params**:
  - → screen:PlayerScreen: a `PlayRequest` object `{ title, season, episode, startAt, seasons }` (`Nav.play`, :113). A movie: season and episode null, `startAt` = the saved position. A series: the chosen season and episode, `startAt` = the saved position only when that is the episode Continue Watching points at, else null; `seasons` = the page's season list (for Up Next).
  - → screen:TitleScreen: a `Title` object (`Nav.open(title)`), from More Like This or the franchise row.
  - → screen:PersonScreen: `id` (TMDB person id, Int) and `name` (String), primitives (`Screen.Person(id, name)`); the person page loads the rest itself (`People.load`, shared_module:People).
  - All are held on `Nav.stack` in memory, as in screen:Shell.
- **Components**:
  - A full-screen `Box` (:210): the backdrop `Art`, a left-to-right scrim, a bottom scrim, then `PivotScroll(fraction = 0.3)` around a `LazyColumn` (`focusRestorer()`, bottom padding 50dp) of keyed items (:216-313):
    1. `header` (:218-264): a `Column` with the logo `AsyncImage` or the name `Text`; the meta `Text`; a `Row` of `OutsideRatingsRow` and "You rated it N of 5" (star `Icon` + `Text`); the tagline `Text`; the overview `Text`; the "Starring …" `Text`; a `Row` of `ActionButton`s (Play/Resume, My List, Rate, Send to…, the reminder) and a `ProgressBar`; an error `Text`.
    2. `previously` (series, back after 14+ days): `EpisodeStrip` with heading "Previously on…" (:265-267).
    3. `seasons` (series with seasons): `PivotScroll` around a `LazyRow` (`focusRestorer(selectedSeason)`) of the "Mark season watched" `Pill` (signed in, episodes loaded) and one `Pill` per season (:268-289).
    4. `mark-note` (after a marking, 10 s): a `Row` of a `Text` and an "Undo" `Pill` (:290-297).
    5. `episodes` (series): `EpisodeStrip` of the chosen season's episodes, then the hint `Text` "Hold OK on an episode to mark it watched" (:298-302).
    6. `heatmap` (when any episode has a rating): `EpisodeHeatmap` (:304-306).
    7. `cast` (when TMDB lists people): `CastRow` (:307-309).
    8. `franchise` (a movie in a franchise): `FranchiseSection` (:310).
    9. `more` (when not empty): `TitleRow` "More Like This" in a `Box` with 24dp top padding (:312).
  - Sheets (`ActionSheet`): "Rate {name}" (:317-327), the episode menu "S{s}:E{e} {name}" (:328-342), "Send {name} to" (:343-350).
  - `EpisodeStrip` (:376-398): an optional `SectionTitle(heading, subtitle)`, then `PivotScroll(offset = 40dp)` around a `LazyRow` of episode cells: a `FocusCard` (OK plays; hold OK opens the menu when signed in) with the still `Art`, an "Up next" `Badge` and a watched check `Icon`, then the name `Text` and a runtime/date `Text`.
  - `EpisodeHeatmap` (Heatmap.kt:51-86): a legend `Row` ("Episode ratings" and five coloured keys), then one focusable `FocusCard` (OK does nothing; "one focusable card, so the remote can scroll down to it and past it", :63) holding a `Column` of season lines of up to 24 rating cells.
  - `CastRow` (People.kt:53-70): `SectionTitle("Cast")`, then `PivotScroll(offset = 40dp)` around a `LazyRow` of person cells: a round `FocusCard` photo, the name and the role.
  - `FranchiseSection` (:410-422): `SectionTitle("{name} in order")`, the "Release order" / "Story order" `Pill`s when a story order exists, then a `TitleRow` without a heading.
- **Android APIs**:
  - `LazyColumn` + `rememberLazyListState` + `animateScrollToItem(0)` (:100, :217, :221) → vertical `FlatList` with a ref and `scrollToOffset({ offset: 0, animated: true })` (`port_tv_app_to_vega_native_ui_components_mapping.md`: `LazyColumn` → `FlatList`). `rewrite`.
  - `LazyRow` (seasons, episodes, cast, rows) → `FlatList horizontal`. `PivotScroll` (`BringIntoViewSpec`) → focus-driven `scrollToOffset`, `manual_review` as recorded in screen:HomeScreen. `rewrite`.
  - `focusRestorer(selectedSeason)` on the season row (:274): coming up from the episodes lands on the chosen season → `TVFocusGuideView` with `destinations` set to the chosen season's chip (`vega_focus_management_api.md`, as in screen:Shell). `rewrite`.
  - `FocusRequester.requestFocus()` on Play 60ms after the page becomes the top page (`LaunchedEffect(active)`, :156) → `FocusManager.focus` on the Play button (or `hasTVPreferredFocus` on mount). `rewrite`.
  - `Brush.horizontalGradient` / `Brush.verticalGradient` (:213-214) → `experimental_backgroundImage` with `linear-gradient(...)` on full-screen `View`s (as the other scrims in this guide): `linear-gradient(90deg, #0B0D12 0%, rgba(11,13,18,0.75) 50%, rgba(11,13,18,0) 100%)` and `linear-gradient(180deg, rgba(11,13,18,0) 45%, #0B0D12 100%)`. `horizontalGradient` / `verticalGradient` run straight across and down, not corner to corner. `rewrite`.
  - coil `AsyncImage` for the logo with `ContentScale.Fit`, `Alignment.CenterStart`, at most 310×100dp (:224-225) → `Image` with `resizeMode="contain"` in a box sized from the logo's aspect ratio (`Image.getSize`), so it sits at the left edge as on Fire TV (React Native's `contain` centres the picture in its box). `rewrite`; confidence medium. `Art` (coil) → `Image` with `source={{ uri }}`, `cover`.
  - tv-material `Card` (`FocusCard`) with `onLongClick` → `Pressable` with `onLongPress`, or the 500 ms key-down / key-up timing recorded in screen:HomeScreen (`VEGA_TODO`: "Holding OK"). `rewrite`.
  - tv-material `Button` (`ActionButton`) → `Pressable` (screen:SignInScreen). Compose `Dialog` (`ActionSheet`) → `Modal` (screen:HomeScreen). `rewrite`.
  - Coroutines: `LaunchedEffect(title.id)` with `async`/`await` and a child `launch` for the heatmap (:119-150), `LaunchedEffect(season)` (:151-155), `LaunchedEffect(markNote)` with a 10 s `delay` (:157), `LaunchedEffect(Nav.returns)` (:208), `rememberCoroutineScope().launch` for the actions → `useEffect` keyed on the title id / season / note / `Nav.returns`, `Promise.all`, `setTimeout` with cleanup, and `async` press handlers (`port_tv_app_to_vega_native_state_management_mapping.md`). A title change cancels the old loads (`LaunchedEffect` key) → ignore late results with a cancelled flag in the effect's cleanup. `rewrite`.
  - `String.format("%.1f")` (:355, Heatmap.kt:76, :403) → `toFixed(1)`; `Math.round` on positive stars (:232, :321) → `Math.round`. `rewrite`.
  - `FontStyle.Italic` (:235) → `fontStyle: 'italic'`. `rewrite`.
  - `Modifier.border` (Heatmap.kt:74) → `borderWidth` + `borderColor`. `rewrite`.
  - Material icons → SVG icon components (Asset Bindings). `rewrite`.
- **Data Models**:
  - Input: `Title` (`id`, `kind`, `dbId`, `tmdbId`, `name`, `year`, `overview`, `ageRating`, `backdrop`, `comingSoon`; data/Models.kt:21-43, as in screen:HomeScreen); `active` = this page is on top of `Nav.stack` (App.kt:375).
  - Endpoints (remote data; fixtures in `analysis/fixtures/`, API.md:174):
    - TMDB `GET https://api.themoviedb.org/3/{movie|tv}/{tmdbId}?api_key={TMDB_KEY}&language=en-US&append_to_response=credits,images&include_image_language=en,null` (:122; shared_module:Tmdb, cached 30 min; the same request serves `People.forTitle`) → `TmdbDetails` (data/Tmdb.kt:29-62). Field → UI: `backdrop_path` → the backdrop at `original` (else the catalog's `backdrop` resized to `original`); `images.logos[]` (the first with `iso_639_1 == "en"`, else the first) → the logo at `w1280`; `vote_average` → "TMDB x.x"; `runtime` → "2h 32m"; `number_of_seasons` → "N seasons"; `genres[].name` (first 3) → meta line; `tagline`; `overview` (else the catalog's); `credits.cast[].name` (first 5) → "Starring …"; `seasons[] { season_number, name, episode_count }` → the season chips, Play's default season and `PlayRequest.seasons` (seasons with episodes, season 0 only when it is the only one); `last_episode_to_air { season_number, episode_number }` → the latest aired episode, the limit for marking; `release_date`, `next_episode_to_air` → the reminder button (`Reminders.upcoming`). Fixtures `movie_1003596.json`, `tv_337372.json`.
    - TMDB `GET tv/{tmdbId}/season/{n}` (:154) → `TmdbSeason { episodes[] { id, episode_number, season_number, name?, overview?, still_path?, runtime?, air_date?, vote_average? } }` (data/Tmdb.kt:64-78) → the episode cards (still at `w1280`, else the title's backdrop; "{n}. {name}"; "{runtime}m  ·  {air_date}"). The same request for "Previously on…" (:370-371) and for each season of the heatmap (shared_module:Heatmap). Fixture `tv_337372_season_1.json` (8 episodes, 2 stills, no overviews).
    - `GET {Config.siteUrl}/api/extras/ratings?type={movie|tv}&tmdb={id}` (shared_module:OutsideRatings) → `imdb_rating`, `rotten_tomatoes`, `metacritic`. Fixture `api_extras_ratings.json`.
    - More Like This (:148-149): `Catalog.load(RowSpec("more", "More Like This", kind, "{movie|tv}/{tmdbId}/recommendations"), maturity)` (shared_module:Catalog: TMDB list → catalog proxy `{BINGE_URL}/api/catalog/rest/{movies|tv_shows}`), minus this title and every watched title (`WatchedTitles.without(…, WatchedTitles.load())`).
    - Franchise: TMDB `movie/{id}` and `collection/{id}` (shared_module:Franchises; fixture `collection_86311.json`).
    - Cast: shared_module:People `forTitle` (the details request above).
    - Supabase user tables (signed in; content gap, no fixture): `continue_watching` (`AppModel.resumePoint`), the ratings tables (`myRating`, `rate`), `watchlist` (`isInList`, `toggleList`), `episode_progress` (shared_module:EpisodeStore `watched`, `mark`, `unmark`, `times`, `setResume`), `watch_reminders` (shared_module:Reminders `list`, `upcoming`, `add`), `profile_shares` (`AppModel.send`).
  - Trivial models used here (DTOs, not units):
    - `ContinueRow { id, media_type, media_id, current_season?, current_episode?, position_seconds?, duration_seconds?, updated_at? }` (data/Models.kt:89-103; `updatedMillis` parses `updated_at`) → the Resume label, the progress bar (position ÷ duration when the position is past 30 s and the duration is known), "Up next" and "Previously on…".
    - `EpisodeKey { season, episode }`, ordered by season then episode (data/Library.kt:69-71).
    - `PlayRequest { title, season?, episode?, startAt?, seasons, liveStreams, subtitle?, game? }` (player/Servers.kt:16-30; the player's model, recorded with screen:PlayerScreen).
  - Local state (:77-97): `details`, `resume`, `heatmap`, `season`, `episodes`, `more`, `outside`, `myStars`, `franchise`, `previously`, `people`, `watchedEpisodes`, `markNote` (text + undo), `episodeMenu`, `rating`, `sending`, `sentTo`, `listBusy`, `listError`, `reminderSet`.
  - Labels:
    - Play button (:104-109): a series with a resume episode → "Resume S{s}:E{e}"; else a saved position past 30 s → "Resume"; else a series → "Play S1:E1"; else "Play".
    - `metaLine` (:353-361), parts joined by "  ·  " (two spaces each side): year; "TMDB {vote_average to 1 decimal}" when > 0; runtime when > 0, "{h}h {m}m" from 60 minutes, else "{m}m"; "1 season" / "{n} seasons"; the age rating; up to 3 genres joined by ", "; "Coming soon" for a coming-soon title.
- **Text Input**: none
- **Behavior Patterns**:
  - `PROGRAMMATIC_FOCUS` (P1): Play takes focus 60ms after the page comes to the top (:156) → `FocusManager.focus(tag)`.
  - `LAZY_LIST_FOCUS_RESTORE` (P1): `LazyColumn` + `focusRestorer()` (:217) and the season row's `focusRestorer(selectedSeason)` (:274) → `lastFocusedIndex` ref + `useFocusEffect` + `FocusManager.focus()` (`port_tv_app_to_vega_native_behavior_patterns_mapping.md`); coming back from the player or another page also restores through `FocusMemory` (shared_module:Nav).
  - `COMPOSE_FOCUS_MANAGEMENT` (P1): `onFocusChanged` on the header (:221) → `onFocus` on the header's container: whenever focus enters the header, wait 60ms and scroll the list back to its top, so the logo and description show again.
  - `MATERIAL_CARD_FOCUS` (P1, the Compose form): episode, heatmap and cast cards scale and get the white border (`FocusCard`).
  - Long press: holding OK on an episode (signed in) opens the episode menu (:300) → `onLongPress` / key timing, as screen:HomeScreen.
  - Loading on open (:119-150), in this order: the resume point and the TMDB details at the same time; the heatmap in the background (series); the default season (the resume season, else the first); `Warmup.prepare(PlayRequest(…))` with what Play would play ("Start loading what Play will play while you read the page", :134; shared_module:Warmup); outside ratings, your stars and the franchise at the same time; the cast; the watched episodes (series); whether a reminder is set; "Previously on…" (series); then More Like This.
  - "Previously on…" (`loadPreviously`, :364-373): only when Continue Watching points at an episode, was updated 14+ days ago, and season + episode > 2; the episodes before it in its season, plus the previous season's when fewer than 3 (and season > 1); the last 3.
  - Choosing a season chip loads that season's episodes (:151-155).
  - Coming back to the page (`Nav.returns` while it is on top, :208) reloads the resume point, so the label and "Up next" follow what was just watched.
  - Marking by hand (:159-207; the website's `episodeMarking.js`): "Mark season watched" marks the season's aired episodes (`EpisodeMarking.season`, up to the last aired); on a fully watched season it reads "Season watched" (selected) and unmarks them. The menu's "Watched up to here" marks every aired episode up to it, earlier seasons included (`EpisodeNumbers.upTo` with a TMDB id, else `EpisodeMarking.upTo`); "Mark as not watched" unmarks one.
    - Marks show at once; a failed save undoes them and shows "Couldn't save those episodes. Try again." (unmarking: "Couldn't update those episodes. Try again."), unless the session expired (`AppModel.handle`).
    - When marking reaches or passes the episode Continue Watching points at, it moves on to the next aired episode (`EpisodeNumbers.next` with a TMDB id, else `EpisodeMarking.next`; `EpisodeStore.setResume`).
    - A note ("Season {n} marked as watched", "Season {n} marked as not watched", "Watched up to S{s}:E{e}", "S{s}:E{e} marked as not watched") shows for 10 s with Undo, which reverses the marks, restores the old watch times (`EpisodeStore.times`) and puts Continue Watching back.
  - My List: the button is disabled while saving; a failure shows the error's message under the buttons.
  - Rate: the sheet's 1★–5★ set every rating category (`AppModel.rate`); the button then reads "Rated" and the header "You rated it N of 5".
  - Send to… (signed in, 2+ profiles): one pill per other profile; after a send the button reads "Sent to {name}" with a check.
  - Reminder (signed in, when `Reminders.upcoming` gives a later day): "Remind me when it's out" or "Remind me about S{s}:E{e}"; once set, "Reminder set", disabled; a failure shows "Couldn't set that reminder. Try again.".
  - The heatmap card is focusable only so the remote can scroll to it and past it; OK does nothing.
  - The hint "Hold OK on an episode to mark it watched" shows even when signed out, where holding OK does nothing (Fire TV behaviour, copied as is).
- **Sidebar Collapse Check**: n/a: no left sidebar or rail; the page covers the tabs (screen:Shell stacks it on top).
- **Commented-Code Audit**: none. The comments at :93, :125, :131, :134, :147, :160-161, :177-178, :211, :219, :255, :270-271, :311, :363, Heatmap.kt:29-31, :63 and People.kt:50-51 explain live code.
- **Navigation Audit**:
  - → screen:PlayerScreen — `Nav.play(PlayRequest(…))` in `start()`, from: the Play / Resume button (`play()`, :243 → :116), an episode card in "Previously on…" (:266), an episode card (:300), and the episode menu's "Play" (:331) — `ui/Title.kt:113`
  - → screen:TitleScreen — OK on a "More Like This" poster (`TitleRow(…, Nav::open)`; the card calls `onOpen(title)`, Components.kt:118) — `ui/Title.kt:312`
  - → screen:TitleScreen — OK on a poster in the franchise row (`TitleRow(…, Nav::open)`) — `ui/Title.kt:420`
  - → screen:PersonScreen — OK on a Cast photo (`Nav.push(Screen.Person(person.id, person.name))`) — `ui/People.kt:60`
  - Not navigation: My List, Rate, Send to…, the reminder, the season chips, "Mark season watched", Undo, the franchise order pills and the sheets change the page in place; the heatmap card's OK does nothing (Heatmap.kt:64). `Screen.Detail` → screen:TitleScreen, `Screen.Player` → screen:PlayerScreen and `Screen.Person` → screen:PersonScreen are recorded in screen:Shell (App.kt:375, :376, :384).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - page background → #0B0D12 (`Palette.background`, Theme.kt:24) under the backdrop, and the scrims' solid colour
    - `LocalContentColor` → #FFFFFF (Theme.kt:63)
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.surface` #12151D, `gold` #F5C451, `muted` #FFFFFF at 62%, `error` #FFB4A8 (Theme.kt:25-30); `Dimens.edge` 40dp, `rowGap` 20dp (Theme.kt:35-36)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (the page is stacked over screen:Shell and covers its tab bar)
  - **Screen background color**: #0B0D12 under a full-screen backdrop picture
  - **Brand/header color**: n/a
  - **Layout structure & placement**: paint order, back to front: the backdrop (fills the screen, cropped to fill); the left scrim (full screen, left to right: #0B0D12 → #0B0D12 at 75% at the middle → clear at the right edge); the bottom scrim (full screen, clear down to 45% of the height, then to #0B0D12 at the bottom); the scrolling list (fills the screen, 50dp bottom padding; focused items settle 30% down, `PivotScroll` fraction 0.3 with its 24dp top / 64dp bottom no-move zone). The backdrop and scrims stay put while the list scrolls. List order: header, Previously on…, seasons, mark note, episodes + hint, heatmap, Cast, franchise, More Like This. Sheets are centred dialogs over everything.
  - **Per-element geometry**:
    - Header (:220-222): full width, at least 400dp tall, padding 40dp left/right and 40dp top; children 10dp apart, pushed to the bottom of the block.
    - Logo (:224-225): fits inside 310×100dp, kept to its aspect ratio, aligned left and centred vertically. Without a logo: the name, up to 2 lines.
    - Ratings row (:228): items 16dp apart, centred vertically; inside `OutsideRatingsRow` the three scores 12dp apart; the star 14×14dp, then " You rated it N of 5" (leading space in the text).
    - Overview (:237) and "Starring" (:240): at most 520dp wide; the overview up to 5 lines, "Starring" 1 line, both ending in "…".
    - Buttons row (:242): 6dp top padding, buttons 12dp apart, centred vertically; `ActionButton` as screen:SignInScreen (radius 8dp, padding 18dp × 9dp, icon 18dp + 8dp, label one line); `ProgressBar` 110dp wide, 3dp tall, rounded.
    - Error line (:262): under the buttons.
    - `SectionTitle` (Previously on…, Cast, franchise, More Like This): padding 40dp left/right, heading and subtitle 10dp apart on one baseline (Components.kt:83-88).
    - Season row (:274): content padding 40dp left/right, 12dp top/bottom; pills 10dp apart; `Pill` as screen:ProfilePicker (pill shape, 18dp × 8dp padding, icon 16dp + 6dp, 40dp tall).
    - Mark note (:292): padding 40dp left/right, 4dp top/bottom; text and Undo 12dp apart, centred vertically.
    - Hint (:301): 40dp left padding, under the episode row.
    - Heatmap (Heatmap.kt:53-84): padding 40dp left/right, 10dp top/bottom; legend and card 10dp apart. Legend: items 16dp apart, centred vertically; each key a 10×10dp square (radius 2dp) and its label 5dp apart. Card: full width, radius 10dp, inner padding 12dp, lines 4dp apart; each line: the season label 30dp wide ("S{n}" on a season's first line only), then up to 24 cells 4dp apart, each 30×22dp, radius 4dp, its text centred; the current episode's cell has a 2dp #FFFFFF border.
    - Cast (People.kt:54-69): 18dp top padding; row content padding 40dp left/right, 14dp top/bottom; cells 20dp apart.
    - Franchise (:412-420): 18dp top padding; the order pills in a row with padding 40dp left/right, 10dp top, 2dp bottom, 10dp apart; then the poster row (`TitleRow` without its heading).
    - More Like This (:312): 24dp top padding, then `TitleRow` (as screen:HomeScreen).
    - `ActionSheet`s (as screen:HomeScreen): centred, fill #1A1F2B, radius 16dp, padding 22dp, at least 260dp wide, children 10dp apart. The rate sheet's five pills sit in one row 8dp apart (:319).
  - **Cell/tile geometry**:
    - Episode cell (`EpisodeStrip`, :383-392): a column 200dp wide, children 6dp apart: the card 200×112dp (`FocusCard`, radius 8dp, fill #12151D), the still cropped to fill; "Up next" `Badge` at the bottom left with 6dp padding (on the episode Continue Watching points at); the watched check at the top right: 6dp from the edges, a 20dp #FFFFFF circle with a 16dp black check (2dp inner padding); then the name (1 line, "…") and the runtime/date line. Row: content padding 40dp left/right, 14dp top/bottom, cells 20dp apart (dp).
    - Heatmap cell: 30×22dp, radius 4dp (above).
    - Cast cell (People.kt:59-64): a column 96dp wide, centred, children 6dp apart: the photo card 86×86dp, radius 48dp (a circle), photo cropped to fill; the name (1 line, "…", centred); the role (1 line, "…", centred; hidden when empty). Cells 20dp apart (dp).
    - Poster cells (More Like This, franchise): `PosterCard` 116×174dp, as screen:HomeScreen.
  - **Colors**:
    - scrims #0B0D12 (100% → 75% → 0% across; 0% → 100% down from 45%)
    - name, title text #FFFFFF; meta line, "Starring", episode date line, hint, legend labels, heatmap season labels, cast role, rate note: #FFFFFF at 62%
    - outside ratings #FFFFFF; "You rated it" text and star #F5C451
    - tagline #FFFFFF at 85%; overview #FFFFFF at 88%
    - error line #FFB4A8 (`Palette.error`)
    - progress bar track #FFFFFF at 25%, fill #F5C451
    - heatmap colours (shared_module:Heatmap): ≥ 8.6 #1B6E3A, ≥ 8.0 #2E9E4F, ≥ 7.0 #C9D74A, ≥ 6.0 #F5C451, ≥ 5.0 #E8772E, below #C0392B, no rating #FFFFFF at 12%; cell text #000000 for 6.0–7.9, else #FFFFFF; legend keys use 9.0, 8.0, 7.0, 6.0, 5.0 (so "Awesome" shows #1B6E3A)
    - cards #12151D; "Up next" badge #F5C451 with #000000 text; watched check #000000 on #FFFFFF
    - `ActionButton`: #FFFFFF at 24% (Play, `primary`) or 14% with #FFFFFF content; focused #FFFFFF with #000000 (Components.kt:207-209)
    - `Pill`s and sheets: as screen:ProfilePicker and screen:HomeScreen (a selected pill: #F5C451 at 18%, #F5C451 text, 1dp #F5C451 at 60% border)
  - **Fonts**:
    - name without a logo (:226): `Type.hero` at 36sp → 36sp, ExtraBold, line height 38sp
    - meta line (:227): `Type.callout` SemiBold → 13sp, line height 18sp
    - outside ratings (:403-405), "You rated it" (:232): `Type.callout` Bold → 13sp
    - tagline (:235): `Type.headline` italic → 16sp, SemiBold, italic
    - overview (:237): `Type.body` → 14sp, line height 20sp
    - "Starring" (:240): `Type.callout` → 13sp
    - error line (:262), hint (:301), episode date line (:392), legend labels (Heatmap.kt:59), cast role (People.kt:64), rate note (:318): `Type.caption` → 11sp, line height 15sp
    - mark note (:293), episode name (:391): `Type.callout` SemiBold → 13sp
    - section headings: `Type.section` → 18sp, SemiBold, #FFFFFF at 92%; "Episode ratings" (Heatmap.kt:55): `Type.section` at #FFFFFF
    - heatmap season label (Heatmap.kt:69): `Type.caption` Bold → 11sp; cell value (:76): 9sp Bold
    - cast name (People.kt:63): `Type.caption` SemiBold → 11sp
    - `ActionButton` label: `Type.headline` at 14sp → 14sp, SemiBold; `Pill` label and `Badge`: as screen:ProfilePicker
    - family: system default
  - **Button styles**:
    - `ActionButton`s Play/Resume (primary), "My List" / "In My List", "Rate" / "Rated", "Send to…" / "Sent to {name}", the reminder: radius 8dp, as in Colors; focused scale 1.06 (1.045 with "Lighter effects"). Disabled: Play without a TMDB id, My List while saving or signed out, Rate signed out, the reminder once set; the disabled colours are tv-material defaults → `manual_review`, as recorded in screen:SignInScreen.
    - `Pill`s: as screen:ProfilePicker; "Mark season watched" shows selected when the season is watched and is disabled when nothing has aired; a season chip shows selected when chosen; the rating pill matching your stars shows selected; "Release order" / "Story order" show selected for the current order.
  - **Focus states**:
    - `ActionButton`: #FFFFFF fill, #000000 label and icon, scale 1.06 (1.045 light).
    - Episode, heatmap and cast cards (`FocusCard`): scale 1.08 (1.06 light), a 3dp #FFFFFF border following the card's corners (8dp; 10dp for the heatmap; round for cast), a #FFFFFF 45% glow of 14dp (none light) (Components.kt:94-113).
    - `Pill`s: #FFFFFF with #000000 text, scale 1.06 (screen:ProfilePicker).
    - Poster cards: as screen:HomeScreen.
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Backdrop (:212) | runtime TMDB `backdrop_path` at `original`, else the catalog's `backdrop` | n/a (remote content, not an app asset) | `Image` with `source={{ uri }}`, `cover` |
  | Logo (:224) | runtime TMDB logo at `w1280` | n/a (remote content) | `Image` with `source={{ uri }}`, `contain`, left-aligned |
  | Episode stills (:385) | runtime TMDB `still_path` at `w1280`, else the title's backdrop | n/a (remote content) | `Image` with `source={{ uri }}`, `cover` |
  | Cast photos (People.kt:61) | runtime TMDB `profile_path` at `w185` | n/a (remote content) | `Image` with `source={{ uri }}`, `cover`; the name fallback of `Art` when missing |
  | Posters (More Like This, franchise) | runtime TMDB posters (`w500`) / catalog `poster_url` | n/a (remote content) | as screen:HomeScreen |
  | Play button and menu "Play" icon (:243, :331) | `Icons.Rounded.PlayArrow` (material-icons-extended, build.gradle.kts:85) | `framework_resident`, as in screen:ProfilePicker | SVG icon component, 18dp (button) / 16dp (pill) |
  | My List icons (:245) | `Icons.Rounded.Add` / `Icons.Rounded.Check` | `framework_resident` | SVG icon component, 18dp |
  | Rate icons (:252) | `Icons.Rounded.StarBorder` / `Icons.Rounded.Star` | `framework_resident` | SVG icon component, 18dp |
  | "You rated it" star (:231) | `Icons.Rounded.Star` | `framework_resident` | SVG icon component, 14dp, #F5C451 |
  | Send icons (:254) | `Icons.Rounded.Send` / `Icons.Rounded.Check` | `framework_resident` | SVG icon component, 18dp |
  | Reminder icon (:257) | `Icons.Rounded.Notifications` | `framework_resident` | SVG icon component, 18dp |
  | "Mark season watched" and "Watched up to here" icons (:279, :333) | `Icons.Rounded.Check` | `framework_resident` | SVG icon component, 16dp |
  | Watched check on an episode (:388) | `Icons.Rounded.Check` on a white circle | `framework_resident` | SVG icon component, 16dp, #000000, in a 20dp #FFFFFF circle `View` |
  | Heatmap legend keys and cells (Heatmap.kt:58, :73) | none (rounded boxes) | `shape` | `View`s with the colours above |
- **Vega Screen**: `TitleScreen` (`src/screens/TitleScreen.tsx`), with `EpisodeStrip`, `OutsideRatingsRow`, `FranchiseSection` in the same file or `src/components/title/`; `EpisodeHeatmap` (`src/components/EpisodeHeatmap.tsx`) and `CastRow` (`src/components/CastRow.tsx`) as shared components; `metaLine` and `loadPreviously` as functions in the screen module.
- **Data Inventory**:
  - Header, for the movie fixture `movie_1003596` (Avengers: Doomsday): logo (23 logos, English first); meta "{catalog year}  ·  TMDB 6.6  ·  2h 32m  ·  {catalog age rating}  ·  Science Fiction, Action, Adventure"; tagline "Meet your doom."; overview from TMDB; "Starring Robert Downey Jr., Chris Evans, Chris Hemsworth, Pedro Pascal, Paul Rudd"; outside ratings "IMDb 6.9", "Metacritic 38" (no Rotten Tomatoes in `api_extras_ratings`).
  - Header, for the series fixture `tv_337372` (Eshref Tek): no logo, so the name as text; meta "{catalog year}  ·  TMDB 8.9  ·  1 season  ·  {catalog age rating}  ·  Drama"; empty tagline (hidden); "Starring Çağatay Ulusoy, Aybüke Pusat, Görkem Sevindik, Kübra Balcan, Kaan Turgut".
  - Buttons: [2-6] items: Play/Resume (always); My List (always, disabled signed out); Rate (always, disabled signed out); Send to… (signed in with 2+ profiles); the reminder (signed in and a later date: for `tv_337372`, `next_episode_to_air` S1:E3 on 2026-12-29, so "Remind me about S1:E3" until that day; for `movie_1003596`, released 2026-12-16, none); the progress bar (a saved position past 30 s).
  - Seasons (`tv_337372`): [1] chip "Season 1" (+ "Mark season watched" when signed in); episodes: [8] cards "1. Episode 1" … "8. Episode 8" (runtime "113m" and "89m" on the first two; air dates 2026-12-15 to 2027-02-02; 2 stills, the rest show the backdrop).
  - Heatmap (`tv_337372`): [1] line "S1" with [8] cells: 9.6, 9.0, 8.7, then "–" ×5.
  - Cast: movie: [2] directors (Joe Russo, Anthony Russo) + up to [20] of 75 cast; series: [1] creator (Ethem Özışık) + [14] cast. One cell per person id.
  - Franchise (`movie_1003596`, not curated): "The Avengers in order": of the collection's 6 parts, those binge. carries within the release window (Avengers: Secret Wars, 2027-12-15, is more than 30 days out), so up to [5], release order only.
  - More Like This: TMDB recommendations matched to the catalog, minus this title and watched titles (count at run time).
  - Sheets: rate [1 note + 5 pills "1★"…"5★"]; episode menu [2 pills: "Play" + "Watched up to here" or "Mark as not watched"]; send [one pill per other profile].
  - Verify: the header's items follow :223-262; the list's keyed items follow :218-312.
- **Confidence**: medium (pivot scrolling and the hold-OK timing as on Home; the left-aligned logo needs its aspect ratio; tv-material's disabled button colours; the signed-in library state has no fixture)
- **Vega Implementation Notes**:
  - Keep the TMDB details request byte-for-byte the same as `People.forTitle`'s (`append_to_response=credits,images`, `include_image_language=en,null`), so one cached response serves both.
  - Start `Warmup.prepare` for what Play would play as soon as the details and resume point are in (shared_module:Warmup).
  - Focus Play when the page comes to the top; when focus enters the header, scroll back to the top.
  - Marking is optimistic with a 10 s Undo; reuse shared_module:EpisodeStore / EpisodeMarking / EpisodeNumbers exactly (series numbered from the series' start).
  - The rate pills are "1★" … "5★" with the star as a text character, as on Fire TV. That is the source's own label; keep it.
  - The heatmap fits 24 cells a line (30dp + 4dp each) beside a 30dp label; long seasons wrap onto more lines.

## Screen: PlayerScreen (Composable)
- **unit_id**: screen:PlayerScreen
- **Purpose**: The full-screen video player for movies, episodes and live games, pushed by `Nav.play` (`Screen.Player`, App.kt:376). The video fills the screen in black. Over it: a loading card while servers race, a buffering spinner, the app's own subtitle line, a HUD (title, episode, picture size and server on top; position bar or LIVE and the remote's hints at the bottom), a scrub overlay while ◀ ▶ are held, a "Skip intro" pill, the "Still watching?" card, the Up Next countdown, ambient mode after a long pause, and a right-hand options sidebar (▼) with Audio, Subtitles, Subtitle timing, Server/Stream, Sub or dub, Picture, Quality, Sleep timer, Episodes, Playback info and "Skip intros automatically". All behaviour lives in shared_module:PlayerModel; this screen draws its state and sends it the remote's keys.
- **Screen Type**: media-player, as classified in Step 4 (`AndroidView` video surface + overlays)
- **Vega Layout Pattern**: Full-screen video + controls overlay (Step 4): a black root `View` holding the race's video view at absolute fill, with the overlays as absolutely positioned siblings painted after it
- **Layout**: Compose (inline): `PlayerScreen` ui/Player.kt:101-230, `SubtitleLine` :241-250, `ScrubOverlay` :252-270, `Hud` :272-316, `LoadingCard` :318-336, `Pane` :341-344, `PlayerPanel` :346-540, `Note` :542-545, `SideItem` :547-564, `EpisodeItem` :566-577; `clock` (ui/Components.kt:227-232), first used here and described in this section. Shared UI described elsewhere: `Spinner` (ui/Player.kt:232-239, in screen:SportsScreen), `Art` (screen:HomeScreen), `AmbientView` (with screen:AmbientHost, its own unit).
- **Navigation Params**: none
- **Components**:
  - Root `Box` (black, full screen) (:126) → `View` `{ flex: 1, backgroundColor: '#000000' }`.
  - `AndroidView(factory = { model.surface })` (:127): the model's black `FrameLayout` holding the race's engine views (shared_module:PlayerModel, HybridEngine, WebEngine, NativeEngine) → a `View` at absolute fill that renders the active race's video component (`@amazon-devices/webview` page or `@amazon-devices/react-native-w3cmedia` `VideoPlayer`); EXECUTE's Media Playback Gate owns its implementation.
  - The remote's layer (:129-164): an invisible, full-screen, focusable `Box` that holds focus while the sidebar is closed and reads every key in `onPreviewKeyEvent` → a focusable full-screen `View` (`hasTVPreferredFocus` while the sidebar is closed) plus `useTVEventHandler` and `BackHandler` (see Behavior Patterns).
  - `SubtitleLine` (:241-250): one centred `Text` → `Text` with `textAlign: 'center'`, `textShadow*` when the background is "transparent".
  - `LoadingCard` (:318-336), the buffering spinner (:173), `ScrubOverlay` (:252-270), `Hud` (:272-316) → `View`s and `Text`s; the HUD fades (`AnimatedVisibility` `fadeIn`/`fadeOut`, :175) → `Animated.View` opacity.
  - Skip intro (:178-194): an `AnimatedVisibility` fade with a white pill (`Icon` + `Text`) and a hint row → `Animated.View` + `View`s.
  - Still watching? (:196-201) and Up Next (:203-212) cards → `View` + `Text`s.
  - `AmbientView` (:214-216) → the component described with screen:AmbientHost.
  - `PlayerPanel` (:218-221, :346-540): slides in from the right by a quarter of its width with a fade (`slideInHorizontally { it / 4 } + fadeIn()`) → `Animated.View` (`translateX` from 25% of 380dp to 0, opacity 0 → 1; reversed on close). Inside: a header and a `LazyColumn` of `SideItem`/`EpisodeItem` rows (tv-material3 `ListItem`) → a vertical `FlatList` of `Pressable` rows, inside a `TVFocusGuideView` with `trapFocusLeft`/`Right`/`Up`/`Down` (focus can't leave the sidebar, `focusProperties { exit = Cancel }`, :408).
  - Material icons (`FastForward`, `FastRewind`, `KeyboardArrowUp`, `KeyboardArrowDown`, `PlayArrow`, `Pause`, `Check`, `ChevronRight`) → SVG icon components (Asset Bindings).
- **Android APIs**:
  - `AndroidView` hosting an Android `View` (:127) → the race's own React components (see Components). `rewrite`.
  - `onPreviewKeyEvent` with `nativeKeyCode` and `nativeKeyEvent.repeatCount` (:132-163) → `useTVEventHandler` (`port_tv_app_to_vega_focus_management_mapping.md`, Key code to eventType): `KEYCODE_DPAD_CENTER` → `'select'` (`'kpenter'` on Vega OS 1.x), `KEYCODE_ENTER` → `'enter'`, `KEYCODE_MEDIA_PLAY_PAUSE` / `PLAY` / `PAUSE` → `'playpause'`, `'play'`, `'pause'` (one toggle, state kept in the app), `KEYCODE_MEDIA_REWIND` → `'skip_backward'` (`'rewind'` on 1.x), `KEYCODE_MEDIA_FAST_FORWARD` → `'skip_forward'` (`'forward'` on 1.x), `KEYCODE_DPAD_*` → `'up'`/`'down'`/`'left'`/`'right'`. `KEYCODE_MENU`: `KEY_MENU` is a physical Vega button (`vega_remote_control_buttons.md`) but the mapping table gives no `eventType` for it: **manual_review**, read the name on the Virtual Device. `repeatCount > 0` (a held key) → "Vega sends the same `eventType` with `eventKeyAction` `0` again and again, then one event with `1`" (same doc, Long-press pattern): count the key-downs since the first to get the repeat number. `rewrite`.
  - `BackHandler` (:124) and Back caught on the key layer (:136-140) → React Navigation `BackHandler` (`hardwareBackPress`) in the screen, returning true. `rewrite`.
  - `FocusRequester` on the surface and in the sidebar, re-requested after 30 ms and 450 ms when the sidebar closes (:106, :223-229) → `FocusManager.focus` / `hasTVPreferredFocus` and `setTimeout`. `rewrite`.
  - `LazyListState.scrollToItem` + up to 12 page-down tries to reach the item to focus (:369-393) → `FlatList.scrollToIndex` (`getItemLayout` with the row's fixed height, so far items can be reached) then focus it; the retry loop stays as a fallback. `focusManager.moveFocus(FocusDirection.Enter)` (:392) → focus the list's first row. `rewrite`.
  - `focusGroup()` + `focusProperties { exit = { FocusRequester.Cancel } }` (:408) → `TVFocusGuideView` with `trapFocusUp`/`Down`/`Left`/`Right`. `rewrite`.
  - `AnimatedVisibility`, `slideInHorizontally`, `fadeIn`/`fadeOut` (:175, :179, :218) → `Animated.timing`. `rewrite`.
  - `rememberInfiniteTransition` + `Canvas.drawArc` in `Spinner` (as screen:SportsScreen).
  - `String.format("%.1f…")`, `"%.3g fps"`, `"%.0f seconds"`, `"%d:%02d"` (:422, :476, :513-520; Components.kt:231) → `toFixed` / `toPrecision(3)` / `padStart`. `rewrite`.
  - `Brush.verticalGradient` / `horizontalGradient` (:257, :276, :289, :405) → `experimental_backgroundImage: 'linear-gradient(…)'` (top to bottom / left to right). `rewrite`.
  - tv-material3 `ListItem` with `ListItemDefaults.colors/shape/scale` (:551-563, :568-576) → `Pressable` row; its default paddings, heights and text slots aren't set by the app: **manual_review**, read them from the tv-material3 library in EXECUTE (the KB has no `ListItem` entry), as for screen:MeScreen.
  - Media playback (Step 5 sub-step 7, recorded only): (a) Screen Type `media-player`; (b) content type: HLS (`.m3u8`) and DASH (`.mpd`) manifests when the native player takes the stream (shared_module:NativeEngine: **MSE mode**), otherwise the video plays inside the server's own web page (shared_module:WebEngine); live games are HLS with MPEG-2 TS segments; (c) DRM: none (no DRM scheme, license request or `MediaDrm` anywhere in the player or engines); (d) remote media buttons handled: Play/Pause, Play, Pause, Rewind, Fast Forward, D-pad Center/Enter, the four arrows (single press and held), Menu, Back; through the media session also play, pause, stop, seek to, fast forward, rewind and skip to next (shared_module:NowPlaying). The rest is the EXECUTE Media Playback Gate's.
- **Data Models**:
  - `PlayRequest` (player/Servers.kt:16-30, passed in by `Nav.play`): `{ title: Title, season?: number, episode?: number, startAt?: number (seconds), seasons: TmdbDetails.Season[] (episode counts, for Up Next), liveStreams: StreamServer[] (live: the streams to race instead of the movie servers), subtitle?: string, game?: SportGame }`; `isLive` = `liveStreams` not empty; `key` = `"live:{game.id}"` for a game, else `"{title.id}:{season ?: 0}:{episode ?: 0}"`.
  - `SleepOption` (player/PlayerModel.kt:32-34): Off, "15 min", "30 min", "1 hour", "End of episode".
  - `Pane` (:341-344): MENU "Options", AUDIO "Audio", SUBTITLES "Subtitles", TIMING "Subtitle timing", SERVER "Server", PICTURE "Picture", QUALITY "Quality", SLEEP "Sleep timer", EPISODES "Episodes", INFO "Playback info", VERSION "Sub or dub".
  - The state drawn (`MediaState`, `MediaTrack`, markers, subtitle file, notices) comes from shared_module:PlayerModel and the engines; the player itself makes one request:
  - Episodes pane (:359-362): TMDB `GET tv/{tmdbId}/season/{season ?: 1}` through shared_module:Tmdb, read as `TmdbSeason.episodes[]` with `id`, `episode_number`, `season_number`, `name`, `still_path`, `runtime`. Each `EpisodeItem` shows `still_path` (at `Tmdb.WIDE`), "{episode_number}. {name ?: "Episode {n}"}" and "Playing now" or "{runtime}m". Fixture: `analysis/fixtures/tv_337372_season_1.json` (the same endpoint as screen:TitleScreen's season list).
  - Endpoints reached through the model and its helpers (named here for Step 7c): the site's `/api/extras/subtitles` (shared_module:ExternalSubtitles), `rpc/episode_marker_summary` + `episode_markers` (shared_module:EpisodeMarkerStore), AniSkip and AniList (shared_module:AniSkip), TMDB `tv/{id}` (season list when missing), Supabase `continue_watching` / `episode_progress` writes through shared_module:AppModel (`saveProgress`, `markEpisodeWatched`), and the server pages and streams of shared_module:StreamServer / StreamRace.
- **Text Input**: none
- **Behavior Patterns**:
  - `DPAD_KEY_OVERRIDE` (P1): the key layer takes every remote key (:132-163) → `useTVEventHandler` in the screen, active only while the sidebar is closed:
    - Back key-up: cancels a scrub, else `back()`. Back on Vega → `BackHandler`.
    - Holding ◀ ▶ (not live): each repeated key-down calls `scrub(±1, repeat)`; the key-up commits the scrub. A single press still seeks.
    - OK / Enter / Play/Pause / Play / Pause → `togglePlay()`.
    - ◀ / Rewind → `seek(-10)`; ▶ / Fast Forward → `seek(10)` (live: the previous/next live game, in the model).
    - ▼ / Menu → hides "Skip intro" when it shows, else opens the sidebar.
    - ▲ → skips the intro when "Skip intro" shows, else shows the HUD.
  - `MEDIA_SESSION` (P0): shared_module:NowPlaying (`MediaSession` → `@amazon-devices/kepler-media-controls`); registered by this screen with `useComponentInstance()`.
  - `PROGRAMMATIC_FOCUS` (P1): `FocusRequester.requestFocus` → `FocusManager.focus`. Focus returns to the video layer when the sidebar closes (30 ms and 450 ms later, :223-229) and when ambient mode is resumed or dismissed (:215-216); inside the sidebar, the selected row takes focus whenever the pane changes, and coming back to Options focuses the row you left (`from`, :433), else the first row (:370-393). There is no `focusRestorer`, so this is not `LAZY_LIST_FOCUS_RESTORE`: keep `from` in state and focus that row.
  - Back inside the sidebar (:394): a sub-pane goes back to Options (focusing its row); Options closes the sidebar → `BackHandler` registered while the sidebar is open.
  - Timed hiding: the HUD hides 4 s after it was shown unless paused (shared_module:PlayerModel).
- **Sidebar Collapse Check**: n/a: the options sidebar is a right-hand overlay opened with ▼, not a navigation rail; it has one width (380dp) and no collapsed state.
- **Commented-Code Audit**: none. The comments at :94, :97, :129, :133-135, :137, :143, :145, :166, :178, :219, :225, :252, :322, :338-340, :353-355, :363-365, :368, :371-373, :376-379, :424, :462-463, :510-511 and :547-548 explain live code.
- **Navigation Audit**:
  - no outgoing navigation
  - Not navigation: leaving the player is `Nav.pop()` back to the page underneath (Back, :121; "Exit video" and the double-Back escape hatch through `exitPlayer`, :108). Choosing an episode in the Episodes pane plays it in place (`model.play`, :534); switching live game (◀ ▶ on a live game) and picking a server reload the video in place; ambient mode is drawn inside this screen. "Exit video" says "Back to Sports" / "Back to the title", which is where the pop lands.
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #000000 (`Color.Black`, ui/Player.kt:126; the surface is also black, PlayerModel.kt:72), not the theme's #0B0D12
    - `LocalContentColor` → #FFFFFF (Theme.kt:63): the HUD's icons and untinted text
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.surface` #12151D (Up Next card), `raised` #1A1F2B (sidebar), `gold` #F5C451, `muted` #FFFFFF at 62%, `live` #E5383B (Theme.kt:25-30); `Dimens.edge` 40dp (Theme.kt:35)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (the player covers the whole screen, stacked over screen:Shell)
  - **Screen background color**: #000000
  - **Brand/header color**: n/a
  - **Layout structure & placement**: paint order, back to front, all in one full-screen box:
    1. the video surface (fills the screen);
    2. the invisible key layer (fills the screen);
    3. the subtitle line (bottom centre) when playing and there is text;
    4. the loading card (centre) until a server plays, else the buffering spinner (centre) while buffering;
    5. the HUD, shown while `hudVisible` or not started (fades);
    6. the scrub overlay while scrubbing;
    7. "Skip intro" (bottom right, fades);
    8. "Still watching?" (centre);
    9. Up Next (bottom right) while the countdown is above 0;
    10. ambient mode, full screen, after a long pause;
    11. the sidebar (right edge, full height) over a full-screen scrim.
  - **Per-element geometry**:
    - Subtitle line: bottom centre, bottom padding 100dp while the HUD shows, 75dp while "Skip intro" shows, else 35dp; max width 750dp; padding 9dp × 4dp; corner radius 4dp.
    - Loading card: centred; padding 24dp; max width 420dp; corner radius 16dp; column centred, 10dp gaps: `Spinner` 28dp; the status line; "Trying {servers}"; the notice; "Press ▼ to pick another server".
    - Buffering spinner: centred circle, padding 20dp around a 30dp `Spinner`.
    - HUD top bar: full width, padding start/end 40dp (`Dimens.edge`), top 24dp, bottom 34dp; a row aligned to the top: the title and episode label in a column taking the rest; then the resolution badge (1dp border, corner radius 3dp, padding 5dp × 1dp) and a 10dp gap; then the server's name.
    - HUD bottom bar (once started): full width at the bottom, padding start/end 40dp, top 40dp, bottom 24dp; a column with 8dp gaps: the notice; then, for live, a row with 10dp gaps (a 9dp round dot, "LIVE", a 18dp play/pause icon) and the hint line; else a row with 12dp gaps (a 20dp play/pause icon, the time, a 4dp-high rounded track taking the rest with its played part, "-{remaining}") and a hint row (two 13dp icons, then the hint text).
    - Scrub overlay: full screen; a column at the bottom centre, full width, padding start/end 40dp, bottom 30dp, centred, 10dp gaps: the target time; a 6dp-high rounded track (full width) with the played part and, at the target's place, a 16dp round thumb on the end of an invisible bar; the hint.
    - Skip intro: bottom right, padding end 30dp, bottom 95dp while the HUD shows, else 25dp; a right-aligned column with 5dp gaps: the pill (padding 14dp × 8dp, fully rounded: an 18dp icon, a 6dp gap, "Skip intro") and the hint row (14dp icons).
    - Still watching?: centred; padding 30dp; corner radius 16dp; centred column with 8dp gaps.
    - Up Next: bottom right, padding end 40dp (`Dimens.edge`), bottom 85dp; padding 16dp; corner radius 12dp; column with 4dp gaps.
    - Sidebar scrim: full screen, left to right: clear until 45% of the width, then to #000000 at 60% at the right edge.
    - Sidebar: right edge, 380dp wide, full height; padding top 28dp, bottom 18dp. Header: the pane's title, then the title line (Options) or "Back to return" (other panes), each with 22dp horizontal padding; a 12dp gap; then the list, taking the rest, with 12dp horizontal content padding and 4dp gaps. On Options: the rows, then "Skip intros automatically" (series), a 10dp spacer, "Close options", "Exit video".
    - `Note`: padding start 10dp, end 10dp, bottom 6dp. "This server's own" label: padding start 10dp, top 12dp, bottom 2dp.
  - **Cell/tile geometry**:
    - `SideItem` (tv-material3 `ListItem`): corner radius 8dp; headline one line, ellipsized; supporting text one line, ellipsized; trailing 18dp icon (a gold check when selected, else a chevron for rows that open a list, else none); focused scale 1 (no zoom). Height and inner paddings: the library defaults, **manual_review** (see Android APIs).
    - `EpisodeItem`: the same row with a leading still 88dp × 50dp, corner radius 4dp (`Art`, with the episode number as its fallback text), the headline and the supporting line.
  - **Colors**:
    - Root and surface #000000; loading card #000000 at 60%; buffering circle #000000 at 45%; "Still watching?" card #000000 at 80%; Up Next card #12151D at 95%; sidebar #1A1F2B at 97%.
    - HUD gradients: top #000000 at 80% → clear (top to bottom); bottom clear → #000000 at 85%. Scrub overlay: clear until 55% of the height, then to #000000 at 85%.
    - Subtitle background by `PlaybackPrefs.captionBackground`: "transparent" → none, with a #000000 text shadow (offset 0, 1; blur 6); "rgba(0,0,0,1)" → #000000; otherwise #000000 at 60%. Text #FFFFFF.
    - Gold #F5C451: notices in the HUD and loading card, the HUD's played track, the scrub thumb, a selected row's check. Live red #E5383B: the LIVE dot and word.
    - Tracks: #FFFFFF at 25% (both), the scrub's played part #FFFFFF at 60%.
    - Muted #FFFFFF at 62%: the episode label, server name, hints, notes, "Trying …", the "Still watching?" name and hint, "OK to play now · Back to keep watching". The "No server" notice is #FFFFFF.
    - Resolution badge border #FFFFFF at 70%. Skip intro pill #FFFFFF with #000000 icon and text; its hint #FFFFFF at 75%.
    - Sidebar rows: transparent, focused #FFFFFF with #000000 content; supporting text at 65% of the content colour.
  - **Fonts** (default family; sizes before the large-text scale):
    - Subtitle: 23sp × captionSize/100, SemiBold, line height 29sp × captionSize/100 (captionSize 80, 100, 135 or 175).
    - HUD title: `Type.section` 18sp, Bold. Episode label: `Type.callout` 13sp. Resolution badge: `Type.caption` 11sp, ExtraBold. Server: 11sp SemiBold. Notice: 13sp SemiBold. "LIVE": 13sp ExtraBold. Time and remaining: 13sp SemiBold. Hints: 11sp.
    - Scrub time: 18sp Bold; its hint 11sp.
    - Loading card: status `Type.headline` 16sp SemiBold, centred; "Trying …" 13sp; the notice 16sp (gave up) or 13sp; the hint 11sp.
    - "Skip intro": 14sp SemiBold; its hint 11sp Bold.
    - "Still watching?": `Type.hero` 34sp ExtraBold (line 38sp); the title 16sp SemiBold; the hint 13sp.
    - Up Next: "Next: S{s}:E{e}" 18sp SemiBold; "Starts in N seconds" 13sp; the hint 11sp.
    - Sidebar: pane title 18sp Bold; header line 11sp; `SideItem` headline 15sp SemiBold, supporting 11sp; `EpisodeItem` headline 13sp SemiBold, supporting 11sp; `Note` 11sp.
  - **Button styles**: the sidebar's rows are the only buttons: transparent, 8dp corners, no elevation, sentence-case labels as written; focused white with black text. The "Skip intro" pill is not focusable (▲ acts on it).
  - **Focus states**:
    - Key layer: invisible; holds focus while the sidebar is closed.
    - `SideItem` / `EpisodeItem`: background transparent → #FFFFFF, content #FFFFFF → #000000, no scale change (`focusedScale` 1), 8dp corners.
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Video | runtime server page / stream | n/a (remote content) | the race's video component (Media Playback Gate) |
  | Episode stills (:570) | runtime TMDB `still_path` at `w1280` (`Tmdb.WIDE`) | n/a (remote content) | `Image` with `source={{ uri }}`, `cover`; `Art`'s text fallback (the episode number) when missing |
  | Skip intro icon (:183) | `Icons.Rounded.FastForward` (material-icons-extended, build.gradle.kts:85) | `framework_resident`, as in screen:ProfilePicker | SVG icon component, 18dp, #000000 |
  | Skip intro hint arrows (:188, :190) | `Icons.Rounded.KeyboardArrowUp` / `KeyboardArrowDown` | `framework_resident` | SVG icon components, 14dp, #FFFFFF 75% |
  | HUD play/pause (:296, :301) | `Icons.Rounded.PlayArrow` / `Icons.Rounded.Pause` | `framework_resident` | SVG icon components, 18dp (live) / 20dp |
  | HUD hint icons (:309-310) | `Icons.Rounded.FastRewind` / `Icons.Rounded.FastForward` | `framework_resident` | SVG icon components, 13dp, muted |
  | Selected row check (:556) | `Icons.Rounded.Check` | `framework_resident` | SVG icon component, 18dp, #F5C451 |
  | Row chevron (:557) | `Icons.Rounded.ChevronRight` | `framework_resident` | SVG icon component, 18dp |
  | LIVE dot, tracks, scrub thumb, badge border | none (rounded boxes) | `shape` | `View`s with the colours above |
  | Ambient mode art | as screen:AmbientHost | — | `AmbientView` |
- **Vega Screen**: `PlayerScreen` (`src/screens/PlayerScreen.tsx`), with `Hud`, `LoadingCard`, `ScrubOverlay`, `SubtitleLine` and `PlayerPanel` (+ `SideItem`, `EpisodeItem`, `Note`) in `src/components/player/`; `clock` in `src/lib/format.ts`.
- **Data Inventory**:
  - Loading card: [1 spinner + 1-3 lines + hint]: "Starting {servers}…" (hand-picked), "Finding the best-quality server…" (not live and Quality is Best quality), else "Finding the fastest server…"; "Trying {servers}" (not hand-picked, while racing); the notice; "Press ▼ to pick another server". When the notice starts with "No server", only the notice, no spinner or hint.
  - HUD top: title name; episode label ("S{s}:E{e}" or the request's subtitle, e.g. "LIVE · {league}"); resolution ("4K", "1440p", "1080p", "720p", "SD"); server name.
  - HUD bottom, not live: play/pause icon, "{clock(t)}", the track, "-{clock(d − t)}"; hint "  10 seconds, hold to scrub      ▼  Servers, audio, subtitles & episodes      Back  Exit". Live: "LIVE" with the dot and icon; hint "OK  Pause / play     ◀ ▶  Other live games     ▼  Other streams     Back  Exit".
  - `clock(seconds)` (Components.kt:227-232): "0:00" for anything not finite or ≤ 0; else "h:mm:ss" from an hour, "m:ss" below.
  - Scrub overlay: "{clock(target)}", "Let go to jump  ·  Back to cancel".
  - Skip intro: "Skip intro"; " skip  ·  " / " hide" with the arrows.
  - Still watching?: "Still watching?", the title's name, "OK to keep going · Back to stop".
  - Up Next: "Next: S{s}:E{e}", "Starts in {n} seconds", "OK to play now · Back to keep watching".
  - Ambient: the title first, then `Ambient.titles` without it; "Resume {name}".
  - Options: header "Options" and "{name}[ · {episode label}]"; [5-11] rows + "Skip intros automatically" (series) + 2:
    - "Audio" — the track that's on, else the first track's name, else "Default";
    - "Subtitles" — "{Language}" (binge.'s file; " (not found)" when it didn't load), "{track} (server)", or "Off";
    - "Subtitle timing" (when subtitles show) — "As the file has them" or "{n.n}s later|earlier";
    - "Server" ("Stream" when live) — the server's name, else "Choosing…";
    - "Sub or dub" (anime on AniXo) — "Dub · English audio" / "Sub · Japanese audio";
    - "Picture" (not the native player) — "Fill screen" / "Server's layout";
    - "Quality" (not live) — "Best quality" / "Fastest start";
    - "Sleep timer" — the option's label;
    - "Episodes" (series, once the season's list loaded) — "Season {n}";
    - "Playback info" — "{height}p" or "";
    - "Skip intros automatically" — "On for {name}" / "Off · Binge mode skips every show's";
    - "Close options" — "Back to the video"; "Exit video" — "Back to Sports" (live) / "Back to the title".
  - Audio pane: a note when there are 0-1 tracks ("This server has one audio track. Pick another server for a different language." / "Only {track} on this server. Pick another server for a different language."); one row per audio track; "Pick another server" (0-1 tracks).
  - Subtitles pane: a note (the file's release name, "From OpenSubtitles", "Finding subtitles…", or "From OpenSubtitles, drawn the same on every server."); [7] rows from `PlaybackPrefs.subtitleChoices` (Off, English, Spanish, French, Portuguese, German, Arabic); "This server's own" and up to [30] server tracks.
  - Subtitle timing pane: the note "If the words come early or late, shift them half a second at a time. Now: {as the file has them | n.ns later|earlier}. Remembered for this episode on this server, and shared so other viewers start in sync."; "Earlier" / "Later" ("0.5 seconds"), "Much earlier" / "Much later" ("2 seconds"); "Reset" (when shifted); "Try another version" "{v+1} of {min(versions, 10)}" (when there are 2+).
  - Server pane: one row per server (`model.servers`: live streams, or the anime server + every `StreamServer`).
  - Sub or dub pane: [2] "Sub" ("Japanese audio with subtitles · on AniXo, remembered for this show"), "Dub" ("English audio · on AniXo, remembered for this show").
  - Picture pane: [2] "Fill screen" ("The picture edge to edge"), "Server's layout" ("If subtitles or the server's buttons go missing").
  - Quality pane: [2] "Best quality" ("Compares servers for a moment and keeps the sharpest"), "Fastest start" ("Plays the first server that starts"); saves Prefs `quality`.
  - Sleep timer pane: [4-5] "Off", "15 min", "30 min", "1 hour", "End of episode" (series only).
  - Playback info pane: [3-10] rows "Server", "Player" ("Android's player" / "The server's page"), "Picture" ("{h}p · {fps} fps" or "Not known yet"), "Stream bitrate", "Download speed" ("… ({n.n}× what it needs)"), "Buffered ahead" ("{n} seconds", "Live" or "—"), "Dropped frames", "Stalls", "Quality held" ("Under {rate} to keep it steady"), "Audio"; rates as "{n.n} Mbps" / "{n} kbps" / "—"; then the backup note, the diagnosis note and "Done". On Vega the "Player" value "Android's player" is the source's wording for the native player; keep it or change it only by decision (recorded in VEGA_TODO.md).
  - Episodes pane: one `EpisodeItem` per episode of the season (`tv_337372` season 1: [8] "1. Episode 1" … "8. Episode 8", runtimes "113m" and "89m" on the first two).
  - Verify: Options rows follow `buildList` :419-431 and the items :432-443; each pane follows :445-535.
- **Confidence**: medium (the video views and media keys need device checks; tv-material3 `ListItem` defaults; the Menu key's event name)
- **Vega Implementation Notes**:
  - Keep all behaviour in `src/player/playerModel.ts` (shared_module:PlayerModel); the screen subscribes to its state and calls its methods, as the Compose screen does.
  - Back order: a running Up Next countdown is cancelled first; otherwise close the model and `navigation.goBack()`. While scrubbing, Back cancels the scrub. With the sidebar open, Back goes up one pane, then closes it.
  - Held ◀ ▶: the first key-down seeks 10 s at once (as FOS: a single press skips); each further key-down while held calls `scrub(direction, n)` with `n` counting from 1; the key-up commits. Live ignores the scrub.
  - Media keys may reach the app through the media session (shared_module:NowPlaying) as well as `useTVEventHandler`. Handle each press once: check on the Virtual Device which path delivers Play/Pause, Rewind and Fast Forward while the session is active.
  - The sidebar must never lose focus: when its pane changes, focus the selected row (scroll to it first), else the first row.
  - Register shared_module:NowPlaying with this screen's `componentInstance`, and `PlayerLifecycle.current/exit` in a `useEffect` with cleanup (shared_module:PlayerLifecycle).
  - Dimensions are unscaled dp/sp here; EXECUTE applies `fos_native_dp_scale_rule.md` once.

## Screen: MultiviewScreen (Composable)
- **unit_id**: screen:MultiviewScreen
- **Purpose**: Up to 4 live games at once, pushed from Sports ("Watch {n} at once", `Screen.Multiview`, App.kt:377). Each game is a tile with its own muted stream race (shared_module:MultiviewTile); only the focused tile has sound. Tiles start one after another, are laid out as a 2-wide grid of 16:9 tiles (or one big game with the rest stacked beside it, by the profile's setting), and OK makes a game full screen (or the big one). The screen watches decoding: when the TV can't keep every game smooth, it pauses the worst side game ("Paused to keep the others smooth") and remembers this TV's limit (shared_module:MultiviewCapacity). Holding OK, or Menu, opens a server picker for that game.
- **Screen Type**: media-player (multi), as classified in Step 4 (grid of `AndroidView` tiles)
- **Vega Layout Pattern**: Several video surfaces in a grid + per-tile controls (Step 4): a black root `View`; each tile an absolutely positioned, animated `View` holding its video component and its overlays
- **Layout**: Compose (inline): `MultiviewScreen` ui/Multiview.kt:299-472, `ServerPicker` :474-492, `layout` :494-530. Shared UI described elsewhere: `Spinner` (screen:SportsScreen), `ActionSheet` (screen:HomeScreen), `Pill` (screen:ProfilePicker).
- **Navigation Params**: none
- **Components**:
  - Root `BoxWithConstraints` (black, full screen; also black in Shell's page box, App.kt:319) (:392) → `View` `{ flex: 1, backgroundColor: '#000000' }` with `onLayout` for its width and height (the tile frames are computed from them).
  - One `Box` per tile (:401-469), placed with `offset(x, y)` + `size(w, h)` animated by `animateDpAsState` (Compose's default spring) (:397-398) → an absolutely positioned `Animated.View` (`left`, `top`, `width`, `height` animated with `Animated.spring`); `alpha(0.01)` when hidden behind a full-screen game; `clip` with 8dp corners in the grid, 0 full screen; a 3dp gold border on the focused tile in the grid; focusable (not while hidden); key handling in `onKeyEvent` (see Behavior Patterns).
  - `AndroidView(factory = { tile.surface })` (:441) → the tile's race video component at absolute fill (EXECUTE's Media Playback Gate).
  - Starting overlay (:442-445), throttled overlay (:446-453), bottom info bar (:454-468) → `View`s, `Text`s and icons.
  - `ServerPicker` (:474-492): an `ActionSheet` with a scrolling column of `Pill`s → `Modal` (as screen:HomeScreen's `ActionSheet`) with a `ScrollView` (max height 380dp) of `Pill`s.
- **Android APIs**:
  - `AndroidView` (:441) → the race's own React component. `rewrite`.
  - `onKeyEvent` with `nativeKeyCode` and `nativeKeyEvent.repeatCount` (:408-439) → `useTVEventHandler` on the focused tile (`port_tv_app_to_vega_focus_management_mapping.md`): `KEYCODE_DPAD_CENTER` → `'select'` (`'kpenter'` on Vega OS 1.x), `KEYCODE_ENTER` → `'enter'`, `KEYCODE_MEDIA_PLAY_PAUSE` → `'playpause'` / `'play'` / `'pause'` (one toggle). Hold OK: FOS opens the picker on the first repeat (`repeatCount == 1`) → Vega sends repeated key-downs, then a key-up (Long-press pattern): open it on the second key-down of one press. `KEYCODE_MENU`: no `eventType` in the KB's table, **manual_review** (as screen:PlayerScreen). `rewrite`.
  - `BackHandler` (:317) and Back caught on the tile (:411-416) → React Navigation `BackHandler` (`hardwareBackPress`), returning true. `rewrite`.
  - `FocusRequester` per tile, the first focused at start (:306, :323); `onFocusChanged` (:406) → `hasTVPreferredFocus` on the first tile, `onFocus` per tile. Arrow keys move between tiles by the default focus search → Vega's spatial focus between the absolutely positioned tiles. `rewrite`.
  - `animateDpAsState` (:397-398) → `Animated.spring` on `left`/`top`/`width`/`height` (layout props: `useNativeDriver: false`). `rewrite`.
  - `LaunchedEffect` loops with `delay` and `withTimeoutOrNull` (:320-389) → `useEffect` with async loops and `setTimeout`, cancelled on unmount. `DisposableEffect` stopping every tile (:316) → the `useEffect` cleanup. `rewrite`.
  - `Brush.verticalGradient` (:456) → `experimental_backgroundImage: 'linear-gradient(…)'` top to bottom. `rewrite`.
  - `android.util.Log` behind `BuildConfig.DEBUG` (:359, :377) → `console.debug` in `__DEV__`. `rewrite`.
  - Media playback (Step 5 sub-step 7, recorded only): (a) Screen Type `media-player`; (b) content type: live HLS (`.m3u8`, MPEG-2 TS segments) when the native player takes a stream (MSE mode), otherwise the stream plays inside the feed's own web page; (c) DRM: none; (d) remote media buttons handled: Play/Pause (pauses the focused game), D-pad Center/Enter (press and hold), Menu, Back, and the arrows for focus. No media session here (shared_module:NowPlaying is the single player's only). The rest is the EXECUTE Media Playback Gate's.
- **Data Models**:
  - `games: SportGame[]` (2-4, from screen:SportsScreen's Multiview bar, Sports.kt:223; `take(4)` here, :302), the model of shared_module:SportsFeed; tiles read `id` and `title`.
  - Each tile's servers: `SportsFeed.servers(game, limit)` (shared_module:SportsFeed), which reaches the sports feeds named in screen:SportsScreen (PPV, StreamFree, TimStreams, and the TV-channel games); the picker asks for up to 12.
  - `PlaybackPrefs.multiviewLayout` ("grid" default, or "main") and `multiviewMode` ("smooth" default, or "all") (shared_module:PlaybackPrefs).
  - Frames (`layout`, :497-530) are `{ x, y, width, height }` per game id, in dp from the screen's top left.
- **Text Input**: none
- **Behavior Patterns**:
  - `DPAD_KEY_OVERRIDE` (P1): each tile's `onKeyEvent` (:408-439) → `useTVEventHandler` acting on the focused tile:
    - Back key-up: a full-screen game goes back to the grid; else stop every tile and leave (`Nav.pop`).
    - Hold OK (first repeat) → the server picker; the key-up after it is swallowed.
    - Menu key-up → the server picker.
    - OK key-up: a paused-for-smoothness tile resumes (`unthrottle`, and the load clock is reset); a full-screen game goes back to the grid; in the "main" layout a small game becomes the big one; otherwise the game goes full screen.
    - Play/Pause key-up → `togglePause()` of that tile.
  - `PROGRAMMATIC_FOCUS` (P1): the first tile takes focus at start (:323) → `FocusManager.focus` / `hasTVPreferredFocus`.
  - Focus-driven audio: when focus moves, every other tile is muted at once and the focused one unmuted 150 ms later (:385-389).
  - Staggered start (:320-337): `Warmup.cancel()` first ("Free memory for the games: no background preload while here"); streams per tile = 1 with 3+ games, else 2; each tile after the first waits until the one before has started, given up or been paused, or 3 s; in "smooth" mode, a tile whose turn comes when the TV is known to be at its limit (`overloaded`, or its index ≥ `MultiviewCapacity.games`) waits (`defer`) until OK is pressed on it.
  - Full screen (:340-342): every other tile holds (stops decoding) and rejoins at the live edge when the grid comes back.
  - Smoothness watch, every 2 s while in the grid (:346-383): in "all" mode, only a lone game with a frozen picture (8 s) tries another server. Otherwise: a frozen picture (8 s) with other games playing pauses that game if it isn't the focused one, marks the TV overloaded and lowers the limit to the games still playing; alone, it tries another server. After a minute smooth (every game under 45% dropped) with more games than the limit, the limit rises. With 2+ games and 15 s since the last action: a side game dropping over 60% of its frames (the worst one), or, when the focused game drops over 45%, the side game dropping most (ties: the earlier tile), is paused; the limit is lowered.
- **Sidebar Collapse Check**: n/a: no sidebar or rail; the tiles fill the screen.
- **Commented-Code Audit**: none. The comments at :75, :84, :89, :91, :98, :100, :106, :108, :111-112, :130-131, :158, :170, :176, :184-188, :190-191, :204, :213, :220, :238, :241, :253, :260, :309, :311, :321, :324-326, :333, :338-339, :343-345, :351, :354-355, :365, :368-370, :384, :409-410, :419, :431, :455, :462-463, :494-496 and :532-536 explain live code.
- **Navigation Audit**:
  - no outgoing navigation
  - Not navigation: Back (from the grid) stops every tile and pops back to Sports (`Nav.pop`, :318, :413). OK changes the layout in place (full screen, the big game); the server picker is a sheet over the tiles.
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - screen background → #000000 (`Color.Black`, ui/Multiview.kt:392; Shell's page box is black for Multiview, App.kt:319; each tile's surface is black, :77), not the theme's #0B0D12
    - `LocalContentColor` → #FFFFFF (Theme.kt:63)
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.gold` #F5C451, `muted` #FFFFFF at 62%, `live` #E5383B (Theme.kt:25-30)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (full screen, stacked over screen:Shell)
  - **Screen background color**: #000000
  - **Brand/header color**: n/a
  - **Layout structure & placement**: the tiles are absolutely placed in a full-screen black box, in the order of the games; each tile paints its video, then (until it starts) the starting overlay, then (when paused for smoothness) the throttled overlay over the whole tile, then the bottom info bar (in the grid, or before the game starts). The server picker is a centred sheet over everything. Frames (`layout`, :497-530), with gap 8dp:
    - Full screen: that game at (0, 0) with the whole width and height; every other tile 8×5dp at (0, 0), at 1% opacity and not focusable (kept alive, held).
    - One game: the whole screen.
    - "main" layout with 2-3 games (`multiviewLayout == "main"`): side width = min(screen width × 0.27 (one side game) or 0.3 (two), ((height − gap × (side games + 1)) ÷ side games) × 16/9); side height = side width × 9/16; big width = min(width − side width − gap × 3, (height − gap × 2) × 16/9); big height = big width × 9/16; left = (width − (big width + gap + side width)) ÷ 2. The big game (the one picked, else the first) at (left, (height − big height) ÷ 2); the side games stacked at x = left + big width + gap, centred vertically with gap between them.
    - Grid (otherwise): rows = 1 for 2 games, 2 for 3-4; cell height = min(((width − gap × 3) ÷ 2) × 9/16, (height − gap × (rows + 1)) ÷ rows); cell width = cell height × 16/9; the block centred vertically; each row (2 tiles, or 1 for a last odd tile) centred horizontally with gap between tiles. Worked example, a 960×540dp screen with 4 games: (960 − 24) ÷ 2 = 468, so cell height = min(468 × 9/16 = 263.25, (540 − 24) ÷ 2 = 258) = 258dp and cell width = 258 × 16/9 ≈ 458.67dp.
  - **Per-element geometry**:
    - Tile: the frame above; corner radius 8dp in the grid, 0 full screen; focused border 3dp in the grid.
    - Starting overlay: centred column with 8dp gaps: `Spinner` 22dp (not after giving up), the status text.
    - Throttled overlay: fills the tile; padding 16dp; centred column with 6dp gaps: a 26dp pause icon, two lines of text.
    - Bottom info bar: full tile width at the bottom; padding 10dp × 7dp; row centred vertically with 6dp gaps: a 6dp round dot; the title (one line, ellipsized, taking the rest); on the focused tile in the grid "{server} · hold OK to change" (one line); a 14dp pause icon when paused; a 14dp volume icon.
    - Server picker: `ActionSheet` (screen:HomeScreen) titled "Server for {game}"; a `Spinner` 22dp while loading; the list in a column of max height 380dp, scrolling, 8dp gaps, one `Pill` each; the footer line.
  - **Cell/tile geometry**: the game tile is the only cell type; its box, overlays and bar are above. Inter-tile spacing 8dp (dp, scaled).
  - **Colors**:
    - Root and tile surfaces #000000. Focus border #F5C451 (3dp).
    - Throttled overlay #000000 at 72%.
    - Info bar: top to bottom #000000 at 70% → #000000 at 90% ("Nearly solid: the broadcast's own score ticker sits right there", :455).
    - Live dot #E5383B. Volume icon #F5C451 on the tile with sound, else muted #FFFFFF at 62%. Server line and "Press OK to watch this game", the picker's footer and "No servers found…" in muted. Other text and icons #FFFFFF.
  - **Fonts** (default family; sizes before the large-text scale):
    - Status (starting): `Type.callout` 13sp SemiBold.
    - Throttled: "Paused to keep the others smooth" 13sp SemiBold; "Press OK to watch this game" `Type.caption` 11sp.
    - Info bar: title 13sp Bold; server line 11sp.
    - Picker: the sheet's title as `ActionSheet`; "No servers found for this game right now." 13sp; footer 11sp; `Pill` labels as screen:ProfilePicker.
  - **Button styles**: tiles are not buttons (focusable boxes). The picker's `Pill`s as screen:ProfilePicker, the current server selected with a check icon.
  - **Focus states**:
    - Tile (in the grid): a 3dp #F5C451 border on 8dp corners; no scale change; full screen shows no focus mark. Focus also gives the tile its sound (150 ms after the others are muted).
    - Picker `Pill`s: #FFFFFF with #000000 text, scale 1.06 (screen:ProfilePicker).
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Game video | runtime feed page / stream | n/a (remote content) | the tile's race video component (Media Playback Gate) |
  | Throttled pause icon (:450) and paused icon (:465) | `Icons.Rounded.Pause` (material-icons-extended, build.gradle.kts:85) | `framework_resident`, as in screen:ProfilePicker | SVG icon component, 26dp / 14dp |
  | Sound icon (:466) | `Icons.AutoMirrored.Rounded.VolumeUp` / `VolumeOff` | `framework_resident` | SVG icon components, 14dp, #F5C451 / muted |
  | Current server check (:486) | `Icons.Rounded.Check` | `framework_resident` | SVG icon component in the `Pill` |
  | Live dot (:460) | none (a circle) | `shape` | `View`, 6dp, #E5383B |
- **Vega Screen**: `MultiviewScreen` (`src/screens/MultiviewScreen.tsx`), with `ServerPicker` in the same file and `layout` as a pure function in `src/screens/multiviewLayout.ts`.
- **Data Inventory**:
  - Tiles: [2-4] (the games picked on Sports; the Sports fixtures give PPV/StreamFree/TimStreams games, so the count and titles are the viewer's picks at run time).
  - Per tile, starting: "Finding a stream…", "Trying another stream…", "Reconnecting…", "Switching to {server}…", "No stream found", "No stream could play", "{server} didn't play. Hold OK to pick another." (shared_module:MultiviewTile); the spinner unless it gave up.
  - Per tile, paused for smoothness: "Paused to keep the others smooth", "Press OK to watch this game".
  - Info bar: the game's title; on the focused tile "{server} · hold OK to change"; the pause and sound icons.
  - Server picker: title "Server for {game title}"; [0-12] server pills (the current one checked), or "No servers found for this game right now."; footer "A picked server stays until you pick another."
  - Verify: tiles follow `games.take(4)` (:302); the bar's items follow :460-467; the picker's follow :478-490.
- **Confidence**: medium (several live videos at once, decoder frame counts and the Menu key need device checks)
- **Vega Implementation Notes**:
  - Keep the frame maths of `layout` exactly (the worked example above is for checking: 960×540dp, 4 games → 458.67×258dp tiles).
  - Never unmount a hidden tile while a game is full screen: keep it at 8×5dp and 1% opacity, held, so it rejoins at the live edge.
  - The overload rules (2 s loop, 8 s frozen picture, 45% / 60% dropped frames, 15 s between actions, a minute to raise the limit) need decoded/dropped frame counts from the Vega players; if Vega can't give them, the "smooth" mode can only act on frozen pictures (recorded under "Native player details" in VEGA_TODO.md).
  - Tiles' sound: mute the others first, then unmute the focused tile 150 ms later, so two games are never heard at once.
  - Dimensions are unscaled dp/sp here; EXECUTE applies `fos_native_dp_scale_rule.md` once.

## Screen: HistoryScreen (Composable)
- **unit_id**: screen:HistoryScreen
- **Purpose**: Me › History (`Screen.History`, pushed from screen:MeScreen, Me.kt:138; rendered at App.kt:378). Everything the profile has started, newest first: a 4-wide grid of wide cards (art, name, episode, progress) with "how long ago" under each. OK resumes it; holding OK opens a sheet with Details (the title page) and "Remove from history", which takes it out of Continue Watching and, for a series, clears its watched episodes, "Same as the site" (:328).
- **Screen Type**: vertical-grid, as classified in Step 4 (`LazyVerticalGrid`)
- **Vega Layout Pattern**: `FlatList` with `numColumns` (Step 4): `numColumns={4}`, the header, loading skeleton and empty text as the list header
- **Layout**: Compose (inline): `HistoryScreen` ui/Me.kt:279-338, `relative` :340-349; `PageHeader` (Me.kt:167-175), first used here and described in this section. Shared UI described in screen:HomeScreen (`ContinueCard` Home.kt:368-382, `FocusCard`, `Art`, `ProgressBar`, `Badge`, `RowSkeleton`, `ActionSheet`) and screen:ProfilePicker (`Pill`).
- **Navigation Params**:
  - → screen:PlayerScreen: a `PlayRequest` object from `ContinueItem.playRequest` (Home.kt:71-72) = `{ title, season: TV ? (season ?? 1) : null, episode: TV ? (episode ?? 1) : null, startAt: position }`, passed through `Nav.play` and held on `Nav.stack` in memory, as in screen:Shell.
  - → screen:TitleScreen: the `Title` object (`Nav.open(item.title)`), held on `Nav.stack` the same way.
- **Components**:
  - `LazyVerticalGrid(GridCells.Fixed(4))` with `focusRestorer()` (:308-321) → `FlatList` with `numColumns={4}`, `columnWrapperStyle` for the 20dp gap between columns, 18dp between rows, `ListHeaderComponent` for the full-width items.
  - Full-width items (`GridItemSpan(maxLineSpan)`): `PageHeader` (:310), `RowSkeleton(wide = true)` while loading (:311), the empty text (:312-314) → in the `FlatList` header.
  - Each cell (:315-320): a `Column` (5dp gap) of `ContinueCard` and, when known, a caption with the relative time → `View` with `ContinueCard` (as screen:HomeScreen) and a `Text`.
  - `ActionSheet` (:322-337) titled with the title's name, two `Pill`s → `Modal` as in screen:HomeScreen.
  - `PageHeader` (Me.kt:169-175): a `Column` (4dp gap) of the page title and a subtitle → `View` + 2 `Text`s.
- **Android APIs**:
  - `LazyVerticalGrid` + `focusRestorer` (:308) → `FlatList` `numColumns` with `LAZY_LIST_FOCUS_RESTORE` (P1): a `lastFocusedIndex` ref + `useFocusEffect` (`fos_native_behavior_patterns.md`). `rewrite`.
  - Hold OK on a card (`FocusCard` `onLongClick`, as screen:HomeScreen) → the Long-press pattern (`port_tv_app_to_vega_focus_management_mapping.md`): time the press from the first `select` key-down to its key-up (500 ms, the FOS app sets no value); the sheet ignores OK until a key-up, as recorded for screen:HomeScreen. `rewrite`.
  - `rememberCoroutineScope` + `launch`, `LaunchedEffect`, `async`/`awaitAll` (:284-307, :329-334) → `useEffect` + `async` functions and `Promise.all`. `rewrite`.
  - `SimpleDateFormat("MMM d", Locale.US)` (:347) → an English month table (`Jan` … `Dec`) + the day of the month in local time (no `Intl` needed). `rewrite`.
  - `System.currentTimeMillis()` → `Date.now()`. `rewrite`.
  - `androidx.compose.ui.window.Dialog` (`ActionSheet`) → `Modal`, as screen:HomeScreen (its scrim default already `manual_review` there).
  - No platform capability.
- **Data Models**:
  - Read (:285-289): Supabase PostgREST `GET /rest/v1/continue_watching?select=id,media_type,media_id,current_season,current_episode,position_seconds,duration_seconds,updated_at&media_type=in.(movie,tv_show)&order=updated_at.desc&limit=120` + `AppModel.ownerFilter` (`user_id=eq.{user}` and the profile filter: `or=(profile_id.eq.{id},profile_id.is.null)` for the default or only profile, else `profile_id=eq.{id}`; shared_module:AppModel) through the persistence unit Supabase (`selectAs`). Any failure → no rows. Rows as `ContinueRow` (data/Models.kt:90-102): `{ id: number, media_type: string, media_id: number, current_season?: number, current_episode?: number, position_seconds?: number, duration_seconds?: number, updated_at?: string }`; `updatedMillis` = `IsoDate.parse(updated_at)` (shared_module:IsoDate).
  - Titles (:290-292): `Catalog.titles(MOVIE, ids of movie rows)` and `Catalog.titles(TV, ids of tv_show rows)` at the same time (shared_module:Catalog: one `GET {site}/api/catalog/rest/{movies|tv_shows}?id=in.(…)` each); rows whose title isn't found are dropped; one card per title (`title.id`), the newest row winning (:293-297). No maturity filter is applied here (Home's Continue Watching applies one, shared_module:AppModel); the port copies this.
  - Art (:298-305): for each title with a TMDB id, `Tmdb.get<TmdbDetails>("{movie|tv}/{tmdbId}")` (shared_module:Tmdb, cached) → `backdrop_path` at `Tmdb.WIDE` (`w1280`), else the catalog's backdrop; all at the same time.
  - Card model `ContinueItem` (as screen:HomeScreen): `{ title, season, episode, position, duration }` from the row (no `newEpisode` or `seasonNote` here); `id` = `title.id`; progress, episode label and `playRequest` as recorded there.
  - Remove (:325-334): the card leaves the grid at once; then `AppModel.removeFromContinue(title)` (`DELETE /rest/v1/continue_watching?user_id=eq.{user}&media_type=eq.{kind}&media_id=eq.{dbId}` + the profile filter) and, for a series, `DELETE /rest/v1/episode_progress?media_id=eq.{dbId}` + `AppModel.ownerFilter` (errors ignored).
  - No sample response: these are the viewer's own rows (the fixture policy in VEGA_TODO.md); shapes come from the source.
- **Text Input**: none
- **Behavior Patterns**:
  - `LAZY_LIST_FOCUS_RESTORE` (P1): `LazyVerticalGrid` + `focusRestorer` (:308) → `lastFocusedIndex` ref + `useFocusEffect`, so coming back from the player or the title page lands on the card you left.
  - Hold OK on a card → the `ActionSheet`, with `PROGRAMMATIC_FOCUS` and `DPAD_KEY_OVERRIDE` (P1) inside it (its first action takes focus; it ignores the OK that opened it), as screen:HomeScreen.
  - Optimistic removal: the card goes before the deletes finish; nothing reports a failure (as the FOS app).
- **Sidebar Collapse Check**: n/a: no sidebar or rail; the page covers the tabs (screen:Shell stacks it on top).
- **Commented-Code Audit**: none. The comments at :168, :277 (a section marker), :298 and :328 explain live code.
- **Navigation Audit**:
  - → screen:PlayerScreen — OK on a card (`ContinueCard(onClick = { Nav.play(item.playRequest) })`) — `ui/Me.kt:317`
  - → screen:TitleScreen — "Details" in the held card's sheet (`Nav.open(item.title)`) — `ui/Me.kt:324`
  - Not navigation: "Remove from history" edits the grid in place; Back pops the page (screen:Shell). `Screen.Player` → screen:PlayerScreen and `Screen.Detail` → screen:TitleScreen are recorded in screen:Shell (App.kt:375-376).
- **Theme Resolution**:
  - **Applied theme**: Compose `BingeTheme` (`ui/Theme.kt:53-67`), applied app-wide in screen:MainActivity (MainActivity.kt:100); none of its own.
  - **Parent chain**: n/a (Compose)
  - **Resolved attributes**:
    - page background → #0B0D12 (`Palette.background`, Theme.kt:24; Shell's page box for pages other than the player and Multiview, App.kt:319)
    - `LocalContentColor` → #FFFFFF (Theme.kt:63)
    - `LocalDensity.fontScale` → 1.3 with large text, else 1.0 (Theme.kt:62)
    - `Palette.surface` #12151D, `raised` #1A1F2B, `muted` #FFFFFF at 62% (Theme.kt:25-30); `Dimens.edge` 40dp, `rowGap` 20dp, `wideW` × `wideH` 216 × 122dp (Theme.kt:35-40)
    - window background, title bar, brand/header colour → as screen:MainActivity (none; brand n/a)
- **Visual Specification**:
  - **Theme**: `BingeTheme` (dark)
  - **ActionBar/Toolbar**: absent (the page header is the grid's first item and scrolls with it)
  - **Screen background color**: #0B0D12
  - **Brand/header color**: n/a
  - **Layout structure & placement**: one scrolling grid filling the screen: content padding 40dp left and right, 40dp at the bottom, none at the top; 4 columns 20dp apart, rows 18dp apart. First, across all 4 columns: the page header; then, across all columns, the loading skeleton (before the first load ends) or the empty text (loaded, nothing). Then the cards in reading order, newest first. The sheet is a centred dialog over the page.
  - **Per-element geometry**:
    - `PageHeader` (`inset = false` here, so no side padding of its own; Me.kt:169-175): padding top 28dp, bottom 8dp; title and subtitle 4dp apart. With `inset = true` (other Me pages) it adds 40dp left and right.
    - Loading: `RowSkeleton(wide = true)` (Components.kt:143-154, as screen:HomeScreen) spanning the grid: its own padding 40dp left and right, 10dp top and bottom; a 130 × 16dp bar (4dp corners); 14dp gap; a row of 4 boxes 216 × 122dp, 20dp apart, 8dp corners. Inside the grid's own 40dp margins that row has 800dp on a 960dp-wide screen, so Compose measures the fourth box into the 92dp left over (each box gets the space remaining).
    - Empty text: one paragraph, full grid width.
    - Cell: a column, 5dp gap: the card, then the time caption.
  - **Cell/tile geometry**:
    - History card (`ContinueCard`, as screen:HomeScreen): requests 216 × 122dp (`Dimens.wideW` × `wideH`); a grid cell on a 960dp-wide screen is (960 − 40 × 2 − 20 × 3) ÷ 4 = 205dp wide, so Compose fits the card to 205 × 122dp. Inside: the art filling it; a scrim (clear to 35% of the height, then to #000000 at 88% at the bottom); bottom-left, padding 10dp, 3dp gaps: the name (one line), "S{s}:E{e}" (series; one line), the `ProgressBar` (full width) when there's a saved position and length. No "New" badge (History never sets `newEpisode`). Focus as `FocusCard`.
    - Time caption under the card (:318), left-aligned, from `relative(updated)`.
  - **Colors**: background #0B0D12; header title #FFFFFF, subtitle muted #FFFFFF at 62%; empty text and time captions muted; skeleton bar #1A1F2B, boxes #12151D; card colours as screen:HomeScreen's `ContinueCard`.
  - **Fonts** (default family; sizes before the large-text scale): header title `Type.page` 27sp ExtraBold (line 32sp); subtitle `Type.callout` 13sp (line 18sp); empty text `Type.body` 14sp (line 20sp); time caption `Type.caption` 11sp (line 15sp); the card's name 13sp SemiBold and episode line 11sp (as screen:HomeScreen); the sheet's title and `Pill`s as screen:HomeScreen / screen:ProfilePicker.
  - **Button styles**: the sheet's `Pill`s (screen:ProfilePicker), each with an icon: "Details" (info), "Remove from history" (delete). The cards are `FocusCard`s, not buttons.
  - **Focus states**:
    - Cards (`FocusCard`): scale 1.08 (1.06 with lighter effects), a 3dp #FFFFFF border on the 8dp corners, a #FFFFFF 45% glow of 14dp (none with lighter effects) (Components.kt:94-113, as screen:TitleScreen).
    - `Pill`s: #FFFFFF with #000000 text, scale 1.06 (screen:ProfilePicker).
- **Asset Bindings**:
  | UI element | FOS drawable/resource | resolution | Vega reference |
  |---|---|---|---|
  | Card art (:303, Home.kt:371) | runtime TMDB `backdrop_path` at `w1280`, else the catalog's `backdrop`, else `poster` | n/a (remote content) | `Image` with `source={{ uri }}`, `cover`; `Art`'s name fallback when missing |
  | "Details" icon (:324) | `Icons.Rounded.Info` (material-icons-extended, build.gradle.kts:85) | `framework_resident`, as in screen:HomeScreen | SVG icon component, as in the `Pill` |
  | "Remove from history" icon (:325) | `Icons.Rounded.Delete` | `framework_resident` | SVG icon component, as in the `Pill` |
  | Skeleton bar and boxes, progress bar | none (rounded boxes) | `shape` | `View`s with the colours above |
- **Vega Screen**: `HistoryScreen` (`src/screens/HistoryScreen.tsx`), with `relative` in `src/lib/format.ts`; `PageHeader` as a shared component (`src/components/PageHeader.tsx`, `inset` prop) for the other Me pages.
- **Data Inventory**:
  - Header: [1] title "History", subtitle "Everything you've started, newest first. Hold OK to remove something."
  - While loading: [1] skeleton (1 bar + 4 boxes).
  - Empty (loaded, no cards): [1] text "Nothing here yet. Anything you start playing on the TV, phone or web shows up here."
  - Cards: [0-120] (one per title among the newest 120 `continue_watching` rows of movies and series that the catalog has), each: the title's art and name, "S{s}:E{e}" for series, the progress bar when there's a position, and the caption `relative(updated_at)`: under 60 minutes "{max(1, m)} min ago"; under 24 hours "{h} hr ago"; under 48 hours "Yesterday"; under 7 days "{d} days ago"; else "MMM d" in US English (e.g. "Dec 3"). No caption when `updated_at` is missing.
  - Sheet: title = the title's name; [2] `Pill`s "Details", "Remove from history".
  - Verify: the grid's items follow :310-320; the sheet's :323-336.
- **Confidence**: medium (the skeleton's squeezed fourth box and the 205dp cards depend on Compose's measuring and need a side-by-side check; hold-OK timing as on Home; no sample of the signed-in rows)
- **Vega Implementation Notes**:
  - Load in this order: the rows, then movie and series titles at the same time, de-duplicate keeping the newest, then every card's backdrop at the same time; show the grid only once all are in (`loaded` is set after the art).
  - React Native doesn't shrink fixed-width boxes by default (`flexShrink` 0): to match the Fire TV skeleton, let the fourth box shrink (`flexShrink: 1`) or clip the row; give the card `width: '100%'` of its 205dp cell rather than 216dp.
  - Removing is optimistic and silent on failure, as the FOS app; for a series it also clears the watched episodes (`episode_progress`), so the title page starts over.
  - Dimensions are unscaled dp/sp here; EXECUTE applies `fos_native_dp_scale_rule.md` once.

## Shared Logic

### shared_module: BingeTheme
- **unit_id**: shared_module:BingeTheme
- **Source file**: app/src/main/java/com/binge/tv/ui/Theme.kt (lines 21-67: `Palette`, `Dimens`, `Type`, `BingeTheme`)
- **Purpose**: The app's design tokens and theme. `Palette` (Theme.kt:23-31): background #0B0D12, surface #12151D, raised #1A1F2B, gold #F5C451 (gold only marks actions, selection or state), muted = white at 62%, live #E5383B, error #FFB4A8. `Dimens` (:34-41), sized for a 960×540 dp TV: edge 40dp (horizontal safe margin), rowGap 20dp, poster 116×174dp, wide card 216×122dp. `Type` (:43-51): hero 34sp ExtraBold / line 38sp; page 27sp ExtraBold / 32sp; section 18sp SemiBold; headline 16sp SemiBold; body 14sp / 20sp; callout 13sp / 18sp; caption 11sp / 15sp; all in the default family. `BingeTheme(largeText)` (:53-67) applies a tv-material3 dark color scheme (primary #FFFFFF, onPrimary #000000, background #0B0D12, surface #12151D, onSurface/onBackground #FFFFFF, secondary #F5C451), white content color, and a font scale of 1.3 when large text is on.
- **Dependent units**: screen:MainActivity (every screen reads these tokens; later screens are added here as they are analyzed); screen:SignInScreen (`Palette`, `Type`, App.kt:411-425); screen:ProfilePicker (`Palette`, `Type`, App.kt:443-476, Components.kt:78-192); screen:PinEntryScreen (`Palette`, `Type`, PinEntry.kt:96-171); screen:Shell (`Palette`, `Type`, App.kt:179-319); screen:HomeScreen (`Palette`, `Dimens`, `Type`; Home.kt:304-436, Components.kt:62-225, People.kt:117-150); screen:BrowseScreen (`Palette`, `Dimens`, `Type` through the Home composables); screen:CollectionsScreen (`Palette`, `Dimens`, `Type`, ui/Collections.kt:68-112); screen:SportsScreen (`Palette`, `Dimens`, `Type`, ui/Sports.kt:210-437); screen:SearchScreen (`Palette`, `Dimens`, `Type`, ui/Search.kt:168-224); screen:MeScreen (`Palette`, `Dimens`, `Type`, ui/Me.kt:113-163); screen:TitleScreen (`Palette`, `Dimens`, `Type`, ui/Title.kt:210-421, ui/Heatmap.kt:53-77, ui/People.kt:54-64); screen:PlayerScreen (`Palette`, `Dimens`, `Type`, ui/Player.kt:126-577); screen:MultiviewScreen (`Palette`, `Type`, ui/Multiview.kt:404-490); screen:HistoryScreen (`Palette`, `Dimens`, `Type`, ui/Me.kt:169-175, :308-318)
- **Android APIs / capabilities**: tv-material3 `MaterialTheme`/`darkColorScheme`, `LocalContentColor`, `LocalDensity` (fontScale override) → none needs a platform package: they become a TypeScript tokens module plus a theme context. The fontScale override has no Vega equivalent and is reproduced by multiplying text sizes (see Notes). Pure tokens otherwise.
- **Action**: rewrite into `src/lib/bingeTheme.ts` (`{name}` = `bingeTheme`)
- **Confidence**: high
- **Notes**: Export `Palette`, `Dimens`, `Type` with the exact values above (dp/sp unscaled here; EXECUTE applies `fos_native_dp_scale_rule.md` once). Export a `BingeTheme` context provider that takes `largeText` and exposes `fontScale` = 1.3 or 1.0; text components multiply `fontSize` and `lineHeight` by it. Default text color #FFFFFF. `FontFamily.Default` (no family set in `Type`) → the Vega system font.

### shared_module: AppModel
- **unit_id**: shared_module:AppModel
- **Source file**: app/src/main/java/com/binge/tv/data/AppModel.kt (484 lines)
- **Purpose**: The app's account and per-profile state, and every call on the user's own tables. It owns the sign-in phase that drives the root phase gate, the profile list, the active profile and its maturity level, profile PIN locks, My List membership, Continue Watching, ratings, the household queue ("Sent to you"), progress saves and playback preferences, all scoped by `user_id` + `profile_id` the same way as the website.
- **Dependent units**: screen:MainActivity (start, phase, profile, isSignedIn, scope); every signed-in screen calls it (added as they are analyzed); screen:SignInScreen (`signIn`, App.kt:404); screen:ProfilePicker (`profiles`, `lastProfileId`, `lockedProfileIds`, `profileLoadError`, `lockCheckError`, `pinProfile`, `pick`, `loadProfiles`, `signOut`; App.kt:439-461); screen:PinEntryScreen (`unlock`, `pinProfile`; PinEntry.kt:81, :91, :130); screen:Shell (`isKids`, `profile`; App.kt:199-205); shared_module:Reminders (`session`, `profile`, Library.kt:231, :234, :240-242); shared_module:CrashReporter (`scope`, Ops.kt:63); screen:HomeScreen (`continueWatching`, `myList`, `lovedTitles`, `ratedIds`, `sharedWithMe`, `removeFromContinue`, `resumePoint`, `profile`, `maturity`; Home.kt:98, :127, :137-140, :158, :167, :237, :323, :433); screen:BrowseScreen (`continueWatching`, `lovedTitles`, `isKids`, `maturity`, Home.kt:253-257; `resumePoint` through `Hero`, :323); screen:CollectionsScreen (`maturity`, ui/Collections.kt:66, :97); screen:SportsScreen (`isSignedIn`, ui/Sports.kt:276); screen:SearchScreen (`profile`, `maturity`, ui/Search.kt:57, :74, :114, :126); screen:MeScreen (`profile`, `session.email`, `profiles`, `isSignedIn`, `switchProfile`, `signOut`, ui/Me.kt:115-118); screen:TitleScreen (`resumePoint`, `myRating`, `rate`, `isInList`, `toggleList`, `send`, `isSignedIn`, `profiles`, `profile`, `maturity`, `handle`; ui/Title.kt:120-347); shared_module:PlayerModel (`scope`, `saveProgress`, `markEpisodeWatched`, PlayerModel.kt:833, :977); shared_module:EpisodeMarkerStore (`scope`, Markers.kt:79); shared_module:TitleCaptions (`profile`, Prefs.kt:82); shared_module:MultiviewTile (`scope`, Multiview.kt:137, :234, :250, :295); screen:HistoryScreen (`ownerFilter`, `removeFromContinue`, ui/Me.kt:288, :330-332)
- **Android APIs / capabilities**: Compose `mutableStateOf` observable state → app state store (React context + hooks), `rewrite`; Kotlin coroutines (`CoroutineScope(SupervisorJob() + Dispatchers.Main)`, `async`/`awaitAll`) → `async`/`await` + `Promise.all`, `rewrite`; `java.util.concurrent.ConcurrentHashMap` / `Collections.synchronizedSet` → plain `Map`/`Set` (JS is single-threaded), `rewrite`. No platform capability.
- **Action**: rewrite into `src/lib/appModel.ts` (`{name}` = `appModel`)
- **Confidence**: high
- **Notes** (logic to recreate; method → behavior, with lines):
  - State (:25-40): `phase: Phase` (LOADING, SIGNED_OUT, CHOOSING_PROFILE, READY; :18), `session: AuthSession?`, `profiles`, `profile`, `listIds: Map<"{media_type}:{media_id}", watchlistRowId>`, `profileLoadError`, `lockedProfileIds`, `pinProfile`, `lockCheckError`. Derived: `maturity = profile?.maturity ?: ALL`, `isKids = maturity.isChild`, `isSignedIn = session != null`, `lastProfileId` from Prefs key `lastProfile.{userId}` (:42-48). `isDemo` (debug only, :51-52).
  - `start()` (:54-59): debug demo → READY; else `session = Supabase.session`; no session → SIGNED_OUT, else `loadProfiles()`; refresh `SharedServerStats` in the background.
  - `signIn(email, password)` (:61-64): `Supabase.signIn(email.trim(), password)`, then `loadProfiles()`. `signOut()` (:66-72): `Supabase.signOut()`, `HomeSnapshot.clear()`, reset all state, phase SIGNED_OUT.
  - `loadProfiles()` (:76-95): `GET account_profiles?select={AccountProfile.COLUMNS}&account_id=eq.{userId}&order=is_default.desc,created_at.asc`; `lockedProfileIds = ProfileLocks.lockedIds()`. Debug `--es profile <name>` picks an unlocked profile by name. More than one profile, or any locked → CHOOSING_PROFILE; else `choose(first)`. On error: a signed-out error ends the session, otherwise `profileLoadError = message` and CHOOSING_PROFILE.
  - `pick(profile)` (:99-109): re-check locks (a PIN may have been set elsewhere); failure → `lockCheckError = "Couldn't check whether {name} has a PIN. Try again."`; locked → `pinProfile = profile`, else `choose`.
  - `unlock(pin)` (:117-127): returns Unlocked / WrongPin / Failed(message). `ProfileLocks.verify(id, pin)`; failure text "Couldn't check the PIN. Try again."; no target → "Pick a profile first.".
  - `choose(profile)` (:129-135): set profile, `applyPrefs()`, save `lastProfile.{userId}`, phase READY, then `refreshList()`.
  - `switchProfile()` (:137-143): clear pinProfile/lockCheckError, phase CHOOSING_PROFILE, refresh lock badges.
  - `reloadProfile()` (:145-155): `GET account_profiles?select=…&id=eq.{id}`, replace in `profiles`, `applyPrefs()`.
  - `handle(error)` (:157-161): `SignedOutException` → session null, phase SIGNED_OUT, returns true.
  - `ownerFilter` (:164-172): `user_id=eq.{userId}` plus, for the default profile or an account with ≤1 profile, `or=(profile_id.eq.{id},profile_id.is.null)`, else `profile_id=eq.{id}`. `exactProfile` (:174) = `eq.{id}` or `is.null`.
  - `refreshList()` (:176-184): `GET watchlist?select=id,media_type,media_id&media_type=in.(movie,tv_show)` + owner filter → `listIds`. `isInList(title)` (:186). `toggleList(title)` (:188-201): delete the row by id, or insert `{user_id, profile_id, media_type, media_id, status: "plan_to_watch"}` and refresh.
  - `titlesFor(rows)` (:203-207): `Catalog.titles(MOVIE, ids)` and `Catalog.titles(TV, ids)` in parallel.
  - `myList()` (:209-220): watchlist ordered `added_at.desc`, limit 500, mapped through the catalog, keeping titles the maturity level allows, de-duplicated.
  - `continueWatching(limit = 60)` (:222-238): `continue_watching?select={ContinueRow.COLUMNS}&media_type=in.(movie,tv_show)&order=updated_at.desc&limit={limit}` + owner filter → `ContinueItem`s (maturity-filtered, de-duplicated), then `withBackdrops` and `EpisodeStore.finished(...)` marks finished shows.
  - `withBackdrops` (:243-263): per item, TMDB `{movie|tv}/{tmdbId}` details → backdrop at `Tmdb.WIDE`, `originalLanguage` if missing, last aired episode; `newEpisode = "S{s}:E{e}"` when that episode aired in the last 14 days (`ReleaseWindow.isRecent`) and is past the saved one; for series `seasonNote = SeasonStatus.note(details, season ?: 1, episode ?: 1)`.
  - `lovedTitles()` (:270-283): last 40 movie and series ratings; a title is loved when the average of its criteria is ≥ 4; series first, then movies; maturity-filtered.
  - `ratedTitles()` (:285-300): up to 500 of each, with the average (1–5) as stars; series first. `ratedIds()` (:304-310): `"movie:{id}"` / `"tv_show:{id}"` set.
  - `saveProgress(title, season, episode, position, duration)` (:312-329): `WatchedTitles.invalidate()`; upsert the `continue_watching` row matched by user, media type, media id and exact profile, with `updated_at`, `position_seconds`, `duration_seconds` (whole seconds) and, for series, `current_season`/`current_episode` (default 1); then `markStartedWatching`.
  - `markStartedWatching(title, season, episode)` (:338-367): once per title per launch, not in demo. If the title is rated, stop. If not listed, insert `status: "watching"` (+ season/episode for series); if listed as `plan_to_watch`, update to `watching` with `updated_at`; any other status is left alone. Then invalidate watched titles and refresh the list; a failure allows another try.
  - `removeFromContinue(title)` (:369-375), `resumePoint(title)` (:377-383, newest `continue_watching` row for the title).
  - `send(title, toProfile)` (:387-393): upsert `profile_shares` on `to_profile,media_type,media_id` with `{user_id, from_profile, to_profile, media_type, media_id, created_at: now, seen_at: null}`. `sharedWithMe()` (:397-415): last 40 shares to this profile; badge `"From {sender name}"`, else `"From family"`; marks unseen rows `seen_at = now` in the background.
  - Ratings (:419-454): criteria movies = acting, writing, originality, pacing, cinematography; series = premise, originality, acting, cinematography, writing, pacing, resonance. `myRating(title)` = average of the criteria (null when 0). `rate(title, stars)` writes `stars` to every criterion (update or insert by user + media + exact profile), invalidates watched titles, and removes the title from My List.
  - `applyPrefs()` (:456-459): `PlaybackPrefs.audio = audio_pref ?: "original"`, `PlaybackPrefs.subtitle = subtitle_pref ?: "en"`. `savePrefs(audio, subtitle)` (:461-468): set them, `PATCH account_profiles`, `reloadProfile()`.
  - `markEpisodeWatched(title, season, episode)` (:472-483): insert an `episode_progress` row with `watched_at = now` unless one exists for that exact profile.
  - Calls these app-owned classes, traced separately: `Supabase` (persistence unit), `Prefs` (persistence unit), `ProfileLocks`, `SharedServerStats`, `HomeSnapshot`, `Catalog`, `Tmdb`, `EpisodeStore`, `SeasonStatus`, `ReleaseWindow`, `WatchedTitles`, `PlaybackPrefs`, `IsoDate`, `DebugLaunch`.

### shared_module: TeamCenter
- **unit_id**: shared_module:TeamCenter
- **Source file**: app/src/main/java/com/binge/tv/data/Teams.kt (lines 16-124; also declares the `FollowedTeam` and `GameAlert` models)
- **Purpose**: Followed teams and game alerts. Loads the profile's rows in `followed_teams`, follows or unfollows a team, and while a profile is open checks ESPN every minute for games involving a followed team, raising a 15-second banner for a game about to start, overtime, or a close finish. The rules match Apple TV's `TeamCenter.alert` and the website's `gameAlerts()` (Teams.kt:87).
- **Dependent units**: screen:MainActivity (start/stop, `banner`, App.kt:155-158); screen:SportsScreen (`teams`, `followed`, `isFollowing`, `toggle`; ui/Sports.kt:241-243, :295, :298); the live score panel follows/unfollows too (added when analyzed)
- **Android APIs / capabilities**: Compose `mutableStateOf` → state store, `rewrite`; coroutines `launch` + `delay(60_000)` loop and `delay(15_000)` → `setInterval`/`setTimeout`, `rewrite`; `java.time.Instant.parse` → `Date.parse` (with the same 17-character fix), `rewrite`; persistence through `Prefs` (key `alertsSent`) → the Prefs persistence unit. No platform capability.
- **Action**: rewrite into `src/lib/teamCenter.ts` (`{name}` = `teamCenter`)
- **Confidence**: high
- **Notes**:
  - Models: `FollowedTeam { id: Long, leaguePath, teamId, teamName, teamAbbr?, logo? }` (wire `id,league_path,team_id,team_name,team_abbr,logo`, Teams.kt:17); `GameAlert { id, headline, detail }` (:19).
  - State: `teams`, `banner` (:22-23). `start()` (:26-32): cancel any loop, `reload()`, then every 60 s run `check()` (errors ignored). `stop()` (:34): cancel, clear teams and banner.
  - `reload()` (:36-41): signed out → empty; else `GET followed_teams?select=id,league_path,team_id,team_name,team_abbr,logo&order=created_at.asc` + `AppModel.ownerFilter`; on failure keep the old list.
  - `followed(teamId, leaguePath)` / `isFollowing(team, leaguePath)` (:44-45): ESPN team ids are per league, so match both.
  - `toggle(team, leaguePath)` (:47-59): delete the row by id, or insert `{user_id, profile_id, league_path, team_id, team_name: displayName ?: shortDisplayName ?: teamId, team_abbr, logo, alerts: true}`; then `reload()`.
  - `dismissBanner()` (:61).
  - `check()` (:65-80): for each league path followed, `Scoreboard.load(league)` (`League.all` by path, else a league built from the path); for each event with a followed competitor, compute `alert(event, sport = path before '/')`; skip ids in Prefs `alertsSent` (`|`-separated), add the id and keep the last 200, then `show(alert)`.
  - `show(alert)` (:82-85): set `banner`; after 15 s clear it if it is still the same alert.
  - `alert(event, sport, now)` (:88-123):
    - Needs both teams. `matchup = "{away name} vs {home name}"`.
    - `pre`: parse `event.date` (a 17-character date gets `:00Z`); if the start is under 30 min away and not more than 5 min past → `GameAlert("{id}:start", "Starting soon: {matchup}", shortDetail ?: "")`.
    - Only `in` games otherwise; needs `period`. Scores default to 0. `score` = `shortDetail` when scores are hidden (`ScoreVisibility.hidden`), else `"{away abbr ?: name} {a} – {h} {home abbr ?: name}"`.
    - Regulation periods and "close" margin per sport: basketball 4 / 6, football 4 / 8, hockey 3 / 1, baseball 9 / 2, soccer 2 / 1; any other sport → no alert.
    - `period > regulation` → `("{id}:ot", "Overtime! {matchup}", score)`.
    - Late: baseball `period >= 8`; soccer last period and clock ≥ 75 min (ESPN counts soccer time up); others last period and clock ≤ 300 s (missing clock = not late).
    - Late and `|a − h| ≤ close` → `("{id}:close", "Close game: {matchup}", hidden ? score : "{score} · {shortDetail}")`.
  - Calls these app-owned classes, traced separately: `Supabase`, `AppModel`, `Prefs`, `Scoreboard`, `League` (data/Sports.kt), `ScoreVisibility`.

### shared_module: Nav
- **unit_id**: shared_module:Nav
- **Source file**: app/src/main/java/com/binge/tv/ui/App.kt (lines 81-122: `Screen`, `Nav`, `FocusMemory`, `Modifier.rememberFocus`)
- **Purpose**: The app's own router. `Screen` (App.kt:81-93) is the route set stacked over the tabs: `Detail(title)`, `Player(request: PlayRequest)`, `Multiview(games: List<SportGame>)`, `History`, `Calendar`, `Settings`, `Wrapped`, `Library`, `Notifications`, `Person(id, name)`, `Collection(set)`. `Nav` (:96-113) is the stack: `push` records the control that had focus (`FocusMemory.last`) and adds the route; `pop` removes the top route, sets `restore` to the remembered control so Back returns focus there, and bumps `returns` so the tab underneath can refresh (Continue Watching). `open(title)` and `play(request)` are shorthands. `FocusMemory` + `Modifier.rememberFocus()` (:115-122) record the last focused card or button.
- **Dependent units**: screen:MainActivity (`Nav.stack` decides keep-awake, MainActivity.kt:102); Shell renders the top of the stack; every screen that opens a page calls `push`/`open`/`play`/`pop` (added as they are analyzed); screen:SignInScreen (`rememberFocus` through `ActionButton`, Components.kt:201); screen:ProfilePicker (`rememberFocus` through `Pill`, Components.kt:179); screen:PinEntryScreen (`rememberFocus` through `Pill`, Components.kt:179); screen:Shell (renders `stack`; `pop` on Back, App.kt:313; `returns`/`restore`, :336-343; debug `open`/`play`, :352-369); screen:HomeScreen (`open` Home.kt:202, :216, :228, :328, :424; `play` :227, :325, :356; `stack` :147; `returns` :165; `rememberFocus` through `FocusCard`, Components.kt:104); screen:BrowseScreen (`open` Home.kt:270, :328; `play` :325; `rememberFocus` through `FocusCard`); screen:CollectionsScreen (`push(Screen.Collection)`, ui/Collections.kt:64, :99; `rememberFocus` through `FocusCard`); screen:SportsScreen (`play`, ui/Sports.kt:168; `push(Screen.Multiview)`, :204, :223; `stack`, :191; `rememberFocus` through `FocusCard` and `Pill`); screen:SearchScreen (`open`, ui/Search.kt:206, :224; `play`, :105; `rememberFocus` through `FocusCard` and `Pill`); screen:MeScreen (`push` to six pages, ui/Me.kt:135-141; `FocusMemory` through `rememberFocus` in `MeRow`, :152, and `Pill`); screen:TitleScreen (`play`, ui/Title.kt:113; `open` through `TitleRow`, :312, :420; `push(Screen.Person)` in `CastRow`, ui/People.kt:60; `returns`, :208; `FocusMemory` through `FocusCard`, `ActionButton` and `Pill`); screen:PlayerScreen (`Nav.stack`, `Nav.pop` when leaving, ui/Player.kt:108, :121); screen:HistoryScreen (`play`, `open`, ui/Me.kt:317, :324)
- **Android APIs / capabilities**: Compose `mutableStateListOf`/`mutableIntStateOf`/`mutableStateOf` → navigation state, `rewrite`; Compose `FocusRequester` (focus restore on Back) → Vega focus restore (`useFocusEffect` + `FocusManager.focus`, `LAZY_LIST_FOCUS_RESTORE` recipe), `rewrite`; `android.util.Log.i` in debug builds (:103, :107) → `console.log` in development, `rewrite`.
- **Action**: rewrite into `src/lib/nav.ts` (`{name}` = `nav`); the routes themselves are mapped to the Vega stack navigator in the Navigation Route Table (Step 12)
- **Confidence**: medium
- **Notes**: Keep the stack semantics exactly: routes stack over whichever tab is open (the tab bar stays mounted underneath); Back pops one route; after a pop, focus goes back to the control that opened the page, and the page underneath sees `returns` change and refreshes. The route params are the ones above. Medium confidence because a Vega stack navigator restores focus its own way; Step 12 decides whether `nav.ts` wraps the navigator or keeps its own stack.

### shared_module: PlayerLifecycle
- **unit_id**: shared_module:PlayerLifecycle
- **Source file**: app/src/main/java/com/binge/tv/ui/Player.kt (lines 95-99; set and cleared at :108-116)
- **Purpose**: A process-wide handle to the player on screen, so code outside the player can reach it. `current: PlayerModel?` is the open player's model and `exit: (() -> Unit)?` leaves it ("the activity's double-Back escape hatch", Player.kt:97). `PlayerScreen` sets both in a `DisposableEffect` keyed on its model and clears them on dispose only if they still point at that model (:109-115). `exit` is `model.close()` then `Nav.pop()` if the top route is `Screen.Player` (:108).
- **Dependent units**: screen:MainActivity (double-Back within 1200 ms calls `exit`, MainActivity.kt:121; `onPause` → `current?.onAppPause()` :134; `onResume` → `current?.onAppResume()` :140; `onTrimMemory` → `current?.trimMemory()` :154), screen:PlayerScreen (owner, Player.kt:109-115), the media session `NowPlaying` (its `onStop` calls `exit`, player/NowPlaying.kt:58; traced with PlayerScreen); shared_module:NowPlaying (`exit` from the media session stop, NowPlaying.kt:58)
- **Android APIs / capabilities**: Compose `DisposableEffect` → `useEffect` with a cleanup in the Vega player screen, `rewrite`. The object itself is two nullable fields, no platform API.
- **Action**: rewrite into `src/lib/playerLifecycle.ts` (`{name}` = `playerLifecycle`)
- **Confidence**: high
- **Notes**:
  - The callee methods live on `PlayerModel` (player/PlayerModel.kt, traced with PlayerScreen): `onAppPause()` (:747-751) saves progress at once and, for a non-live video that has started and is playing, holds a pause; `onAppResume()` (:753) resets the stall clock and shows the HUD; `trimMemory()` (:755) passes on to the stream race.
  - On Vega the activity callbacks become `AppState` `inactive`/`background` (pause) and `active` (resume), per `port_tv_app_to_vega_native_app_lifecycle_mapping.md`; the double-Back escape hatch becomes the root `BackHandler`. Memory trimming has no KB mapping (see MainActivity's manual_review list).

### shared_module: Warmup
- **unit_id**: shared_module:Warmup
- **Source file**: app/src/main/java/com/binge/tv/player/StreamRace.kt (lines 289-390); its host view is made in MainActivity.kt:90-94 with `View.inert()` (player/WebEngine.kt:344)
- **Purpose**: Starts a video before the viewer presses Play. One background `StreamRace` at a time (shared by the title page, Continue Watching focus and Up Next) runs in WARM mode inside an invisible host view in the window ("players won't decode otherwise", :289-291). It also keeps the video just left parked, paused, so going back in plays at once ("Instant resume", :302-305). The player takes a matching warm or parked race instead of starting its own.
- **Dependent units**: screen:MainActivity (makes the host, `Warmup.host = warmHost` :94; `cancel()` on stop :144, on low memory :153, and with the host on destroy :159), screen:HomeScreen (Home.kt:147, :359 after 700 ms of focus, :435), screen:TitleScreen (Title.kt:137), screen:SportsScreen (Sports.kt:178), screen:MultiviewScreen (`cancel()`, Multiview.kt:322), screen:PlayerScreen via `PlayerModel` (`playingKey`, `take`, `park`, `cancel`, next-episode `prepare(…, fromPlayer = true)`: PlayerModel.kt:180-184, 243, 322-327, 669-670, 866)
- **Android APIs / capabilities**:
  - Invisible host: `FrameLayout` with `alpha = 0.01f` and `inert()` (not focusable, not clickable), full size behind the Compose UI → a full-size `View` with `opacity: 0.01`, `focusable={false}` and `pointerEvents="none"` under the React tree, `rewrite`. Whether Vega decodes and buffers in a near-transparent view is not stated in the KB: **manual_review**, check on the Virtual Device.
  - The race's views are `android.webkit.WebView` pages and ExoPlayer (traced as StreamRace, WebEngine, NativeEngine). `react-native-webview` is not available on Vega; the target is `@amazon-devices/webview` (`port_tv_app_to_vega_native_dependency_mapping.md`, Packages NOT Available; `react_native_for_vega_webview.md`), and `androidx.media3:media3-exoplayer` → `@amazon-devices/react-native-w3cmedia` (dependency mapping, Media Playback). `add_dependency` for both, at their Package Version Matrix versions.
  - Coroutines `AppModel.scope.launch` + `delay` (expiry timers) → `setTimeout`/promises, `rewrite`.
- **Action**: rewrite into `src/lib/warmup.ts` (`{name}` = `warmup`); the host view is a small component mounted once by the root (`BingeApp`).
- **Confidence**: medium (the hidden-view preload needs a device check on Vega)
- **Notes**:
  - State: `host`, `race` (read-only outside), `pendingKey`, `expiry`, `playingKey` ("never preloaded a second time"), `parked`, `parkedExpiry` (:292-307).
  - `park(next)` (:309-319): drop any parked race; no host → stop it; `MemoryGuard.tight()` → stop it; else `next.park()`, move its container into the host, keep it 120 s if live else 300 s.
  - `dropParked()` (:321-325).
  - `prepare(request, fromPlayer = false)` (:327-359), in order: no host → return; `request.key == playingKey` → return; something playing and not `fromPlayer` → return (only the player preloads, its next episode); no TMDB id and not live → return; no race yet and `WebEngine.live + NativeEngine.live >= 3` → return; `fromPlayer` and `MemoryGuard.tight()` → return; already racing, pending or parked for that key → return. Then `cancel()`, set `pendingKey`, and in a coroutine: map a season/episode through `EpisodeNumbers.real` (re-entering `prepare` with the real number when it differs); servers = the live streams, else `ServerPlan.servers(title, originalLanguage)` (all `StreamServer`s when empty); bail if the key changed; start `StreamRace(…, Mode.WARM)`, set its `expectedDuration` from `ExpectedRuntime.seconds`, add it to the host; cancel it after 180 s if still unclaimed.
  - `isWarming(key)` (:361).
  - `take(request)` (:364-382): a parked race for the key that hasn't failed and has a winner is handed over first; a key still being planned → clear it and return null (the player races itself: "two of the same would compete for the CPU"); else the warm race for that key if it hasn't failed.
  - `cancel()` (:384-389): clear pending and expiry, stop and remove the race.
  - Calls these app-owned classes, traced separately: `StreamRace`, `MemoryGuard`, `WebEngine`, `NativeEngine`, `EpisodeNumbers`, `ServerPlan`, `StreamServer`, `ExpectedRuntime`, `AppModel`, `PlayRequest` (model).

### shared_module: Ambient
- **unit_id**: shared_module:Ambient
- **Source file**: app/src/main/java/com/binge/tv/ui/Ambient.kt (lines 49-66; the `AmbientHost`/`AmbientView` composables below it are the screen unit `screen:AmbientHost`)
- **Purpose**: The idle timer and data for ambient mode: "after a few minutes with no remote input (outside the player), or a long pause inside it, the screen becomes a slow slideshow of artwork from your shows, with the next thing to watch one click away" (:49-51). Holds the slideshow's titles, the title to resume and whether ambient mode is showing.
- **Dependent units**: screen:MainActivity (`touch()` on every key, MainActivity.kt:118; `showing` keeps the screen awake, :102), screen:HomeScreen (fills `titles` and `resume`, Home.kt:155-157), screen:PlayerScreen (a long pause shows `AmbientView` with the playing title first, then `Ambient.titles`, Player.kt:214), screen:AmbientHost (polls `check()` every 15 s and clears `showing`)
- **Android APIs / capabilities**: Compose `mutableStateOf` (`showing`) → a state store with a subscribe hook, `rewrite`; `System.currentTimeMillis()` → `Date.now()`, `rewrite`. No platform capability.
- **Action**: rewrite into `src/lib/ambient.ts` (`{name}` = `ambient`)
- **Confidence**: high
- **Notes**:
  - State: `titles: List<Title>` (empty), `resume: ContinueItem?`, `showing` (false), `lastActivity` (now), `IDLE_MS = 4 * 60_000` (:53-57).
  - `touch()` (:59): `lastActivity = now`. On Vega the root's `useTVEventHandler` calls it on every key event (MainActivity section, GENERIC_DPAD_HANDLING), in place of the activity's `dispatchKeyEvent`.
  - `check()` (:61-65): nothing when already showing, when Settings' ambient switch (`PlaybackPrefs.ambient`) is off or there are no titles; nothing while a Player or Multiview route is on the stack (`Nav.stack`); else show once idle for more than `IDLE_MS`.
  - Home's list (Home.kt:155-156): Continue Watching titles, then Top Picks, My List and the first row's titles; only those with a backdrop, each once, first 20. `resume` is the first unfinished Continue Watching item (:157).
  - Calls these app-owned classes, traced separately: `PlaybackPrefs`, `Nav`; models `Title`, `ContinueItem`.

### shared_module: ServerSwitches
- **unit_id**: shared_module:ServerSwitches
- **Source file**: app/src/main/java/com/binge/tv/data/Extras.kt (lines 16-31)
- **Purpose**: The servers and sports feeds an admin has turned off in the website's admin panel ("Servers an admin has turned off in the panel. Refreshed every 2 min.", :24). Reads `server_config` and keeps the disabled provider ids for two minutes.
- **Dependent units**: screen:MainActivity (prefetched once the first screen is idle, MainActivity.kt:87), the movie/series server plan `ServerPlan` (player/Servers.kt:143: waits at most 800 ms, else `lastKnown`), shared_module:SportsFeed (`load`, data/Sports.kt:147)
- **Android APIs / capabilities**: `Supabase.selectAs` (the persistence unit, Step 7) → its Vega rewrite; kotlinx.serialization `@Serializable` row → a TypeScript type with `JSON.parse` (`org.jetbrains.kotlinx:kotlinx-serialization-json` → web-standard JSON, dependency mapping); `System.currentTimeMillis()` → `Date.now()`. All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/serverSwitches.ts` (`{name}` = `serverSwitches`)
- **Confidence**: high
- **Notes**:
  - Data: `GET /rest/v1/server_config?select=provider,enabled`, auth optional (API.md 4b.1 row, `data/Extras.kt:27`). Row `{ provider: String, enabled: Boolean }` (:22).
  - State: `disabled: Set<String>` (empty), `fetchedAt` (0); `lastKnown` = the last fetched set, empty before the first fetch (:17-20).
  - `disabledServers()` (:25-30): under 120 s since the last fetch → the cached set; else fetch; on success `disabled` = providers with `enabled == false`, and `fetchedAt` = now; on failure keep the old set and don't move `fetchedAt` (the next call tries again). Returns `disabled`.
  - Keys include the movie/series server ids (`anixo` is checked by name, Servers.kt:147) and each sports stream's `switchKeys` (`sports:ppv` for a PPV label, `sports:timstreams` for TimStreams, else `sports:streamfree`, Sports.kt:56-62): a stream with any key in the set is dropped, and a game left with no streams is dropped (data/Sports.kt:152-154).
  - Calls the persistence unit `Supabase` only.

### shared_module: PlaybackPrefs
- **unit_id**: shared_module:PlaybackPrefs
- **Source file**: app/src/main/java/com/binge/tv/data/Prefs.kt (lines 38-64)
- **Purpose**: "Playback preferences: audio/subtitle language live on the profile (account_profiles, shared with the website); the rest is per device" (:38-39). The choice lists the Settings screen offers, the profile's audio and subtitle languages (held in memory), and typed getters over the device's `Prefs` keys.
- **Dependent units**: screen:MainActivity (`largeText` sizes the theme, MainActivity.kt:100), shared_module:AppModel (`audio`/`subtitle` set from the profile and on save, AppModel.kt:457-463), shared_module:Ambient (`ambient`), screen:SettingsScreen (every choice list and setting, ui/Me.kt:411-437), screen:PlayerScreen (Player.kt; player/PlayerModel.kt), screen:MultiviewScreen (`multiviewLayout`, `multiviewMode`), the server plan (player/Servers.kt: `audio`, `subtitle`, `languageName`)
- **Android APIs / capabilities**:
  - Reads go through `Prefs` (the persistence unit, Step 7; `SharedPreferences` → `AsyncStorage`, `port_tv_app_to_vega_native_data_storage_mapping.md`). Those getters are synchronous here and AsyncStorage is always async (same doc, rule 3), so the Vega `Prefs` must load its keys at startup and answer reads from memory; Step 7 records that.
  - `java.util.Locale(code).getDisplayLanguage(Locale.ENGLISH)` → `Intl.DisplayNames(['en'], { type: 'language' }).of(code)`, `rewrite`. No KB entry covers it, and Hermes' `Intl` support on Vega is unconfirmed, so keep the source's fallback (the code itself) and check on the device.
- **Action**: rewrite into `src/lib/playbackPrefs.ts` (`{name}` = `playbackPrefs`)
- **Confidence**: medium (the language-name call is unconfirmed on Vega)
- **Notes**:
  - Choice lists, value to label, in order (:41-46):
    - `audioChoices`: original "Original language", en "English", es "Spanish", fr "French", ja "Japanese", ko "Korean", hi "Hindi".
    - `subtitleChoices`: off "Off", en "English", es "Spanish", fr "French", pt "Portuguese", de "German", ar "Arabic".
    - `captionSizes`: 80 "Small", 100 "Default", 135 "Large", 175 "Extra large".
    - `captionBackgrounds`: "transparent" "None", "rgba(0,0,0,0.6)" "Shaded", "rgba(0,0,0,1)" "Solid".
  - In memory, from the profile: `audio = "original"`, `subtitle = "en"` (:48-49).
  - Device keys and defaults (:51-61): `captionSize` 100; `captionBackground` "rgba(0,0,0,0.6)"; `audioDescription` false; `skipIntroButton` true; `fillScreen` true; `ambient` = not `Performance.light` ("Off by default where effects are lightened (its slow zoom costs frames)"); `largeText` false; `multiviewLayout` "grid"; `multiviewMode` "smooth" ("pause the games this TV can't decode smoothly"; "all" keeps every game playing).
  - `languageName(code)` (:63-64): the English name of the language, or the code when there's none.
  - Calls these app-owned classes, traced separately: `Prefs` (persistence unit, Step 7), `Performance` (data/Performance.kt).

### shared_module: DisplayMatch
- **unit_id**: shared_module:DisplayMatch
- **Source file**: app/src/main/java/com/binge/tv/data/Viewing.kt (lines 69-104)
- **Purpose**: Optional frame-rate matching: when a film starts in the native player, switch the TV to a display mode whose refresh rate is a whole multiple of the film's frame rate, at the same resolution, and put it back when the player closes. "Opt-in (Settings › Playback › Match frame rate), film rates only, never live" (:74-78): on by default it once left a viewer's TV with picture and no sound after the HDMI re-handshake (2026-11-15).
- **Dependent units**: screen:MainActivity (gives it the activity, MainActivity.kt:78), screen:PlayerScreen via `PlayerModel` (`request(fps, live)` once a native stream reports its rate, PlayerModel.kt:766; `clear()` on close, :318), screen:SettingsScreen (the "Match frame rate" switch, Me.kt:439, key `matchFrameRate`)
- **Android APIs / capabilities** (native-capability triage: a platform package exists → `add_dependency`):
  - `activity.windowManager.defaultDisplay`, `Display.mode`, `Display.supportedModes` → `Display.getCurrentConfig()` and `Display.getAllSupportedConfigs()` from `@amazon-devices/kepler-graphics` (`vega_graphics_api.md`, Migration Mapping). Fields: `physicalWidth/Height` → `widthInPixels/heightInPixels`; a mode's `refreshRate` (Hz) → each config's `supportedRefreshRatesInMillihertz` (÷ 1000).
  - `window.attributes.preferredDisplayModeId = best.modeId` → `DisplayManager.requestConfigChange(config, refreshRate)` then `DisplayManager.commitStates()`. `Display.Mode.modeId` has no Vega equivalent; the config plus rate replace it. Needs the manifest privilege `com.amazon.graphics.privilege.display.manager`.
  - Reset (`preferredDisplayModeId = 0`) → `requestConfigChange` back to the config and rate read before the switch, then `commitStates()` (Vega has no "no preference" id).
  - Guard every call with `DisplayController.isPrimaryDisplayConnected()` (same doc, Migration Action). The `Build.VERSION.SDK_INT < M` check is dropped (API-level checks can be removed on Vega, same doc).
  - `WeakReference<Activity>` → not needed (no Activity on Vega).
- **Action**: rewrite into `src/lib/displayMatch.ts` (`{name}` = `displayMatch`); add `@amazon-devices/kepler-graphics` at its Package Version Matrix version and the privilege in `manifest.toml`.
- **Confidence**: medium (the reset has no direct equivalent; a mode switch must be checked on a real TV, the Virtual Device can't show one)
- **Notes**:
  - `enabled` = Prefs `matchFrameRate`, default false (:82).
  - `request(fps, live)` (:84-96): nothing without the activity, when off, for live, for fps outside 20–31; among the modes at the current resolution, keep those whose rate ÷ fps is ≥ 0.99 and within 0.01 of a whole number, take the lowest rate; nothing if it's the current mode; else apply it and remember `applied`.
  - `clear()` (:98-103): only if `applied`; restore the default and clear `applied`.
  - "Fire OS's own 'Match Original Frame Rate' still works without it: ExoPlayer tells the surface the video's rate" (:77-78): whether Vega's player does the same is not in the KB; noted for the player.
  - Calls the persistence unit `Prefs` only.

### shared_module: DebugLaunch
- **unit_id**: shared_module:DebugLaunch
- **Source file**: app/src/main/java/com/binge/tv/Debug.kt (lines 5-40)
- **Purpose**: "Debug builds only: launch straight into a state for testing" (:5), e.g. `adb shell am start -n com.binge.tv/.MainActivity --ez demo true --es tab sports --es open tv_show:58132 --es play 1:2 --es server vidrift --es multi "dortmund,lens" --es profile JG` (:6-7). Reads the launch intent's extras once into fields; the screens that act on one clear it afterwards.
- **Dependent units**: screen:MainActivity (`read(intent)`, MainActivity.kt:79), shared_module:AppModel (`demo` browses without an account, AppModel.kt:50-55; `profile` picks a profile by name, :86), screen:Shell (`tab`, App.kt:202; `embed`, `open`, `play`, App.kt:349-365), screen:SportsScreen (`live`, `multi`, Sports.kt:198-204), screen:CollectionsScreen (`collection`, ui/Collections.kt:63-64), the collections list (`collectionsUrl`, data/Collections.kt:63), the anime map (`animeMapUrl`, data/AnimeMap.kt:25), the server plan (`server`, player/Servers.kt:152), the web engine (`logAll`, player/WebEngine.kt:205)
- **Android APIs / capabilities**:
  - `Intent.getStringExtra` / `getBooleanExtra` → "Intent extras → URL params": read from `DeepLinking.getInitialURL()` (`@amazon-devices/react-native-kepler`) query parameters (`port_tv_app_to_vega_native_deep_linking_mapping.md`, rows `Activity.getIntent()`, `Intent.getExtras().getString(key)`, rule 4), `rewrite`.
  - `BuildConfig.DEBUG` → `__DEV__`, `rewrite`.
  - The FOS app declares no deep-link intent filter (debug launches use `am start` extras). A Vega URL needs a scheme in `manifest.toml` (same doc, rule 1), which the source doesn't have: **manual_review** whether to declare one for debug builds only, or to drop debug launches.
- **Action**: rewrite into `src/lib/debugLaunch.ts` (`{name}` = `debugLaunch`)
- **Confidence**: medium (the launch path needs a decision)
- **Notes**:
  - Fields, all null/false until read (:9-22): `demo` (bool extra `demo`), `tab`, `open`, `play`, `server`, `multi`, `live`, `embed`, `profile` (string extras of the same names), `logAll` (bool extra `logall`), `collectionsUrl` (extra `collections`: "a collections list not yet deployed"), `animeMapUrl` (extra `animeMap`), `collection` (extra `collection`: "open that set").
  - `read(intent)` (:24-39): nothing unless a debug build with an intent; then every field from its extra.

### shared_module: Performance
- **unit_id**: shared_module:Performance
- **Source file**: app/src/main/java/com/binge/tv/data/Performance.kt (lines 5-27)
- **Purpose**: "What this TV can afford" (:5). Fire TV sticks have 1–2 GB shared by the app, its WebView video pages and the picture cache, so "Lighter effects" (Settings) is on by default on low-memory devices: no glow, ambient mode off, and a smaller focus zoom (:5-10).
- **Dependent units**: application:BingeApplication (`init`, MainActivity.kt:38), shared_module:PlaybackPrefs (`light` sets ambient's default, Prefs.kt:57) and `QualityPreference` (`lowMemory` makes Fastest start the default, Prefs.kt:73), screen:ProfilePicker (`focusScale`, App.kt:455), the shared UI components (ui/Components.kt:107, 111, 181, 203), screen:PinEntryScreen (`focusScale`, PinEntry.kt:168), screen:SettingsScreen (the "Lighter effects" switch, Me.kt:440), screen:MeScreen (`focusScale` through `Pill`), screen:PlayerScreen (`light` decides whether a page race is parked, PlayerModel.kt:322); screen:SignInScreen (`focusScale` through `ActionButton`, Components.kt:203); screen:HomeScreen (`focusScale`, `light` through `FocusCard` and `ActionButton`, Components.kt:107, :111, :203); screen:BrowseScreen (`focusScale`, `light` through `FocusCard` and `ActionButton`); screen:CollectionsScreen (`focusScale`, `light` through `FocusCard`); screen:SportsScreen (`focusScale`, `light` through `FocusCard` and `ActionButton`); screen:SearchScreen (`focusScale`, `light` through `FocusCard`); screen:TitleScreen (`focusScale`, `light` through `FocusCard`, `ActionButton` and `Pill`); screen:HistoryScreen (`FocusCard` focus effects through `ContinueCard`)
- **Android APIs / capabilities**:
  - `ActivityManager.isLowRamDevice` and `ActivityManager.MemoryInfo.totalMem` (< 2,500 MB) → no Vega mapping in the KB (`vega_system_info_api.md` has no memory figure; the scalable-UI docs only name `isLowRamDevice()` as an FOS signal): **manual_review** [TM candidate: a TurboModule returning total memory / a low-RAM flag].
  - Reads `Prefs` (the persistence unit, Step 7).
- **Action**: rewrite into `src/lib/performance.ts` (`{name}` = `performance`); the low-memory signal stays manual_review until a source is chosen.
- **Confidence**: low (the device signal has no mapping)
- **Notes**:
  - `lowMemory` (false until `init`) = `isLowRamDevice || totalMem < 2_500 MB` (:12-19).
  - `light` = Prefs `lightEffects`, default `lowMemory` (:21).
  - `focusScale(normal)` = `light ? 1 + (normal − 1) × 0.75 : normal` (:26): "Always some: on a TV the zoom is what shows where you are (viewers found a border alone hard to see)" (:23-25).
  - Calls the persistence unit `Prefs` only.

### shared_module: ProfileLocks
- **unit_id**: shared_module:ProfileLocks
- **Source file**: app/src/main/java/com/binge/tv/data/ProfileLocks.kt (lines 5-36)
- **Purpose**: Profile PINs, "same as the website's utils/profileLocks.js and the Apple TV app" (:5-6). "The PIN is checked on the server; the app only learns which profiles are locked and whether a PIN was right" (:6-8).
- **Dependent units**: shared_module:AppModel (`lockedIds()` on load and refresh, AppModel.kt:84, 102, 142; `verify()` in `unlock`, :120), screen:PinEntryScreen (`PIN_LENGTH`, PinEntry.kt:74-113)
- **Android APIs / capabilities**: `Supabase.rpc` / `Supabase.select` (the persistence unit, Step 7); `BingeException.status` → the Vega HTTP client's status; kotlinx.serialization → `JSON.parse` (dependency mapping). All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/profileLocks.ts` (`{name}` = `profileLocks`)
- **Confidence**: high
- **Notes**:
  - `PIN_LENGTH = 4` (:10). Row `{ profileId }` (wire `profile_id`) (:12).
  - Data: `POST /rest/v1/rpc/list_profile_locks` and `rpc/verify_profile_pin`, `GET profile_locks`, Bearer required (API.md 4b.1 row, `data/ProfileLocks.kt:19-35`).
  - `lockedIds()` (:17-30): RPC `list_profile_locks` with `{}` → the set of `profile_id`s. On a 404 (no function), probe `GET profile_locks?select=profile_id&limit=0`: a 404 there too means PINs aren't installed → empty set; anything else rethrows the original error. Any non-404 failure throws, "so a locked profile is never opened by mistake" (:14-16).
  - `verify(profileId, pin)` (:34-35): RPC `verify_profile_pin` with `{ target_profile, entered_pin }`; true only when the trimmed body is `true`. "Five wrong tries lock the profile for five minutes (the server then answers false)" (:32-33).
  - Calls the persistence unit `Supabase` only.

### shared_module: SharedServerStats
- **unit_id**: shared_module:SharedServerStats
- **Source file**: app/src/main/java/com/binge/tv/data/Viewing.kt (lines 39-67)
- **Purpose**: "What every Fire TV measured about the servers (server_stats, device 'fire-tv'): a new or reinstalled one starts from the medians, so its first race already goes to the quickest server. Its own timings are shared back" (:39-41).
- **Dependent units**: shared_module:AppModel (`refresh()` at start, AppModel.kt:58), the server speed record `ServerSpeed` (`report(id)` after a timing is recorded, player/Servers.kt:180)
- **Android APIs / capabilities**: `Supabase.rpc` / `Supabase.upsert` / `Supabase.session` (persistence unit, Step 7); `Prefs` (persistence unit); coroutines → promises; `System.currentTimeMillis()` → `Date.now()`. All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/sharedServerStats.ts` (`{name}` = `sharedServerStats`)
- **Confidence**: medium (the device id below needs a decision)
- **Notes**:
  - `DEVICE = "fire-tv"` (:43). The Vega app plays through a different WebView and player, so its timings may not match a Fire TV's: **manual_review** whether the Vega app shares `fire-tv` rows or uses its own device value (the source has only `fire-tv`; no new value is invented here).
  - Row `{ server, startS?, quality? }` (wire `server,start_s,quality`) (:44).
  - Data: `POST rpc/server_stats_summary` `{ p_device }`, auth optional; upsert `server_stats` on `user_id,device,server`, Bearer (API.md 4b.1 row, `data/Viewing.kt:49`, `:62`).
  - `refresh()` (:46-52): at most every 12 h (Prefs `serverStats.fetched`, epoch ms as a string); fetch the summary (failure → stop, without marking); mark fetched; for each row with `startS`, `ServerSpeed.seed(server, startS × 1000 ms)` (seeds only a server with no timing of its own).
  - `report(id)` (:54-66): skip an id containing `://` and anything reported in the last 10 min (per id, in memory); needs a signed-in user and a recorded `ServerSpeed.of(id)`; upsert `{ user_id, device, server, start_s: min(120, ms rounded to 0.1 s), updated_at: IsoDate.now() }`, errors ignored.
  - Calls: persistence units `Supabase`, `Prefs`; app-owned `ServerSpeed` (player/Servers.kt:174-188), `AppModel`, `IsoDate`, traced separately.

### shared_module: HomeSnapshot
- **unit_id**: shared_module:HomeSnapshot
- **Source file**: app/src/main/java/com/binge/tv/data/HomeSnapshot.kt (lines 10-55)
- **Purpose**: "The last Home screen, per profile, on disk: the app opens straight onto it (no skeletons while a slow stick waits on the network) and Home then refreshes everything in the background. Only catalog/TMDB data and this profile's own rows, in the app's private files; a week old at most" (:10-13).
- **Dependent units**: application:BingeApplication (`init`, MainActivity.kt:40), screen:HomeScreen (`read` when Home has no rows yet, Home.kt:129; `write` after a load, Home.kt:159), shared_module:AppModel (`clear()` on sign-out, AppModel.kt:68)
- **Android APIs / capabilities** (Native-Capability Triage: File I/O / `java.io.File` → platform package):
  - `java.io.File` under `context.filesDir` → **add_dependency `@amazon-devices/kepler-file-system`** (plan Step 5 triage table; `vega_file_system_api.md`). `getFilesDir()` → `/data` (persistent, private, cleared on uninstall). `readText()` → `FileSystem.readFileAsString(path, 'UTF-8')`; `writeText()` → `FileSystem.writeStringToFile(path, content, 'UTF-8')` (create-and-overwrite assumed by the doc, to verify on the device); `dir.deleteRecursively()` → `FileSystem.removeDirAll(path)`.
  - `dir.mkdirs()` (the `home` subfolder) → no Vega equivalent ("Subdirectory creation within `/data` is not documented", same doc): **manual_review**, check on the device whether `/data/home/` can be written; if not, the files go straight in `/data` with the same names.
  - Write to `.tmp` then `renameTo` → no move on Vega (same doc: moveFile has no equivalent); write the target directly. A crash mid-write can leave a broken file, which `read` already treats as no snapshot.
  - `withContext(Dispatchers.IO)` → the async file calls. kotlinx.serialization `Json { ignoreUnknownKeys; encodeDefaults = false }` → `JSON.stringify`/`JSON.parse` (dependency mapping).
- **Action**: rewrite into `src/lib/homeSnapshot.ts` (`{name}` = `homeSnapshot`); listed with the local persistence in Step 7.
- **Confidence**: medium (the subfolder and overwrite behavior need a device check)
- **Notes**:
  - Model (:14-22): `{ savedAt: Long, continueItems: ContinueItem[] = [], myList: Title[] = [], personal: Personal.Rows = {}, shared: Title[] = [], rows: LoadedRow[] = [] }`.
  - `MAX_AGE_MS` = 7 days (:24).
  - File name (:30-33): the profile id with only letters, digits and `-` kept, plus `-{maturity lowercased}` unless the level is `ALL`, then `.json`. "One file per profile and maturity level, so a level change never opens on the last level's Home".
  - `read(profileId, maturity)` (:35-39): null without a profile or before `init`; a missing or undecodable file → null; only if under 7 days old and with at least one row.
  - `write(profileId, maturity, snapshot)` (:41-50): nothing without a profile or before `init`; errors ignored.
  - `clear()` (:52-53): "Signing out leaves nothing of the account behind."
  - Models used (`ContinueItem`, `Title`, `Personal.Rows`, `LoadedRow`, `Maturity`) go in the consuming units' Data Models; `Personal` is traced with HomeScreen.
### shared_module: Catalog
- **unit_id**: shared_module:Catalog
- **Source file**: app/src/main/java/com/binge/tv/data/Catalog.kt (lines 7-80; the `Rows` object at :82-135 is a separate unit, traced with HomeScreen/BrowseScreen)
- **Purpose**: "TMDB lists matched back to catalog rows through source_key = 'tmdb:{movie|tv}:{id}', like the site's catalogLookup.js" (:12-13). Turns TMDB results into binge. titles (release window and maturity applied, TMDB art), loads catalog titles by id, loads rows, and runs title search.
- **Dependent units**: shared_module:AppModel (AppModel.kt, 6 calls), screen:Shell (App.kt), screen:HomeScreen (Home.kt), screen:NotificationsScreen (Me.kt:197), screen:HistoryScreen (Me.kt:290-291), screen:SearchScreen (`search`, Search.kt:114; `load` for the trending grid, :127-128), screen:TitleScreen (Title.kt), screen:WrappedScreen (Wrapped.kt); data modules Collections, People, Personal (each added when traced); shared_module:AskBinge (`match` for the picks, Extras.kt:81-82); shared_module:Personal (`load` for each seed's recommendations, Personal.kt:31); screen:BrowseScreen (`loadAll`, Home.kt:257); shared_module:Collections (`match` per batch, Collections.kt:134-135); shared_module:People (`match`, People.kt:81-82); shared_module:Franchises (`match`, Extras.kt:113, :124)
- **Android APIs / capabilities**: `Supabase.selectAs` on `movies`/`tv_shows` (the persistence unit routes these media reads to `{BINGE_URL}/api/catalog/rest/{table}`, Supabase.kt:154; API.md 4b.1); `Tmdb.get` (traced separately); coroutines `async`/`awaitAll` → `Promise.all`, `rewrite`. No platform capability.
- **Action**: rewrite into `src/lib/catalog.ts` (`{name}` = `catalog`)
- **Confidence**: high
- **Notes**:
  - Models (go in the consuming units' Data Models): `RowSpec { id, title, kind, path, params = {} }` (:7); `LoadedRow { id, title, items: Title[] }` (serializable, :9-10).
  - Data: `GET {BINGE_URL}/api/catalog/rest/{movies|tv_shows}?select={CatalogRow.COLUMNS}&source_key=in.("tmdb:{movie|tv}:{id}",…)` or `&id=in.(…)`, no auth (API.md 4b.1; fixtures `analysis/fixtures/api_catalog_rest_movies.json`, `analysis/fixtures/api_catalog_rest_tv_shows.json`).
  - `match(items, kind, maturity)` (:15-37): keep TMDB items that `ReleaseWindow.isVisible(date)`; none → `[]`; one catalog request for all their source keys; first row per key; then in TMDB order: skip items with no row, a catalog id already used, or a rating the level doesn't allow (`maturity.allows(row.ageRating)`); map `row.asTitle(kind)` with `poster` = TMDB poster (`Tmdb.POSTER`) else the row's `posterUrl`, `backdrop` = TMDB backdrop (`Tmdb.WIDE`), `tmdbId`, `comingSoon = ReleaseWindow.isComingSoon(date)`, `originalLanguage` = the row's else TMDB's.
  - `titles(kind, ids)` (:39-46): distinct ids; none → `{}`; one request by `id=in.(…)`; map id → `asTitle(kind)`.
  - `load(spec, maturity)` (:48-52): `Tmdb.get(spec.path, spec.params)` → `match`; empty → null; any error → null.
  - `loadAll(specs, maturity)` (:54-56): all rows at once, failed or empty ones dropped, order kept.
  - `search(query, maturity)` (:58-79): TMDB `search/multi` with `include_adult=false`; in TMDB's order collect movies and series, and for a person the movies/series in `known_for`; match movies and series in parallel; return in TMDB's order, each catalog title once.
  - Calls: persistence unit `Supabase`; app-owned `Tmdb`, `ReleaseWindow`, models `CatalogRow`, `Title`, `TmdbItem`, `TmdbPage`, `MediaKind`, `Maturity` (traced separately or in Data Models).

### shared_module: Tmdb
- **unit_id**: shared_module:Tmdb
- **Source file**: app/src/main/java/com/binge/tv/data/Tmdb.kt (lines 80-113; the TMDB response models at :7-78)
- **Purpose**: "TMDB's live lists drive the rows, same as the website. Responses are cached for 30 minutes" (:80-81). The TMDB v3 client, and TMDB image addresses at the sizes the TV uses.
- **Dependent units**: shared_module:Catalog, shared_module:AppModel, screen:AmbientHost, shared_module:Warmup's `ExpectedRuntime`; screens Shell (App.kt), PlayerScreen (Player.kt, PlayerModel.kt), TitleScreen (Title.kt, Heatmap.kt), HomeScreen, MeScreen; data modules Collections, People, Library, Extras (each added when traced); screen:Shell (debug details, App.kt:361-362); screen:BrowseScreen (the spotlight's logo, `image`, `resized`, Home.kt:295-305); shared_module:Collections (`get` for discover, list, collection, titles and person sources, Collections.kt:157-165); screen:TitleScreen (`get` details :122, season :154 and :370-371; `image`, `resized`, `FULL_SCREEN`, `WIDE`, ui/Title.kt:212, :223, :385); shared_module:People (`get`, `image`, People.kt:54-59, :74, :95); shared_module:Franchises (`get`, `image`, `POSTER`, Extras.kt:115-122); shared_module:Heatmap (`get`, Heatmap.kt:35); screen:HistoryScreen (`get` details and `image` at `WIDE` for the card art, ui/Me.kt:302-303)
- **Android APIs / capabilities**: OkHttp `HttpUrl` builder → `URL` + `URLSearchParams`; `Net.get` (OkHttp, `com.squareup.okhttp3` → the foundation `httpClient.ts`, `port_tv_app_to_vega_native_dependency_mapping.md`); kotlinx.serialization (snake_case naming, `json` in data/Net.kt:35-42) → `JSON.parse` with the snake_case field names kept; `synchronized` map → a plain `Map` (one JS thread). All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/tmdb.ts` (`{name}` = `tmdb`)
- **Confidence**: high
- **Notes**:
  - Data: `GET https://api.themoviedb.org/3/{path}?api_key={TMDB_KEY}&language=en-US&…` (API.md 4b.1; fixtures under `analysis/fixtures/`, one per path, e.g. `trending_tv_day.json`, `search_multi.json`). The key comes from `Config.tmdbKey` (the build's public key, like the website's `REACT_APP_TMDB_API_KEY`).
  - `raw(path, params)` (:85-97): no key → error "Missing TMDB key"; URL = base + `api_key` + `language=en-US` + the params sorted by name; a cached body under 30 min (1,800,000 ms) old for that exact URL is returned; else GET; status ≠ 200 → error "TMDB error ({status})" carrying the status; cache and return the body.
  - `get<T>(path, params)` (:99-100): `raw` decoded as `T`.
  - Sizes (:102-106): `FULL_SCREEN = "original"`, `WIDE = "w1280"`, `POSTER = "w500"`.
  - `image(path, size = "w500")` (:108): null for null/empty, else `https://image.tmdb.org/t/p/{size}{path}`.
  - `resized(url, size)` (:110-112): a TMDB image URL with its `/t/p/{size}/` segment replaced; other URLs unchanged.
  - Models (:7-78) go in the consuming units' Data Models: `TmdbItem` (+ `date` = release date else first air date), `TmdbPage`, `TmdbDetails` (+ `logoPath`: the English logo else the first), `TmdbSeason.Episode`.
  - Calls: app-owned `Net`, `Config` (data/Net.kt), traced separately.

### shared_module: Net
- **unit_id**: shared_module:Net
- **Source file**: app/src/main/java/com/binge/tv/data/Net.kt (lines 20-77: `Config`, `BingeException`, `SignedOutException`, the `json`/`plainJson` decoders, `Net`); the keys are injected by app/build.gradle.kts:10-26, 39-42
- **Purpose**: The app's networking base. `Config` holds the build-time settings, "the same public keys the website ships" (:20-21): Supabase URL and publishable key, TMDB key, the site URL (default `https://binge-26.vercel.app`, build.gradle.kts:24). `Net` is one HTTP client with fixed timeouts that returns status + body. The two JSON decoders are shared by every data module.
- **Dependent units**: every data module that calls the network: shared_module:Tmdb, the persistence unit Supabase (data/Supabase.kt), data/Markers.kt, data/AnimeMap.kt, data/Ops.kt, data/Collections.kt, data/Sports.kt (shared_module:Scoreboard, shared_module:SportsFeed), data/Extras.kt, player/NativeEngine.kt (`Net`); `Config` also in ui/App.kt, ui/People.kt, ui/Me.kt, data/Models.kt, player/WebEngine.kt, player/Servers.kt (each named again when its unit is analyzed); screen:SignInScreen (`Config.isConfigured` App.kt:396, `Config.siteHost` App.kt:412); shared_module:Reminders (`SignedOutException`, Library.kt:240); shared_module:CrashReporter (`send`, `toJson`, `Config.siteUrl`, Ops.kt:61-71); shared_module:Collections (`text`, `plainJson`, `Config.siteUrl`, Collections.kt:63-64); shared_module:AskBinge (`client` with a 30 s read timeout, `Config.siteUrl`, `plainJson`, `BingeException`, Extras.kt:69-78); screen:MeScreen (`Config.siteHost` in the closing line, ui/Me.kt:142); shared_module:OutsideRatings (`text`, `Config.siteUrl`, `json`, Extras.kt:48-49); shared_module:ExternalSubtitles (`text`, `Config.siteUrl`, `plainJson`, Extras.kt:154-168); shared_module:AniSkip (`text`, `send`, `plainJson`, Markers.kt:98-125)
- **Android APIs / capabilities**:
  - OkHttp `OkHttpClient` / `Request.Builder` / `newCall().enqueue(Callback)` → `fetch(url, { headers })` with `async/await`; `response.body.string()` → `response.text()` (`port_tv_app_to_vega_native_networking_mapping.md`, table and rules 1-2; `com.squareup.okhttp3` → foundation `httpClient.ts`, dependency mapping). `rewrite`.
  - Timeouts (connect 12 s, read 20 s, :47-50): `fetch` has neither; use `AbortController` + `setTimeout` for one overall limit. The KB does not say whether Vega's `fetch` supports `AbortController`: check on the device.
  - kotlinx.serialization `json` (ignore unknown keys, no explicit nulls, coerce input, lenient, **snake_case names**, :34-41) and `plainJson` (plain keys, :43-44) → `JSON.parse` (networking mapping rule 3). TypeScript types keep the wire's snake_case names, so no renaming layer is needed; `plainJson` responses (the site's `/api/extras/*`, camelCase) parse as they are.
  - `BuildConfig` fields from `.env` / Gradle properties / environment (build.gradle.kts:10-26: `REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_PUBLISHABLE_KEY` else `REACT_APP_SUPABASE_ANON_KEY`, `REACT_APP_TMDB_API_KEY`, `BINGE_URL`/`binge.url`) → no KB mapping for build-time config on Vega: **manual_review**. They are public keys (the website ships them); a build step that writes them into a generated, git-ignored `src/config.ts` from the repo's `.env` is one option. Values are never printed or committed.
- **Action**: rewrite into `src/lib/net.ts` (`{name}` = `net`), with `Config` in the generated config module above.
- **Confidence**: medium (the key-injection mechanism and the abort-based timeout need decisions)
- **Notes**:
  - `Config` (:22-29): `supabaseUrl` and `siteUrl` without a trailing `/`; `siteHost` = the host part of `siteUrl`; `isConfigured` = Supabase URL starts with `http` and both keys are non-empty.
  - `BingeException(message, status = 0)` (:31); `SignedOutException` "You've been signed out. Sign in again to continue." (:32).
  - `Net.send(request)` (:54-66): resolves with `Reply { status, body }` for any HTTP status, rejects only on a network failure; cancelling the caller cancels the call.
  - `Net.get(url, headers)` (:68-72); `Net.text(url, headers)` (:74-76): the body of a 200, else null (any failure).

### shared_module: WatchedTitles
- **unit_id**: shared_module:WatchedTitles
- **Source file**: app/src/main/java/com/binge/tv/data/Library.kt (lines 14-65)
- **Purpose**: Watched titles are never recommended: "Rated, marked Watched/Watching, in Continue Watching, or any episode watched: left out of every browse row, the spotlight, More Like This and Surprise me (the website's utils/watchedTitles.js). Reused for a minute" (:16-18).
- **Dependent units**: shared_module:AppModel (`invalidate` after writes, AppModel.kt:314, 361, 447, 478), screen:HomeScreen (Home.kt:107-257), screen:TitleScreen (More Like This, Title.kt:148-149), the episode store (Library.kt:188, 197; traced as EpisodeStore); screen:BrowseScreen (`load`, `withoutInRows`, Home.kt:255-257)
- **Android APIs / capabilities**: `Supabase.selectAs` (persistence unit, Step 7), coroutines `async` → `Promise.all`, `System.currentTimeMillis()` → `Date.now()`. All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/watchedTitles.ts` (`{name}` = `watchedTitles`)
- **Confidence**: high
- **Notes**:
  - A key is `"{movie|tv_show}:{catalog id}"`, the same form as `Title.id`.
  - State: `keys` (read-only outside), `who` (`"{userId}:{profileId}"`), `fetchedAt`; `invalidate()` sets `fetchedAt = 0` (:20-24).
  - `load(force = false)` (:28-59): signed out → empty; under 60 s old for the same user and profile and not forced → `keys`. Else read five tables in parallel, each paged 1000 rows at a time (`order=id`, up to 10 pages, a page under 1000 ends it; a failed page counts as empty), all with `AppModel.ownerFilter`: `movie_ratings` (`media_id`) → `movie:`; `tv_show_ratings` (`media_id`) → `tv_show:`; `watchlist` (`media_id,media_type`, `media_type=in.(movie,tv_show)`, `status=in.(watched,watching)`) and `continue_watching` (`media_id,media_type`, `media_type=in.(movie,tv_show)`) → `{media_type}:`; `episode_progress` (`media_id`) → `tv_show:`. Store and return the set.
  - Data: these GETs are API.md 4b.1 rows for `movie_ratings`/`tv_show_ratings`, `watchlist`, `continue_watching`, `episode_progress` (Bearer).
  - `without(titles, keys)` (:61): unchanged when `keys` is empty, else titles whose id isn't in it. `withoutInRows(rows, keys)` (:62-64): the same per row, rows left empty dropped.
  - Calls: persistence unit `Supabase`; shared_module:AppModel (`isSignedIn`, `session`, `profile`, `ownerFilter`); models `Title`, `LoadedRow`.

### shared_module: EpisodeNumbers
- **unit_id**: shared_module:EpisodeNumbers
- **Source file**: app/src/main/java/com/binge/tv/data/Library.kt (lines 73-120; `EpisodeKey` at :69-71)
- **Purpose**: "TMDB numbers some shows' episodes from the start of the series, not the season: One Piece's season 22 is episodes 1089–1155. The servers take those numbers, so 'season 22, episode 40' played an episode from 1999. The next episode and a season's first one come from the season's own list, never '+1' / '1'; a number that isn't in its season but fits its place (40th of the season) is read as that place" (:73-78). The website's `realEpisodeNumber`/`followingInSeason`, Apple TV's `EpisodeOrder`.
- **Dependent units**: shared_module:Warmup (preloads map to the real number, StreamRace.kt:346), screen:PlayerScreen (PlayerModel.kt:221 real number, :852 next episode), screen:TitleScreen (next episode and "Watched up to here", Title.kt:180, 337)
- **Android APIs / capabilities**: `Tmdb.get` (shared_module:Tmdb); coroutines `async`/`awaitAll` → `Promise.all`. All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/episodeNumbers.ts` (`{name}` = `episodeNumbers`)
- **Confidence**: high
- **Notes**:
  - `EpisodeKey { season, episode }`, ordered by season then episode (:69-71).
  - `of(tmdbId, season)` (:80-81): the episode numbers TMDB lists for `tv/{id}/season/{n}` (fixture `analysis/fixtures/tv_337372_season_1.json`); failure → `[]`.
  - `real(numbers, episode)` (:83-86): the episode itself when the list is empty, contains it, or the season is numbered normally (first number ≤ list length); else the number at place `episode` (1-based), or the episode when there's no such place.
  - `real(tmdbId, season, episode)` (:88).
  - `upTo(tmdbId, target, seasons, lastAired)` (:90-106): a normally numbered season (or none listed) → `EpisodeMarking.upTo`; else every earlier regular season's own list (fetched in parallel; its `episodeCount` as 1…N when the list is empty), then this season's numbers ≤ the target; then only keys ≤ `lastAired` or the target itself.
  - `next(tmdbId, season, episode, seasons)` (:108-119): with a list, the first number after the real current one; without, `episode + 1` while under the season's `episodeCount`; else the first later season with episodes, starting at its list's first number (1 when unknown); none → null.
  - Calls: shared_module:Tmdb, `EpisodeMarking` (Library.kt:122-153, traced separately); models `TmdbSeason`, `TmdbDetails.Season`.

### shared_module: EpisodeMarking
- **unit_id**: shared_module:EpisodeMarking
- **Source file**: app/src/main/java/com/binge/tv/data/Library.kt (lines 122-153)
- **Purpose**: The plain episode arithmetic for marking episodes by hand, for shows numbered per season: "Watched up to here", a season's aired episodes, and the episode after the furthest one marked.
- **Dependent units**: shared_module:EpisodeNumbers (`upTo` for normally numbered shows, Library.kt:96), screen:TitleScreen (`next`, Title.kt:181; `season`, Title.kt:277)
- **Android APIs / capabilities**: none (pure functions), `rewrite`.
- **Action**: rewrite into `src/lib/episodeMarking.ts` (`{name}` = `episodeMarking`)
- **Confidence**: high
- **Notes**:
  - `upTo(target, seasons, lastAired)` (:123-134): "every aired episode before this one (earlier seasons too) and this one. Specials (season 0) aren't included": for seasons 1…target's season, episodes 1…(the target's episode in its own season, else the season's `episodeCount`), skipping any key after `lastAired` other than the target.
  - `season(number, episodes, lastAired)` (:136-138): that season's episodes as keys, up to `lastAired`.
  - `next(after, seasons, lastAired)` (:140-151): after the furthest key, the next in its season while under its `episodeCount`, else episode 1 of the next regular season if it has episodes; null if none or past `lastAired`.

### shared_module: EpisodeStore
- **unit_id**: shared_module:EpisodeStore
- **Source file**: app/src/main/java/com/binge/tv/data/Library.kt (lines 154-222)
- **Purpose**: A show's episode marks in `episode_progress`: which are watched, when, marking and unmarking by hand, moving a show's Continue Watching point, and which shows are finished.
- **Dependent units**: shared_module:AppModel (`finished`, AppModel.kt:236), screen:TitleScreen (`watched`, `times`, `mark`, `unmark`, `setResume`: Title.kt:143-205)
- **Android APIs / capabilities**: `Supabase.selectAs` / `insertIgnoringDuplicates` / `delete` / `update` (persistence unit, Step 7). All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/episodeStore.ts` (`{name}` = `episodeStore`)
- **Confidence**: high
- **Notes**:
  - Row `{ season, episode, watchedAt?, mediaId? }` (wire snake_case) (:155).
  - Data: `episode_progress` GET/POST/DELETE (incl. `on_conflict` + `resolution=ignore-duplicates`) and `continue_watching` PATCH, Bearer (API.md 4b.1 rows, `data/Library.kt:160-216`).
  - `watched(title)` (:157-162): signed out → empty; `select=season,episode&media_id=eq.{dbId}&limit=5000` + owner filter; failure → empty.
  - `times(title, episodes)` (:164-175): "When each was watched (none for ones marked by hand), so an undo puts the real times back": rows of those seasons with a `watched_at`, limited to the episodes asked for.
  - `mark(title, episodes, watchedAt = {})` (:177-189): signed out → `SignedOutException`; in chunks of 500, insert `{user_id, profile_id, media_id, season, episode, watched_at}` ignoring duplicates on `user_id,media_id,season,episode,profile_id`. "Hand-marked rows have no watch time (watched elsewhere); rows that exist already are left alone, real watch times included." Then `WatchedTitles.invalidate()`.
  - `unmark(title, episodes)` (:191-198): signed out → `SignedOutException`; one delete per season with `episode=in.(…)` + owner filter; then `WatchedTitles.invalidate()`.
  - `setResume(title, season, episode, position = 0, duration = 0)` (:200-209): "Move Continue Watching for a show (or put back what it was)": the row from `AppModel.resumePoint(title)` (none → nothing); PATCH `current_season`, `current_episode`, `position_seconds` and `duration_seconds` (whole seconds), `updated_at = IsoDate.now()`; errors ignored.
  - `finished(items, lastAired)` (:210-221): series items with a last-aired episode and no saved position; read their `media_id,season,episode` rows (`limit=10000`); a show is finished when its last-aired episode is among them. Returns those items' ids.
  - Calls: persistence unit `Supabase`; shared_modules AppModel, WatchedTitles; `IsoDate` (Models.kt, traced separately); models `EpisodeKey`, `Title`, `ContinueItem`.

### shared_module: ScoreVisibility
- **unit_id**: shared_module:ScoreVisibility
- **Source file**: app/src/main/java/com/binge/tv/data/Library.kt (lines 281-286)
- **Purpose**: "Hide scores (Sports), the website's setting name" (:281): one device setting, key `sports.hideScores`, that masks game scores.
- **Dependent units**: shared_module:TeamCenter (alerts show the status line instead of the score, Teams.kt:102, 120), screen:SportsScreen (Sports.kt:233-234, 366, 425: reads `hidden`, writes `KEY`)
- **Android APIs / capabilities**: reads `Prefs` (persistence unit, Step 7). No platform capability.
- **Action**: rewrite into `src/lib/scoreVisibility.ts` (`{name}` = `scoreVisibility`)
- **Confidence**: high
- **Notes**:
  - `KEY = "sports.hideScores"`; `hidden` = Prefs bool, default false (:284-285).

### shared_module: SeasonStatus
- **unit_id**: shared_module:SeasonStatus
- **Source file**: app/src/main/java/com/binge/tv/data/SeasonStatus.kt (lines 7-46)
- **Purpose**: "Same rules as the website's src/utils/seasonStatus.js: where you are in the season ('2 episodes left in Season 3', 'Season finale next') or what's coming ('Next episode Friday', 'Season 4 starts Oct 24')" (:7-9). The note under a Continue Watching series.
- **Dependent units**: shared_module:AppModel (AppModel.kt:258, in Continue Watching's TMDB pass; shown by HomeScreen)
- **Android APIs / capabilities**: `java.util.Calendar` (start of day, local time) → `Date` with `setHours(0, 0, 0, 0)`; `SimpleDateFormat("EEEE"/"MMM d", Locale.US)` → `Intl.DateTimeFormat('en-US', { weekday: 'long' })` / `{ month: 'short', day: 'numeric' }`. `rewrite`; no KB entry covers date formatting, and Hermes' `Intl` support on Vega is unconfirmed (as for PlaybackPrefs), so check on the device; the KB's dependency mapping names `Date`/`Intl.DateTimeFormat` as the web-standard targets for Java date libraries (Date / Time).
- **Action**: rewrite into `src/lib/seasonStatus.ts` (`{name}` = `seasonStatus`)
- **Confidence**: medium (the `Intl` date formats are unconfirmed on Vega)
- **Notes**:
  - `friendlyDay(text, now)` (:15-25): parse with `IsoDate.day`; whole days between the two local midnights (rounded); past → null; 0 → "today"; 1 → "tomorrow"; under 7 → the weekday name; else "MMM d" (e.g. "Oct 24").
  - `note(details, season, episode, now)` (:27-45), first rule that fits:
    1. season or episode ≤ 0 → none.
    2. `aired` = this season's `episodeCount` (specials left out), capped at the next episode's number − 1 when the next episode is in this season; `left = aired − episode`.
    3. `left ≥ 2` → "{left} episodes left in Season {season}".
    4. `left == 1` → "Season finale next" when no next episode is known or it's in a later season, else "1 episode left so far".
    5. Next episode in this season with a friendly day → "Next episode {day}".
    6. Next episode in a later season with a friendly day → "Season {n} starts {day}" for its episode 1, else "New episode {day}".
    7. A later season with episodes whose air date has passed → "Season {n} is out".
    8. Status "Ended" or "Canceled" → "Series finale".
    9. Else none.
  - Calls: `IsoDate` (Models.kt, traced separately); model `TmdbDetails`.

### shared_module: IsoDate
- **unit_id**: shared_module:IsoDate
- **Source file**: app/src/main/java/com/binge/tv/data/Models.kt (lines 105-122)
- **Purpose**: The app's date reading and writing: Supabase timestamps in and out, and TMDB's plain dates as local days.
- **Dependent units**: shared_module:AppModel, shared_module:SharedServerStats, shared_module:EpisodeStore, shared_module:SeasonStatus, shared_module:ReleaseWindow; Models.kt (`ContinueRow.updatedMillis`, :100); screen:CalendarScreen (Me.kt:366-367); data/Markers.kt, data/Inbox.kt, data/Ops.kt, data/SubtitleSync.kt, the reminders in data/Library.kt (each added when traced); shared_module:Reminders (`now`, `day`, Library.kt:235, :249, :255); shared_module:Announcements (`now`, `parse`, Ops.kt:23, :27); shared_module:EpisodeMarkerStore (`now`, Markers.kt:84); screen:HistoryScreen (`parse` through `ContinueRow.updatedMillis`, data/Models.kt:100)
- **Android APIs / capabilities**: `SimpleDateFormat` + `TimeZone` → `Date.parse` / `Date.prototype.toISOString` / a hand-built local date, `rewrite`. The KB's dependency mapping names `Date` / `Intl.DateTimeFormat` as the targets for Java date handling (Date / Time). No platform capability.
- **Action**: rewrite into `src/lib/isoDate.ts` (`{name}` = `isoDate`)
- **Confidence**: high
- **Notes**:
  - `parse(text)` (:106-112): cut fractional seconds to 3 digits, `Z` → `+00:00`, then try `yyyy-MM-dd'T'HH:mm:ss.SSSXXX` and `yyyy-MM-dd'T'HH:mm:ssXXX`; epoch ms or null.
  - `now()` / `of(ms)` (:114-117): UTC `yyyy-MM-dd'T'HH:mm:ss.SSS'Z'` (what `toISOString()` gives).
  - `day(text)` (:119-121): the first 10 characters as `yyyy-MM-dd` at **local** midnight (the default time zone), or null. In JavaScript `new Date('2026-12-23')` is UTC midnight, the wrong day in the Americas in the evening (the website's CLAUDE.md rule on local dates); build it as `new Date(y, m − 1, d)` instead.

### shared_module: ReleaseWindow
- **unit_id**: shared_module:ReleaseWindow
- **Source file**: app/src/main/java/com/binge/tv/data/Models.kt (lines 147-154)
- **Purpose**: "Same rule as the site's releaseWindow.js: released → shown; out within 30 days → shown as Coming Soon; later → hidden" (:147-148).
- **Dependent units**: shared_module:Catalog (`isVisible`, `isComingSoon`, Catalog.kt:16, 33), shared_module:AppModel (AppModel.kt)
- **Android APIs / capabilities**: none beyond `IsoDate.day` and the clock (`Date.now()`), `rewrite`.
- **Action**: rewrite into `src/lib/releaseWindow.ts` (`{name}` = `releaseWindow`)
- **Confidence**: high
- **Notes**:
  - `daysUntil(value)` (:150): (local day of `value` − now) ÷ 86,400,000, or null when there's no date.
  - `isRecent(value, days)` (:151): out, and less than `days` ago.
  - `isVisible(value)` (:152): no date counts as 0 (shown); shown when ≤ 30 days away.
  - `isComingSoon(value)` (:153): more than 0 and at most 30 days away.
  - Calls: shared_module:IsoDate.

### shared_module: Maturity
- **unit_id**: shared_module:Maturity
- **Source file**: app/src/main/java/com/binge/tv/data/Models.kt (lines 156-189: `Maturity` and the `KidsFilter` rating set it uses)
- **Purpose**: "Maturity levels, the same as the website's (src/utils/kidsMode.js): is_kids is the master switch and settings.maturity picks the level (Kids when it's missing). Toddler and Kids get the kids-only rows; Teens browse the normal rows, filtered by rating; No restrictions sees everything" (:156-159).
- **Dependent units**: shared_module:Catalog (`allows`, Catalog.kt:28), shared_module:HomeSnapshot (one file per level), shared_module:AppModel; screen:CollectionsScreen (Collections.kt), screen:NotificationsScreen (Me.kt:198) (each named again when analyzed); screen:ProfilePicker (`label` on the profile badge, App.kt:477); shared_module:Personal (passed through to `Catalog.load`, Personal.kt:26, :31); screen:HomeScreen (`AppModel.maturity`, `isChild` for `Rows.home`, Home.kt:127, :136); screen:BrowseScreen (`AppModel.maturity`, `isKids`, Home.kt:257); shared_module:Collections (one feed per set and level, Collections.kt:75-76); screen:TitleScreen (`AppModel.maturity` for the franchise and More Like This, ui/Title.kt:140, :148); shared_module:People (`load(id, maturity)`); shared_module:Franchises (`find(title, maturity)`)
- **Android APIs / capabilities**: none (an enum and a set), `rewrite`.
- **Action**: rewrite into `src/lib/maturity.ts` (`{name}` = `maturity`)
- **Confidence**: high
- **Notes**:
  - Levels (:160-164): `TODDLER` "Toddler" {G, TV-Y}; `KIDS` "Kids" = `KidsFilter.allowed`; `TEENS` "Teens" = Kids + {PG-13, TV-14}; `ALL` (no label, no limit).
  - `KidsFilter.allowed` (:187) = {G, PG, TV-Y, TV-Y7, TV-Y7-FV, TV-G, TV-PG}; `KidsFilter.allows(rating, maturity = KIDS)` (:188).
  - `isChild` (:167): Toddler or Kids ("the kids-only rows (no Sports tab)").
  - `allows(rating)` (:170-173): `ALL` allows everything; otherwise the rating, trimmed and upper-cased, must be in the set. "Unknown ratings are left out on every restricted level."
  - `of(isKids, level)` (:176-181): not kids → `ALL`; `"toddler"` → `TODDLER`; `"teens"` → `TEENS`; else `KIDS`.

### shared_module: Scoreboard
- **unit_id**: shared_module:Scoreboard
- **Source file**: app/src/main/java/com/binge/tv/data/Sports.kt (lines 15-53: `Scoreboard` and the `League` list it is called with)
- **Purpose**: "ESPN's public scoreboard feed (same as the site's live score panel)" (:15): a league's games today with status, clock, scores and teams.
- **Dependent units**: shared_module:TeamCenter (each followed league, Teams.kt:68-69), screen:SportsScreen (Sports.kt:193)
- **Android APIs / capabilities**: `Net.text` (shared_module:Net → `fetch`); kotlinx.serialization with its own lenient decoder (`espnJson`, :47) → `JSON.parse` with optional fields. All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/scoreboard.ts` (`{name}` = `scoreboard`)
- **Confidence**: high
- **Notes**:
  - `League { id, name, path }` and `League.all` (:16-25), in order: nfl "NFL" `football/nfl`; nba "NBA" `basketball/nba`; mlb "MLB" `baseball/mlb`; nhl "NHL" `hockey/nhl`; cfb "College Football" `football/college-football`; wnba "WNBA" `basketball/wnba`; epl "Premier League" `soccer/eng.1`; ucl "Champions League" `soccer/uefa.champions`; mls "MLS" `soccer/usa.1`.
  - Data: `GET https://site.api.espn.com/apis/site/v2/sports/{path}/scoreboard`, no auth (API.md 4b.1; fixtures `analysis/fixtures/apis_site_v2_sports_football_nfl_scoreboard.json`, `…_basketball_nba_scoreboard.json`, `…_basketball_mens_college_basketball_scoreboard.json`).
  - Models (:28-45): `Board { events }`; `Event { id, shortName?, date?, status, competitions }` with `competitors` (first competition's), `away` (homeAway "away", else the first), `home` ("home", else the last), `isLive` (state "in"), `isFinal` ("post"), `sortRank` (live 0, upcoming 1, final 2); `Status { type: { state, shortDetail? }, period?, displayClock?, clock? }`; `Competitor { homeAway?, score?, winner?, team: { id?, displayName?, shortDisplayName?, abbreviation?, logo?, color? } }` with `name` = short name, else display name, else abbreviation, else "TBD".
  - `load(league)` (:49-52): no body (any failure) → `[]`; decode failure → `[]`; else events sorted by `sortRank` (stable).
  - Calls: shared_module:Net.

### shared_module: MemoryGuard
- **unit_id**: shared_module:MemoryGuard
- **Source file**: app/src/main/java/com/binge/tv/player/MemoryGuard.kt (lines 6-28)
- **Purpose**: "How much room the TV has left. A Fire Stick shares ~1.7 GB between every app and the system, and on 2026-11-22 it ran out mid-film: Amazon's own media services were killed, the TV's HDMI sound stuck until the TV itself restarted. Extras that only save a few seconds (preloading what you might play next, a backup stream while one plays fine) stand down when memory is short; the video you're watching never does" (:6-11).
- **Dependent units**: application:BingeApplication (`init`, MainActivity.kt:39), shared_module:Warmup (`park`, `prepare`), the stream race (StreamRace.kt, traced as StreamRace), screen:PlayerScreen (PlayerModel.kt:941)
- **Android APIs / capabilities**: `ActivityManager.getMemoryInfo` (`availMem`, `threshold`, `lowMemory`) → no Vega mapping in the KB (searched `MemoryInfo`/`getMemoryInfo`: only FOS scalable-UI docs name it): **manual_review** [TM candidate: a TurboModule reporting free memory]. Until one exists, `tight()` returns false, which is the source's own answer when the manager is missing (:21) and keeps the extras on. `Perf.mark` → `console.log` (timber/log → `console.*`, dependency mapping).
- **Action**: rewrite into `src/lib/memoryGuard.ts` (`{name}` = `memoryGuard`); the memory reading stays manual_review.
- **Confidence**: low (no memory source on Vega yet)
- **Notes**:
  - `tight()` (:19-27): "Under ~300 MB free (the system starts killing apps near 150 MB)": no manager → false; a failed read → false; tight = `lowMemory` or `availMem < max(300 MB, 2 × threshold)`; logs "memory tight: {n} MB free, extras skipped" when tight.
  - Calls: `Perf` (StreamRace.kt:462-468, timing logs for startup measurements; traced with StreamRace).

### shared_module: QualityPreference
- **unit_id**: shared_module:QualityPreference
- **Source file**: app/src/main/java/com/binge/tv/data/Prefs.kt (lines 66-74)
- **Purpose**: "'Best quality' (default) waits a moment after the first stream plays and keeps the sharpest; 'Fastest start' takes the first one" (:66-67). "A stick (low memory) starts fastest by default: waiting for a sharper stream costs seconds there, and the native player adapts quality anyway" (:71-72).
- **Dependent units**: the stream race (StreamRace.kt:171, 255; traced as StreamRace), screen:PlayerScreen (Player.kt:87, 328, 427, 500-502), screen:SettingsScreen (Me.kt:424)
- **Android APIs / capabilities**: reads `Prefs` (persistence unit, Step 7) and `Performance.lowMemory` (shared_module:Performance, manual_review). No platform capability.
- **Action**: rewrite into `src/lib/qualityPreference.ts` (`{name}` = `qualityPreference`)
- **Confidence**: medium (its default follows Performance's unmapped low-memory signal)
- **Notes**:
  - Values (:68): `BEST` raw "best", label "Best quality"; `FASTEST` raw "fastest", label "Fastest start".
  - `current` (:73): the value whose raw equals Prefs `quality`; else `FASTEST` when `Performance.lowMemory`, else `BEST`.

### shared_module: StreamServer
- **unit_id**: shared_module:StreamServer
- **Source file**: app/src/main/java/com/binge/tv/player/Servers.kt (lines 32-133; `PlayRequest` at :16-30 is a model, in the player's Data Models)
- **Purpose**: The streaming servers and their embed addresses, in default ranking order, plus the per-title ranking: the last server that worked for the title first, then the fastest on this TV, then by the title's language. "Android's WebView is Chromium (Media Source Extensions included), so the website's servers work here, not just the native-HLS ones tvOS is limited to" (:32-34).
- **Dependent units**: shared_module:Warmup (`all` when the plan is empty, StreamRace.kt:349-352), the server plan `ServerPlan` (:144-166), the stream race (StreamRace.kt:97, 203), screen:PlayerScreen (PlayerModel.kt:114, 228, 232); screen:Shell (debug embed test, App.kt:351); shared_module:SportsFeed (`StreamServer(url, label)` per embed, data/Sports.kt:502)
- **Android APIs / capabilities**: `android.net.Uri.parse(…).buildUpon().appendQueryParameter` → `URL` + `URLSearchParams`, `rewrite`. Each address is loaded in a WebView by the race: on Vega the `@amazon-devices/webview` WebView is Chromium with W3C MSE "identical for WebView apps … zero code changes" (`port_tv_app_to_vega_mse_mapping.md`), so the same server list applies; codec support behind `MediaSource.isTypeSupported` may differ per device (same doc), so each server is checked on the Virtual Device in Phase 4.
- **Action**: rewrite into `src/lib/streamServer.ts` (`{name}` = `streamServer`)
- **Confidence**: medium (per-server playback in Vega's WebView is untested)
- **Notes**:
  - `all`, in order (:44-85), id "Name" → movie / series address (`{id}` TMDB id, `{s}`/`{e}` season/episode), query parameters:
    - `vidrift` "VidRift": `https://embed.vidrift.net/embed/movie/{id}` / `…/embed/tv/{id}/{s}/{e}`; `brand=binge.`, `brandColor=f4f6f8`.
    - `vidy` "Vidy": `https://vidy.st/movie/{id}` / `…/tv/{id}/{s}/{e}`; `autoplay=true`, `color=F4F6F8`.
    - `cinesrc` "CineSrc": `https://cinesrc.st/embed/movie/{id}` / `…/embed/tv/{id}`; series add `s`, `e`; then `autoplay=true`, `autonext=false`, `color=#f4f6f8`; when the profile's subtitle isn't "off", `subtitles=auto` and `subtitlelang={PlaybackPrefs.languageName(subtitle)}`.
    - `vidlink` "VidLink": `https://vidlink.pro/movie/{id}?autoplay=true` / `…/tv/{id}/{s}/{e}?autoplay=true`.
    - `vidspark` "VidSpark": `https://vidspark.to/movie/{id}` / `…/tv/{id}/{s}/{e}`; `theme=F4F6F8` ("VidSpark waits for a click; the race's Play nudge presses its button", :66-68).
    - `atlantic` "Atlantic": `https://atlantic.st/embed/movie/{id}` / `…/embed/tv/{id}/{s}/{e}`.
    - `vidcore` "VidCore": `https://vidcore.org/embed/movie/{id}` / `…/embed/tv/{id}/{s}/{e}`; `autoplay=true`.
    - `embedwave` "EmbedWave": `https://embedwave.cc/embed/movie/{id}` / `…/embed/tv/{id}/{s}/{e}`; `autoplay=1`.
    - `vidsrc-ru` "VidSrc": `https://vidsrc.ru/movie/{id}` / `…/tv/{id}/{s}/{e}`; `autoplay=true`, `colour=f4f6f8`, series also `autonextepisode=false`.
  - Equality is by `id` (:36-37).
  - `anixo(title, rows)` (:91-99): "AniXo" for titles in the anime map: `AnimeMap.episode(rows, kind, s, e)`; none → `about:blank`; else `https://anixo.buzz/embed/ani/{anilistId}/{episode}/{AnimeTrack.get(title)}` with `parentHost={host of Config.siteUrl}`. Sub or dub is read when each address is built.
  - `ranked(title)` (:101-106): sort `all` by `ServerSpeed.of(id)`, else `UNTIMED_MS` (9,000) + 100 × its place in `DEFAULT_ORDER` (vidy, cinesrc, vidlink, vidrift, vidspark, atlantic, vidcore, embedwave, vidsrc-ru: "the servers whose stream the native player takes over first", :109-111); the title's last working server (Prefs `server.{title.id}`) goes first.
  - `weakFor` = { ml: [vidy] }, `strongFor` = { ml: [vidspark] } (:113-121, the website's LANGUAGE_COVERAGE, measured 2026-11-19/20). `byLanguage(list, language, lastWorking)` (:122-129): no language → unchanged; else the last working server, then strong ones, then the rest, then weak ones.
  - `rememberWorking(server, title)` (:131): Prefs `server.{title.id}` = id.
  - Calls: `ServerSpeed` (traced next), `PlaybackPrefs`, `Prefs`, `Config` (Net), `AnimeMap`, `AnimeTrack` (data/AnimeMap.kt, traced separately).

### shared_module: ServerPlan
- **unit_id**: shared_module:ServerPlan
- **Source file**: app/src/main/java/com/binge/tv/player/Servers.kt (lines 135-168)
- **Purpose**: "Community audio reports → server choice (same as the Apple TV app's ServerPlan)" (:135): the servers to race for a title, after the admin switches, the anime server, the language order and viewers' audio reports. "Never holds up a start for long: the admin switches (cached 2 min) and the audio reports each get ~0.8s, then the plan goes with what it has" (:140-141).
- **Dependent units**: shared_module:Warmup (StreamRace.kt:349), screen:PlayerScreen (PlayerModel.kt, through its race)
- **Android APIs / capabilities**: `withTimeoutOrNull(800)` → `Promise.race` with an 800 ms timer, `rewrite`; `Supabase.rpc` (persistence unit); kotlinx.serialization → `JSON.parse`. No platform capability.
- **Action**: rewrite into `src/lib/serverPlan.ts` (`{name}` = `serverPlan`)
- **Confidence**: high
- **Notes**:
  - Report `{ provider, worksCount?, brokenCount?, audioLang?, audioCount? }` (:137-138). Data: `POST rpc/stream_report_summary` `{ p_media_type, p_media_id }`.
  - `servers(title, originalLanguage)` (:142-167), in order:
    1. Disabled = `ServerSwitches.disabledServers()` within 800 ms, else `ServerSwitches.lastKnown`.
    2. `StreamServer.ranked(title)` without disabled ones.
    3. If the anime map has the title (`AnimeMap.rows`) and `anixo` isn't disabled: AniXo first, or second when another server is the title's last working one.
    4. Debug: `DebugLaunch.server` keeps only that server.
    5. Original language = the argument, else `OriginalLanguage.of(title)` within 800 ms; `StreamServer.byLanguage(list, original, last working)`.
    6. Wanted audio = the original language when the profile's audio is "original", else the profile's audio; none → return the list.
    7. Audio reports within 800 ms (failure → none): servers reported in the wanted language first, then servers with no report (dropping those reported in another language); when none match, drop servers reported in another language; if that leaves nothing, the ranked list without disabled ones.
  - Calls: shared_modules ServerSwitches, StreamServer, PlaybackPrefs, DebugLaunch; persistence units Supabase, Prefs; `AnimeMap` (data/AnimeMap.kt) and `OriginalLanguage` (data/Extras.kt:33-40), traced separately.

### shared_module: ServerSpeed
- **unit_id**: shared_module:ServerSpeed
- **Source file**: app/src/main/java/com/binge/tv/player/Servers.kt (lines 170-188)
- **Purpose**: "How long each server takes to start playing on this TV (a running average, in Prefs), measured from its page starting to load. On a Fire TV stick the difference is large: a server whose stream the native player can take (Vidy) starts in ~5s; one that only plays in its page (VidRift) in ~15s" (:170-173).
- **Dependent units**: shared_module:StreamServer (`ranked`, :102), shared_module:SharedServerStats (`seed`, `of`; Viewing.kt:51, 59), the stream race (`record`, `failed`; StreamRace.kt:264-265)
- **Android APIs / capabilities**: reads and writes `Prefs` (persistence unit, Step 7). No platform capability.
- **Action**: rewrite into `src/lib/serverSpeed.ts` (`{name}` = `serverSpeed`)
- **Confidence**: high
- **Notes**:
  - `of(id)` (:175): Prefs int `speed.{id}` in ms, or null when unset (stored −1 default) or ≤ 0.
  - `record(id, ms)` (:177-181): new value = `ms` the first time, else `(2 × old + ms) ÷ 3` (integer); then `SharedServerStats.report(id)`.
  - `seed(id, ms)` (:183-184): "A starting point from other Fire TVs, for a server this one hasn't timed": only when unset and `ms > 0`.
  - `failed(id)` (:186-187): "Gave up without playing: counts as very slow": `record(id, 40_000)`.
  - The Vega app's WebView and player differ from a Fire TV's, so these timings are its own; the source ranks by them unchanged.

### shared_module: StreamRace
- **unit_id**: shared_module:StreamRace
- **Source file**: app/src/main/java/com/binge/tv/player/StreamRace.kt (lines 18-287)
- **Purpose**: "Startup time varies wildly by server and title, so instead of trying servers one at a time, load several at once (muted) and keep the first whose video actually plays. The rest are torn down immediately. A race can run 'warm' in the background (title page open, a Continue Watching card focused, the next episode): the winner holds on its first frame, buffered, so pressing Play is instant" (:18-24).
- **Dependent units**: shared_module:Warmup (`park`, StreamRace.kt:314; a WARM race with `expectedDuration`, :352-353), screen:PlayerScreen (PlayerModel.kt:238 LIVE race, :250 `expectedDuration`, :271 `goLive`, :340 and :744 `userPaused`, :626 and :943-944 WARM races for one server, :755 `trimMemory`, :940 `rejected`), screen:MultiviewScreen (ui/Multiview.kt:126, `keepMuted = true`; :276 `winner.web`), shared_module:PlayerLifecycle (`trimMemory` via PlayerModel, MainActivity.kt:154)
- **Android APIs / capabilities**:
  - `android.webkit.WebView` pages, one per server (made by `HybridEngine`, traced separately) → `<WebView>` from `@amazon-devices/webview` (`react_native_for_vega_webview.md`; `react-native-webview` is not available on Vega, `port_tv_app_to_vega_native_dependency_mapping.md`). Already an `add_dependency` under shared_module:Warmup.
  - `FrameLayout` container with a black background holding each engine's view at full size (:37, :103) → an RN `View` (`backgroundColor: '#000'`) rendering each candidate's engine at absolute fill, `rewrite`. The race becomes a class that holds the state plus a small component that renders `candidates`.
  - `Handler(Looper.getMainLooper())` with `postDelayed(::loop, 300)` and `removeCallbacksAndMessages(null)` (:57, :109-113, :139) → a `setTimeout` chain of 300 ms cleared with `clearTimeout`, `rewrite`.
  - `System.currentTimeMillis()` → `Date.now()`; `ArrayDeque` → an array with `shift()`; `HashMap` → `Map`, `rewrite`.
- **Action**: rewrite into `src/lib/streamRace.ts` (`{name}` = `streamRace`)
- **Confidence**: medium
- **Notes**:
  - Constructor (:25-32): `context`, `request: PlayRequest`, `servers: List<StreamServer>`, `mode: Mode` (`WARM` or `LIVE`, :33), `keepMuted = false` ("Multiview tiles decide their own sound; the winner stays muted", :30). `Candidate(server, web: Engine, url, startedAt = now)` (:35).
  - Public state (:38-55): `mode`, `candidates`, `winner`, `failed`, `startedAt`, `onChange`, `expectedDuration` ("The real runtime (TMDB): a stream whose length is clearly different is the wrong video", :48), `rejected` (server ids), `userPaused` ("so a sharper stream never 'un-pauses' them", :54), `key` = `request.key` (:66). Private: `running`, `seekedToStart`, `upgradeUntil`, `heights`, `times`, `playingHeights`, `firstPlayAt`, `rejectedLengths`, `waiting`, `tmdbId`, `lastStartAt`.
  - Staggered start (:68-71): "A Fire TV's CPU makes every page slower when several load at once (6 pages: 20s to play; one alone: ~9s), so the best-ranked server starts alone and the next joins only when nothing plays within STAGGER_MS, up to MAX_VOD / MAX_LIVE pages at once."
  - `init` (:77-86): id = `request.title.tmdbId`, or 0 for live; none → `failed`. Else queue the first `MAX_LIVE`/`MAX_VOD` servers, `startNext()`, `failed` if nothing started; then start the loop.
  - `startNext()` (:88-107): for a video (not live) with `MAX_PAGES_AT_ONCE` candidates already, the oldest one that isn't handing its stream to the native player (`HybridEngine.isStartingNative`) is destroyed, dropped and counted `ServerSpeed.failed` ("At most two pages at once: a third makes all of them crawl on a stick"). Then `url = server.build(tmdbId, kind, season ?: 1, episode ?: 1)`, `HybridEngine(context, url, isLive, NativePlayback.enabled)`, `setShown(false)`, added to the container, `lastStartAt = now`.
  - `park()` (:115-128): "Left the player: keep only what's on screen, silent and held where it is (live keeps running at the edge)": mode WARM, no seek to start, no upgrade, clear the queue, destroy every candidate but the winner, Mute, and Pause unless live.
  - `goLive()` (:130-134): mode LIVE; the winner is shown, Unmute unless `keepMuted`, Play; `onChange`.
  - `stop()` (:136-143): stop the loop, clear the queue, destroy every candidate, no winner.
  - `trimMemory()` (:145-146): "Low on memory: stop shopping for a sharper live stream" (ends the upgrade window now).
  - `tick()` (:148-208), every 300 ms:
    - Winner + upgrade window → `upgradeTick`.
    - Winner in WARM mode: Mute, Pause unless live, and once (not live) SeekTo the saved `startAt` when over 5 s, else 0; then `poll()`.
    - No winner: `shopping` = not live, `QualityPreference.current == BEST` and more than one candidate (:171). For each candidate: `poll()` (skip when null); paused → Play ("a loaded one directly, an empty one through its player's own Play button (the bridge presses it)", :175-176); a length that `ExpectedRuntime.isWrong(d, expected, isEstimate(request))` → when `ExpectedRuntime.agree(d, rejectedLengths)` drop `expectedDuration` ("Two servers with the same 'wrong' length: TMDB is off, not them"), else remember the length and `reject`; not playing → next. Playing: not shopping, or the native player → `crown` ("Native: the player adapts its quality by itself"). Shopping: note its height; at height ≥ 1000 or 1.5 s after the first play, crown the tallest playing ("Already HD: nothing sharper is worth the wait on a TV this size").
    - Bring in the next server after `STAGGER_MS` (live `LIVE_STAGGER_MS`) since the last start, unless something has played or a candidate is handing over to the native player ("that start is seconds away", :197-200).
    - After `GIVE_UP_MS` (live `LIVE_GIVE_UP_MS`) with no winner: live → `SportsMemory.record(name, worked = false)` for each; video → `ServerSpeed.failed` for each; `failed`, `stop()`, `onChange`.
  - `upgradeTick(w, until)` (:210-240), live only: past `until` or no others → destroy the others and end the window. Else poll the winner (note height and time; paused, not ended, not `userPaused`, not in the live cushion → Play), nudge others that are paused with `ready >= 2`, and promote another that plays at ≥ 1.3× the winner's height: seek it to the winner's time (videos only), hide and destroy the old winner, show the new one, Unmute unless `keepMuted`, `onChange`.
  - `reject(candidate)` (:242-248): add to `rejected`, destroy, drop; with none left, start the next or fail (`stop`, `onChange`).
  - `crown(candidate)` (:250-274): live + LIVE mode + not `keepMuted` + more than one candidate + BEST + not a native winner already ≥ 1000 high ("each one is a hardware decoder") → a 6000 ms upgrade window; else destroy the others and clear the queue. LIVE mode → show it. Video → `StreamServer.rememberWorking(server, title)` and `ServerSpeed.record(id, now − startedAt)`; live → `SportsMemory.record(name, worked = true)`. LIVE mode → SeekTo `startAt` when over 5 s (videos), Unmute unless `keepMuted`. `onChange`.
  - Constants (:276-286): `GIVE_UP_MS` 45000, `LIVE_GIVE_UP_MS` 20000 ("a stream page that hasn't played in 20s rarely will"), `MAX_LIVE` 3, `MAX_VOD` 3, `STAGGER_MS` 5000 ("How long one server gets alone before the next one joins"), `MAX_PAGES_AT_ONCE` 2, `LIVE_STAGGER_MS` 4000.
  - **Vega WebView props every race page needs** (from the KB, not the source): `mediaPlaybackRequiresUserAction={false}`, since it "defaults to `true`, meaning audio (and video) requires a user gesture before playback starts" (`port_tv_app_to_vega_web_audio_mapping.md`), and without it "`video.play()` from `injectJavaScript` is silently blocked" (`port_tv_app_to_vega_platform_integrations_mapping.md` §10); the race's Play nudges are exactly that. Also the doc's recommended `javaScriptEnabled`, `domStorageEnabled`, `mixedContentMode="compatibility"`, `thirdPartyCookiesEnabled` (§2). Memoize each page's `source` and keep each WebView mounted while it is a candidate, hiding it with style rather than unmounting it (§9).
  - **`manual_review`: several pages at once.** The KB lists "Multiple `<WebView>` instances | Each is separate Chromium process | Use one WebView, navigate within it" as an anti-pattern (§9). The race keeps up to `MAX_PAGES_AT_ONCE` (2) video pages, and up to `MAX_LIVE` (3) live pages plus Multiview's tiles, open at once by design. Measure the cost on the Virtual Device in Phase 4 and keep the source's limits unless the device can't hold them.
  - **`manual_review`: hidden pages decoding.** `setShown(false)` hides a page that must still decode ("players won't decode otherwise", Warmup :289-291). Whether a hidden Vega WebView keeps decoding is the open item already raised under shared_module:Warmup.
  - Vega releases the hardware video decoder when the app goes to the background (§6), so `stop`/`park` on leaving matters (PlayerLifecycle).
  - Calls these app-owned classes, traced separately: `HybridEngine` (player/HybridEngine.kt), the `Engine` interface with `MediaCommand` and the polled state, `ExpectedRuntime`, `SportsMemory`, `Perf`, `NativePlayback` (all StreamRace.kt), `ServerSpeed`, `StreamServer`, `QualityPreference`; model `PlayRequest` (Servers.kt:16-30) goes in the consuming units' Data Models.

### shared_module: ExpectedRuntime
- **unit_id**: shared_module:ExpectedRuntime
- **Source file**: app/src/main/java/com/binge/tv/player/StreamRace.kt (lines 392-437)
- **Purpose**: "How long a movie or episode really is (TMDB), so a server that plays something else under the same id can be caught (Vidy served a 98-minute video for the 156-minute Demon Slayer: Infinity Castle)" (:392-394).
- **Dependent units**: shared_module:StreamRace (`isWrong`, `isEstimate`, `agree`; :179, 181), shared_module:Warmup (`seconds`, :353), screen:PlayerScreen (`seconds`, PlayerModel.kt:247; `isWrong`/`isEstimate` on the playing video, :768)
- **Android APIs / capabilities**: `Tmdb.get` (shared_module:Tmdb); `runCatching { … }.getOrNull()` → `try`/`catch` returning `null`; the season-lookup failure is logged with `android.util.Log.d` only in debug builds (:411) → `if (__DEV__) console.debug(…)`; `HashMap`/`HashSet` → `Map`/`Set`; `suspend fun` → `async`, all `rewrite`. No platform capability.
- **Action**: rewrite into `src/lib/expectedRuntime.ts` (`{name}` = `expectedRuntime`)
- **Confidence**: high
- **Notes**:
  - State: `cache` (request key → seconds) and `estimates` ("Requests whose runtime is a guess (the season's typical episode)", :397-398); `isEstimate(request)` = the key is in `estimates` (:399). Both last for the app's run.
  - `seconds(request)` (:401-422): live or no TMDB id → null; a cached value is returned. For a series with season and episode, fetch `tv/{id}/season/{season}` and take, in order:
    1. that episode's runtime when > 0;
    2. else the median of the season's positive runtimes (sorted, element `size / 2`), else the show's first positive `episode_run_time` from `tv/{id}`; either of these marks the key as an estimate (:413-415). "TMDB often has no runtime for one episode (common for anime): use the season's typical episode, then the show's, so a server playing a different show (Vidy served a 47-min video for a 21-min Fighting Spirit episode) is still caught" (:406-409);
    3. else the show's lookup once more, not marked (:416).

    A movie uses `movie/{id}`'s `runtime`. No minutes or ≤ 0 → null; else `minutes × 60`, cached.
  - `isWrong(duration, expected, estimated = false)` (:424-432): `false` when `duration ≤ 60` or `expected ≤ 0`. A guess only catches "a video of another size": `duration < expected × 0.5` or `> expected × 1.8` ("a 70-min finale among 45-min episodes isn't 'wrong'"). Otherwise wrong when `|duration − expected| > max(240, expected × 0.2)`. The comment names the website's `runtimeCheck.js` (2026-11-19) as the same rule.
  - `agree(duration, others)` (:434-436): "Another server already played this same length (within 3%, or a minute): both are right and TMDB lists another cut": any other within `max(60, duration × 0.03)`.
  - Calls: shared_module:Tmdb; models `PlayRequest`, `TmdbSeason`, `TmdbDetails`, `MediaKind` (consuming units' Data Models).

### shared_module: SportsMemory
- **unit_id**: shared_module:SportsMemory
- **Source file**: app/src/main/java/com/binge/tv/player/StreamRace.kt (lines 439-460)
- **Purpose**: "Which sports feeds play on this TV (the website's sportsServerMemory idea): a feed family that worked here goes first next time, one that keeps failing goes last. Families: 'PPV', 'StreamFree'" (:439-441).
- **Dependent units**: shared_module:StreamRace (`record` when a live race gives up or crowns, :202, 267), shared_module:SportsFeed (`rank` in `resolve`, data/Sports.kt:502)
- **Android APIs / capabilities**: reads and writes `Prefs` ints (persistence unit, Step 7). No platform capability.
- **Action**: rewrite into `src/lib/sportsMemory.ts` (`{name}` = `sportsMemory`)
- **Confidence**: high
- **Notes**:
  - `family(label)` (:443-447): a label starting "PPV" → "PPV"; starting "StreamFree" → "StreamFree"; else the label up to " ·" (the whole label when there is none).
  - `record(label, worked)` (:449-453): Prefs int `sportsFeed.{family}` (default 0) + 3 when it worked, − 1 when it didn't, kept within −9…30.
  - `score(label)` (:455): that Prefs int.
  - `rank(items, label)` (:457-459): "Stable: feeds with equal scores keep the interleaved order": sort by score, highest first, then by original position.

### shared_module: Perf
- **unit_id**: shared_module:Perf
- **Source file**: app/src/main/java/com/binge/tv/player/StreamRace.kt (lines 462-468)
- **Purpose**: "Timing marks for startup measurements (logcat tag 'binge-perf'): each line says how long since the last Perf.start()" (:462-463).
- **Dependent units**: shared_module:StreamRace (:94, 104, 185, 252), shared_module:MemoryGuard (player/MemoryGuard.kt:25), screen:PlayerScreen (`start` PlayerModel.kt:179; `mark` :182, 223, 230, 788), the player engines HybridEngine (player/HybridEngine.kt:66, 69, 98, 100, 124, 131) and NativeEngine (player/NativeEngine.kt:88-147, 208, 221), traced separately
- **Android APIs / capabilities**: `android.util.Log.i("binge-perf", …)` → `console.info('binge-perf', …)`; `System.currentTimeMillis()` → `Date.now()`, `rewrite`. No platform capability.
- **Action**: rewrite into `src/lib/perf.ts` (`{name}` = `perf`)
- **Confidence**: high
- **Notes**:
  - `t0` starts at load (:465). `start(what)` (:466) resets it and logs `0ms start {what}`; `mark(what)` (:467) logs `{ms since t0}ms {what}`.
  - Unlike `ExpectedRuntime`'s debug log, these lines are not limited to debug builds in the source.

### shared_module: NativePlayback
- **unit_id**: shared_module:NativePlayback
- **Source file**: app/src/main/java/com/binge/tv/player/StreamRace.kt (lines 470-474)
- **Purpose**: "Settings › Playback › 'Native player' (on by default): streams found in a server's page play in Android's own player instead of the page" (:470-471).
- **Dependent units**: shared_module:StreamRace (each page's `HybridEngine` gets `NativePlayback.enabled`, :101), screen:SettingsScreen (the "Native player" switch, ui/Me.kt:438, which writes Prefs `nativePlayer`)
- **Android APIs / capabilities**: reads `Prefs` (persistence unit, Step 7). No platform capability. The player it switches on is `NativeEngine` (ExoPlayer, traced separately; `androidx.media3:media3-exoplayer` → `@amazon-devices/react-native-w3cmedia`, already listed under shared_module:Warmup).
- **Action**: rewrite into `src/lib/nativePlayback.ts` (`{name}` = `nativePlayback`)
- **Confidence**: high
- **Notes**:
  - `enabled` (:473): Prefs boolean `nativePlayer`, default `true`.

### shared_module: Engine
- **unit_id**: shared_module:Engine
- **Source file**: app/src/main/java/com/binge/tv/player/WebEngine.kt (lines 32-113)
- **Purpose**: "What the player, races and Multiview drive: a server's page (WebEngine), the native player (NativeEngine), or a page handing over to the native player once it finds the stream (HybridEngine)" (:94-96). The interface plus the types every engine reports and takes: `MediaState`, `MediaTrack`, `MediaCommand`, `StreamSource`, folded in here.
- **Dependent units**: shared_module:StreamRace, screen:PlayerScreen (player/PlayerModel.kt, player/NowPlaying.kt), screen:MultiviewScreen (ui/Multiview.kt); implemented by `WebEngine`, `NativeEngine` and `HybridEngine` (traced separately)
- **Android APIs / capabilities**:
  - `val view: View` (:98) → each engine renders an RN element; the race and the player place it.
  - Default `setShown(shown)` sets `view.alpha` to 1 or 0 (:105-108) → style `opacity: 1 | 0`, which keeps the element mounted, as the KB asks for WebViews (`port_tv_app_to_vega_platform_integrations_mapping.md` §9: hide with style, never unmount). The source's comment that "a native player's video is its own layer behind the app that ignores alpha … so it shrinks to a pixel instead" is NativeEngine's override, checked when NativeEngine is traced.
  - `MediaCommand.js` strings (:70-92) are what the page bridge script receives; on Vega a WebView engine sends them with `injectJavaScript("…; true;")` (KB §1), traced with WebEngine.
  - Kotlin `data class`/`sealed class` → TypeScript types and a discriminated union (or plain command strings), `rewrite`.
- **Action**: rewrite into `src/lib/engine.ts` (`{name}` = `engine`)
- **Confidence**: high
- **Notes**:
  - `Engine` (:97-109): `view`, `muted`, `onProcessGone` (a callback the engine calls when its page's process dies), `poll(): MediaState?` ("The latest report from the main video (null when it went quiet)"), `send(command)`, `destroy()`, `setShown(shown)`.
  - `MediaState` (:34-68), with defaults: `t` 0, `d` 0 ("0 for live streams"), `paused` true, `ended` false, `ready` 0, `video` false, `height` 0, `frames`/`dropped` −1 ("the browser doesn't say"), `cushion` false ("The bridge is holding the video while it refills its buffer (live cushion)"), `audio`/`text` track lists, `cue` "", `rendering` false ("The native player has drawn its first picture and is playing: counts as started even before the clock passes the 0.4s a page needs to prove it"), and for the native player only `native`, `ahead`, `bitrate`, `bandwidth` (bits/s), `stalls`, `held` ("the bitrate the native player is holding under (0: none)"), `audioFormat`, `fps`. `isPlaying` = `!paused && (t > 0.4 || rendering)` (:66-67).
  - `MediaTrack` (:32): `index`, `label`, `language`, `on`, `cues` (default 0).
  - `MediaCommand` (:70-92), each with its bridge string: `play`, `pause`, `toggle`, `mute`, `unmute`, `stop`, `fill`, `unfill`, `trim`, `edge` ("Live: back to the live edge (after a pause or a stall) and play"), `cushion:start` and `cushion:on` ("Live: wait for a few seconds of buffer before playing (now, and whenever it runs dry)"), `seekBy:{s}`, `seekTo:{s}`, `audio:{i}`, `text:{i}`, `cue:{size}:{background}`, `cueshift:{s}` ("Server subtitles shifted by the viewer (seconds, + = later)").
  - `StreamSource(url, headers, dash)` (:111-113): "A stream found in a server's page: its manifest and the headers the page sent for it (most servers' CDNs refuse requests without their Referer/Origin)."

### shared_module: HybridEngine
- **unit_id**: shared_module:HybridEngine
- **Source file**: app/src/main/java/com/binge/tv/player/HybridEngine.kt (lines 1-166)
- **Purpose**: "One server: its page loads (that's how the stream is found), and as soon as the page asks for the stream's manifest, Android's own player plays it (NativeEngine) and the page is silenced, stops downloading video, and is closed once the native player is really playing. Servers whose page builds the stream itself (VidRift, VidSrc) never hand one over and play in the page as before; so does anything the native player can't play" (:9-14).
- **Dependent units**: shared_module:StreamRace (the engine of every race page, StreamRace.kt:101; `isStartingNative` :93, 199; `isNative` :187, 254), screen:PlayerScreen (PlayerModel.kt, traced with it); shared_module:MultiviewTile (`isNative` in a debug log, Multiview.kt:182)
- **Android APIs / capabilities**:
  - Implements shared_module:Engine. A black `FrameLayout` holding the page's view and, once a stream is found, the native player's view on top, both at full size (:21, :59, :72, :102) → an RN `View` (`backgroundColor: '#000'`) with both engines as absolute-fill children, `rewrite`. `frame.alpha` → `opacity` (:53).
  - The page is a `WebEngine` (`@amazon-devices/webview`) and the native player a `NativeEngine` (`androidx.media3` ExoPlayer → `@amazon-devices/react-native-w3cmedia`, as listed under shared_module:Warmup), both traced separately. How the page reports the stream it asks for (`onStream`) is WebEngine's; it decides whether the hand-over can happen on Vega.
  - `SystemClock.uptimeMillis()` (:71, :123) → a monotonic clock (`performance.now()`), `rewrite`.
- **Action**: rewrite into `src/lib/hybridEngine.ts` (`{name}` = `hybridEngine`)
- **Confidence**: medium (rests on WebEngine's stream detection and NativeEngine's player on Vega)
- **Notes**:
  - Constructor (:15-20): `context`, `url`, `live`, `nativeAllowed` (the race passes `NativePlayback.enabled`). `init` (:57-62): add the page (a `WebEngine` for `WebEngine.hostOf(url)`), hook `onStream` → `startNative` only when `nativeAllowed`, then `load(url)`.
  - State (:23-46): `page`, `native`, `nativeStartedAt`, `source` ("For rebuilding the native player once the page is gone"), `lastT`, `rebuilds`, `isNative` ("Native is the one on screen (the page is gone)"), `isStartingNative` = a native player exists and isn't on screen yet ("The stream was found and the native player is starting"), `wantPlay` (true), `wantMuted` (true), `destroyed`, `shown`, `nativeGaveUp` ("The native player failed on this page once: it plays in the page from now on"), `pagePlaying` ("a later stream it asks for, an ad's or a quality switch's, doesn't swap players under the viewer"). `onProcessGone` is passed on to the page (:38-39); `muted` = `wantMuted`.
  - `setShown(shown)` (:48-55): the frame's opacity follows; the native player shows only when `shown && isNative`. "A native player only shows once it's really playing … shown while starting, its empty black picture covered the video for up to NATIVE_START_MS (a 'black box' mid-episode, 2026-11-23)."
  - `startNative(source)` (:64-78): skipped when destroyed, already native, given up, or the page's own video is already playing. Keep `source`; make a `NativeEngine(context, source, live)` whose failure calls `fallBack`; note the start time; add it hidden; Unmute/Pause it to match `wantMuted`/`wantPlay`. "The page goes quiet and stops fetching video while the native player starts": the page gets Mute, Pause and `blockMedia = true`.
  - `fallBack()` (:80-113): release the failed native player first (clear `onFailed`, then `destroy`, which releases the player before its view leaves the frame: removing the view off a live player crashed a Fire TV, 2026-11-13 to 15). With the page gone, "a fresh native player on the same stream from the same second (a decoder can fail once, e.g. when its surface moves)": at most 2 rebuilds, shown as before, SeekTo `lastT` when > 1 (not live), Unmute/Pause to match. With the page still there: `nativeGaveUp`, `blockMedia = false`, Unmute and Play as wanted.
  - `poll()` (:115-138): destroyed → null. No native player → the page's state, noting `pagePlaying` once it plays on screen past 2 s. Else the native state (remember `t` in `lastT`). While not yet native: no state, or not playing with `ready < 3` after `NATIVE_START_MS` → "Too slow to start: the page (already loaded) is the better bet": `fallBack` and return the page's state. Playing, or ready ≥ 3 while a pause is wanted → `isNative`, show it as `shown`, and destroy the page.
  - `send(command)` (:140-151): Play/Pause/Stop/Toggle/Mute/Unmute update `wantPlay`/`wantMuted`; the command goes to the native player when there is one, else to the page.
  - `destroy()` (:153-160): once; destroys the native player, then the page.
  - `NATIVE_START_MS` = 12000 ("A native start slower than this falls back to the page", :163-164).
  - Calls: `WebEngine` (`hostOf`, `onStream`, `blockMedia`, `load`, `poll`, `send`, `destroy`), `NativeEngine` (`onFailed`, `setShown`, `poll`, `send`, `destroy`), shared_module:Perf; types from shared_module:Engine.

### shared_module: AdBlock
- **unit_id**: shared_module:AdBlock
- **Source file**: app/src/main/java/com/binge/tv/player/WebEngine.kt (lines 115-133)
- **Purpose**: "Hosts the server pages load that only show ads, pop-unders or tracking: never fetched (less to download and run on a stick's CPU, faster start). Seen on the servers' pages on a Fire TV, 2026-11-06" (:115-117).
- **Dependent units**: shared_module:WebEngine (its request filter, WebEngine.kt:208)
- **Android APIs / capabilities**: `android.net.Uri` host and path (:127-131) → `URL`, `rewrite`. The list itself is plain data. Where it is applied, `WebViewClient.shouldInterceptRequest` (returning an empty response for every request to these hosts, sub-resources included), has no Vega equivalent: "`shouldInterceptRequest(view, req)` | No direct equivalent | Gap. Use `onShouldStartLoadWithRequest` or `source.headers`", and `onShouldStartLoadWithRequest` "fires for all navigations including iframes" (`port_tv_app_to_vega_platform_integrations_mapping.md` §3). So on Vega the list can refuse frame and page navigations to these hosts, but not their scripts, images or XHR.
- **Action**: rewrite into `src/lib/adBlock.ts` (`{name}` = `adBlock`); `manual_review` for blocking sub-resource requests
- **Confidence**: medium
- **Notes**:
  - `hosts` (:119-126), 37 entries: doubleclick.net, googlesyndication.com, googleadservices.com, google-analytics.com, googletagmanager.com, adservice.google.com, cloudflareinsights.com, clarity.ms, yandex.ru, yandex.com, mc.yandex.ru, adsco.re, adexchangerapid.com, rapidadexchange.com, usrpubtrk.com, usrpubtrck.com, intellipopup.com, plumingsaeume.com, gurlleviter.cyou, alchemmauls.com, hexa.su, popads.net, popcash.net, propellerads.com, adsterra.com, exoclick.com, juicyads.com, histats.com, onclickads.net, a-ads.com, hotjar.com, facebook.net, scorecardresearch.com, quantserve.com, amazon-adsystem.com, taboola.com, outbrain.com.
  - `blocks(url)` (:127-132): no host → false; the host equals one of them or ends with `.{it}` → true; also `www.gstatic.com` paths starting `/cv/` ("The Chromecast sender framework: no casting from a TV").
  - `manual_review`: without a request filter, these hosts' scripts, images and XHR load on Vega. Measure on the Virtual Device in Phase 4 whether that costs start time.

### shared_module: WebEngine
- **unit_id**: shared_module:WebEngine
- **Source file**: app/src/main/java/com/binge/tv/player/WebEngine.kt (lines 135-341; the types at :32-113 are shared_module:Engine, `AdBlock` at :115-133 is shared_module:AdBlock, `View.inert()` at :343-344 is noted under shared_module:Warmup)
- **Purpose**: "The server's own player page in an Android WebView, loaded top-level, with the bridge in every frame. Pop-ups never open and the page can't navigate away from the server's site (ad redirects), the same rules as the Apple TV app. Never takes focus: the remote belongs to the app" (:135-138).
- **Dependent units**: shared_module:HybridEngine (every race page, HybridEngine.kt:23; `hostOf` :66), shared_module:Warmup (`live` count, StreamRace.kt:334), screen:PlayerScreen (`live` count, PlayerModel.kt:941)
- **Android APIs / capabilities** (each from `port_tv_app_to_vega_platform_integrations_mapping.md` unless named):
  - `android.webkit.WebView` → `<WebView>` from `@amazon-devices/webview` (`add_dependency`, already listed under shared_module:Warmup), with `style={{flex: 1, backgroundColor: '#000'}}` for `setBackgroundColor(BLACK)` (§2).
  - Settings (:166-177) → props (§2): `javaScriptEnabled` → `javaScriptEnabled={true}`; `domStorageEnabled` → `domStorageEnabled={true}` ("Default `false` on Vega"); `mediaPlaybackRequiresUserGesture = false` → `mediaPlaybackRequiresUserAction={false}`; `MIXED_CONTENT_COMPATIBILITY_MODE` → `mixedContentMode="compatibility"`; `CookieManager.setAcceptThirdPartyCookies(view, true)` (:182) → `thirdPartyCookiesEnabled={true}`.
  - `userAgentString` with "; wv" and "Version/x.y " removed ("Present as plain Chrome: some players refuse pages they think are in an app", :175-176) → the `userAgent` prop (`port_tv_app_to_vega_user_agent_string_mapping.md`). That doc says Vega's default UA format "is not yet documented", so the edit can't be copied: `manual_review`, read the default UA on the Virtual Device and check the servers accept it.
  - `setRequestedWithHeaderOriginAllowList(…, emptySet())` ("don't announce the app's package name on every request (X-Requested-With)", :178-181) → no Vega setting in the KB; `manual_review`, check on the device whether Vega's WebView sends that header.
  - `addJavascriptInterface(BridgeReceiver(), "BingeBridge")` with `post(payload)` (:183, :244-250) → the `onMessage` prop, one `useCallback` handler; the bridge script calls `window.ReactNativeWebView.postMessage(…)` instead of `BingeBridge.post(…)` (§1). Messages "can arrive before `onLoad`" (§1 gotchas), which `receive` already tolerates.
  - `WebViewCompat.addDocumentStartJavaScript(view, Bridge.SCRIPT, setOf("*"))` (:184-186) → `injectedJavaScriptBeforeContentLoaded={Bridge.SCRIPT + '; true;'}` ("Once per page load (incl. navigations)", §1). **`manual_review`**: the source injects into *every frame* (`setOf("*")`), and the servers' videos are often in frames; the KB doesn't say whether Vega injects into sub-frames or exposes `window.ReactNativeWebView` there. Verify on the Virtual Device in Phase 4; it decides whether any server reports playback.
  - `evaluateJavascript("window.__bingeRun && window.__bingeRun('$js')", null)` (:315-318) → `webRef.current.injectJavaScript("window.__bingeRun && window.__bingeRun('…'); true;")` (§1).
  - `onPageFinished` fallback injection for WebViews without document-start scripts (:220-223) → not needed when `injectedJavaScriptBeforeContentLoaded` is used.
  - `shouldOverrideUrlLoading` keeping the main frame on the server's own site (:188-197) → `onShouldStartLoadWithRequest`, "Return `true` to allow" (§3), which "fires for all navigations including iframes" (§3 gotchas); the source only checks main-frame loads (`isForMainFrame`), so the handler must tell them apart. The KB doesn't give that event's fields: `partial`, check on the device.
  - `shouldInterceptRequest` (:199-218) → "No direct equivalent | Gap" (§3). It does three things, all `manual_review` on Vega: blocking the ad hosts (shared_module:AdBlock); answering video segment requests with an empty 204 once the native player has the stream (`blockMedia`, `SEGMENT`); and finding the stream manifest (`MANIFEST`) with the page's Referer, Origin, User-Agent and cookies for `onStream`. Without `onStream`, HybridEngine never hands over and the video plays in the page, the source's own path for servers that never hand one over (HybridEngine.kt:12-14).
  - `onRenderProcessGone` (:225-233) → no such event in the KB's list (§3); `manual_review`. A page that stops reporting is already dropped by `poll()` after 3 s, which the player treats as gone quiet.
  - `WebChromeClient`: `onCreateWindow` → false (pop-ups refused, with `javaScriptCanOpenWindowsAutomatically = false` and `setSupportMultipleWindows(true)` "so window.open reaches onCreateWindow (refused there)"), `onJsAlert`/`onJsConfirm` cancelled, `getDefaultVideoPoster` a 1×1 bitmap ("A black poster instead of Android's grey play glyph", :235-241) → none of these is in the KB's prop or event lists; `manual_review` for each, check on the device.
  - `loadWithOverviewMode`, `useWideViewPort`, scroll bars off (:164-173) → not in the KB's prop list; `manual_review`, check the server pages' layout on the device.
  - Focus off (`isFocusable`, `FOCUS_BLOCK_DESCENDANTS`, :161-163; "Never takes focus: the remote belongs to the app") → "D-Pad spatial navigation is enabled by default in Vega WebView" (§3 gotchas); `manual_review`, keep the page from taking D-pad focus.
  - `loadUrl(url, mapOf("Referer" to "${Config.siteUrl}/"))` (:290-294) → `source={{uri: url, headers: {Referer: …}}}`, memoized (§2, §9).
  - `destroy` (:320-328): remove the view, `stopLoading`, load `about:blank`, remove the interface, `destroy` → `stopLoading()` (ref method, §2), then unmount the WebView.
  - `Handler(Looper.getMainLooper()).post` (:142, :215, :248, :324) → not needed: "Vega `onMessage` runs on JS thread" (§1). `kotlinx.serialization` → `JSON.parse`; `Uri.parse(url).host` → `new URL(url).host` in a `try`, `rewrite`.
- **Action**: rewrite into `src/lib/webEngine.tsx` (`{name}` = `webEngine`)
- **Confidence**: low (frame injection, request interception and several WebView settings have no documented Vega equivalent)
- **Notes**:
  - State (:141-156): `latest`, `latestAt`, `destroyed`, `muted` (true; "Wanted sound state, re-sent every second (a server can replace its video or frame, and new ones start muted)"), `onProcessGone`, `onStream` ("Called (on the main thread) the first time the page requests a stream manifest the native player can play"), `streamFound`, `blockMedia` ("Once the native player has the stream: the page stops downloading video"). `init` adds 1 to `live`.
  - Allowed host check (:189-197): non-main-frame → allow; no scheme or not http(s) → refuse ("intent://, market:// ads"); no host → refuse; no allowed host → allow; else allow when the host equals the allowed host, is a subdomain of it, or the allowed host is a subdomain of it.
  - Request filter (:202-218): in debug builds with `DebugLaunch.logAll` or a manifest URL, log the request to `binge-media`; ad host → empty response; `blockMedia` and a segment → empty response; the first GET for a manifest → `streamFound`, keep Referer/Origin/User-Agent (any case) and the cookie, `StreamSource(url, headers, dash = url contains ".mpd")`, and post `onStream` unless destroyed.
  - `onRenderProcessGone` (:225-233): "The page's renderer died (usually memory). Drop the state so the player notices and moves on; never let it take the app down": clear `latest`, `destroy()`, `onProcessGone`, return true.
  - `parse(payload)` (:252-276): JSON keys `t`, `d`, `paused` (default true), `ended`, `ready`, `h` → height, `fr` → frames (−1), `dr` → dropped (−1), `cb` = 1 → cushion, `at`/`tt` → audio/text tracks (`i` index, `l` label, `g` language, `on`, `n` cues), `cue`; `video` = true. A bad payload is ignored.
  - `receive(state)` (:278-286): "Several frames may have a <video> (ads, previews): the main one is the one that has made the most progress recently": within 1500 ms of the last report, a report with lower `ready`, or one more than 1 s behind a playing one, is ignored.
  - `setAllowedHost(host)` (:288). `load(url)` (:290-294): clears `latest` and loads with the site's Referer.
  - `poll()` (:298-304): destroyed → null; every second re-sends `mute`/`unmute` as wanted; returns `latest` only if under 3000 ms old.
  - `send(command)` (:306-313): Mute/Stop set `muted`, Unmute clears it; runs `command.js`.
  - `destroy()` (:320-328): once; `live` − 1 (not below 0); then tear the view down.
  - Companion (:330-340): `live` ("Video pages alive right now; optional work (preloads) checks this"); `hostOf(url)`; `MANIFEST` = `\.(m3u8|mpd)(\?|$)|cinesrc\.st/api/playlist/` ("HLS/DASH by extension, or CineSrc's /api/playlist/"), case-insensitive; `SEGMENT` = `\.(ts|m4s|m4v|m4a|aac)(\?|$)|/seg-|/chunk-|init[^/]*\.mp4`, case-insensitive; `EMPTY()` = a 204 "No Content" text/plain response.
  - Calls: `Bridge` (player/Bridge.kt, `Bridge.SCRIPT`, traced next), shared_module:AdBlock, `Config.siteUrl` (shared_module:Net), shared_module:DebugLaunch (`logAll`); types from shared_module:Engine.

### shared_module: Bridge
- **unit_id**: shared_module:Bridge
- **Source file**: app/src/main/java/com/binge/tv/player/Bridge.kt (lines 1-118)
- **Purpose**: "Runs in every frame of the server's page (WebViewCompat document-start script). Each frame with a video reports it to the app; commands arrive at the top frame and are relayed down to every child frame (cross-origin included) with postMessage. Same script as the Apple TV app's bridge, with two Android differences: reports go through the BingeBridge Java interface (present in every frame); muting is done here (Android has no page-level mute): every frame starts muted and keeps its videos muted until told otherwise, so race contenders, preloads and background tiles never make a sound" (:3-11).
- **Dependent units**: shared_module:WebEngine (injected at document start, WebEngine.kt:185, or after load :222; commands through `window.__bingeRun`, :317; reports into `BridgeReceiver`, :183, :244-250)
- **Android APIs / capabilities**: the script (`Bridge.SCRIPT`, :13-117) is plain browser JavaScript that runs inside the page, and Vega's WebView is Chromium with W3C media "identical for WebView apps" (`port_tv_app_to_vega_mse_mapping.md`), so it is copied unchanged except:
  - The report call `window.BingeBridge.post(JSON.stringify(state(v)))` (:115) → `window.ReactNativeWebView.postMessage(JSON.stringify(state(v)))` (`port_tv_app_to_vega_platform_integrations_mapping.md` §1, "Web JS changes from `window.Name.method(args)` to `window.ReactNativeWebView.postMessage(…)`").
  - The injected string must end with `true;` (§1: "All injected scripts MUST end with `true;` — silent bridge error otherwise").
  - **`manual_review`**: the source relies on the Java interface being "present in every frame" (:8). The KB doesn't say whether `window.ReactNativeWebView` exists in sub-frames or whether the before-content script runs there (the same open item as shared_module:WebEngine). If frames lack it, note that the script already passes messages up to its parent with `postMessage` (`__bingeFillUp`, :55) and down to every child (`__binge`, :108-110).
- **Action**: rewrite into `src/lib/bridge.ts` (`{name}` = `bridge`), exporting the script string
- **Confidence**: medium
- **Notes** (what the script does, all inside the page):
  - Runs once per frame (`__bingeBridge`, :15); starts muted (`__bingeMuted`, :16).
  - `pick()` (:17-19): the frame's main `<video>`: highest `readyState`, or longest duration.
  - `tracks(v)` (:20-23): audio tracks (`i`, `l`, `g`, `on`) and subtitle/caption text tracks (with `n` = cue count).
  - Subtitles (:24-36): `__bingeTextIdx` (−2 = not chosen yet: adopt the track the page is showing), `__bingeCueShift` ("Subtitle timing from the app (seconds, + = later): the line shown is the one for currentTime - shift"). `cueText(v)` hides the chosen track (the app draws the line) and returns its active cues at `currentTime − shift`, tags and `&amp; &lt; &gt; &nbsp;` stripped, joined by new lines.
  - `state(v)` (:37): `t`, `d` (0 when not finite), `paused`, `ended`, `ready`, `h`, `fr`/`dr` from `getVideoPlaybackQuality()` (−1 without it), `cb` (cushion hold), `at`, `tt`, `cue`. Sent every 250 ms (:113-115), which also re-mutes a video while muted is wanted.
  - Fill (:38-58): `FILL_CSS` pins the video (or the frame holding it) fixed at 100vw × 100vh, black, top z-index, and hides everything else ("visibility inherits, and the pinned element turns itself back on. (No :has(), which older Android WebViews don't support.)"). `pin(el)` adds the style once, resets the "trap" properties on every ancestor (transform, filter, contain, will-change, perspective, backdrop-filter, container-type, clip-path, mask, content-visibility, zoom), and asks the parent frame to pin the iframe holding it (`__bingeFillUp`). `unpin()` undoes the classes.
  - `cue(cmd)` (:59-61): `video::cue` font size (%) and background from `cue:{size}:{background}`, white text.
  - `startPlayer(v)` (:62-71): "Players that wait for a click on their own big Play button (JW Player, Clappr, Video.js, Plyr…): the remote can't reach it, so press it for the viewer. Only while the video hasn't loaded anything yet." At most every 1.5 s: `jwplayer().play()`, then pointer/mouse/click events on the first known Play button selector, else on the video.
  - Live cushion (:72-80): "never play on an empty buffer. At the start, and whenever the buffer runs dry, the video waits until a few seconds are loaded, then plays smoothly a little behind live." Every 250 ms when on: playing with under 0.8 s ahead and `readyState < 3` → hold (pause) until 6 s are buffered; a hold ends at its target or after 10 s.
  - `trim()` (:82-87): "Once the video plays full screen, frames that aren't on its path (ads, trackers, pop-under bait) are unloaded … on a Fire TV they cost memory and CPU the video needs."
  - `apply(cmd)` (:88-107): `unfill`, `trim`, `cueshift:`, `cushion:on`, `cushion:start` (hold until 4 s ahead), `cue:`, `mute`/`stop` and `unmute` (all videos), then on the main video: `fill` (once it has data), `audio:{i}`, `text:{i}`, `edge` (jump to 8 s behind the live end when over 14 s behind, then play), `play` (presses the page's Play button when nothing has loaded), `pause`, `toggle`, `stop`, `seekBy:{s}` (kept within 0…duration − 1), `seekTo:{s}`. Play promise rejections are swallowed.
  - `relay(cmd)` (:108-110): apply here, then post `{__binge: cmd}` to every child frame; exposed as `window.__bingeRun`, and each frame relays what it receives.
  - "Popup ads: window.open does nothing here" (:111-112): `window.open` returns null in every frame the script runs in. This covers part of shared_module:WebEngine's pop-up item.

### shared_module: NativeEngine
- **unit_id**: shared_module:NativeEngine
- **Source file**: app/src/main/java/com/binge/tv/player/NativeEngine.kt (lines 1-345; the private `StickRenderers` at :327-345 is folded in here)
- **Purpose**: "A stream found in a server's page, played by Android's own video player (Media3 ExoPlayer): hardware decoding on a SurfaceView, real buffering, instant seeks, and a few MB instead of a whole web page. It reports the same MediaState as the page bridge and takes the same commands, so the player, the race and Multiview drive it the same way. Subtitle lines go to the app (MediaState.cue), which draws them as it does for pages" (:24-29).
- **Dependent units**: shared_module:HybridEngine (made at HybridEngine.kt:68 and rebuilt at :99), shared_module:Warmup (`live` count, StreamRace.kt:334), screen:PlayerScreen (`decoderStuck`, PlayerModel.kt:285-287; `live` count, :941)
- **Android APIs / capabilities** (from `port_tv_app_to_vega_native_media_playback_mapping.md`, `port_tv_app_to_vega_native_shaka_player_mapping.md` and `port_tv_app_to_vega_media_adaptive_streaming_mapping.md`):
  - `ExoPlayer.Builder(...).build()` + `PlayerView` → `<VideoPlayer>` from `@amazon-devices/react-native-w3cmedia` (`add_dependency`, already listed under shared_module:Warmup). The streams are HLS (`.m3u8`) or DASH (`.mpd`) (:79-80), so this is **MSE mode**: "`ShakaPlayer.load(content, autoplay)`"; "URL mode does NOT support adaptive streaming. Using `videoPlayer.src` with HLS/DASH will fail silently." Shaka Player is the KB's recommended player ("handles widest range of content types", Amazon-patched v4.8.5, v4.6.18, v4.3.6), with `xmldom`, `base-64` and `fastestsmallesttextencoderdecoder` and the `src/w3cmedia/` polyfills, `add_dependency`.
  - Lifecycle (Shaka doc): `new VideoPlayer()` → `global.gmedia` → `initialize()` → `setSurfaceHandle` from `onSurfaceViewCreated` → `new ShakaPlayer(videoPlayer, settings).load(content, true)`; cleanup `pause()` → remove listeners → `clearSurfaceHandle` → `clearCaptionViewHandle` → `unload()` → `deinitializeSync(1500)` → `global.gmedia = null`. This replaces `destroy()`'s `surface.player = null; player.release()` (:307-314).
  - `Player.Listener` (:114-157) → the 8 required events: `loadedmetadata`, `timeupdate`, `ended`, `error`, `waiting` (`STATE_BUFFERING`), `seeking`, `seeked`, `playing`. ms → seconds for seeks and positions.
  - Request headers: the page's Referer/Origin/cookie go on every request (`OkHttpDataSource.Factory(Net.client).setUserAgent(agent).setDefaultRequestProperties(headers)`, :62-64; "most servers' CDNs refuse requests without their Referer/Origin", WebEngine.kt:111-112). The Shaka content object has `manifest_header` "Custom headers for manifest requests"; the KB says nothing about headers on segment requests or a custom User-Agent. **`manual_review`**: check on the Virtual Device that segments carry the headers.
  - `DefaultLoadControl` buffer durations (:65-71) and the max-bitrate cap in `guardQuality` (:207, :220) → "Bitrate limiting moves from `<Video>` prop to JS player config" (Shaka ABR config); the KB names no buffer or bitrate keys: `partial`.
  - `DefaultBandwidthMeter` (:58, read at :194 and :256) → "Handled internally by W3C MSE | `remove`". `guardQuality`'s "downloads don't keep up" test and the reported `bandwidth` need a download-speed estimate: `manual_review` (Shaka's own estimate, not in the KB).
  - Live MPEG-2 TS segments (`.ts` is in WebEngine's `SEGMENT` list) → "Shaka Player: `player.configure('manifest.hls.sequenceMode', true)` … Without this, playback may stall" (adaptive streaming doc), for live streams.
  - Tracks (`Tracks`, `TrackSelectionOverride`, :174-175, :288-298) → "W3C track selection API"; cues (`onCues`, :119-121) → "W3C `TextTrack` / cue rendering"; the app still draws the line, so the text track is read, not shown.
  - `videoDecoderCounters` (frames, dropped; :229, :241-242), `videoFormat.bitrate`/`frameRate`, `audioFormat` (codec name and channel count, :259-264), the live window clock (`liveClock`, :162-172) and `BEHIND_LIVE_WINDOW` recovery (:150-153) have no KB mapping: `manual_review` each. `frames`/`dropped` may report −1, which `MediaState` already allows ("the browser doesn't say").
  - `PlayerView` settings (no controller, subtitle view gone, `RESIZE_MODE_FIT`, black shutter, keep content on reset, not focusable, :32-40) → "`AspectRatioFrameLayout` → `<VideoPlayer>` style / resize mode"; no controls of its own; focus off as for WebEngine.
  - `setShown` moves the surface 20000 px off screen at full size (:300-305: "Its video layer ignores alpha (a hidden one covered the video on screen), and shrinking it instead made the MediaTek decoder fail when it grew back for the hand-over") → **`manual_review`**: how a hidden `<VideoPlayer>` surface behaves on Vega.
  - `StickRenderers` (:327-345: the Fire TV Stick 4K Max's MediaTek decoder "can't move to another surface mid-stream", so ExoPlayer re-creates it) and `setEnableDecoderFallback(true)` (:72) → "`SurfaceView` / `TextureView` | `<VideoPlayer>` handles rendering | `remove`".
  - The debug `AnalyticsListener` (:86-113, Perf lines in debug builds) → the same marks from W3C/Shaka events where they exist (`waiting`, `playing`, `error`, `loadedmetadata`), `if (__DEV__)`.
  - `Net.client` (OkHttp) → the JS player's own `fetch` (`port_tv_app_to_vega_native_networking_mapping.md`: all HTTP libraries → `fetch`).
- **Action**: rewrite into `src/lib/nativeEngine.tsx` (`{name}` = `nativeEngine`)
- **Confidence**: low (it is fed by WebEngine's stream detection, a Vega gap, and many ExoPlayer readings have no documented W3C/Shaka counterpart)
- **Notes**:
  - Constructor (:31): `context`, `source: StreamSource`, `isLive`. State: `muted` (true), `reportedSilent`, `onProcessGone`, `failed` ("Set when the stream can't be played here; the page takes over again"), `onFailed`, `cue`, `firstFrame`, `destroyed`, `audioList`/`textList`, `stalls`; companion `decoderStuck`, `OFF_SCREEN` 20000, `live` ("Native players alive right now (each holds a hardware decoder)").
  - `init` (:60-160): `live` + 1. User-Agent from the page's headers, else `Mozilla/5.0 (Linux; Android 11) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0 Mobile Safari/537.36`; the other headers as default request headers. "A stick has ~300 MB free: buffer by time with a modest byte cap, and start playing after 1s of video (2.5s after a stall)": min buffer 8 s live / 15 s video, max 30 s / 50 s, 1000 ms to start, 2500 ms after a rebuffer, 48 MB target, time not prioritised over size. Volume 0. The MIME type is MPD for DASH, else M3U8. "Live: no target offset of our own. The playlist's HOLD-BACK (or 3 segments, ~18s) is what hls.js uses on the website; 12s ran these bursty restreams dry and stalled" (:81-83). Then play when ready, prepare.
  - Listener (:114-157): first frame → `firstFrame`, clears `decoderStuck`. Buffering after the first frame while playing → `stalls` + 1. Cues → the text lines joined by new lines. Tracks changed → supported audio/text tracks; a stream with video and no audio is reported once as failed ("The stream has no audio": "some pages ask for the picture's own playlist and fetch the audio separately (VidRift's hakunaymatata streams, 2026-11-25) … The page has the sound: give the stream back to it"). Error: `ERROR_CODE_TIMEOUT` sets `decoderStuck` ("A Fire Stick has one hardware video decoder … every video on the TV hangs at 'buffering' until the TV restarts (2026-11-26) … The player says so instead of trying servers forever"); `BEHIND_LIVE_WINDOW` → back to the live edge and prepare; anything else → `failed`, `onFailed`.
  - `guardQuality()` (:177-223), "Steady quality (Apple TV's guardQuality)": at most every 2 s, after the first frame, with a known video bitrate. Not in the first 20 s ("the buffer is still filling then"). Stalled since the last check, or buffer under 8 s live / 15 s video while measured speed < 1.25 × the bitrate → cap at max(400 kbps, 0.7 × bitrate) when lower than any current cap. The cap lifts after a full minute with over 15 s / 40 s buffered and speed > 2.5 × the bitrate.
  - `poll()` (:225-266): null when destroyed or failed. `t` = 0 before the first picture ("a live stream's position is already far along before it shows anything"), the live clock for live, else the position; `d` = 0 for live or unknown; `paused` = not play-when-ready; `ready` 4 ready, 2 buffering, else 0; `height`; frames/dropped; tracks (text tracks report `cues = 1`); `cue`; `rendering` = first frame shown, ready and playing; `native` true; `ahead`; `bitrate`; `bandwidth`; `stalls`; `held`; `audioFormat` ("Dolby Digital Plus" for E-AC3/E-AC3-JOC, "Dolby Digital" for AC3, "AAC", else "Audio", plus 7.1 / 5.1 / stereo / mono / "{n} channels"); `fps`.
  - `liveClock()` (:162-172): "ExoPlayer's position is relative to a sliding window and jumps around; the player's stall checks need a clock that only moves forward while it plays, so live reports the stream's wall-clock time (seconds)": window start + position, else the position.
  - `send(command)` (:268-286): Play, Pause, Toggle, Mute/Unmute (volume 0/1), Stop (mute and pause), Edge (live: default position; then play), SeekTo/SeekBy (ms, not below 0), AudioTrack/TextTrack (`select`: an index not in the list disables that track type). "Page-only commands: fill/trim/cushions are what ExoPlayer does by itself, caption style and timing are drawn by the app."
  - `destroy()` (:307-314): once; `live` − 1; release the player, then remove the view (the order HybridEngine relies on).
  - Calls: `Net.client` (shared_module:Net), shared_module:Perf; types from shared_module:Engine.

### shared_module: AnimeMap
- **unit_id**: shared_module:AnimeMap
- **Source file**: app/src/main/java/com/binge/tv/data/AnimeMap.kt (lines 7-55; the `AnimeMapFile` model at :14-15 is folded in)
- **Purpose**: "Which AniList entry and episode a TMDB title is, for the anime server (AniXo finds a show by its AniList id): the site's /anime-map.json, written by scripts/generate-anime-map.js from Fribb's anime-lists. Twin of the website's utils/animeMap.js. tv rows are [tmdbSeason, anilistId, offset]: season -1 is an AniList entry running the series' own numbers (One Piece), and AniList episode = TMDB episode - offset (Frieren's season 1 holds three AniList entries, from episodes 1, 29 and 39)" (:7-13).
- **Dependent units**: shared_module:StreamServer (the AniXo address, player/Servers.kt:96-98), shared_module:ServerPlan (AniXo joins the plan for mapped anime, Servers.kt:147)
- **Android APIs / capabilities**: `Net.text` (shared_module:Net) → `fetch` of `{siteUrl}/anime-map.json`; `kotlinx.serialization` → `JSON.parse` with the empty-map defaults; `withTimeoutOrNull(1500)` → `Promise.race` with a 1500 ms timer resolving `null`, all `rewrite`. The debug-only copy read from a path on the TV with `java.io.File(other).readText()` (:24-26) → File I/O → **add_dependency `@amazon-devices/kepler-file-system`** (`readFileAsString(path, 'UTF-8')`, `vega_file_system_api.md`), only if debug launches are kept (shared_module:DebugLaunch, `manual_review`).
- **Action**: rewrite into `src/lib/animeMap.ts` (`{name}` = `animeMap`)
- **Confidence**: high
- **Notes**:
  - `AnimeMapFile` (:14-15): `tv`: TMDB id → rows of `[tmdbSeason, anilistId, offset]`; `movie`: TMDB id → AniList id. `Ref(id, episode)` (:18).
  - `load()` (:22-29): cached for the run. "Debug builds can point at another copy (-e animeMap <url or a path on the TV>)": `DebugLaunch.animeMapUrl` starting with "/" is read as a file, else fetched; otherwise `{Config.siteUrl}/anime-map.json`. A failed read or parse → null (not cached).
  - `maybeAnime(title)` (:31-35): "Animated and not known to be non-Japanese (the catalog's language is often empty)": original language `ja`, or a genre containing "animation" (any case) with no language.
  - `rows(title)` (:37-44): no TMDB id or not `maybeAnime` → null; the file within 1500 ms, else null; a series → its non-empty `tv` rows; a movie → `[[-1, anilistId, 0]]`.
  - `episode(rows, kind, season, episode)` (:46-54): a movie → the first row's id, episode 1. A series: the first row of that season whose offset is below the episode → `Ref(id, episode − offset)`; else the series-wide row (season −1), used "for the first season, or for a season numbered from the series' start (its episode numbers run past any one season's)": when `season == 1` or `episode > 50` → `Ref(id, episode)`; else null.
  - Calls: shared_module:Net (`Net.text`, `Config.siteUrl`), shared_module:DebugLaunch; models `Title`, `MediaKind`.

### shared_module: AnimeTrack
- **unit_id**: shared_module:AnimeTrack
- **Source file**: app/src/main/java/com/binge/tv/data/AnimeMap.kt (lines 57-70)
- **Purpose**: "Sub or dub on the anime server: per show what was last picked in the player, else the profile's default (Settings › Anime on the website, account_profiles .settings.animeTrack), else sub" (:57-59).
- **Dependent units**: shared_module:StreamServer (the AniXo address ends in the track, player/Servers.kt:98), screen:PlayerScreen (`get` PlayerModel.kt:115, `set` :122)
- **Android APIs / capabilities**: reads and writes `Prefs` strings (persistence unit, Step 7); reads `AppModel.profile` (shared_module:AppModel). `JsonObject`/`JsonPrimitive` reads of `settings` → a plain object read in TypeScript, `rewrite`. No platform capability.
- **Action**: rewrite into `src/lib/animeTrack.ts` (`{name}` = `animeTrack`)
- **Confidence**: high
- **Notes**:
  - `key(title)` (:61): `animeTrack.{profile id, or "none"}.{kind raw}:{dbId}`.
  - `get(title)` (:63-67): the stored value when it is "sub" or "dub"; else the profile's `settings.animeTrack` when it is the string "dub" → "dub"; else "sub".
  - `set(title, track)` (:69): stores the track under that key.

### shared_module: OriginalLanguage
- **unit_id**: shared_module:OriginalLanguage
- **Source file**: app/src/main/java/com/binge/tv/data/Extras.kt (lines 33-40)
- **Purpose**: "The title's own language: the catalog's, or TMDB's when the catalog row doesn't have one" (:33).
- **Dependent units**: shared_module:ServerPlan (when no language is passed in, waits at most 800 ms for it, player/Servers.kt:153; the warm-up passes the catalog's own field, StreamRace.kt:349), screen:PlayerScreen (PlayerModel.kt:191)
- **Android APIs / capabilities**: `Tmdb.get` (shared_module:Tmdb); `runCatching { … }.getOrNull()` → `try`/`catch` returning `null`; `suspend fun` → `async`, `rewrite`. No platform capability.
- **Action**: rewrite into `src/lib/originalLanguage.ts` (`{name}` = `originalLanguage`)
- **Confidence**: high
- **Notes**:
  - `of(title)` (:35-39): the catalog's `originalLanguage` when not empty; else, with a TMDB id, `{kind.tmdbPath}/{tmdbId}`'s `original_language`; a failed lookup or no id → null.
  - Calls: shared_module:Tmdb; models `Title`, `TmdbDetails`.

### shared_module: AccountProfile
- **unit_id**: shared_module:AccountProfile
- **Source file**: app/src/main/java/com/binge/tv/data/Models.kt (lines 65-87)
- **Purpose**: One row of the website's `account_profiles` table (a profile of the signed-in account), with two derived values every profile view reads: the avatar picture's full address and the profile's maturity level.
- **Dependent units**: shared_module:AppModel (`profiles`, `profile`, `pinProfile`, AppModel.kt:28-39; loaded with `AccountProfile.COLUMNS`, :81-83, :147-148; `maturity`, :43; `send` target, :387), screen:ProfilePicker (`ProfileAvatar`: `name`, `avatarColor`, `avatarImageUrl`, `maturity.label`, App.kt:467-480), screen:Shell (`TabAvatar`, App.kt:178-185), screen:PinEntryScreen (its argument, PinEntry.kt:66); screen:MeScreen (`ProfileAvatar` at 90dp: `name`, `avatarColor`, `avatarImageUrl`, `maturity.label`, ui/Me.kt:115)
- **Android APIs / capabilities**: none. kotlinx.serialization `@Serializable` with snake_case names and `JsonElement` / `JsonObject` / `JsonPrimitive` reads of `settings` → plain JSON parsing in TypeScript, `rewrite`. Reads `Config.siteUrl` (shared_module:Net) and `Maturity.of` (shared_module:Maturity).
- **Action**: rewrite into `src/lib/accountProfile.ts` (`{name}` = `accountProfile`)
- **Confidence**: high
- **Notes**:
  - Fields (:66-77), wire names in snake_case (`COLUMNS`, :86: `id,name,avatar_url,avatar_color,is_kids,is_default,audio_pref,subtitle_pref,settings`): `id: string`, `name: string`, `avatarUrl?: string`, `avatarColor?: string`, `isKids` (default false), `isDefault` (default false), `audioPref?: string`, `subtitlePref?: string`, `settings?`: the website's jsonb, kept as raw JSON "so a value of an unexpected shape can't stop the profiles from loading" (:75-77).
  - `avatarImageUrl` (:79-80): `avatarUrl` when not empty; a value starting with "/" gets the site URL in front (`Config.siteUrl + avatarUrl`); else null.
  - `maturity` (:83-84): `Maturity.of(isKids, settings.maturity)`, where `settings.maturity` is used only when `settings` is an object and `maturity` is a string; any other shape counts as missing.

### shared_module: TabChrome
- **unit_id**: shared_module:TabChrome
- **Source file**: app/src/main/java/com/binge/tv/ui/App.kt (lines 124-140)
- **Purpose**: Shared state between the tab shell and the tab pages: "Tabs report whether they're scrolled to the top: the tab bar shows there (and whenever it has focus), and gets out of the way further down" (:124-125). It also carries the tab bar's focus, a scroll-to-top signal, a page's own entry point for ▼, and a request to switch tab.
- **Dependent units**: screen:Shell (owner: reads `atTop`, `pageEntry`, `openTab`; writes `scrollToTop`, `tabsFocused`; App.kt:208-215, :251, :260, :264), screen:HomeScreen and screen:BrowseScreen (`ReportTop`, Home.kt:76-81, called at :115 and :249), screen:CollectionsScreen (`ReportTop`, Collections.kt:57), screen:SportsScreen (`ReportTop`, Sports.kt:132), screen:SearchScreen (`atTop`, `scrollToTop`, Search.kt:67-68), screen:MeScreen (`atTop`, `pageEntry`, `tabsFocused`, Me.kt:100, :109-112), screen:NotificationsScreen (`openTab = "sports"`, Me.kt:203)
- **Android APIs / capabilities**: none. Compose `mutableStateOf` / `mutableIntStateOf` (observable state) → a small shared store (React context or an observable module) that re-renders its readers. `rewrite`.
- **Action**: rewrite into `src/lib/tabChrome.ts` (`{name}` = `tabChrome`)
- **Confidence**: high
- **Notes**:
  - `atTop: Boolean` (default true, :127): the page on screen is scrolled to its top. The shell fades the tab bar in when this or `tabsFocused` is true, out otherwise.
  - `scrollToTop: Int` (:128-130): bumped when focus reaches the tab bar, "so it's never left showing half of the spotlight under the tabs"; pages scroll to their first item when it changes (and is above 0).
  - `tabsFocused: Boolean` (:131-133): the tab bar has focus. "Pages that focus something on open must leave focus alone while the tab bar has it, or ▼ skips past their first item."
  - `pageEntry: (() -> Boolean)?` (:134-136): set by a page "whose layout the shell's focus restore can't handle (Me's two columns)": where ▼ from the tab bar goes; returns true if it took focus.
  - `openTab: String?` (:137-139): a tab id to switch to, "closing the pages on top (an alert about your team's game opens Sports)". The shell clears it, pops every page and selects that tab (App.kt:208-215).

### shared_module: Inbox
- **unit_id**: shared_module:Inbox
- **Source file**: app/src/main/java/com/binge/tv/data/Inbox.kt (lines 10-120: `InboxAlert` :17-35, `InboxLink` :37-62 and `Inbox` :64-120, folded into this one entry)
- **Purpose**: "The notification inbox: the website's bell (src/utils/notificationsInbox.js). Every alert binge. sends (new episodes, reminders, your teams' games, announcements, server alerts to admins) is kept 30 days in `notifications`. The server writes the rows; the TV reads this profile's and the whole account's (profile_id null) and marks them read, so an alert read here is read on the website too, and the other way round. Same as the Apple TV app's Data/Inbox.swift" (:10-16).
- **Dependent units**: screen:Shell (`refresh()` on open and every 5 minutes; `unreadIds` for the dot on the Me tab; App.kt:205-207, :294, :298), screen:MeScreen (`unreadIds`, `InboxAlert.DAYS` on the Notifications row, Me.kt:133-134), screen:NotificationsScreen (`refresh(force)`, `alerts`, `failed`, `markRead`, `InboxLink`, Me.kt:183-251)
- **Android APIs / capabilities**: `System.currentTimeMillis()` → `Date.now()`; Compose `mutableStateOf` → a shared observable store; kotlinx.serialization (snake_case) → `JSON.parse` with field mapping; `AppModel.scope.launch` → a fire-and-forget promise. Calls the persistence unit `Supabase` (`selectAs`, `update`; Step 7), shared_module:AppModel (`session`, `profile`, `scope`), shared_module:IsoDate (`parse`, `of`, `now`), `BingeException.status` (shared_module:Net). All `rewrite`; no platform capability.
- **Action**: rewrite into `src/lib/inbox.ts` (`{name}` = `inbox`)
- **Confidence**: high
- **Notes**:
  - `InboxAlert` (:17-35): wire `id` (Long), `kind`, `title`, `body` (default ""), `url?`, `created_at`, `read_at?`; `COLUMNS = "id,kind,title,body,url,created_at,read_at"`; `DAYS = 30`. Derived: `unread` = `readAt == null`; `createdMillis` = `IsoDate.parse(createdAt)`; `opens` = `InboxLink.parse(url)`.
  - `InboxLink.parse(link)` (:44-60): `/sports` → `Sports`; otherwise the link must start with "/" and its path have exactly two segments, `movie` or `tv-show` then a numeric id → `Open(kind, id, play = query play == "1", season, episode, seconds = query t)`; anything else → null ("Other links (the admin pages, an announcement's page) have no screen on the TV", :38-39).
  - `alerts: List<InboxAlert>?` (null until this profile's inbox has loaded), `failed: Boolean`, `unreadIds` (ids of unread alerts, :76).
  - `refresh(force = false)` (:79-105): no session → empty list. The owner key is `{userId}:{profileId}`; a new key clears the list. Unless `force`, it loads at most once a minute. Request: `GET {SUPABASE_URL}/rest/v1/notifications?select={COLUMNS}&user_id=eq.{userId}&created_at=gte.{now − 30 days, ISO}&order=created_at.desc&limit=100`, plus `or=(profile_id.eq.{profileId},profile_id.is.null)` when a profile is chosen, Bearer (`analysis/API.md` notifications row). A 404 (no table yet) counts as an empty inbox; another failure sets `failed` only when nothing has loaded yet ("A later failure keeps the list on screen", :102). A response for an owner key that is no longer current is dropped.
  - `markRead(ids)` (:108-119): marks them read in the list at once (`read_at = now`), then in the background `PATCH {SUPABASE_URL}/rest/v1/notifications?id=in.({ids sorted, comma-separated})&read_at=is.null` with `{ "read_at": now }`; failures ignored. Runs on the app's scope "so leaving the page doesn't cancel the save" (:107).

### shared_module: Rows
- **unit_id**: shared_module:Rows
- **Source file**: app/src/main/java/com/binge/tv/data/Catalog.kt (lines 82-135)
- **Purpose**: The fixed TMDB row lists of the Home tab and the Movies/Series tabs, each a `RowSpec` (id, heading, kind, TMDB path, query params) that `Catalog.loadAll` turns into rows of binge. titles. Kids profiles get their own short list. The Movies/Series lists get this time of year's row second (:97).
- **Dependent units**: screen:HomeScreen (`Rows.home(maturity.isChild)`, Home.kt:136), screen:BrowseScreen (`Rows.browse(kind, AppModel.isKids)`, Home.kt:257)
- **Android APIs / capabilities**: none (plain data and list building). `rewrite`.
- **Action**: rewrite into `src/lib/rows.ts` (`{name}` = `rows`)
- **Confidence**: high
- **Notes**:
  - Uses the `RowSpec` model of shared_module:Catalog (`{ id, title, kind, path, params = {} }`, Catalog.kt:7).
  - `home(kids)` (:83-95): kids → the kids list below. Otherwise, in this order:
    1. `trending-tv` "Trending Series", TV, `trending/tv/day`
    2. `trending-movies` "Trending Movies", MOVIE, `trending/movie/day`
    3. `kdrama` "Popular K-Dramas", TV, `discover/tv` with `with_original_language=ko`, `sort_by=popularity.desc`, `vote_count.gte=50`
    4. `top-movies` "Top Rated Movies", MOVIE, `movie/top_rated`
    5. `gems` "Hidden Gems", MOVIE, `discover/movie` with `vote_average.gte=7.4`, `vote_count.gte=150`, `vote_count.lte=2500`, `with_runtime.gte=80`, `sort_by=vote_average.desc`
    6. `anime` "Anime", TV, `discover/tv` with `with_genres=16`, `with_original_language=ja`, `sort_by=popularity.desc`
    7. `top-tv` "Top Rated Series", TV, `tv/top_rated`
  - `browse(kind, kids)` (:98-102): the base list for the kind; `Seasonal.row(kind, kids)` (null → the base list unchanged); an empty base list stays empty; otherwise `[first, seasonal, ...rest]`.
  - `baseBrowse(kind, kids)` (:104-120): kids → the kids rows of that kind. Movies: `m-popular` "Popular Now" `movie/popular`; `m-now` "New Releases" `movie/now_playing`; `m-top` "Top Rated" `movie/top_rated`; then genre rows Action 28, Comedy 35, Horror 27, Sci-Fi 878, Romance 10749, Thrillers 53, Animation 16, Documentaries 99. Series: `t-popular` "Popular Now" `tv/popular`; `t-air` "New Episodes This Week" `tv/on_the_air`; `t-top` "Top Rated" `tv/top_rated`; `t-kdrama` "K-Dramas" `discover/tv` with `with_original_language=ko`, `sort_by=popularity.desc`, `vote_count.gte=50`; then genre rows Crime 80, Comedy 35, Drama 18, Sci-Fi & Fantasy 10765, Animation 16, Reality 10764, Documentaries 99.
  - `genres(list, kind)` (:122-125): each `(id, name)` → id `"{kind.raw}-g{id}"` (`movie-g28`, `tv_show-g80`: `MediaKind.raw` is `movie` / `tv_show`, `tmdbPath` `movie` / `tv`, Models.kt:11-13), heading `name`, path `discover/{kind.tmdbPath}`, params `with_genres={id}`, `sort_by=popularity.desc`, `vote_count.gte=100`.
  - Kids rows (:127-134): `k-family` "Family Movies" MOVIE `discover/movie` with `with_genres=10751`, `certification_country=US`, `certification.lte=PG`, `sort_by=popularity.desc`; `k-animated` "Animated Movies" MOVIE `discover/movie` with `with_genres=16`, `certification_country=US`, `certification.lte=PG`, `sort_by=popularity.desc`; `k-shows` "Kids Series" TV `discover/tv` with `with_genres=10762`, `sort_by=popularity.desc`; `k-cartoons` "Cartoons" TV `discover/tv` with `with_genres=16,10751`, `sort_by=popularity.desc`.
  - Calls: shared_module:Seasonal (`row`, only from `browse`); models `RowSpec`, `MediaKind` (`raw`, `tmdbPath`).

### shared_module: Personal
- **unit_id**: shared_module:Personal
- **Source file**: app/src/main/java/com/binge/tv/data/Personal.kt (lines 7-108)
- **Purpose**: "The personalized rows: Top Picks (recommendations shared by several of your titles score highest), 'Because you watched/liked X', New Episodes. Same rules as the Apple TV app's Personal.build" (:7-9). Built from the profile's recent watches and favourites and each one's TMDB recommendations, matched to the catalog.
- **Dependent units**: screen:HomeScreen (`Personal.build`, Home.kt:153; `Personal.Rows` kept in `HomeCache`, Home.kt:89; passed to `SurpriseButtons`, Home.kt:415), shared_module:HomeSnapshot (stores `Personal.Rows`, HomeSnapshot.kt:19), shared_module:Surprise (reads `Personal.Rows`, traced with HomeScreen)
- **Android APIs / capabilities**: none. Coroutines `coroutineScope` + `async`/`awaitAll` (one TMDB request per seed, in parallel) → `Promise.all`. `rewrite`.
- **Action**: rewrite into `src/lib/personal.ts` (`{name}` = `personal`)
- **Confidence**: high
- **Notes**:
  - Models: `Rows { topPicks: LoadedRow | null = null, because: LoadedRow[] = [], newEpisodes: LoadedRow | null = null }` (serializable, :11-12; it is saved in the Home snapshot, so keep it plain JSON). `Seed { title: Title, verb: string, weight: number }` (internal, :14).
  - Constants (:16-24): `BECAUSE_LIMIT` 4, `BECAUSE_MIN_TITLES` 5, `LOOKALIKE_HEAD` 10, `LOOKALIKE_SHARE` 0.4, `TOP_PICKS_LEAD` 10.
  - `build(watched, loved, exclude, maturity, name)` (:26-35): `seeds(watched, loved)`; for each seed with a `tmdbId`, `Catalog.load(RowSpec("rec-{id}", "", kind, "{kind.tmdbPath}/{tmdbId}/recommendations"), maturity)` items (none or a failure → `[]`); all in parallel; then `assemble`.
  - `seeds(watched, loved)` (:38-43): the first 4 Continue Watching items as `Seed(title, "watched", 1.0 - i × 0.12)` (1.0, 0.88, 0.76, 0.64); then loved titles not already a seed, `Seed(title, "liked", 0.9)`, until there are 7 seeds.
  - `assemble(watched, seeds, recommendations, exclude, name)` (:47-81):
    1. New Episodes: watched items with a `newEpisode`, each title copied with `badge = "New {newEpisode}"`; row `LoadedRow("new-episodes", "New Episodes", …)` when any, else null.
    2. No seeds → `Rows(newEpisodes)` only.
    3. Each seed's list: its recommendations in TMDB order, leaving out ids in `exclude`, the seeds' own ids and repeats within the list.
    4. Score: for every title at `position` in a seed's list, add `seed.weight × (1 - position / 25)`; a title in several lists sums its scores (insertion order kept for ties).
    5. Sort by score (descending). Walking that order, count titles per `originalLanguage` (null counts as "en"); a non-English title loses `max(0, seen - 3) × 0.35`, where `seen` is how many of that language came before it. Sort again (descending), keep 24.
    6. Top Picks: `LoadedRow("top-picks", "Top Picks for {name ?: "You"}", picks)` when at least 5 picks, else null.
    7. `lead` = the ids of Top Picks' first 10; `because = becauseRows(lists, lead)`.
  - `becauseRows(lists, lead)` (:87-107), seeds in order, stopping at 4 rows:
    - flavour = `"{originalLanguage ?: ""}|{first comma-separated genre ?: ""}"`; a flavour already used → skip the seed.
    - `head` = the first 10 candidates; empty, or more than 40% of `head` already shown in an earlier row → skip.
    - `fresh` = candidates not shown yet; fewer than 5 → skip.
    - Otherwise mark the flavour used and every `fresh` id shown, and add `LoadedRow("because-{seed.title.id}", "Because you {verb} {seed.title.name}", rest + leading)`, where `leading` are the `fresh` titles whose id is in `lead` (moved to the back, order kept).
  - Calls: shared_module:Catalog (`load`); models `ContinueItem`, `Title` (`copy(badge)`, `originalLanguage`, `genre`, `tmdbId`, `kind`), `LoadedRow`, `RowSpec`, `Maturity` (shared_module:Maturity).

### shared_module: Surprise
- **unit_id**: shared_module:Surprise
- **Source file**: app/src/main/java/com/binge/tv/data/Surprise.kt (lines 3-39)
- **Purpose**: "'Surprise me with a movie / a series' on Home, the website's utils/surprise.js: one title of that kind from the profile's own picks (Top Picks, then the 'Because you watched' rows …), leaning toward the strongest. Titles not out yet are skipped, and so are the last few surprises, so pressing again finds something new. A profile with no history yet gets a trending title" (:3-9).
- **Dependent units**: screen:HomeScreen (`Surprise.pool` per kind, Home.kt:419; `Surprise.pick` on a press, Home.kt:424)
- **Android APIs / capabilities**: `Math.random` → `Math.random()`. No platform capability. `rewrite`.
- **Action**: rewrite into `src/lib/surprise.ts` (`{name}` = `surprise`)
- **Confidence**: high
- **Notes**:
  - State: `recent`, the ids of the last surprises, newest first, at most 6 (:11, :35-36). It lives for the app's run (module-level), not on disk.
  - `pool(personal, fallback, kind, exclude)` (:13-24): `seen` starts as a copy of `exclude`. `add(items, limit)`: keep items of `kind` that are not `comingSoon` and not in `seen`, take the first `limit`, append each whose id is new to `seen`. Order: Top Picks' items (limit 15), then each "Because" row's items (limit 6 each); if the pool is still empty, the `fallback` list (limit 20).
  - `pick(pool, random = Math.random)` (:28-38): `choices` = pool items not in `recent`, or the whole pool when all are recent; none → null. Weight of the item at index `i` = `1 / (1 + i × 0.12)`. `roll = random() × sum(weights)`; walk the items subtracting each weight, choose the first where `roll <= 0`, else the last. Put the chosen id first in `recent`, trim `recent` to 6, return it.
  - Calls: models `Personal.Rows` (shared_module:Personal), `Title` (`kind`, `comingSoon`, `id`), `MediaKind`.

### shared_module: Reminders
- **unit_id**: shared_module:Reminders
- **Source file**: app/src/main/java/com/binge/tv/data/Library.kt (lines 224-264)
- **Purpose**: The profile's watch reminders ("watch_reminders, same table as the website", :224): list the ones due or still to come, add one for a movie's release or a series' next episode, dismiss one, and work out what a title's reminder would be.
- **Dependent units**: screen:HomeScreen (`list(dueOnly = true)`, Home.kt:142; `dismiss`, Home.kt:200, :206), screen:TitleScreen (`list(dueOnly = false)`, Title.kt:144; `upcoming`, Title.kt:256; `add`, Title.kt:258)
- **Android APIs / capabilities**: `java.text.SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSXXX", Locale.US)` and `java.util.Calendar` (local time) → JS `Date` (local-time setters; an ISO string with the device's UTC offset). Supabase REST through the persistence unit `Supabase` (`selectAs`, `insert`, `update`). No platform capability. `rewrite`.
- **Action**: rewrite into `src/lib/reminders.ts` (`{name}` = `reminders`)
- **Confidence**: medium (no fixture: API.md lists `/rest/v1/watch_reminders` with Bearer auth and `List<Reminder>`, Library.kt:236-249, but nothing was captured)
- **Notes**:
  - Model: `Reminder { id: number, mediaType: string, mediaId: number, title: string, remindAt: string }` (serializable, :226-227), read from the snake_case columns `id, media_type, media_id, title, remind_at`.
  - `list(dueOnly)` (:230-237): signed out → `[]`. `GET /rest/v1/watch_reminders?select=id,media_type,media_id,title,remind_at&user_id=eq.{userId}&dismissed_at=is.null&media_type=in.(movie,tv_show)&order=remind_at.asc&limit=50`, plus `profile_id=eq.{profileId}` when a profile is chosen, plus `remind_at=lte.{IsoDate.now()}` when `dueOnly`, else `sent_at=is.null`. Any error → `[]`.
  - `add(title, at)` (:239-246): signed out → throws `SignedOutException` (shared_module:Net). Inserts `{ user_id, profile_id (or null), media_type: kind.raw, media_id: dbId, title: name, url: "/movie/{dbId}" or "/tv-show/{dbId}", remind_at: at as yyyy-MM-dd'T'HH:mm:ss.SSS±hh:mm local time }`.
  - `dismiss(id)` (:248-250): `PATCH /rest/v1/watch_reminders?id=eq.{id}` with `{ dismissed_at: IsoDate.now() }`; errors are ignored.
  - `upcoming(title, details, now = Date.now())` (:253-263): `morning(text)` = that day at 09:00:00 local time, but only when the day is after today (the day's start is later than today's start + 86,399,000 ms), else null. A movie: `morning(details.releaseDate)` → `["Remind me when it's out", time]`. Otherwise (and for a movie without a later release date), `details.nextEpisodeToAir` → `morning(airDate)` → `["Remind me about S{seasonNumber}:E{episodeNumber}", time]`. Else null.
  - Calls: shared_module:AppModel (`session.userId`, `profile.id`), shared_module:IsoDate (`now`, `day`), persistence unit `Supabase`; models `Title` (`kind`, `dbId`, `name`), `MediaKind`, `TmdbDetails` (`releaseDate`, `nextEpisodeToAir { seasonNumber, episodeNumber, airDate }`).

### shared_module: Announcements
- **unit_id**: shared_module:Announcements
- **Source file**: app/src/main/java/com/binge/tv/data/Ops.kt (lines 11-34)
- **Purpose**: "Messages posted from the admin panel (site_announcements), as on the website and the Apple TV. Dismissing one hides it on this TV" (:11-12). Gives the newest active announcement this TV hasn't dismissed.
- **Dependent units**: screen:HomeScreen, screen:BrowseScreen and screen:SportsScreen, through the `AnnouncementBanner` composable (ui/People.kt:117-134; `current()` :119, `dismiss` :132), placed at Home.kt:195, Home.kt:269 and Sports.kt:227
- **Android APIs / capabilities**: the persistence units `Supabase` (`selectAs` with `Auth.OPTIONAL`) and `Prefs` (`string`, `set`; SharedPreferences → `@amazon-devices/react-native-async-storage__async-storage`, `add_dependency`, per the triage table). No other platform capability. `rewrite`.
- **Action**: rewrite into `src/lib/announcements.ts` (`{name}` = `announcements`)
- **Confidence**: high
- **Notes**:
  - Model: `Announcement { id: number, message: string, level?: string | null, linkUrl?: string | null, linkLabel?: string | null, endsAt?: string | null }` (serializable, :14-15), from the snake_case columns.
  - Endpoint: `GET /rest/v1/site_announcements?select=id,message,level,link_url,link_label,ends_at&active=eq.true&starts_at=lte.{IsoDate.now()}&order=created_at.desc&limit=5`, the user's Bearer token when signed in, else the apikey only (API.md; fixture `analysis/fixtures/rest_v1_site_announcements.json`, captured `[]`, so the filled shape comes from the model above).
  - `current()` (:19-28): the rows (any error → `[]`); `hidden` = the ids in the `dismissedAnnouncements` preference, comma-separated; return the first row whose id is not hidden and whose `endsAt` is missing, unparseable, or later than now (`IsoDate.parse`); else null.
  - `dismiss(id)` (:30-33): append the id to `dismissedAnnouncements`, keep the last 50, save comma-separated.
  - Calls: persistence units `Supabase`, `Prefs`; shared_module:IsoDate (`now`, `parse`).

### shared_module: CrashReporter
- **unit_id**: shared_module:CrashReporter
- **Source file**: app/src/main/java/com/binge/tv/data/Ops.kt (lines 36-75)
- **Purpose**: "Crashes go to the admin panel's Errors tab (POST /api/ops/errors), like the website and the Apple TV: written to a file as the app dies, sent on the next launch. Also 'no server could play', once a day per episode" (:36-38).
- **Dependent units**: application:BingeApplication (`install(this)` in `onCreate`, MainActivity.kt:42), screen:PlayerScreen via `PlayerModel` (`report("Fire TV: no server could play …", "Raced: …", "fire-tv/player")`, PlayerModel.kt:304)
- **Android APIs / capabilities** (Native-Capability Triage):
  - `java.io.File` in `context.cacheDir` (`readText`, `writeText`, `delete`) → `@amazon-devices/kepler-file-system`, `add_dependency` (platform-package table: File I/O).
  - `Thread.setDefaultUncaughtExceptionHandler` (chaining the previous handler) → `manual_review`, confidence low. The KB only shows that the RN runtime defines a global error handler (`setGlobalHandler`, react_native_for_vega_crash_guardrails.md §1); it documents no way to hook it for reporting, and a native crash can't be caught from JS. TM candidate: none (a JS-side hook is the likely path, to be confirmed by a developer).
  - `BuildConfig.VERSION_NAME` / `VERSION_CODE` (build.gradle.kts:37-38: versionCode 2, versionName "2.0") → `--build-version` / `--build-number` at build time (port_tv_app_to_vega_app_versioning_mapping.md); at runtime the app's version is read from `package.json` / `manifest.toml` (vega_system_info_api.md:73).
  - OkHttp `Request.Builder` + `Net.send` → `fetch` (shared_module:Net).
- **Action**: rewrite into `src/lib/crashReporter.ts` (`{name}` = `crashReporter`); the uncaught-error hook is `manual_review`
- **Confidence**: medium
- **Notes**:
  - `install(context)` (:42-51): target file `{cacheDir}/last-crash.txt`; send anything left there from the last run; then wrap the default uncaught-exception handler so a crash first writes `"Crashed: {class name}: {message}\n{stack trace, first 4000 chars}"` to the file, then calls the previous handler.
  - `sendPending(target)` (:53-58): read the file (missing or blank → nothing), delete it, `report("Fire TV app: {first line}", {the other lines joined by \n})`.
  - `report(message, stack = null, place = "fire-tv")` (:60-74): body `{ message: first 1000 chars, stack: first 4000 chars or "", url: place, release: "android-{versionName}-{versionCode}" }`; in the background, `POST {Config.siteUrl}/api/ops/errors` with `Content-Type: application/json`, `User-Agent: binge-fire-tv/{versionName}`, and `Authorization: Bearer {accessToken}` when a session is valid (`Supabase.validSession()`, failures ignored). Every error is ignored; the response is not read (API.md: "ignored").
  - The `release` string and the User-Agent carry the FOS platform names ("android-…", "binge-fire-tv/…"). They are values the server stores, so a Vega build needs its own; which ones is a product decision → `manual_review`.
  - Calls: shared_module:Net (`send`, `toJson`, `Config.siteUrl`), shared_module:AppModel (`scope`), persistence unit `Supabase` (`validSession`).

### shared_module: Seasonal
- **unit_id**: shared_module:Seasonal
- **Source file**: app/src/main/java/com/binge/tv/data/Seasonal.kt (lines 6-236)
- **Purpose**: "The seasonal row on the Movies and Series tabs: what's relevant this time of year (horror in October, Christmas after Thanksgiving, romance before Valentine's Day…), picked from today's date so the row and its title change by themselves. Same calendar as the website's src/utils/seasonal.js and the Apple TV's Data/Seasonal.swift — keep the three in sync" (:6-10). Also orders that row by the profile's taste.
- **Dependent units**: shared_module:Rows (`row(kind, kids)` from `browse`, Catalog.kt:100), screen:BrowseScreen (`Taste.of`, `sorted`, Home.kt:260-261)
- **Android APIs / capabilities**: `java.util.Calendar` / `GregorianCalendar` (local calendar days, day arithmetic, day of week, days in a month) → JS `Date` in local time (`new Date(y, m - 1, d)`, `setDate(getDate() + n)`, `getDay()`). Note `Calendar.SUNDAY` = 1 … `SATURDAY` = 7 where JS `getDay()` gives 0 … 6: convert, don't copy the numbers. `Math.pow` → `Math.pow`. No platform capability. `rewrite`.
- **Action**: rewrite into `src/lib/seasonal.ts` (`{name}` = `seasonal`)
- **Confidence**: high
- **Notes**:
  - Models: `Day { year, month (1-12), day }`, compared by `year × 10000 + month × 100 + day`; `plus(days)` adds days in the local calendar (:14-27). `Season { id, window(year) → [first, last] inclusive, title(day, kind), movie?, tv?, kids? }` (:29-36). `Pick { id, title, params }` (:38).
  - Date helpers: `nthWeekday(year, month, weekday, n)` (:41-50): the nth given weekday of the month, `n = -1` the last. `easter(year)` (:53-59): Western Easter, anonymous Gregorian algorithm (transcribe the integer arithmetic exactly; month `n / 31`, day `n % 31 + 1`, integer division). Thanksgiving = 4th Thursday of November; Memorial Day = last Monday of May; Mother's Day = 2nd Sunday of May; Father's Day = 3rd Sunday of June; last of February = March 1 minus one day (:61-65).
  - Keyword sets (TMDB keyword ids, "checked against TMDB (2026-10-31)", joined with `|`, :69-76): spookyTv = `with_keywords` 3335|3358|12377|3133|12564|616, `without_genres` 10762,10766, `vote_count.gte` 100; spookyKids = `with_keywords` 3335|3358|616|162846; christmas 207317|1991; blackHistory 4098|270891|256015|190675; sports 6075|6496|579|1480; snow 10794|1442; summer 13088|14714|966.
  - Seasons, in priority order (:80-168). Params are added to TMDB discover; "—" = none for that type (the season is skipped for it):

    | id | window (inclusive) | title | movie | tv | kids |
    |---|---|---|---|---|---|
    | halloween-night | Oct 25 – Oct 31 | "Happy Halloween" on the 31st, else "Halloween Week" | `with_keywords` 3335, `vote_count.gte` 100 | spookyTv | spookyKids |
    | spooky-season | Oct 1 – Oct 24 | "Spooky Season" | `with_genres` 27, `vote_count.gte` 500 | spookyTv | spookyKids |
    | thanksgiving | Nov 1 – Thanksgiving | on the day "Happy Thanksgiving"; else series "Comfort TV for Thanksgiving"; else from Thanksgiving − 6 days "Thanksgiving Week"; else "Thanksgiving Movies" | `with_keywords` 4543, `vote_count.gte` 30 | `with_genres` 35, `without_genres` 16,10762,10764, `vote_count.gte` 500 | `with_keywords` 4543 |
    | christmas | Thanksgiving + 1 – Dec 25 | November "The Holidays Start Now"; from the 24th "Merry Christmas"; from the 18th "Countdown to Christmas"; else series "Christmas Shows", movies "Christmas Movies" | `with_keywords` christmas, `without_genres` 27, `vote_count.gte` 100 | `with_keywords` christmas, `vote_count.gte` 10 | `with_keywords` christmas |
    | new-year | Dec 26 – Jan 1 (next year) | January "Happy New Year"; else series "Binge a Limited Series", movies "Ring In the New Year" | `with_keywords` 613, `vote_count.gte` 50 | `with_type` 2, `sort_by` vote_average.desc, `vote_count.gte` 500 | — |
    | valentines | Feb 1 – Feb 14 | from the 11th "Date Night for Valentine's", else "Valentine's Day Romance" | `with_genres` 10749, `vote_count.gte` 500 | `with_keywords` 9840, `with_genres` 18\|35, `vote_count.gte` 100 | — |
    | black-history-month | Feb 15 – last of Feb | "Celebrating Black History Month" | `with_keywords` blackHistory, `vote_count.gte` 200 | `with_keywords` blackHistory, `vote_count.gte` 10 | — |
    | winter | Jan 2 – Jan 31 | "Snowed In" | `with_keywords` snow, `vote_count.gte` 300 | `with_keywords` snow, `vote_count.gte` 20 | `with_keywords` snow |
    | easter | Easter − 7 – Easter | on Easter "Happy Easter", else "Easter Favorites" | `with_keywords` 9921\|9923, `vote_count.gte` 20 | — | `with_keywords` 9921\|9923 |
    | may-the-4th | Apr 28 – May 4 | "May the 4th Be With You" | `with_companies` 1, `vote_count.gte` 500 | `with_companies` 1, `vote_count.gte` 20 | — |
    | mothers-day | Mother's Day − 6 – Mother's Day | "Mother's Day Movies" | `with_keywords` 240315, `without_genres` 27,28,53,878, `vote_count.gte` 300 | — | — |
    | fathers-day | Father's Day − 6 – Father's Day | "Father's Day Movies" | `with_keywords` 240119\|240303, `without_genres` 27,53, `vote_count.gte` 500 | — | — |
    | fourth-of-july | Jun 28 – Jul 4 | "Fourth of July Movies" | `with_keywords` 159743\|235503, `vote_count.gte` 50 | — | — |
    | shark-week | Jul 20 – Jul 31 | "Shark Week" | `with_keywords` 15097, `vote_count.gte` 100 | `with_keywords` 15097, `vote_count.gte` 1 | `with_keywords` 15097 |
    | pride | Jun 1 – Jun 30 | "Pride Month" | `with_keywords` 158718\|156501, `vote_count.gte` 500 | `with_keywords` 158718, `vote_count.gte` 20 | — |
    | march-madness | Mar 1 – Apr 7 | "March Madness" | `with_keywords` sports, `vote_count.gte` 300 | `with_keywords` sports, `vote_count.gte` 20 | `with_keywords` sports |
    | spring | Apr 8 – Memorial Day − 1 | series "Feel-Good Comedies for Spring", movies "Spring Break Road Trips" | `with_keywords` 7312\|158054, `vote_count.gte` 500 | `with_genres` 35, `without_genres` 16,10762,10764, `vote_count.gte` 300 | `with_keywords` 7312 |
    | summer | Memorial Day – Aug 14 | series "Summer Binge", movies "Summer Blockbusters" | `with_genres` 28\|12, `vote_count.gte` 3000 | `with_keywords` summer, `vote_count.gte` 20 | `with_keywords` summer |
    | back-to-school | Aug 15 – Sep 7 | "Back to School" | `with_keywords` 6270\|187282\|3616, `without_genres` 27, `vote_count.gte` 500 | `with_keywords` 6270\|3616, `vote_count.gte` 50 | `with_keywords` 6270\|187282 |
    | fall | Sep 8 – Sep 30 | "Cozy Fall Mysteries" | `with_genres` 9648, `vote_count.gte` 1000 | `with_genres` 9648, `vote_count.gte` 200 | — |
  - `pick(kind, kids = false, today = Day.today())` (:170-182): the first season whose window, for this year or last year (a window can cross New Year), holds today and that has params for the profile (kids → `kids`, else `movie` or `tv` by kind); none → null. Returns `{ id, title(today, kind), params }`. Note that a kids profile gets the season's `kids` params on both tabs.
  - `row(kind, kids, today)` (:226-235): no pick → null. Params = `sort_by=popularity.desc`, `include_adult=false`, then for kids: movies `with_genres=10751|16`, `certification_country=US`, `certification.lte=PG`, `vote_count.gte=30`; series `with_genres=10762|10751`, `vote_count.gte=1`; then the pick's params (later keys win). Row `RowSpec("seasonal-{id}", title, kind, "discover/{movie|tv}", params)`.
  - `Taste` (:186-207): `{ genres: string[] (top 8, lowercase), languageShare: { [lang]: number } }`; `isEmpty` when both are empty. `Taste.of(history)`: the first 40 titles, weight `max(0.25, 0.9^index)`; each title's comma-separated genres (trimmed, lowercased, empties dropped) add the weight; its `originalLanguage` (when not empty) adds the weight; genres sorted by score descending, then name ascending, top 8; `languageShare` = each language's score ÷ the total weight (empty when the total is 0).
  - `sorted(items, taste)` (:212-222): empty items or empty taste → unchanged. Genre weight = `1 − index / genres.length` by rank. Each title's score = the best weight among its genres (0 when none) + (non-English: `languageShare[language]` or 0; a null language counts as "en") + `0.75 × (1 − index / items.length)`. Sort descending, stable (ties keep TMDB's order).
  - Calls: models `RowSpec`, `Title` (`genre`, `originalLanguage`), `MediaKind` (`tmdbPath`).

### shared_module: Collections
- **unit_id**: shared_module:Collections
- **Source file**: app/src/main/java/com/binge/tv/data/Collections.kt (lines 15-171: `CollectionsFile`, `CollectionSet`, `Collections`, `CollectionFeed` and its private TMDB shapes)
- **Purpose**: "The website's ready-made sets (Marvel Studios, Christmas, Malayalam classics, All-time top 100…). The list is the site's own /collections.json (scripts/generate-collections.js), read here too, so a new set needs no app update. Each set is live TMDB queries, so new releases join by themselves; titles are matched to the catalog like every row (Catalog.match: release window, the profile's maturity level). Twins: the website's src/utils/collections.js, Apple TV's Data/Collections.swift" (:15-21). Loads the list once, and gives each set a feed that loads its titles page by page.
- **Dependent units**: screen:CollectionsScreen (`load`, ui/Collections.kt:60; `visible`, :77; `feed` + `loadMore` per card, :97-98), screen:CollectionScreen (`feed`, `loadMore`, `items`, `done`, `loading`, `failed`; ui/Collections.kt:119-159)
- **Android APIs / capabilities**: `java.time.LocalDate.now()` / `plusDays` / `toString()` (`fill`, :70-71) → JS `Date` in local time formatted `YYYY-MM-DD` (CLAUDE.md: dates for TMDB queries are the viewer's local date, never the UTC one). `kotlinx.coroutines.sync.Mutex.tryLock` (:103, :106) → an in-flight boolean (JS is single-threaded: a second `loadMore` while one runs returns at once). Compose `mutableStateListOf` / `mutableStateOf` on the feed (:93-99) → the feed must notify its readers (a subscribe/listener or a hook around it) so cards and the grid re-render as titles arrive. `async`/`awaitAll` → `Promise.all`. No platform capability. `rewrite`.
- **Action**: rewrite into `src/lib/collections.ts` (`{name}` = `collections`)
- **Confidence**: high (fixtures `analysis/fixtures/collections_json.json`, `collection_86311.json`, and the TMDB fixtures API.md:170-171 lists)
- **Notes**:
  - Models (`plainJson`: camelCase keys as written in the file, unknown keys ignored):
    - `CollectionsFile { groups: Group[] = [], collections: CollectionSet[] = [] }`, `Group { id, title }` (:22-32). The captured file: `version` 1, 9 groups ("Around the world", "Franchises", "Holidays", "Top lists", "Moods & themes", "Studios", "Directors", "Stars", "Decades"), 127 sets, 22 of them `mature`.
    - `CollectionSet { id, group, title, subtitle, sources: Source[] = [], order?: string, limit?: number, mature = false }` (:34-44).
    - `Source { type, media, params: {[k]: string} = {}, path?, ids: number[] = [], id?, job?, minVotes = 0 }` (:46-55).
    - TMDB shapes read here (TMDB snake_case through the `json` decoder): `PagedItems { results: TmdbItem[], total_pages? }`, `CollectionParts { parts: TmdbItem[] }`, `Credits { crew: Credit[] }`, `Credit { id, title?, poster_path?, backdrop_path?, release_date?, original_language?, job?, vote_count? }` → a `TmdbItem` (:79-87). `TmdbItem.date` = `release_date ?? first_air_date` (Tmdb.kt:23).
  - `visible(restricted)` (:28-31): each group with its sets in file order, leaving out `mature` sets when `restricted`; groups left empty are dropped.
  - `Collections.load()` (:61-65): once per app run (cached after the first success): `GET {DebugLaunch.collectionsUrl ?? Config.siteUrl + "/collections.json"}` through `Net.text` (any status but 200, or an error → null); parse; a parse failure → null (not cached).
  - `fill(params, today)` (:67-71): in every value, `{today}`, `{today+N}`, `{today-N}` become the local date N days away as `YYYY-MM-DD`.
  - `feed(set, maturity)` (:74-76): one `CollectionFeed` per `"{set.id}|{maturity}"`, kept for the app's run, "so going back shows what was loaded".
  - `CollectionFeed` (:92-147): state `items` (Title[]), `done` (true at once when the set has no sources), `loading`, `failed`; per source a next page (starts 1) and a "more" flag; a `seen` set of `"{kind.raw}:{tmdbId}"`.
    - `loadMore()` (:105-122): returns at once when done or already loading. Up to 4 batches: append each batch's titles; stop once a batch added something or the feed is done. Any error → `failed = true` (the titles already loaded stay).
    - `batch()` (:124-147): read every source that still has more, in parallel, each at its next page; advance each page and set its "more" flag; pair each item with its kind (`media == "tv"` → TV, else MOVIE); drop items already `seen`; with `order == "release"`, sort the batch by date (missing dates last as "9999"); match movies and series to the catalog in parallel (`Catalog.match(items, kind, maturity)`: release window and maturity applied there); then in the batch's order mark each item seen and keep its catalog title (when matched) while the feed is under `limit`. `done` = the limit reached or no source has more.
    - `read(source, page)` (:149-170):
      - `discover`: `GET discover/{media}` with `include_adult=false`, `sort_by=popularity.desc`, then the source's params with `{today…}` filled (the source's own keys win), and `page`; more while `page < min(total_pages ?? 1, 500)`.
      - `list`: `GET {path without a leading "/"}` with only `page` (a list source's `params` are not sent); more as above.
      - `collection`: for each id `GET collection/{id}` → `parts` (a failed one counts as none), all sorted by date (missing last); no more pages.
      - `titles`: for each id `GET {media}/{id}` (failed ones skipped), in the given order; no more pages.
      - `person`: no `id` → nothing. `GET person/{id}/{tv|movie}_credits` (`tv` when `media == "tv"`) → `crew` entries whose `job` equals the source's `job` and whose `vote_count` (0 when missing) is at least `minVotes`, sorted by date (missing last); no more pages.
      - any other type → nothing.
  - Calls: shared_module:Net (`text`, `plainJson`, `Config.siteUrl`), shared_module:DebugLaunch (`collectionsUrl`), shared_module:Tmdb (`get`), shared_module:Catalog (`match`), shared_module:Maturity; models `TmdbItem`, `Title`, `MediaKind`.

### shared_module: SportsFeed
- **unit_id**: shared_module:SportsFeed
- **Source file**: app/src/main/java/com/binge/tv/data/Sports.kt (lines 55-504: `SportStream`, `SportGame` and `SportsFeed`; lines 15-53 are shared_module:Scoreboard)
- **Purpose**: "The same three feeds the website's Sports page uses, fetched directly, merged into one entry per game; each game's feeds become the servers raced by the player, exactly like movie servers" (:118-120). There are four sources in the code: PPV, StreamFree, TimStreams events, and college games on the TV channels TimStreams carries, joined with ESPN's college scoreboards.
- **Dependent units**: screen:SportsScreen (`load`, Sports.kt:192; `servers`, :166, :177; `tokens`, :149; the `SportGame` model throughout), screen:SearchScreen (`recent`, `servers`, Search.kt:94, :103), screen:MultiviewScreen (`servers(game, limit)`, Multiview.kt:123, :239; `MultiviewScreen(games: List<SportGame>)`, :300), screen:PlayerScreen (`recent`, `servers`, PlayerModel.kt:588, :600; `PlayRequest.game`, player/Servers.kt:26), shared_module:Nav (`Screen.Multiview(games: List<SportGame>)`, App.kt:81-93)
- **Android APIs / capabilities**:
  - `Net.text(url, headers)` (shared_module:Net → `fetch`) with `Accept: application/json` and `User-Agent: Mozilla/5.0 (Linux; Android) binge.` (:163). `rewrite`. The networking mapping says nothing about a `User-Agent` request header; check on the device that it is sent as given and that PPV still answers.
  - `plainJson.parseToJsonElement` and the readers `obj`, `arr`, `str` (a non-empty string only), `num`, `truthy` (:167-171) → `JSON.parse` and plain property reads with the same rules. `truthy` is true for a boolean `true`, the string `"1"` or `"true"`, or a number above 0. `rewrite`.
  - Kotlin coroutines (`async`, `coroutineScope`, `withContext(Dispatchers.Default)`, :142-160, :309) → `async`/`await` and `Promise.all` (`port_tv_app_to_vega_native_state_management_mapping.md`, rule 4: "Do not attempt to replicate Android threading"). `rewrite`. The FOS app moved the parsing and the merge off the main thread because "on a Fire TV this took seconds and froze the remote" (:132-133). On Vega they run on the one JS thread, so measure the merge (~300 listings compared pairwise, :156) on the device. The performance KB's `useTransition` keeps the state update that shows the result non-urgent.
  - `@Volatile` fields (:135-136) → plain module variables. `HashMap` / `HashSet` / `LinkedHashSet` → `Map` / `Set` (a JS `Set` keeps insertion order, like `LinkedHashSet`). Kotlin `Regex` → `RegExp`, with `RegexOption.IGNORE_CASE` as the `i` flag. `rewrite`.
  - `java.time` (:216-219, :311-312, :334): `OffsetDateTime.parse` of ESPN's ISO date → `Date.parse`, `rewrite`. The US Eastern conversions are `ZoneId.of("America/New_York")`: a TimStreams wall-clock time read as Eastern, and today's and tomorrow's Eastern dates as `yyyyMMdd`. They need a time-zone database, and no KB entry covers time zones (a grep for `timeZone|ZoneId|America/New_York` in the port KB returned nothing). The web-standard tool is `Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York' })`, and Hermes' `Intl` support on Vega is unconfirmed (as for PlaybackPrefs). **manual_review** until checked on the device.
  - `java.util.UUID.randomUUID()` (:198, :397) is the id of a PPV or StreamFree listing that has neither an id nor a name. No KB mapping (the KB mentions `randomUUID` only in skill telemetry text). It is not a platform capability: any unique string does. `rewrite`.
  - `BuildConfig.DEBUG` with `android.util.Log.i("binge-sports", …)` (:151), the feed counts → `if (__DEV__) console.log(…)`. `rewrite`.
  - No platform package.
- **Action**: rewrite into `src/lib/sportsFeed.ts` (`{name}` = `sportsFeed`)
- **Confidence**: medium (the Eastern time conversions depend on `Intl` time zones on Vega; the rest is plain logic)
- **Notes**:
  - `SportStream { label, embed? }` (:55-63). Two streams are equal when label and embed are equal (Kotlin data class); the merge relies on this. `switchKeys`: a label starting with "PPV" → `sports:ppv`; containing "TimStreams" → `sports:timstreams`; else `sports:streamfree`. These are the admin switches in `server_config`, "same keys as the website's sportsSwitchKeys" (:56).
  - `SportGame { id, title, category, startsAt?, endsAt? (ms), alwaysLive = false, teams?: [home, away], logos?: [home?, away?], poster?, streams = [], tag?, colors? }` (:68-81).
    - Two games are equal when their ids are (:82-83). `game in multi` and `multi - game` on the Sports screen depend on this, so compare by `id` in TypeScript.
    - `isLive` (:85-91): `alwaysLive` → true; no `startsAt` → false; else `startsAt <= now + 10 min` and `now <= (endsAt ?? startsAt + 3 h)`.
    - `teamTokens` = `tokens(teams, title)`, `sides` = `sides(teams, title)`, `titleKey` = the title lowercased, keeping only letters and digits (Kotlin `isLetterOrDigit`, Unicode-aware). Each is worked out once per game, because "the merge and the Sports screen compare these thousands of times, and recomputing them froze the app on a Fire TV (ANRs)" (:92-96). Compute them once per object in TypeScript too.
    - `is247` = `alwaysLive` or `tag` contains "24/7".
    - `league` (:99-115), "same rules as the site's inferLeague": a `tag` that isn't 24/7 → `LEAGUE_NAMES[tag uppercased] ?? tag` (NCAAF and CFB → "College Football", NCAAB and CBB → "College Basketball", :66). Else `is247` → "24/7 Channels". Else, with team tokens: "American Football" → "NFL" when both tokens are in `nflTeams`, else "College Football"; "Basketball" with both in `nbaTeams` → "NBA"; "Hockey" with both in `nhlTeams` → "NHL"; "Baseball" → "MLB". Otherwise the category.
  - Team nickname sets (:122-124), copied as written: `nflTeams` (32: cardinals … commanders, including "49ers"), `nbaTeams` (30: hawks … wizards, including "76ers"), `nhlTeams` (32: ducks … mammoth).
  - Category tables:
    - PPV (:125-126): Ice Hockey → Hockey; Football → Soccer; MMA, Boxing and Wrestling → Combat Sports; Motorsport and Motorsports → Racing. Any other name is kept.
    - Game length in hours (:127-128): Basketball 3, Soccer 2.25, American Football 3.5, Baseball 3.5, Hockey 3, Combat Sports 5, Tennis 3, Golf 5, Racing 3, Rugby 2, Cricket 8. Anything else 3.
    - StreamFree (:129-130): soccer, basketball, hockey, baseball, racing, tennis and cricket → the same word capitalised; combat → Combat Sports; football → American Football. Anything else "Other".
    - TimStreams genres (:211-212): 1 Soccer, 2 Racing, 3 and 6 Combat Sports, 7 Basketball, 8 American Football, 9 Baseball, 10 Tennis, 11 Hockey, 12 Darts, 13 Cricket, 15 and 16 Rugby. Anything else "Other".
    - TimStreams league names (:213-215): National Basketball Association → NBA, National Football League → NFL, NCAA Football → College Football, National Hockey League → NHL, Major League Baseball → MLB, Major League Soccer → MLS, UEFA Champions League → Champions League, La Liga → LaLiga, Ligue One → Ligue 1. Any other name is kept.
  - `load()` (:140-160):
    1. Fetches the four feeds at once. A TimStreams or TV-channel failure counts as no games; PPV and StreamFree give no games when their fetch fails, through `fetch`.
    2. Reads `ServerSwitches.disabledServers()`.
    3. Joins the lists in a fixed order: PPV, StreamFree, TimStreams, TV channels. "A fixed order, never arrival order (a game's id comes from its first listing)" (:148-150).
    4. Drops each game's streams whose switch key is disabled, and games left with none.
    5. Merges (below) and sorts live games first, then by `startsAt` (none last).
    6. Keeps the result as `latest`, with the time.
  - `recent()` (:137-138): `latest` when it is non-empty and under 2 minutes old, else `load()`. Search and the player use it.
  - `fetch(url)` (:162-165): `Net.text` with the headers above. No body → null; a body that isn't JSON → null.
  - `date(v)` (:172): missing, non-numeric or ≤ 0 → null; above 1e11 → already milliseconds; else seconds × 1000.
  - **PPV** (:174-206), `GET https://api.ppv.st/api/streams` → `streams[]`, one entry per category.
    - Per stream: skip without `iframe`. The category name is the stream's `category_name`, else the category's `category`, else "Other". Skip "24/7 Streams".
    - `alwaysLive` = the category's or the stream's `always_live` is truthy. `ends_at` → `endsAt`. Skip one that isn't always live and has ended.
    - Servers: `PPV · {source_tag}` (or "PPV") with the `iframe`, then each `substreams[]` entry whose `iframe` differs: `PPV · {its source_tag}` or "PPV mirror".
    - Game: id `ppv:{id ?? name ?? a random id}`, title `name ?? "Live"`, category through the PPV table, `startsAt` from `starts_at`, `poster`, `tag`, `colors` (the `colors[]` strings, null when empty).
  - **StreamFree** (:372-406), `GET https://streamfree.top/api/v1/streams` → `streams[]`.
    - Embeds, in this order, each once and only `http…`: `iframe`; then every entry of `additional_sources[]` and `sources[]` (a plain string, or an object's `url`, else its `iframe`); then `embed_url`. None → skip. "Its embeds have changed shape more than once (as on the website) … Every shape is read" (:379-382).
    - An object entry's `url` → `quality` gives that server's label.
    - Category through the StreamFree table. `startsAt` = `match_timestamp`, `endsAt` = start + length. A start more than 2 days ago means a 24/7 channel: no start and no end (:391-392). Skip one that has ended.
    - `teams` = [`team1.name`, `team2.name`] when both are there, and then `logos` = [`team1.logo`, `team2.logo`]. `poster` = `thumbnail_url`, `tag` = `league`, `alwaysLive` when there is no start, id `streamfree:{id ?? name ?? a random id}`, title `name ?? "Live"`.
    - Server labels: `StreamFree {quality}` when known, else `streamfreeLabel(url, index, count)` (:408-413): a `(2160|1080|720|480)p` in the URL → "StreamFree 4K" for 2160p, else "StreamFree 1080p" and so on; else "StreamFree {index + 1}" when there are 2+, else "StreamFree".
  - **TimStreams events** (:254-284), `GET https://tim-streams.com/api/live-upcoming`.
    - League names come from `genres[].sub_categories[]`, keyed `"{genre id}:{sub-category id}"`.
    - Per event: category from `genre`. `startsAt` = the first 16 characters of `time` (`yyyy-MM-ddTHH:mm`) read as US Eastern, "times in US Eastern without an offset" (:209-210). `endsAt` = start + length. Skip one that has ended.
    - Servers: the free streams (with a `url`, not `vip`) labelled `TimStreams · {name ?? "Live"}`, each URL repaired (below). None → skip.
    - Title `name ?? "Live"`. "Away @ Home": split on `\s+@\s+`, and two parts give `teams` = [home, away].
    - `poster` = `logo`; a relative one gets `https://tim-streams.com/` in front. id `timstreams:{url ?? name}`. `alwaysLive` when there is no start. `tag` = the league name through the TimStreams league table.
  - **Repairing TimStreams addresses** (:220-247). Since 2026-12-08 its `/channels` lists nearly every stream without the `/` after the host ("222 of 223", :221).
    - Known hosts (`timHosts`): `prodigyliquise.ddns.net`, plus the host of every well-formed stream URL in the same response, one whose path starts with `/` and a character other than `?` or `#`.
    - `repairTimUrl`: a URL whose host part starts with a known host (ignoring case) and goes on with characters that include no `.` or `:` gets a `/` after the known host. The source's example: `https://prodigyliquise.ddns.netaqwidk96-2985` → `https://prodigyliquise.ddns.net/aqwidk96-2985`. Any other URL is left alone.
  - **College games on TV channels** (:286-370). "Most college games are on no feed's schedule, but many air on a national network TimStreams carries live" (:287-288).
    - Schedules: College Football (American Football, `football/college-football`, `groups=80`, the current week, up to 7 days ahead); College Basketball (Basketball, `basketball/mens-college-basketball`, `groups=50`, today and tomorrow, up to 30 h ahead); Women's College Basketball (Basketball, `basketball/womens-college-basketball`, `groups=50`, today and tomorrow, up to 30 h ahead). "Today and tomorrow" are Eastern dates as `yyyyMMdd`.
    - Requests: `GET https://site.api.espn.com/apis/site/v2/sports/{path}/scoreboard?[dates={yyyyMMdd}&]groups={groups}&limit=500` (football without `dates`), and `GET https://tim-streams.com/api/channels` (`channels[]` by `name`). No channels → no games.
    - Per ESPN event: skip without an `id` or a first competition, when final (`status.type.state` "post"), or when already seen. The start is `date` (a 17-character `…THH:mmZ` gets `:00` before the `Z`). Skip one further ahead than the schedule allows.
    - Networks: the national `broadcasts[].names[]` (`market` "national") through the channel table, kept when the channel list has them, each once. The table: ESPN, ESPN2, ESPNU, ESPNEWS, SEC Network, ACC Network, TNT, TBS, CW, ABC, CBS and NBC as themselves; BTN → Big Ten Network; CBSSN → CBS Sports Network; FS1 → Fox Sports 1; FS2 → Fox Sports 2; truTV → TruTV; USA Net → USA Network; Fox and FOX → Fox. No network → skip. Home and away are the competitors' `team` objects.
    - Over-the-air networks (ABC, CBS, Fox, NBC, CW) are dropped from a game when another listed game is on the same network within 3 hours: "listed only with nothing else of ours on that network within 3 hours" (:302-304).
    - Servers: each network's free streams labelled `{network} · TimStreams`, or `{network} {n} · TimStreams` when the channel has 2+. None → skip.
    - Game: names are `location ?? shortDisplayName ?? displayName ?? "TBD"`. Title "{away} at {home}", id `tvchannel:{league}:{away}-{home}:{start in minutes}`, `endsAt` by length, `teams` = [home, away], `logos` = [home `logo`, away `logo`], `tag` = the league. `colors` = [`#{home color}`, `#{away color}`] when both are 6 hex digits.
  - `tokens(teams, name)` (:415-428): a team's nickname is the last word of its lowercased name, split on `[^a-z0-9]+`. With `teams`, the set of both nicknames. Else, in the title padded with a space each side, the first of " vs. ", " vs ", " v ", " at ", " @ ", " - " that splits it into exactly two parts; the left part is taken after its last ":". Both nicknames, or null.
  - `sides(teams, title)` (:430-446): each side as its set of words: lowercased, split on non-word characters, longer than 1 letter, without the filler words state, university, univ, college, fc, cf, sc, afc, club, the, of, de, united, city, real, st, u. With `teams`, both sides when neither is empty, else null (no fallback to the title). Else the same separators on the title.
  - `sameMatchup(a, b)` (:448-453): each side of one shares a word with a side of the other, in either order ("Iowa State Cyclones at BYU Cougars" = "BYU vs Iowa State").
  - `merge(listings)` (:455-482), in listing order. A listing matches the first kept game that is not more than 3 hours apart from it (when both have starts) and has equal team tokens, or else (both have sides) the same matchup, or else the same `titleKey`.
    - No match: it becomes a new game.
    - A match: the game gains the listing's streams it doesn't have yet. It keeps its own teams, logos, poster, tag and colours, taking the listing's only where its own are missing. Its category is replaced only when it is "Other". `alwaysLive` stays true only when both are.
  - `servers(game, limit = 10)` (:486-495): cached for 90 s by `"{id}:{limit}"`; empty results are not cached. "focusing a card and then pressing Play shouldn't resolve the same streams twice" (:488).
  - `resolve` (:497-503): each stream's embed once, in feed order, as [label, url]. They are ranked by shared_module:SportsMemory `rank` (by label: "feed families that played here go first"), cut to `limit`, and each becomes a `StreamServer(url, label)` whose address is the embed itself.
  - Data: `analysis/API.md` (the SportsScreen row) has the response shapes. The fixtures are `analysis/fixtures/api_streams.json` (PPV), `api_v1_streams.json` (StreamFree), `api_live_upcoming.json` and `api_channels.json` (TimStreams), and `apis_site_v2_sports_basketball_mens_college_basketball_scoreboard.json` (an ESPN college scoreboard).
  - Calls: shared_module:Net, shared_module:ServerSwitches, shared_module:SportsMemory, shared_module:StreamServer.

### shared_module: AskBinge
- **unit_id**: shared_module:AskBinge
- **Source file**: app/src/main/java/com/binge/tv/data/Extras.kt (lines 55-86)
- **Purpose**: "Ask binge. (the site's Groq-backed /api/extras/ai/picks)" (:55). It sends what was typed to the website's AI search and returns the site's one-line summary plus its picks that binge. carries, each with the reason it was picked, within the profile's maturity level.
- **Dependent units**: screen:SearchScreen (`ask(q, AppModel.maturity)`, ui/Search.kt:74)
- **Android APIs / capabilities**:
  - OkHttp: a client copied from `Net.client` with a 30 s read timeout (:69), and a POST built and run with `execute()` inside `withContext(Dispatchers.IO)` (:72-74) → `fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body })` with `async/await` (`port_tv_app_to_vega_native_networking_mapping.md`; state-management mapping: `withContext(Dispatchers.IO)` → `await`). `rewrite`. The 30 s limit → `AbortController` + `setTimeout`, which the KB doesn't confirm for Vega's `fetch`. That is the same open check as shared_module:Net.
  - kotlinx.serialization `plainJson.decodeFromString<Response>` (:77) → `JSON.parse` with optional fields. "The site's API answers in camelCase (tmdbId), not the snake_case the Supabase decoder expects" (:75-76), so read the camelCase names as they are. `rewrite`.
  - `toJson(mapOf("q" to query))` (data/Supabase.kt:31, the persistence unit Supabase) → `JSON.stringify({ q })`. `rewrite`.
  - Coroutines `coroutineScope` + `async` (:71, :81-82) → `Promise.all`. `rewrite`.
  - No platform capability.
- **Action**: rewrite into `src/lib/askBinge.ts` (`{name}` = `askBinge`)
- **Confidence**: high
- **Notes**:
  - Models (:57-58): `Pick { tmdbId: number, mediaType: string, why?: string }`; `Response { summary?, picks?: Pick[], error? }`. The response has more fields (`intent`, `genres`, `related`, `discover`, `wanted`, `maxRuntime`, `minYear`, `languages`, and `raw` on each pick; API.md), and the app reads none of them.
  - `ask(query, maturity)` (:71-85):
    1. `POST {Config.siteUrl}/api/extras/ai/picks` with the body `{"q": query}`. Any HTTP status is read as a body; a network failure rejects with that error. The screen turns it into "Ask binge. isn't answering right now."
    2. A body that isn't this JSON → `BingeException("Couldn't get picks just now.")`.
    3. An `error` in the response → `BingeException(error)`, whose message the screen shows as written.
    4. The picks are split: `mediaType` "tv_show" → series, anything else → movies. Each is a stub TMDB item of that `tmdbId`, matched through `Catalog.match(items, kind, maturity)` (shared_module:Catalog), movies and series at the same time.
    5. Returns `[summary, list]`, where the list is the picks in the site's order that matched a catalog title (keyed `"{kind.raw}:{tmdbId}"`), each with its `why`. Unmatched picks are dropped.
  - `isConversational(query)` (:60-67) is defined but never called anywhere in the source: unused code, not ported.
  - Data: `analysis/fixtures/api_extras_ai_picks.json` (25 picks; API.md, SearchScreen row).
  - Calls: shared_module:Net (`client`, `Config.siteUrl`, `plainJson`, `BingeException`), shared_module:Catalog (`match`); persistence unit Supabase (`toJson`); models `TmdbItem`, `Title`, `MediaKind`, `Maturity`.

### shared_module: RecentSearches
- **unit_id**: shared_module:RecentSearches
- **Source file**: app/src/main/java/com/binge/tv/data/Library.kt (lines 266-279)
- **Purpose**: "Recent searches (per profile, this TV)" (:266): the profile's last 8 searches, newest first, kept on this TV only.
- **Dependent units**: screen:SearchScreen (`list`, ui/Search.kt:57, :121; `add`, :120; `clear`, :219)
- **Android APIs / capabilities**: persistence through `Prefs.string` / `Prefs.set` (the persistence unit Prefs, Step 7; `SharedPreferences` → `AsyncStorage`, `port_tv_app_to_vega_native_data_storage_mapping.md`). Reads here are synchronous, so they come from the Vega `Prefs`' in-memory copy loaded at startup, as recorded for the other `Prefs` readers. No platform capability of its own. `rewrite`.
- **Action**: rewrite into `src/lib/recentSearches.ts` (`{name}` = `recentSearches`)
- **Confidence**: high
- **Notes**:
  - Key `recentSearches.{profile id}`, or `recentSearches.none` without a profile (:270). The value is the searches joined by newlines.
  - `LIMIT` = 8 (:269).
  - `list(profile)` (:271): the stored text split on newlines, blank entries dropped; nothing stored → `[]`.
  - `add(query, profile)` (:272-277): trims; under 2 characters → nothing. Puts it first, removes any older entry equal to it ignoring case, keeps the first 8, and stores them.
  - `clear(profile)` (:278): removes the key (`Prefs.set(key, null)`).
  - Calls: persistence unit Prefs.

### shared_module: People
- **unit_id**: shared_module:People
- **Source file**: app/src/main/java/com/binge/tv/data/People.kt (lines 1-111; the models `CreditPerson` :9, `PersonPage` :11, `TitleCredits` :13-17, `TitlePeopleDetails` :19-22 and the private `PersonDetails` :24-46 are folded into this entry)
- **Purpose**: "A title's cast & crew (the Cast row) and a person's work (PersonScreen): the website's utils/people.js and the Apple TV's People.swift, same rules" (:7-8). `forTitle` lists a title's director (movies) or creators (series) and then its top-billed cast; `load` builds a person's page: name, photo, department, life line, biography and rows of their work that binge. carries, within the profile's maturity level.
- **Dependent units**: screen:TitleScreen (`forTitle`, ui/Title.kt:142; `CreditPerson` for the Cast row); screen:PersonScreen (`load`, `PersonPage`; named again when analyzed)
- **Android APIs / capabilities**:
  - Coroutines `coroutineScope` + `async` (:73, :79-88) → `Promise.all` (`port_tv_app_to_vega_native_state_management_mapping.md`: coroutines → async/await). `rewrite`.
  - `kotlin.text.Regex` with `IGNORE_CASE` (:65) → a JavaScript `RegExp` with the `i` flag; `\b` works the same for these ASCII words. `rewrite`.
  - kotlinx.serialization models (decoded by `Tmdb.get`, snake_case) → TypeScript types read from `JSON.parse` with optional fields. `rewrite`.
  - No platform capability.
- **Action**: rewrite into `src/lib/people.ts` (`{name}` = `people`)
- **Confidence**: high
- **Notes**:
  - Models: `CreditPerson { id, name, role, photo? }`; `PersonPage { name, photo?, department?, lifeLine?, biography, rows: LoadedRow[] }`; `TitleCredits { cast[]{ id?, name, character?, profile_path?, order? }, crew[]{ id?, name, job?, profile_path? } }`; `TitlePeopleDetails { credits?, created_by?[]{ id?, name, profile_path? } }`; `PersonDetails { id, name, biography?, birthday?, deathday?, place_of_birth?, profile_path?, known_for_department?, combined_credits?{ cast[], crew[] } }`, each credit `{ id, media_type?, title?, name?, character?, job?, episode_count?, vote_count?, genre_ids?, poster_path?, backdrop_path?, release_date?, first_air_date?, original_language? }`, turned into a `TmdbItem` (:42-43).
  - `forTitle(title)` (:50-63):
    1. No TMDB id → empty.
    2. `GET {movie|tv}/{tmdbId}?append_to_response=credits,images&include_image_language=en,null`: "the title page's own request (credits,images): cached, so no extra call" (:52). Same path and parameters as screen:TitleScreen's details request (ui/Title.kt:122), so shared_module:Tmdb's 30-minute cache answers it. Keep the two requests identical in the port so the cache still covers both. A failed request → empty.
    3. Series: every `created_by` entry with an id → role "Creator". Movies: every crew entry with `job == "Director"` and an id → role "Director".
    4. Cast: sorted by `order` (missing = 999), the first 20 with an id; the role is the character up to the first " / ", trimmed.
    5. Photos: `Tmdb.image(profile_path, "w185")`.
    6. Crew first, then cast; names must be non-empty; each person id once (the first kept).
  - `load(id, maturity)` (:73-97):
    1. `GET person/{id}?append_to_response=combined_credits`; a failure → null (fixture `analysis/fixtures/person_3223.json`, API.md:175).
    2. Acting credits: drop a character matching `\b(self|himself|herself|themselves|host|narrator|presenter|guest)\b` (any case), drop credits with genre 10767, 10763 or 10764 (talk, news, reality), and keep series only with 3+ episodes.
    3. Directing credits: crew with job "Director" on a movie, or job "Creator".
    4. `keep` (:68-71): movies and series only, sorted by `vote_count` (most first), each `"{media_type}:{id}"` once.
    5. The first 80 acting and the first 40 directing credits are matched to the catalog (`Catalog.match`, movies and series at the same time, a failure → empty) and ordered by their place in the credit list.
    6. Rows: "Movies with {name}", "Series with {name}", and the crew row titled "Directed and created by {name}" (both), "Created by {name}" (series only) or "Directed by {name}". The crew row comes first when `known_for_department` is "Directing" or "Writing", else last. Empty rows are dropped.
    7. Photo `Tmdb.image(profile_path, "h632")`.
  - `department` (:99-103): "Acting" → "Actor", "Directing" → "Director", "Writing" → "Writer", "Production" → "Producer", empty → null, anything else unchanged.
  - `lifeLine(born, died, place)` (:105-110): both dates → "{birth year} – {death year}" plus " · Born in {place}"; born only → "Born {YYYY-MM-DD}" plus " in {place}"; place only → "Born in {place}"; nothing → null.
  - Calls: shared_module:Tmdb (`get`, `image`), shared_module:Catalog (`match`); models `Title`, `MediaKind`, `TmdbItem`, `LoadedRow`, `Maturity`.

### shared_module: OutsideRatings
- **unit_id**: shared_module:OutsideRatings
- **Source file**: app/src/main/java/com/binge/tv/data/Extras.kt (lines 42-53)
- **Purpose**: A title's IMDb, Rotten Tomatoes and Metacritic scores, "looked up by the site's server (its OMDb key stays server-side) and cached in title_ratings" (:45). The title page shows them beside the meta line.
- **Dependent units**: screen:TitleScreen (`load`, ui/Title.kt:138; `imdbRating`, `rottenTomatoes`, `metacritic` in `OutsideRatingsRow`, :401-407)
- **Android APIs / capabilities**:
  - `Net.text(url)` (shared_module:Net, data/Net.kt:75) → `fetch` + `response.text()` (`port_tv_app_to_vega_native_networking_mapping.md`), with the same null-on-failure result Net records. `rewrite`.
  - kotlinx.serialization `json.decodeFromString<OutsideRatings>` (:49): the snake_case decoder (`imdb_rating` → `imdbRating`), ignoring unknown keys → `JSON.parse` and read `imdb_rating`, `imdb_votes`, `rotten_tomatoes`, `metacritic`. `rewrite`.
  - No platform capability.
- **Action**: rewrite into `src/lib/outsideRatings.ts` (`{name}` = `outsideRatings`)
- **Confidence**: high
- **Notes**:
  - Model (:43): `{ imdbRating?: number, imdbVotes?: number, rottenTomatoes?: number, metacritic?: number }`; the app never reads `imdbVotes`.
  - `load(title)` (:46-51): no TMDB id → null; `GET {Config.siteUrl}/api/extras/ratings?type={tv|movie}&tmdb={tmdbId}`, no auth; no body, or a body that doesn't decode → null; both `imdb_rating` and `rotten_tomatoes` missing → null (a Metacritic score alone is not shown).
  - Data: fixture `analysis/fixtures/api_extras_ratings.json` (API.md:128, :174): `{ source_key, imdb_id, imdb_rating: 6.9, imdb_votes: 108829, rotten_tomatoes: null, metacritic: 38, fetched_at }`.
  - Calls: shared_module:Net (`text`, `Config.siteUrl`, `json`); models `Title`, `MediaKind`.

### shared_module: Franchises
- **unit_id**: shared_module:Franchises
- **Source file**: app/src/main/java/com/binge/tv/data/Extras.kt (lines 88-127; the models `Curated` :90, `Order` :91 and the private `CollectionInfo` :107 are folded into this entry)
- **Purpose**: "Franchise watch order (same curated lists as src/utils/franchises.js)" (:88). For a movie, the films of its franchise that binge. carries, within the profile's maturity level: in release order and, for the three curated franchises, in story order too. Any other movie uses its TMDB collection in release order.
- **Dependent units**: screen:TitleScreen (`find(title, AppModel.maturity)`, ui/Title.kt:140; `Order` in `FranchiseSection`, :410-422)
- **Android APIs / capabilities**:
  - Coroutines `coroutineScope` + `async` + `awaitAll` (:109, :115) → `Promise.all` (`port_tv_app_to_vega_native_state_management_mapping.md`). `rewrite`.
  - kotlinx.serialization `CollectionInfo` (decoded by `Tmdb.get`) → `JSON.parse`, reading `name` and `parts[]`. `rewrite`.
  - No platform capability.
- **Action**: rewrite into `src/lib/franchises.ts` (`{name}` = `franchises`)
- **Confidence**: high
- **Notes**:
  - `Order { name, release: Title[], story?: Title[] }`.
  - The curated lists (:93-105), TMDB movie ids in order, copied exactly into the port:
    - "Marvel Cinematic Universe": release `[1726, 1724, 10138, 10195, 1771, 24428, 68721, 76338, 100402, 118340, 99861, 102899, 271110, 284052, 283995, 315635, 284053, 284054, 299536, 363088, 299537, 299534, 429617, 497698, 566525, 524434, 634649, 453395, 616037, 505642, 640146, 447365, 609681, 533535, 822119, 986056, 617126]`; story `[1771, 299537, 1726, 10138, 1724, 10195, 24428, 76338, 68721, 100402, 118340, 283995, 99861, 102899, 271110, 497698, 284054, 315635, 284052, 284053, 363088, 299536, 299534, 429617, 566525, 524434, 634649, 453395, 616037, 505642, 447365, 640146, 609681, 533535, 822119, 986056, 617126]`
    - "Star Wars": release `[11, 1891, 1892, 1893, 1894, 1895, 140607, 330459, 181808, 348350, 181812]`; story `[1893, 1894, 1895, 348350, 330459, 11, 1891, 1892, 140607, 181808, 181812]`
    - "Fast & Furious": release `[9799, 584, 9615, 13804, 51497, 82992, 168259, 337339, 384018, 385128, 385687]`; story `[9799, 584, 13804, 51497, 82992, 9615, 168259, 337339, 384018, 385128, 385687]`
  - `find(title, maturity)` (:109-126):
    1. Series, or no TMDB id → null.
    2. The movie's id is in a curated release list: match every listed id to the catalog (`Catalog.match` of stub `TmdbItem(id)`s, a failure → none). For each matched film, `GET movie/{id}` for its `poster_path` (all at once), shown at `Tmdb.POSTER` in place of the catalog's poster when TMDB has one. Return the franchise name, the release list and the story list, each in its list's order, keeping only matched films. No minimum count on this path.
    3. Otherwise: `GET movie/{tmdbId}` → `belongs_to_collection.id` (none → null); `GET collection/{id}` → `parts` that have a `release_date`, sorted by it; matched to the catalog; fewer than 2 → null; else the collection's name without " Collection", that list, and no story order.
  - Data: `analysis/fixtures/movie_1003596.json` (Avengers: Doomsday, not in the curated list; `belongs_to_collection` 86311) and `collection_86311.json` ("The Avengers Collection", 6 parts), so this title takes path 3 and its section is titled "The Avengers in order".
  - Calls: shared_module:Catalog (`match`), shared_module:Tmdb (`get`, `image`, `POSTER`); models `Title`, `TmdbItem`, `TmdbDetails`, `MediaKind`, `Maturity`.

### shared_module: Heatmap
- **unit_id**: shared_module:Heatmap
- **Source file**: app/src/main/java/com/binge/tv/ui/Heatmap.kt (lines 29-48; the `EpisodeHeatmap` composable at :50-86 is UI, described with screen:TitleScreen)
- **Purpose**: "Episode ratings at a glance (Apple TV's EpisodeHeatmap, the website's EpisodeHeatmap): a row per season, a cell per episode coloured by its TMDB rating, the episode you're on outlined" (:29-31). This object loads every season's episodes and gives each rating its colour.
- **Dependent units**: screen:TitleScreen (`load`, ui/Title.kt:129; `color` in `EpisodeHeatmap`, Heatmap.kt:58, :73)
- **Android APIs / capabilities**:
  - Coroutines `coroutineScope` + `async` + `awaitAll` (:33-36) → `Promise.all` (`port_tv_app_to_vega_native_state_management_mapping.md`). `rewrite`.
  - `androidx.compose.ui.graphics.Color` values (:39-47) → hex colour strings. `rewrite`.
  - No platform capability.
- **Action**: rewrite into `src/lib/heatmap.ts` (`{name}` = `heatmap`)
- **Confidence**: high
- **Notes**:
  - `load(tmdbId, seasons)` (:33-37): the first 40 season numbers given, each `GET tv/{tmdbId}/season/{n}` at the same time (one request per season; a failure counts as no episodes); seasons with no episodes dropped; sorted by season number. Returns `[seasonNumber, episodes[]]` pairs. Fixture `analysis/fixtures/tv_337372_season_1.json` (8 episodes, `vote_average` per episode).
  - `color(rating)` (:39-47): ≤ 0 → #FFFFFF at 12%; ≥ 8.6 → #1B6E3A; ≥ 8.0 → #2E9E4F; ≥ 7.0 → #C9D74A; ≥ 6.0 → #F5C451; ≥ 5.0 → #E8772E; below → #C0392B.
  - Calls: shared_module:Tmdb (`get`); model `TmdbSeason.Episode`.

### shared_module: PlayerModel
- **unit_id**: shared_module:PlayerModel
- **Source file**: app/src/main/java/com/binge/tv/player/PlayerModel.kt (lines 39-996; `SleepOption` :32-34)
- **Purpose**: Everything the player does besides drawing. "Drives the server's own player page from the remote. Which server plays is decided by a StreamRace (several servers at once, first to play wins). A port of the Apple TV app's PlayerModel; same rules throughout." (:36-38). It owns the race and its video surface, polls the winning engine 4 times a second, and from that state runs the HUD, failover, the backup stream, subtitles (binge.'s own file and the server's tracks), intro skipping, Up Next, Still watching?, the sleep timer, ambient mode after a long pause, progress saving and episode marking. Every remote action on the player screen is a method here.
- **Dependent units**: screen:PlayerScreen (owner: `remember(request) { PlayerModel(context, request) }`, ui/Player.kt:103; every state field and remote method), shared_module:PlayerLifecycle (`current`, `exit`, `onAppPause`, `onAppResume`, `trimMemory`), the media session `NowPlaying` (`update`, `release`; traced with PlayerScreen)
- **Android APIs / capabilities**:
  - Compose `mutableStateOf` fields (:40-66, :113, :144, :166) → React state in the player screen (a `usePlayerModel` hook holding a class instance plus a `useSyncExternalStore`-style subscription, or `useState` setters), `rewrite`.
  - `Handler(Looper.getMainLooper())` with `post`/`postDelayed` (:73, :158-160, :189, :204-209) → `setInterval`/`setTimeout` (the 250 ms poll loop and the 100 ms subtitle ticker), cleared in `close()`. `rewrite`.
  - `FrameLayout` `surface` with a black background, and `addView`/`removeView`/`bringToFront` of race containers (:72, :253-258, :629, :945, :965) → a black `View` that renders the active race's video (and, behind it, a pending switch or a backup). On Vega the race's pages are `@amazon-devices/webview` and its native streams are `@amazon-devices/react-native-w3cmedia` (as in shared_module:Warmup / StreamRace). Rendering several stacked video views and moving one in front without a reload has no KB statement for Vega: **manual_review**, check on the Virtual Device.
  - `System.currentTimeMillis()` → `Date.now()`, `rewrite`.
  - `String.format("%+.1f", …)` (:402) → a small formatter (`(x >= 0 ? '+' : '') + x.toFixed(1)`), `rewrite`.
  - `Regex("descri|\\bAD\\b", IGNORE_CASE)` (:458), `Regex("^\\d+\\.\\s*")` (:989) → JS `RegExp` with the same patterns, `rewrite`.
  - Coroutines `AppModel.scope.launch` (:191, :196, :216, :246, :395, :427, :498, :587, :833, :851, :977) → `async` functions, results dropped when the request changed (the same `req.key == request.key` checks), `rewrite`.
  - `android.util.Log.d` behind `BuildConfig.DEBUG` (:251, :726) → `console.debug` in `__DEV__`, `rewrite`.
  - No other platform API. Media commands go through the engine interface (`Engine.send(MediaCommand…)`, `poll()`; shared_module:Engine).
- **Action**: rewrite into `src/player/playerModel.ts` (`{name}` = `playerModel`)
- **Confidence**: medium (the logic ports as written; the stacked video surfaces need a device check)
- **Notes**:
  - **Sleep options** (:32-34): Off; "15 min" 15; "30 min" 30; "1 hour" 60; "End of episode" (no minutes).
  - **State shown by the screen** (:40-66): `request`, `server`, `playback` (`MediaState`), `started`, `racingNames`, `notice`, `hudVisible` (true at start), `upNextCountdown`, `showSkipIntro`, `stillWatching`, `buffering`, `pausedAmbient`, `audioTracks`, `textTracks`, `markers` (`EpisodeMarkers`), `fillScreen` (from `PlaybackPrefs.fillScreen`), `sleep`, `external` (binge.'s subtitle file), `externalLoading`, `useExternal`, `subtitleLanguage`, `subtitleOffset`, `subtitleText`, `nextEpisode`, `animeServer`, `handPicked`, `scrubTarget`. Derived: `isNative` (the winner is a `HybridEngine` playing natively, :95), `servers` (the live streams, else the anime server + `StreamServer.all`, :114), `animeTrack` (`AnimeTrack.get`), `isEpisode` (kind TV), `episodeLabel` (`request.subtitle`, else "S{s}:E{e}", :126-127), `resolutionLabel` (height ≥2000 "4K", 1400-1999 "1440p", 1000-1399 "1080p", 700-999 "720p", 1-699 "SD", else none; :130-138), `subtitlesShowing`, `usingExternalSubtitles`, `backupStatus`, `playbackDiagnosis`.
  - **Captions at start** (:63-65): unless live, the series' remembered choice from `TitleCaptions.get(title)` (persistence unit Prefs, data/Prefs.kt:81). A choice starting "server:" means the server's own track in that language (`useExternal` false); otherwise binge.'s file in the remembered language, else `PlaybackPrefs.subtitle`.
  - **Start-up** (`init`, :178-202): `Perf.start`; `Warmup.playingKey = key`; take a warm or parked race (`Warmup.take`), else `Warmup.cancel()` and start a race (live: the live streams; else the planned race); then the poll loop on the next turn (a warm race that was already playing crashed it when run inline, :186-188); `refreshNext`; `OriginalLanguage.of(title)`; `loadMarkers`; `loadExternalSubtitles`; for an episode with no season list, `Tmdb.get("tv/{id}")` and keep the seasons numbered above 0.
  - **Loops**: every 250 ms `tick()` (checks a pending switch, polls the engine, `apply(state)`, or `checkLost` when nothing came back); every 100 ms `refreshSubtitle()`: binge.'s file at the clock (estimated forward up to 1 s since the last report while playing) minus the offset; empty while it loads; else the server's `cue` (:140-160).
  - **Planned race** (:213-234): map the episode through `EpisodeNumbers.real` (an episode saved by its place in the season where TMDB numbers from the series' start) and use the real number; `ServerPlan.servers(title, originalLanguage)`; the anime server is the one with id "anixo"; drop the result if the request changed; race the list (all servers when empty). `startRace` puts servers not yet tried first (:236-239).
  - **Adopting a race** (:241-274): drop a backup that isn't this race; set `Warmup.playingKey`; remember the servers tried; fetch `ExpectedRuntime.seconds(req)` into the race; stop and remove the old race; put the new container in the surface (or bring it to the front); clear the server until one plays; reset started, trim, warmed-next, user pause, subtitle tries, playback, buffering and the stall clock; `goLive()`; `raceChanged()`; show the HUD.
  - **Race result** (:276-307): a winner → `server`, clear the notice, watch for its renderer dying, resolve subtitle timing. All failed → when `NativeEngine.decoderStuck`: "This Fire TV's video player has stopped responding, so nothing can play until it restarts. Hold Select and Play/Pause on the remote for 5 seconds (or Settings › My Fire TV › Restart), then try again."; else, not hand-picked, under 3 recoveries and untried servers left → "Trying more servers…" and race them all; else "No server could play this right now. Press ▼ to try one again." and, at most once a day per episode (Prefs `reported.{key}`), `CrashReporter.report("Fire TV: no server could play {name}[ {episodeLabel}]", "Raced: {sorted ids}", "fire-tv/player")`.
  - **Closing** (:309-328): `NowPlaying.release`; end scrubbing; save progress now; report a pending subtitle shift; stop the loops; drop the backup; `DisplayMatch.clear()`; park the race in `Warmup` when it has a winner, started and didn't end, and is native or the device isn't `Performance.light` (else stop it); drop a pending switch; `Warmup.cancel()`; clear `playingKey`.
  - **Remote** (:332-379, :504-576):
    - `togglePlay`: resets the auto-advance count and ambient; on Still watching? → plays the next episode; while Up Next counts down → plays it now; else toggles and records a viewer pause.
    - `selectAudio(track)`; `selectSubtitles(track | null)` (server track; remembers "server:{lang}" or "off"); `chooseSubtitleLanguage(code)` (binge.'s file in that language, remembered; "off" turns the server's off too).
    - `nudgeSubtitles(by)`: offset clamped to ±30 s, rounded to 0.1, sent as `CueShift`, remembered through `SubtitleSync.remember` and reported after 20 s of playing untouched (:762).
    - `nextSubtitleVersion`: the next of up to 10 versions of the file.
    - `setFill(fill)`: Prefs `fillScreen`, `Fill`/`Unfill`. `chooseSleep(option)`.
    - `dismissSkipIntro` (▼ while "Skip intro" shows: hidden for the rest of the episode). `skipIntro(automatic)`: done by hand on an episode, `IntroSkips.recordManual` and, when `IntroSkips.shouldOffer`, the notice "Skip intros on {name} automatically? Turn it on in Options (press ▼)."; jumps to the intro's end when known, else 85 s ahead.
    - `seek(by)`: live → previous/next live game; skipping back with subtitles off turns the server's track (profile language, else English, else the first) on until the video passes where it was (:534-543, :579-582); an early forward skip (before 10 min) is remembered as a possible intro.
    - Scrubbing (:551-576): each repeat of a held key moves the target by max(10 s, length/300) × (1 + min(repeat, 40)/8), within the video; letting go jumps there, Back cancels. "No picture preview: a second player on the stream took the stick's only hardware decoder and froze the main picture" (:554-556).
  - **Live games** (:584-606): `flipLive(step)` takes `SportsFeed.recent()` games that are live and not 24/7; fewer than 2 → "No other game is live right now."; else wraps to the previous/next one, "Switching to {title}…". `switchToLive(game)`: `SportsFeed.servers(game)` (none → "Couldn't find a stream for {title}."), a new live `PlayRequest` (subtitle "LIVE · {league}") and a fresh race.
  - **Picking a server** (:613-654): saves progress; marks it hand-picked. Already playing on it → nothing. Nothing playing yet → race it alone from the current second (over 5 s, not live). Playing → load it in a WARM race behind the current video ("a MediaTek decoder fails when" a video surface moves, :627-628), "Switching to {name}… keep watching"; once it plays, jump it to the current second and adopt it; if it fails, "{name} didn't play. Still on {server}." `chooseAnimeTrack(track)`: `AnimeTrack.set` and reload on the anime server (:119-124).
  - **Changing episode** (`play`, :656-681): save; count automatic advances; reset intro, watched and subtitle-notice flags; new request at that episode; `refreshNext`; reset recoveries, hand-pick and tried servers; reload markers and subtitles; take a warm race for it, else stop the old one at once ("it would keep playing (and be heard)", :672-674) and start the planned race.
  - **Each report** (`apply`, :757-838), in order:
    1. Store the state; the rewind-captions check; `NowPlaying.update`; report a subtitle shift left alone for 20 s of playing.
    2. Stall watch (:714-723): buffering when the clock hasn't moved for 1.5 s or the live cushion is on; a ready backup takes over after 2 s stuck (not live); 12 s (live) or 20 s stuck → recover "stopped playing". No report for 8 s → recover "lost the video".
    3. Buffer watch (:923-936; not live, not hand-picked, not paused): samples of seconds buffered ahead over 20 s. Draining (under 10 s ahead, down 3+ s over 12+ s) or buffering, and no backup started in the last minute → start a backup: the next untried server, WARM, at the current second + 2, only when fewer than 3 engines are live and memory isn't tight. Over 30 s ahead for a minute → drop the backup. Switching to it: "{server} slowed down. Switched to {backup} to keep playing."
    4. The TV's frame rate follows the film once (native, `DisplayMatch.request(fps, live)`).
    5. Wrong video: `ExpectedRuntime.isWrong(length, expected, isEstimate)` → recover "had the wrong video".
    6. Tracks: audio as reported; text tracks one per display name (keeping the one that's on, else with most cues).
    7. Subtitles missing: wanted language not "off", not the film's original language, none from the server or binge. for 8 s → once, "No {Language} subtitles found for this episode. Press ▼ to try another server." Empty server track: after 2.5 s try the same language's other tracks (most cues first).
    8. Preferred tracks once per server and episode (:449-473): audio "original" waits for the original language; with audio description on, a track whose label matches `descri|\bAD\b` (in the language if possible); else the language's track that isn't a description; subtitles: off when binge.'s file is used or "off", else the server's track in the language with most cues.
    9. A handed-over warm race paused on its first frame → unmute + play. A server that pauses itself (not by the viewer, not ended, no cushion) → play again, at most every 2 s.
    10. First playing report → `started`, `Perf.mark("picture on screen")`; live → `CushionStart`.
    11. HUD hides 4 s after it was shown, unless paused; shown while paused. A viewer pause over 180 s with `PlaybackPrefs.ambient` → `pausedAmbient`.
    12. Every 3 s once started: `Fill` (when fill screen); after 8 s of video, `Trim` once; `CaptionStyle(captionSize, captionBackground)`; `CueShift(offset)`.
    13. Intro: a known intro on an episode, playing, inside it (from start − 0.5 s to end − 2 s), with `Binge.on` or `IntroSkips.isOn(title)` → skip automatically, "Skipped the intro." `showSkipIntro` = `PlaybackPrefs.skipIntroButton`, an episode, started, not skipped, and inside the known intro, else between 15 s and 240 s. A viewer's own forward skip, 6 s later, is reported as the intro (`EpisodeMarkerStore.reportIntro`).
    14. Past 90% of an episode longer than 2 min → `AppModel.markEpisodeWatched` once.
    15. Sleep timer due → off, pause, "Sleep timer: paused."
    16. Up Next (:858-887), then save progress (every 30 s; :972-978, `AppModel.saveProgress`, not live).
  - **Up Next**: the next episode from `EpisodeNumbers.next(tmdbId, s, e, seasons)` (:844-855). Within 90 s of the end, or 60 s before the credits → `Warmup.prepare(next, fromPlayer = true)` once. Within 25 s of the end, at the credits, or ended: sleep "End of episode" or 3 automatic advances → at the very end pause and either "Sleep timer: stopped after this episode." or Still watching?; `Binge.on` (and Up Next not dismissed) → next episode now; else count down 10 → 0 once a second and play it. `cancelUpNext()` sets −1 (dismissed). `playNext()` by hand before the countdown reports the credits (`EpisodeMarkerStore.reportCredits`).
  - **Recovering** (:725-741): a hand-picked server, or 3 recoveries already → "{server} {reason}. Press ▼ to pick another server." Else save, resume from the current second, race the other servers, "{server} {reason}. Switching servers…".
  - **App leaving and returning** (:743-755): `onAppPause` saves and holds a pause (not live, started, playing); `onAppResume` resets the stall clock and shows the HUD; `trimMemory` passes to the race.
  - **Playback info text**: `backupStatus` "A backup stream ({name}) is ready in case this one stalls." / "Loading a backup stream in case this one stalls…"; `playbackDiagnosis` "Starting…" / "Downloads are only just keeping up with this stream. If it buffers, try another server; if every server does, it's the connection." (native, download speed under 1.2× the bitrate) / "This stream has stalled. A backup stream takes over if it keeps happening." / "This server plays in its own page, which shares fewer details." / "Playing smoothly." (:907-921).
  - **Track names** (companion, :980-995): `matches(track, code)` (language equal, "code-…", a 3-letter code starting with it, or the label containing the language's name); `displayName(track)`: the label without a leading "14. ", else the language's name, else "Original audio" for the first track and "Track N" for others.
  - Models: `PlayRequest` (player/Servers.kt:16-30; folded into screen:PlayerScreen's Data Models), `MediaState`/`MediaTrack`/`MediaCommand` (shared_module:Engine / WebEngine), `EpisodeMarkers` and `ExternalSubtitleFile` (with their stores, traced next), `SportGame` (shared_module:SportsFeed), `TmdbDetails` (shared_module:Tmdb).
  - Calls: shared_module:StreamRace, Warmup, ServerPlan, StreamServer, ExpectedRuntime, Engine, HybridEngine, NativeEngine, WebEngine, MemoryGuard, Perf, Performance, EpisodeNumbers, AnimeTrack, OriginalLanguage, PlaybackPrefs, DisplayMatch, CrashReporter, SportsFeed, Tmdb, AppModel; persistence units Prefs (`TitleCaptions`, `reported.*`, `fillScreen`) and SubtitleSync (Step 7); and, traced next with PlayerScreen: `NowPlaying`, `Binge`/`IntroSkips` (data/Viewing.kt), `EpisodeMarkerStore` (data/Markers.kt), `ExternalSubtitles` (data/Extras.kt:129-199).

### shared_module: NowPlaying
- **unit_id**: shared_module:NowPlaying
- **Source file**: app/src/main/java/com/binge/tv/player/NowPlaying.kt (lines 1-80)
- **Purpose**: "What's playing, for the system (Apple TV's NowPlaying.swift): a media session with the title, episode, artwork and position, so the remote's media keys, Alexa ("Alexa, pause") and Fire TV's own media controls work on binge.'s player. Android's own MediaSession, no extra library." (:7-10). One session at a time, owned by the open player's model.
- **Dependent units**: shared_module:PlayerModel (`update(this, state)` on every report, PlayerModel.kt:760; `release(this)` in `close()`, :311), screen:PlayerScreen (through its model), shared_module:PlayerLifecycle (`onStop` calls `exit`, :58)
- **Android APIs / capabilities** (`port_tv_app_to_vega_media_controls_mapping.md`, Integration-Level Mapping):
  - `MediaSession(context, "binge")` + `setCallback` + `isActive = true` (:54-64) → `MediaControlServerComponentAsync.getOrMakeServer()` + `server.setHandlerForComponent(handler, componentInstance)` (`@amazon-devices/kepler-media-controls` ~1.0.17, `@amazon-devices/kepler-media-types` ~1.0.0), `add_dependency`. `componentInstance` from `useComponentInstance()` in the player screen.
  - `MediaSession.Callback` (:55-63) → an `IMediaControlHandlerAsync`: `onPlay` → `handlePlay`, `onPause` → `handlePause`, `onStop` → `handleStop`, `onSeekTo(ms)` → `handleSeek(seconds)`, `onFastForward` → `handleFastForward`, `onRewind` → `handleRewind`, `onSkipToNext` → `handleNext`; plus the Vega-only handlers the mapping requires (`handleTogglePlayPause` → `togglePlay`, `handleGetSessionState`, `handleGetMetadataInfo`, and no-op `handleSetPlaybackSpeed`/`handleSetAudioVolume`/`handleSetRating`/`handleSetRepeatMode`/`handleEnableShuffle`/`handleSendCustomAction`, as the app has none of those).
  - `release()` / `isActive = false` (:72-79) → no explicit release on Vega ("lifecycle managed by component"); keep the owner bookkeeping so a closed player's handler stops acting.
  - `MediaMetadata.Builder` (:24-30) → `IMediaMetadata` from `handleGetMetadataInfo`: `title` ← title name; `artwork` ← `[{ url: backdrop ?? poster, sizeTag, id, tag }]`. The subtitle (`METADATA_KEY_DISPLAY_SUBTITLE`/`ARTIST`) and `DURATION` map to `artists`/`duration`, which the mapping marks unverified: **manual_review** (Manual Steps 1 and 7).
  - `PlaybackState.Builder` (:39-45) → `server.updateMediaSessionStates([state])`: `STATE_PLAYING`/`STATE_PAUSED` → `PlaybackStatus.PLAYING`/`PAUSED`; position ms → `ITimeValue` plus `updatedAtTime` from `Date.now()`; speed 1 / 0; actions bitmask → `capabilities.actions` (`PLAY`, `PAUSE`, `STOP`, and for non-live `SEEK`, `FAST_FORWARD`, `REWIND`, and `NEXT` when there's a next episode). Live sends `PLAYBACK_POSITION_UNKNOWN`, which has no stated Vega value: **manual_review**.
  - The bitmask becomes static manifest entries (Manifest Entry Determination): `features = ["AdvancedSeek", "VariableSpeed"]` (seek, fast forward, rewind) and `command_options = ["Next"]` (skip to next), plus the category `com.amazon.category.kepler.media` and the `[[extras]]` `IMediaPlaybackServer` block. Movies and live games then advertise Next and seek all the time; the handler ignores them when they don't apply, as the FOS callbacks do (`onSkipToNext` checks `nextEpisode`).
  - Bridge to the player: the W3C media player needs `player.setMediaControlFocus(componentInstance)` (W3C Media Player ↔ VMC Bridge). When a server's own page plays the video (a WebView, not the W3C player), the KB doesn't say whether VMC commands can reach it; the handler drives the model, which sends `MediaCommand`s to the page, as on FOS. **manual_review**: check transport keys and "Alexa, pause" on the Virtual Device with both engines.
- **Action**: rewrite into `src/player/nowPlaying.ts` (`{name}` = `nowPlaying`), registered by the player screen.
- **Confidence**: medium (VMC metadata fields and the WebView path need checks)
- **Notes**:
  - `update(model, state)` (:17-49): gets or makes the session for this model (a new model releases the old owner's session). Metadata is re-sent only when `"{request.key}|{length > 0}"` changes: title = the title's name; subtitle = live: "LIVE" + " · {league}" when the game has one; else the episode label, else the year; artwork = the backdrop, else the poster; length in ms only when not live and known. The playback state is re-sent only when playing starts or stops or the position drifts more than 3 s from the last one sent ("the system runs the clock in between", :32-33); otherwise just the remembered position moves.
  - Callbacks: play → `togglePlay()` only if paused; pause → only if playing; stop → `PlayerLifecycle.exit`; seek to → `seek(target − now)`; fast forward → `seek(10)`; rewind → `seek(-10)`; next → `playNext()` when there's a next episode.
  - Calls: shared_module:PlayerModel (`request`, `episodeLabel`, `nextEpisode`, `playback`, `togglePlay`, `seek`, `playNext`, `context`), shared_module:PlayerLifecycle; models `PlayRequest`, `Title`, `SportGame`, `MediaState`.

### shared_module: Binge
- **unit_id**: shared_module:Binge
- **Source file**: app/src/main/java/com/binge/tv/data/Viewing.kt (lines 13-17)
- **Purpose**: Settings › Binge mode: "at the credits the next episode starts straight away, and intros with a known timing are skipped" (:14-15). `on` is the stored boolean `bingeMode` (default false).
- **Dependent units**: shared_module:PlayerModel (automatic intro skip, PlayerModel.kt:814; straight to the next episode at the credits, :879), screen:SettingsScreen (the "Binge mode" switch reads `Binge.on` and writes `Prefs.set("bingeMode", …)`, ui/Me.kt:430)
- **Android APIs / capabilities**: reads `Prefs.bool` (the persistence unit, Step 7; `SharedPreferences` → `AsyncStorage`, `port_tv_app_to_vega_native_data_storage_mapping.md`). The getter is synchronous here, so it reads the Vega `Prefs`' in-memory copy, as recorded for shared_module:PlaybackPrefs. No other platform API.
- **Action**: rewrite into `src/lib/viewing.ts` (`{name}` = `viewing`, with shared_module:IntroSkips)
- **Confidence**: high
- **Notes**:
  - One read-only property; the Settings page writes the value (ui/Me.kt:430). The player's "Skip intros automatically" row only mentions Binge mode in its text ("Off · Binge mode skips every show's", ui/Player.kt:437); it doesn't read it.
  - Calls: persistence unit Prefs.

### shared_module: IntroSkips
- **unit_id**: shared_module:IntroSkips
- **Source file**: app/src/main/java/com/binge/tv/data/Viewing.kt (lines 19-37)
- **Purpose**: "Skipping intros automatically, per show: offered after you've skipped two episodes' intros by hand (Options › Skip intros automatically)." (:19-20)
- **Dependent units**: shared_module:PlayerModel (`recordManual` + `shouldOffer` on a hand skip, PlayerModel.kt:511; `isOn` for the automatic skip, :814), screen:PlayerScreen (the Options row "Skip intros automatically": `isOn`/`set`, ui/Player.kt:435-439)
- **Android APIs / capabilities**: `Prefs.bool`/`Prefs.string`/`Prefs.set` (the persistence unit, Step 7; `SharedPreferences` → `AsyncStorage`, read from the Vega `Prefs`' in-memory copy as for shared_module:PlaybackPrefs). No other platform API.
- **Action**: rewrite into `src/lib/viewing.ts` (`{name}` = `viewing`, with shared_module:Binge)
- **Confidence**: high
- **Notes**:
  - Keys use the title's `id`: `autoSkip.{id}` (on/off), `introSkipped.{id}` (a comma list of "season:episode" skipped by hand), `autoSkipOffered.{id}` (offered once).
  - `isOn(show)`, `set(show, on)`.
  - `recordManual(show, season, episode)` (:24-30): adds "season:episode" to the set, keeps the first 50 (`take(50)` of the set in insertion order), stores it, returns how many episodes are in it.
  - `shouldOffer(show, skips)` (:31-36): false when under 2 skips, already on, or offered before; otherwise marks it offered and returns true. The player then shows "Skip intros on {name} automatically? Turn it on in Options (press ▼)."
  - Calls: persistence unit Prefs; model `Title`.

### shared_module: EpisodeMarkerStore
- **unit_id**: shared_module:EpisodeMarkerStore
- **Source file**: app/src/main/java/com/binge/tv/data/Markers.kt (lines 18-89: the model `EpisodeMarkers` with its rules, :21-34, and the store, :36-89)
- **Purpose**: Intro and credits times for an episode, "same sources and rules as the website (src/utils/episodeMarkers.js): viewers' timings via the episode_marker_summary RPC, and AniSkip's community timings for anime" (:18-20). It also reports a viewer's own skip as a new timing.
- **Dependent units**: shared_module:PlayerModel (`markers` on each episode, PlayerModel.kt:499; `reportIntro` 6 s after a viewer's early forward skip, :826; `reportCredits` when Next is pressed by hand before the countdown, :895), screen:PlayerScreen (through its model: the Skip intro button, the automatic skip and Up Next at the credits)
- **Android APIs / capabilities**:
  - `Supabase.rpc("episode_marker_summary", {p_media_id, p_season, p_episode})` and `Supabase.upsert("episode_markers", "user_id,media_id,season,episode,kind", row)` (:57, :81-85) go through the persistence unit Supabase (Step 7): PostgREST over `fetch`. `rewrite`.
  - kotlinx.serialization `json.decodeFromString<List<Row>>` (snake_case decoder) → `JSON.parse` reading `kind`, `start_s`, `end_s`, `source`. `rewrite`.
  - Coroutines `coroutineScope` + `async` (:39-44) → `Promise.all`; `AppModel.scope.launch` (:79) → a fire-and-forget `async` call. `rewrite`.
  - In-memory `HashMap` cache → a `Map`. No platform capability.
- **Action**: rewrite into `src/lib/episodeMarkers.ts` (`{name}` = `episodeMarkers`, with shared_module:AniSkip)
- **Confidence**: high
- **Notes**:
  - Model (:21-22): `EpisodeMarkers { intro?: { start, end, source }, credits?: number }`; `source` is "viewers", "show" or "aniskip".
  - `looksLikeIntroSkip(from, to, duration)` (:26-30): false when `from < 0` or `to <= from`; otherwise true when the jump starts early (before min(600 s, 35% of the length when it's known, else 600 s)) and is 15-210 s long ("An early 15s–3.5min forward jump", :25).
  - `looksLikeCredits(time, duration)` (:32): length over 300 s, time above 0, at least 85% in, and at least 20 s before the end.
  - `markers(title, season, episode)` (:39-51): cached per `"{dbId}:{season}:{episode}"`. Asks the viewers' summary and AniSkip at the same time. Intro: the viewers' when its source is "viewers", else AniSkip's, else the viewers' ("show", the show's usual intro). Credits: the viewers', else AniSkip's.
  - Viewers' summary (:55-66): an `intro` row with both times and end after start → intro (source "show" when the row says so, else "viewers"); a `credits` row with a start → credits. Any failure → no markers.
  - `reportIntro` / `reportCredits` (:68-74) report only when the rules above say so. `report` (:76-88): forgets the cached markers; needs a signed-in user; upserts `{user_id, media_id: dbId, season, episode, kind, start_s (to 0.1 s), end_s (to 0.1 s or null), duration_s (when above 0), updated_at: IsoDate.now()}`; failures are ignored.
  - Data: API.md rows for `episode_markers` / `rpc/episode_marker_summary` (`data/Markers.kt:57`, `:81`).
  - Calls: shared_module:AniSkip, shared_module:AppModel (`scope`), shared_module:IsoDate (`now`); persistence unit Supabase (`rpc`, `upsert`, `session`, `json`); model `Title` (`dbId`).

### shared_module: AniSkip
- **unit_id**: shared_module:AniSkip
- **Source file**: app/src/main/java/com/binge/tv/data/Markers.kt (lines 91-136)
- **Purpose**: "AniSkip (api.aniskip.com): community-timed openings/endings for anime, keyed by MyAnimeList id, which AniList gives us from the title." (:91-92)
- **Dependent units**: shared_module:EpisodeMarkerStore (`markers`, Markers.kt:43), screen:PlayerScreen (through PlayerModel's markers)
- **Android APIs / capabilities**:
  - `Net.text(url)` (GET) and `Net.send(Request…post(payload))` (:98, :123) → `fetch` through the Vega `Net` (shared_module:Net; `port_tv_app_to_vega_native_networking_mapping.md`). `rewrite`.
  - kotlinx.serialization `plainJson.parseToJsonElement` (:99, :125) → `JSON.parse` with optional chaining. `toJson(map)` (persistence unit Supabase) → `JSON.stringify`. `rewrite`.
  - `Regex("[^\\p{L}\\p{N}]+")` (:114) → `/[^\p{L}\p{N}]+/u`. Unicode property escapes in the Vega JS engine aren't covered by the KB: **manual_review**, check on the Virtual Device (titles in other scripts must split the same).
  - No platform capability.
- **Action**: rewrite into `src/lib/episodeMarkers.ts` (`{name}` = `episodeMarkers`, with shared_module:EpisodeMarkerStore)
- **Confidence**: medium (the Unicode regex needs a device check)
- **Notes**:
  - `markers(title, season, episode)` (:94-112): only for titles whose genre contains "animation" (any case) and whose original language is unknown or "ja". Finds the MyAnimeList id (below); then `GET https://api.aniskip.com/v2/skip-times/{malId}/{episode}?types[]=op&types[]=ed&episodeLength=0`. From `results[]`, each `interval.startTime`/`endTime` with end after start: the first `op` is the intro (source "aniskip"), the first `ed`'s start is the credits. Anything missing → no markers.
  - `malId(name, season, episode)` (:116-135): searches AniList (`POST https://graphql.anilist.co`) with `query($s:String){Media(search:$s,type:ANIME){idMal episodes countryOfOrigin synonyms title{english romaji}}}` and `s` = the name, plus " Season {n}" after season 1. Rejected when there's no `idMal`, `countryOfOrigin` isn't "JP", none of the English title, romaji title or synonyms matches the name (normalized: lowercase, split on anything that isn't a letter or digit, joined by spaces; season 1 must be equal, later seasons must start with it), or the episode is past AniList's episode count.
  - Data: API.md rows for AniSkip (`data/Markers.kt:98-110`) and AniList (`data/Markers.kt:116-128`).
  - Calls: shared_module:Net (`text`, `send`, `plainJson`); persistence unit Supabase (`toJson`); model `Title` (`genre`, `originalLanguage`, `name`).

### shared_module: ExternalSubtitles
- **unit_id**: shared_module:ExternalSubtitles
- **Source file**: app/src/main/java/com/binge/tv/data/Extras.kt (lines 129-199: the models `SubtitleCue` :131 and `ExternalSubtitleFile` :133-148, and the loader :150-199)
- **Purpose**: "Subtitles from OpenSubtitles (through the site's /api/extras/subtitles, which caches each file for everyone), drawn by the app on top of any server." (:129-130). It downloads one subtitle file for a film or episode in a language, parses it into timed cues, and answers which lines are on screen at a given second.
- **Dependent units**: shared_module:PlayerModel (`load`, PlayerModel.kt:428; `text(at)` every 100 ms, :151; `release`, `versions`, `version` for subtitle timing and "Try another version", :388, :411), screen:PlayerScreen (the subtitle line, the Subtitles note and Subtitle timing pane)
- **Android APIs / capabilities**:
  - OkHttp `HttpUrl.newBuilder().addQueryParameter` (:154-160) → `URLSearchParams`; `Net.text(url)` → `fetch` through the Vega `Net` (shared_module:Net). `rewrite`.
  - kotlinx.serialization `plainJson.parseToJsonElement` (:163-168) → `JSON.parse`. `rewrite`.
  - `Regex("<[^>]+>")`, `Regex("\\{\\\\[^}]*\\}")` (:184) → the same JS `RegExp`s with the `g` flag. `rewrite`.
  - `android.util.Log.d` behind `BuildConfig.DEBUG` (:161) → `console.debug` in `__DEV__`. `rewrite`.
  - No platform capability. The app draws the text itself (screen:PlayerScreen's `SubtitleLine`), so no Vega caption API is involved.
- **Action**: rewrite into `src/lib/externalSubtitles.ts` (`{name}` = `externalSubtitles`)
- **Confidence**: high
- **Notes**:
  - Models: `SubtitleCue { start, end, text }` (seconds); `ExternalSubtitleFile { cues, release?, versions, version }`.
  - `text(at)` (:135-147): binary search for the last cue starting at or before `at`, then walk back: every cue still on screen (`end > at`) is put in front, up to 3 lines, stopping once a cue started more than 15 s before `at`. Lines joined with "\n"; "" when none.
  - `load(title, season, episode, language, version = 0)` (:151-170): no TMDB id or language "off" → none. `GET {Config.siteUrl}/api/extras/subtitles?type={tv|movie}&tmdb={id}&lang={language}&version={version}`, plus `&season={season ?: 1}&episode={episode ?: 1}` for series. The body is read as a JSON object: `vtt` (string, required), `release` (string, optional), `versions` (number, default 1). An empty or unparseable file → none. API.md's row (`data/Extras.kt:154-162`) describes the response as "subtitle file text"; the code reads it as this JSON object, so the port follows the code.
  - `parse(vtt)` (:173-189): line endings normalized; blocks split on a blank line; in each block, the first line containing "-->" is the timing, "start --> end" (anything after the end time, like cue settings, is dropped); the following lines are the text, with `<…>` tags and `{\…}` codes removed, `&amp;` `&lt;` `&gt;` `&nbsp;` decoded, trimmed. Kept when there's text and end is after start. Sorted by start.
  - `seconds(raw)` (:192-198): "01:02:03.456", "02:03.456" or "01:02:03,456" (a comma is read as a decimal point); 2 or 3 parts, else none.
  - Calls: shared_module:Net (`text`, `Config.siteUrl`, `plainJson`); models `Title`, `MediaKind`.

### shared_module: TitleCaptions
- **unit_id**: shared_module:TitleCaptions
- **Source file**: app/src/main/java/com/binge/tv/data/Prefs.kt (lines 76-85)
- **Purpose**: "Captions remembered per profile for each series (or film): turned on or off (or another language picked) in the player, the next episode and the next time you continue start the same way, instead of the profile's default. "off", a language code (binge.'s own captions), or "server:<code>" (the server's own track in that language)." (:76-80)
- **Dependent units**: shared_module:PlayerModel (`get` at start, PlayerModel.kt:63; `set` on every subtitle choice, :366), screen:PlayerScreen (through its model's Subtitles pane)
- **Android APIs / capabilities**: `Prefs.string` / `Prefs.set` (the persistence unit, Step 7; `SharedPreferences` → `AsyncStorage`, read from the Vega `Prefs`' in-memory copy as recorded for shared_module:PlaybackPrefs). No other platform API.
- **Action**: rewrite into `src/lib/titleCaptions.ts` (`{name}` = `titleCaptions`)
- **Confidence**: high
- **Notes**:
  - Key: `captions.{profile id, else "none"}.{kind.raw}:{dbId}` (:82).
  - `get(title)` → the stored string or none. `set(title, choice)` stores only when `dbId > 0` (live games are `Title(MOVIE, 0, …)`, so they're never remembered; the model also skips live).
  - Calls: shared_module:AppModel (`profile`); persistence unit Prefs; model `Title`.

### shared_module: MultiviewTile
- **unit_id**: shared_module:MultiviewTile
- **Source file**: app/src/main/java/com/binge/tv/ui/Multiview.kt (lines 75-297)
- **Purpose**: "One game in Multiview: its own muted race; only the focused tile has sound." (:75). Each tile races the game's live streams, keeps its video playing, measures how smoothly it decodes, recovers from stalls (live edge, then another server), and can be paused by Multiview (another game full screen, or the TV can't decode every game smoothly), paused by the viewer, or pinned to a server picked by hand.
- **Dependent units**: screen:MultiviewScreen (one tile per game; every state field and method, ui/Multiview.kt:300-473)
- **Android APIs / capabilities**:
  - `FrameLayout` `surface` (black) with `addView`/`removeView` of the race's container (:77, :127, :137, :246, :281, :287) → a black `View` that renders the tile's race video component (`@amazon-devices/webview` page or `@amazon-devices/react-native-w3cmedia` player, as shared_module:StreamRace). Several live videos at once on Vega: the KB calls several WebViews an anti-pattern and gives no player count: **manual_review**, measure on the Virtual Device (already listed under "Several pages at once").
  - `surface.post` / `postDelayed(::loop, 1000)` (:137, :149) → `setTimeout` (the 1 s tick), cleared by `stop()`. `rewrite`.
  - Compose `mutableStateOf` (:78-113) → state the screen subscribes to. `rewrite`.
  - Coroutines `AppModel.scope.launch` (:137, :234, :250, :295) → `async` calls. `rewrite`.
  - `System.currentTimeMillis()` → `Date.now()`; `ArrayDeque` → an array. `android.util.Log` behind `BuildConfig.DEBUG` (:172, :181-182) → `console.debug` in `__DEV__`. `rewrite`.
  - Decoded/dropped frame counts come from the engine's `MediaState.frames`/`dropped` (shared_module:NativeEngine / WebEngine; "Native player details" is already manual_review for Vega).
  - No other platform API.
- **Action**: rewrite into `src/player/multiviewTile.ts` (`{name}` = `multiviewTile`)
- **Confidence**: medium (several videos at once and the frame counts need device checks)
- **Notes**:
  - State shown: `status` (starts "Finding a stream…"), `started`, `paused`, `audible`, `gaveUp`, `dropRate` (dropped share over ~10 s), `throttled`, `frozenMs` (clock running with no new picture), `serverName`, `isPicked`, `isHeld`.
  - `start(streams)` (:119-144): the picked server alone, else `SportsFeed.servers(game, limit = streams + dropped)` without the dropped ones, first `streams`. None → "No stream found", gave up. A LIVE race of them, kept muted (`keepMuted = true`), of `liveRequest(game, servers)` (ui/Sports.kt:98, screen:SportsScreen). When the race fails: a picked server → "{name} didn't play. Hold OK to pick another.", gave up; else up to 3 more batches ("Trying another stream…", those servers dropped, start again); then "No stream could play", gave up. Then the 1 s loop.
  - `tick()` every second (:152-197), once a stream plays:
    1. Mute or unmute by `audible`; `Fill` once started.
    2. No report for 10 s after starting → restart (at most 2 such).
    3. First playing report → started, server name, `CushionOn` ("Refill instead of stuttering when a tile's buffer runs dry").
    4. Held by Multiview → nothing more. A pause it didn't ask for (not ended, not the viewer's, no cushion) → play again. After 8 s, `Trim` once (ad and tracker frames).
    5. `measure` (:202-211): samples of frames and dropped frames over 10 s (a new video element resets them); `dropRate` = dropped ÷ decoded when more than 30 were decoded.
    6. Paused (viewer or cushion): the frozen-picture clock starts over. Otherwise `frozenMs` = time since the last new frame while the clock moved in the last 2 s. Clock stuck 8 s → `Edge` (back to the live edge) once; 18 s → drop this server and restart (at most 3, never for a picked server).
  - `throttle()` (:214-218): "The TV can't decode every game smoothly: this one pauses (never the one you're watching)": throttled + hold. `defer(streams)` (:221-225): not started yet, "Paused to keep the others smooth". `unthrottle()` (:227-236): a deferred tile starts ("Finding a stream…"), else release.
  - `serverOptions()` (:239): `SportsFeed.servers(game, limit = 12)` for the picker. `choose(server)` (:242-251): pins it, clears drops, restarts, gave-up, throttle and hold; stops the race; "Switching to {name}…"; starts again.
  - `switchServer()` (:254-258): drop the server and restart (not picked, under 3 restarts). `hold()` (:261-265): pause decoding (another game full screen). `release()` (:267-274): unless throttled, resume at the live edge (`Edge`). `togglePause()` (:276): the viewer's pause. `stop()` (:278-283): stops everything, including a tile still waiting for its staggered start. `restart()` (:285-296): "Reconnecting…" and start again.
  - Calls: shared_module:StreamRace, SportsFeed (`servers`), Engine (`MediaCommand`: Mute, Unmute, Fill, Play, Pause, Toggle, Trim, Edge, CushionOn), HybridEngine (debug log), AppModel (`scope`); screen:SportsScreen's `liveRequest`; models `SportGame`, `StreamServer`, `MediaState`.

### shared_module: MultiviewCapacity
- **unit_id**: shared_module:MultiviewCapacity
- **Source file**: app/src/main/java/com/binge/tv/ui/Multiview.kt (lines 532-552)
- **Purpose**: "How many games this TV decodes smoothly at once, learned from Multiview sessions (Fire TV models differ: a 4K Max handles about two 60fps games). A lowered limit lasts a day: one bad stream (or evening) mustn't keep a game paused for good. The key changed with native playback (hardware decoding of every game): limits learned with web pages don't apply." (:532-536)
- **Dependent units**: screen:MultiviewScreen (`games` decides which tiles wait at start, :335; `lower` when a game is paused for smoothness, :361, :381; `raise` after a smooth minute with more games, :366)
- **Android APIs / capabilities**: `Prefs.string` / `Prefs.int` / `Prefs.set` (the persistence unit, Step 7; `SharedPreferences` → `AsyncStorage`, read from the Vega `Prefs`' in-memory copy as recorded for shared_module:PlaybackPrefs); `System.currentTimeMillis()` → `Date.now()`. No other platform API.
- **Action**: rewrite into `src/player/multiviewCapacity.ts` (`{name}` = `multiviewCapacity`)
- **Confidence**: high (the logic; what Vega devices can decode is the device check under shared_module:MultiviewTile)
- **Notes**:
  - Keys: `multiviewCapacity.native` (the limit) and `multiviewCapacity.native.at` (when it was lowered, ms as a string). Keep the same names; a Vega device learns its own limit.
  - `games`: 4 when the limit was lowered more than 24 hours ago (or never); else the stored limit (default 4) kept within 1-4.
  - `lower(to)`: only when 1 ≤ `to` < `games`; stores `to` and the time.
  - `raise(to)`: when `to` > `games`, stores min(`to`, 4) (the time is left as it was, so a raised limit still expires with the lowering's day).
  - Calls: persistence unit Prefs.
