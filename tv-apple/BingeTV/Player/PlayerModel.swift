import AVKit
import Foundation
import SwiftUI

struct PlayRequest: Identifiable {
    let id = UUID()
    let title: Title
    var season: Int?
    var episode: Int?
    var startAt: Double?
    // Episode counts per season, for Up Next.
    var seasons: [TMDBDetails.Season] = []
    // Live sports: the streams to race instead of the movie servers.
    var liveStreams: [StreamServer] = []
    var subtitle: String?
    var game: SportGame?

    var isLive: Bool { !liveStreams.isEmpty }
}

// Drives the server's own player page from the Siri remote. The <video> is
// in the page's top level for every server in StreamServer.all, so play,
// pause, seek and progress all go through one small script. Which server
// plays is decided by a StreamRace (all servers at once, first to play wins).
@MainActor
final class PlayerModel: ObservableObject {
    typealias Playback = MediaState

    @Published private(set) var request: PlayRequest
    @Published private(set) var server: StreamServer? {
        didSet { if oldValue != server { serverSince = Date() } }
    }
    // When the current server started (its resolution counts after 30s).
    private var serverSince = Date()
    private var qualityRecordedAt = Date.distantPast
    @Published private(set) var playback = Playback()
    @Published private(set) var started = false
    @Published private(set) var racingNames = ""
    @Published var notice: String?
    @Published var hudVisible = true
    @Published var upNextCountdown: Int?
    @Published private(set) var showSkipIntro = false
    @Published private(set) var stillWatching = false
    @Published var sleep: SleepOption = .off {
        didSet { sleepAt = sleep.minutes.map { Date().addingTimeInterval(Double($0) * 60) } }
    }

    enum SleepOption: String, CaseIterable, Identifiable {
        case off = "Off", fifteen = "15 min", thirty = "30 min", hour = "1 hour", episode = "End of episode"
        var id: String { rawValue }
        var minutes: Int? { switch self { case .fifteen: 15; case .thirty: 30; case .hour: 60; default: nil } }
    }

    private var sleepAt: Date?
    private var lastFill = Date.distantPast
    // Tracks the server's video actually has, and whether the profile's
    // audio/subtitle preference has been applied to this video yet.
    @Published private(set) var audioTracks: [MediaTrack] = []
    @Published private(set) var textTracks: [MediaTrack] = []
    private var prefsAppliedFor: String?
    private var originalLanguage: String?
    // Picture: fill the screen (default) or keep the server's own layout.
    @Published var fillScreen = UserDefaults.standard.object(forKey: "binge.fillScreen") as? Bool ?? true {
        didSet {
            UserDefaults.standard.set(fillScreen, forKey: "binge.fillScreen")
            web?.send(fillScreen ? .fill : .unfill)
        }
    }
    private var skippedIntro = false
    private var markedWatched = false
    // Episodes that started on their own with nobody touching the remote.
    private var autoAdvances = 0

    // The servers to recover with and pick from: an admin's off switch holds
    // here too (recovery used to race a switched-off server).
    var servers: [StreamServer] {
        if request.isLive { return request.liveStreams }
        let enabled = StreamServer.all.filter { !switchedOff.contains($0.id) }
        return (animeServer.map { [$0] } ?? []) + (enabled.isEmpty ? StreamServer.all : enabled)
    }
    // The anime server, when this title is anime it has (set by the race plan).
    @Published private(set) var animeServer: StreamServer?
    var animeTrack: String { AnimeTrack.get(request.title) }

    // Sub or dub, from the player: remembered for this show, and the episode
    // reloads in the other version from where it was.
    func chooseAnimeTrack(_ track: String) {
        guard let anime = animeServer, track != animeTrack else { return }
        AnimeTrack.set(request.title, track)
        objectWillChange.send()
        choose(anime)
    }
    private var switchedOff: Set<String> = []
    let surface = UIView()
    private var race: StreamRace?
    private weak var app: AppModel?
    private var timer: Timer?
    private var hudHideAt = Date().addingTimeInterval(5)
    private var lastSaved = Date.distantPast
    private var warmedNext = false
    private var openedAt = Date()
    private var userPaused = false
    // Stall recovery: when the clock last moved / the page last reported.
    @Published private(set) var buffering = false
    private var lastClock: Double = -1
    private var clockMovedAt = Date()
    private var stateAt = Date()
    private var recoveries = 0
    private var handPicked = false
    private var lifecycle: [NSObjectProtocol] = []
    private var lastResume = Date.distantPast
    // Paused a long time: the player shows ambient art (AmbientView).
    @Published var pausedAmbient = false
    private var pausedSince: Date?
    // Servers already raced for this video; ones that haven't raced yet go
    // first when recovering.
    private var raced = Set<String>()
    // Intro/credits markers for this episode, and a viewer's skip in
    // progress (where it started, last seek) so it can be reported.
    @Published private(set) var markers = EpisodeMarkers()
    private var introSeekFrom: Double?
    private var introSeekAt = Date.distantPast
    private var ownIntroSkip = false
    // Subtitles off and ◀ pressed: the server's track in your language is on
    // until the video passes where you were (like Apple's "What did they say?").
    private var rewindCaptionsUntil: Double?
    // Play/pause from the remote, for telling a Control Center echo apart.
    private var lastToggleAt = Date.distantPast
    // The TV's frame rate is set once per video; playback waits while the TV
    // switches (the picture goes black for a moment).
    private var criteriaApplied = false
    private var switchHoldUntil: Date?
    private var nowPlayingAt = Date.distantPast
    private var nowPlayingPaused: Bool?

    init(request: PlayRequest, app: AppModel) {
        self.request = request
        self.app = app
        // Captions as last chosen for this movie or series (every episode),
        // for this profile; else the profile's subtitle language.
        if !request.isLive, let remembered = TitleCaptions.get(request.title) {
            _useExternal = Published(initialValue: !remembered.hasPrefix("server:"))
            _subtitleLanguage = Published(initialValue: remembered.hasPrefix("server:") ? String(remembered.dropFirst(7)) : remembered)
        }
        surface.backgroundColor = .black
        // Not during this init: SwiftUI builds the model mid view update, and
        // publishing then is undefined behaviour. (The main queue keeps the
        // open/close order.)
        DispatchQueue.main.async { PiPController.shared.playerOpened(); self.refreshNext() }
        if let warm = Warmup.shared.take(request) {
            adopt(warm)
            Task { self.switchedOff = await ServerSwitches.shared.disabledServers() }
        } else {
            if request.isLive { startRace(request.liveStreams) } else { startPlannedRace() }
        }
        timer = Timer.scheduledTimer(withTimeInterval: 0.25, repeats: true) { [weak self] _ in
            Task { @MainActor in self?.tick() }
        }
        Task {
            let language = await OriginalLanguage.of(self.request.title)
            self.originalLanguage = language
        }
        observeLifecycle()
        NowPlaying.attach(self)
        loadMarkers()
        loadExternalSubtitles()
        if isEpisode, request.seasons.isEmpty, let tmdbId = request.title.tmdbId {
            Task {
                let details: TMDBDetails? = try? await TMDB.shared.get("tv/\(tmdbId)")
                self.request.seasons = (details?.seasons ?? []).filter { $0.seasonNumber > 0 }
                self.refreshNext()
            }
        }
    }

    var isEpisode: Bool { request.title.kind == .tvShow }

    // What's actually on screen, from the video's own height.
    var resolutionLabel: String? {
        switch playback.height {
        case 2000...: return "4K"
        case 1400..<2000: return "1440p"
        case 1000..<1400: return "1080p"
        case 700..<1000: return "720p"
        case 1..<700: return "SD"
        default: return nil
        }
    }
    var episodeLabel: String? {
        if let subtitle = request.subtitle { return subtitle }
        guard isEpisode, let s = request.season, let e = request.episode else { return nil }
        return "S\(s):E\(e)"
    }
    private var web: WebEngine? { race?.winner?.web }
    #if DEBUG
    private var debugScrubbed = false
    private var debugFroze = false
    #endif

    // MARK: Races

    // Admin switches + audio preference decide which servers race.
    private func startPlannedRace() {
        let planned = request
        racingNames = ""
        Task {
            async let off = ServerSwitches.shared.disabledServers()
            // An episode saved by its place in the season (40) where TMDB numbers
            // from the series' start (1128): the real number, before any server loads.
            var expectedKey = StreamRace.key(for: planned)
            if let season = planned.season, let episode = planned.episode, let tmdbId = planned.title.tmdbId {
                let real = await EpisodeOrder.real(tmdbId: tmdbId, season: season, episode: episode)
                if real != episode, StreamRace.key(for: planned) == StreamRace.key(for: self.request) {
                    self.request.episode = real
                    expectedKey = StreamRace.key(for: self.request)
                    self.refreshNext()
                }
            }
            let servers = await ServerPlan.servers(for: planned.title, originalLanguage: planned.title.originalLanguage)
            self.animeServer = servers.first { $0.id == "anixo" }
            self.switchedOff = await off
            guard expectedKey == StreamRace.key(for: self.request) else { return }
            self.startRace(servers.isEmpty ? StreamServer.all : servers)
        }
    }

    private func startRace(_ list: [StreamServer]) {
        let fresh = list.filter { !raced.contains($0.id) }
        let ordered = fresh + list.filter { raced.contains($0.id) }
        adopt(StreamRace(request: request, servers: ordered, mode: .live))
    }

    private var expected: Double?

    private func adopt(_ next: StreamRace) {
        if let backup, backup !== next { dropBackup() }
        raced.formUnion(next.candidates.map(\.server.id))
        let request = self.request
        Task {
            let seconds = await ExpectedRuntime.seconds(for: request)
            guard StreamRace.key(for: request) == StreamRace.key(for: self.request) else { return }
            self.expected = seconds
            next.expectedDuration = seconds
        }
        race?.stop()
        race?.container.removeFromSuperview()
        race = next
        next.container.frame = surface.bounds
        next.container.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        surface.addSubview(next.container)
        next.onChange = { [weak self] in self?.raceChanged() }
        racingNames = next.candidates.map(\.server.name).joined(separator: ", ")
        if next.winner == nil { server = nil }
        started = false
        warmedNext = false
        userPaused = false
        triedSubtitleTracks = []
        emptySubtitleSince = nil
        playback = Playback()
        buffering = false
        criteriaApplied = false
        switchHoldUntil = nil
        rewindCaptionsUntil = nil
        resetStallClock()
        next.goLive()
        raceChanged()
        showHUD()
    }

    private func raceChanged() {
        guard let race else { return }
        if let winner = race.winner {
            server = winner.server
            notice = nil
            resolveSubtitleSync()
        } else if race.failed {
            // Nothing in this race played, but there are backups (live
            // batches, or the servers a low-memory Apple TV didn't race).
            if !handPicked, recoveries < 3, servers.contains(where: { !raced.contains($0.id) }) {
                recoveries += 1
                notice = "Trying more streams…"
                startRace(servers)
                return
            }
            notice = "No server could play this right now. Swipe down to try one again."
            // The admin panel hears about it (once a day per title and episode).
            let what = request.isLive ? (request.game?.title ?? request.title.name)
                : "\(request.title.name)\(episodeLabel.map { " \($0)" } ?? "")"
            let key = "binge.reported.\(StreamRace.key(for: request))"
            if Date().timeIntervalSince1970 - UserDefaults.standard.double(forKey: key) > 86_400 {
                UserDefaults.standard.set(Date().timeIntervalSince1970, forKey: key)
                CrashReporter.report(message: "Apple TV: no server could play \(what)",
                                     stack: "Raced: \(raced.sorted().joined(separator: ", "))", place: "apple-tv/player")
            }
        }
    }

    private var closed = false

    // Picture in picture: this video carries on in the corner (Overlay.swift)
    // while you browse; the player closes without stopping it.
    func moveToCorner() {
        guard let race, race.winner != nil, started, !request.isLive, let app else { return }
        saveProgress(force: true)
        movedToCorner = true
        race.container.removeFromSuperview()
        race.onChange = nil
        self.race = nil
        PiPController.shared.showEpisode(CornerEpisode(race: race, request: request, app: app, at: playback.t, duration: playback.d))
        close()
    }
    // Handed to the corner (picture in picture): not parked or stopped here.
    private var movedToCorner = false

    func close() {
        guard !closed else { return }
        closed = true
        DispatchQueue.main.async { PiPController.shared.playerClosed() }
        NowPlaying.detach(self)
        DisplayMode.clear()
        timer?.invalidate()
        timer = nil
        lifecycle.forEach(NotificationCenter.default.removeObserver)
        lifecycle = []
        saveProgress(force: true)
        if syncPending, let syncKey { SubtitleSync.report(syncKey, offset: subtitleOffset) }
        dropBackup()
        preview?.stop()
        preview = nil
        // Kept paused for a few minutes: going back in resumes at once.
        if let race, race.winner != nil, started, !playback.ended, !movedToCorner {
            Warmup.shared.park(race)
        } else {
            race?.stop()
        }
        race = nil
        Warmup.shared.cancel()
    }

    // MARK: Remote

    func leaveAmbient() {
        pausedAmbient = false
        pausedSince = Date()
        showHUD()
    }

    // Control Center / the iPhone remote.
    func setPlaying(_ on: Bool) {
        guard started, playback.paused == on else { return }
        togglePlay()
    }

    func remoteToggle() {
        guard Date().timeIntervalSince(lastToggleAt) > 0.6 else { return }
        togglePlay()
    }

    func seek(to seconds: Double) {
        guard let web, web.canSeek, !request.isLive else { return }
        autoAdvances = 0
        web.send(.seekTo(seconds))
        playback.t = seconds
        clockAt = Date()
        nowPlayingAt = .distantPast
        showHUD()
    }

    // MARK: Swipe to scrub (Scrub.swift)

    @Published private(set) var scrubTarget: Double?
    private var scrubBase = 0.0
    private var preview: ScrubPreview?
    private var scrubCommit: Task<Void, Never>?
    private(set) var lastScrubAt = Date.distantPast
    var scrubPreviewView: UIView? { preview?.view }
    var scrubbing: Bool { scrubTarget != nil }
    // ◀ ▶ arriving with a swipe are that same swipe, not a 10s skip.
    var scrubbedRecently: Bool { scrubbing || Date().timeIntervalSince(lastScrubAt) < 0.6 }

    // Returns false when this video can't be scrubbed (live, or a server
    // page that can't seek).
    func scrubBegan() -> Bool {
        guard started, !request.isLive, playback.d > 0, let web, web.canSeek else { return false }
        scrubCommit?.cancel()
        scrubBase = scrubTarget ?? playback.t
        if preview == nil, let source = (web as? HybridEngine)?.previewSource {
            preview = ScrubPreview(stream: source.stream, page: source.page, agent: source.agent)
        }
        lastScrubAt = Date()
        return true
    }

    func scrubChanged(_ translation: CGFloat) {
        let target = ScrubMath.target(base: scrubBase, translation: Double(translation), duration: playback.d)
        scrubTarget = target
        preview?.show(target)
        lastScrubAt = Date()
        hudVisible = false
    }

    // Letting go: jump there unless another swipe follows within a moment.
    func scrubEnded() {
        lastScrubAt = Date()
        scrubCommit?.cancel()
        scrubCommit = Task { [weak self] in
            try? await Task.sleep(for: .seconds(1.6))
            guard !Task.isCancelled else { return }
            self?.commitScrub()
        }
    }

    func commitScrub() {
        scrubCommit?.cancel()
        guard let target = scrubTarget else { return }
        scrubTarget = nil
        lastScrubAt = Date()
        seek(to: target)
        endPreviewSoon()
    }

    func cancelScrub() {
        scrubCommit?.cancel()
        scrubTarget = nil
        lastScrubAt = Date()
        endPreviewSoon()
    }

    // The preview player stays a few seconds for another swipe, then goes.
    private func endPreviewSoon() {
        let current = preview
        Task { [weak self] in
            try? await Task.sleep(for: .seconds(8))
            guard let self, !self.scrubbing, self.preview === current else { return }
            self.preview?.stop()
            self.preview = nil
        }
    }

    func togglePlay() {
        if scrubbing { commitScrub(); return }
        lastToggleAt = Date()
        nowPlayingAt = .distantPast
        autoAdvances = 0
        pausedAmbient = false
        if stillWatching {
            stillWatching = false
            playNext()
            return
        }
        if let countdown = upNextCountdown, countdown >= 0 { playNext(); return }
        userPaused = !playback.paused
        race?.userPaused = userPaused
        web?.send(.toggle)
        showHUD()
    }

    // MARK: Audio & subtitles (the video's real tracks)

    func selectAudio(_ track: MediaTrack) {
        web?.send(.audioTrack(track.index))
        showHUD()
    }

    func selectSubtitles(_ track: MediaTrack?) {
        useExternal = false
        if track == nil { subtitleLanguage = "off" }
        if let track {
            let code = PlaybackPrefs.baseLanguage(track.language)
            if !code.isEmpty { subtitleLanguage = code }
        }
        rememberCaptions(track == nil ? "off" : "server:\(subtitleLanguage)")
        web?.send(.textTrack(track?.index ?? -1))
        showHUD()
    }

    // MARK: Subtitles from OpenSubtitles (drawn by the app on any server)

    @Published private(set) var external: ExternalSubtitleFile?
    @Published private(set) var externalLoading = false
    @Published private(set) var useExternal = true
    @Published private(set) var subtitleLanguage = PlaybackPrefs.subtitle
    // The viewer's shift, in seconds: + shows each line later, - earlier
    // (the same sign as the Fire TV app). It used to be the other way round
    // here, so "Earlier" made the lines later.
    @Published private(set) var subtitleOffset: Double = 0
    private var externalKey: String?
    // Remembered / shared timing (SubtitleSync) for the file and server on now.
    private var syncKey: SubtitleSync.Key?
    private var syncPending = false
    private var offsetChangedAt = Date.distantPast
    // When playback.t was read: lines are timed from the clock between polls
    // (4 a second), not only at them, so each one appears on its word.
    private var clockAt = Date()

    // The video's second right now, run on from the last poll while playing.
    func clock(at date: Date) -> Double {
        guard started, !playback.paused, !buffering else { return playback.t }
        return playback.t + min(0.6, max(0, date.timeIntervalSince(clockAt)))
    }

    // The line to draw now: our file (shifted by the viewer's offset), else
    // the server's own track.
    func subtitleText(at date: Date) -> String {
        if useExternal, let external { return external.text(at: clock(at: date), shift: subtitleOffset) }
        return useExternal && externalLoading ? "" : playback.cue
    }

    var subtitleText: String { subtitleText(at: Date()) }

    var usingExternalSubtitles: Bool { useExternal && external != nil }

    func chooseSubtitleLanguage(_ code: String) {
        rewindCaptionsUntil = nil
        subtitleLanguage = code
        useExternal = code != "off"
        rememberCaptions(code)
        if code == "off" { web?.send(.textTrack(-1)) }
        loadExternalSubtitles(force: true)
        showHUD()
    }

    private func rememberCaptions(_ choice: String) {
        if !request.isLive { TitleCaptions.set(request.title, choice) }
    }

    func nudgeSubtitles(by seconds: Double) {
        subtitleOffset = ((subtitleOffset + seconds).clamped(to: -30...30) * 10).rounded() / 10
        if let syncKey {
            SubtitleSync.remember(syncKey, offset: subtitleOffset)
            syncPending = true
            offsetChangedAt = Date()
        }
        showHUD()
    }

    // The file and server are both known: start from the timing you (or
    // other viewers) settled on for them.
    private func resolveSubtitleSync() {
        guard !request.isLive, let external, let server, useExternal else { return }
        let key = SubtitleSync.Key(kind: request.title.kind, mediaId: request.title.dbId,
                                   season: request.season ?? 0, episode: request.episode ?? 0,
                                   lang: subtitleLanguage, release: external.release ?? "version-\(external.version)",
                                   server: server.id.contains("://") ? server.name : server.id)
        guard key != syncKey else { return }
        if syncPending, let old = syncKey { SubtitleSync.report(old, offset: subtitleOffset) }
        syncKey = key
        syncPending = false
        subtitleOffset = 0
        Task {
            guard let found = await SubtitleSync.start(key), self.syncKey == key, self.subtitleOffset == 0 else { return }
            self.subtitleOffset = found.offset
            #if DEBUG
            print("[subs] timing \(String(format: "%+.1f", found.offset))s (\(found.source))")
            #endif
            guard found.offset != 0, found.source != .mine else { return }
            self.notice = String(format: "Subtitles shifted %+.1fs to match", found.offset)
                + (found.source == .viewers ? ", as other viewers set them." : ", as on your last episode.")
                + " Change it in Options › Subtitle timing."
            self.showHUD()
        }
    }

    func nextSubtitleVersion() {
        guard let external, external.versions > 1 else { return }
        loadExternalSubtitles(force: true, version: (external.version + 1) % min(external.versions, 10))
    }

    private func loadExternalSubtitles(force: Bool = false, version: Int = 0) {
        guard !request.isLive, subtitleLanguage != "off" else { external = nil; return }
        let request = self.request
        let key = "\(StreamRace.key(for: request)):\(subtitleLanguage):\(version)"
        guard force || externalKey != key else { return }
        externalKey = key
        externalLoading = true
        if syncPending, let syncKey { SubtitleSync.report(syncKey, offset: subtitleOffset) }
        syncPending = false
        syncKey = nil
        subtitleOffset = 0
        let language = subtitleLanguage
        Task {
            let file = await ExternalSubtitles.load(request, language: language, version: version)
            guard self.externalKey == key else { return }
            self.externalLoading = false
            self.external = file
            #if DEBUG
            print("[subs] \(file.map { "\($0.cues.count) lines from OpenSubtitles (\($0.release ?? "?"), version \($0.version + 1)/\($0.versions))" } ?? "none from OpenSubtitles; using the server's")")
            #endif
            // Ours are drawn instead of the server's.
            if file != nil, self.useExternal { self.web?.send(.textTrack(-1)) }
            self.resolveSubtitleSync()
        }
    }

    // Once per video, as soon as its tracks show up: the profile's saved
    // audio language and subtitle language (set here or on the website).
    private func applyPreferredTracks(_ web: WebEngine) {
        let key = "\(server?.id ?? "")-\(request.season ?? 0)-\(request.episode ?? 0)"
        guard prefsAppliedFor != key, !audioTracks.isEmpty || !textTracks.isEmpty else { return }
        prefsAppliedFor = key
        // "Original language" means the title's own language (Korean for a
        // K-drama), not whatever dub the server starts with.
        if PlaybackPrefs.audio == "original", originalLanguage == nil, request.title.tmdbId != nil, !request.isLive {
            prefsAppliedFor = nil // wait for TMDB to say what the original is
            return
        }
        let audio = PlaybackPrefs.audio == "original" ? (originalLanguage ?? "") : PlaybackPrefs.audio
        #if DEBUG
        print("[tracks] prefs audio=\(PlaybackPrefs.audio) original=\(request.title.originalLanguage ?? "nil") want=\(audio) langs=\(audioTracks.prefix(16).map(\.language))")
        #endif
        // Audio description first, when asked for and the video has one
        // (servers label it "Audio Description", "Descriptive", "AD").
        let describes = { (track: MediaTrack) in
            track.label.range(of: #"descri|\bAD\b"#, options: [.regularExpression, .caseInsensitive]) != nil
        }
        if PlaybackPrefs.audioDescription,
           let match = audioTracks.first(where: { describes($0) && (audio.isEmpty || Self.matches($0, audio)) })
            ?? audioTracks.first(where: describes) {
            if !match.on { web.send(.audioTrack(match.index)) }
        } else if !audio.isEmpty, let match = audioTracks.first(where: { Self.matches($0, audio) && !describes($0) })
                    ?? audioTracks.first(where: { Self.matches($0, audio) }), !match.on {
            web.send(.audioTrack(match.index))
            #if DEBUG
            print("[tracks] audio -> \(Self.displayName(match))")
            #endif
        }
        // What's chosen in this player (starts as the profile's preference).
        let subtitles = subtitleLanguage
        if usingExternalSubtitles {
            if textTracks.contains(where: \.on) { web.send(.textTrack(-1)) }
        } else if subtitles == "off" {
            if textTracks.contains(where: \.on) { web.send(.textTrack(-1)) }
        } else if let match = bestSubtitleTrack(subtitles), !match.on {
            web.send(.textTrack(match.index))
        }
    }

    // Servers list several tracks per language, some empty (VidRift's first
    // "English" has no lines, a later one has all of them): prefer the one
    // with the most lines loaded.
    private func bestSubtitleTrack(_ code: String) -> MediaTrack? {
        textTracks.filter { Self.matches($0, code) }.max { $0.cues < $1.cues }
    }

    // The chosen subtitle track has no lines. Servers list several tracks
    // per language and WebKit only loads a video's own (in-stream) tracks
    // once they're switched on, so try the same language's other tracks in
    // turn, 5s each, until one has lines.
    private var emptySubtitleSince: Date?
    private var triedSubtitleTracks = Set<Int>()

    private func fixEmptySubtitles(_ state: Playback, web: WebEngine) {
        guard started, !usingExternalSubtitles, !(useExternal && externalLoading), let current = state.text.first(where: \.on) else { emptySubtitleSince = nil; return }
        if current.cues > 0 { emptySubtitleSince = nil; return }
        triedSubtitleTracks.insert(current.index)
        if emptySubtitleSince == nil { emptySubtitleSince = Date(); return }
        guard Date().timeIntervalSince(emptySubtitleSince!) > 2.5 else { return }
        emptySubtitleSince = nil
        let language = PlaybackPrefs.baseLanguage(current.language)
        let sameLanguage = state.text.filter { track in
            !triedSubtitleTracks.contains(track.index)
                && (PlaybackPrefs.baseLanguage(track.language) == language
                    || Self.displayName(track).hasPrefix(Self.displayName(current)))
        }
        // Plain "English" before "English 2" / "English [CC]": the stream's
        // own track is usually labelled with just the language.
        let plain = PlaybackPrefs.languageName(language).lowercased()
        let ordered = sameLanguage.sorted { a, b in
            if a.cues != b.cues { return a.cues > b.cues }
            return (a.label.lowercased() == plain ? 0 : 1) < (b.label.lowercased() == plain ? 0 : 1)
        }
        if let next = ordered.first {
            #if DEBUG
            print("[tracks] subtitle #\(current.index) is empty, trying #\(next.index) \(next.label)")
            #endif
            web.send(.textTrack(next.index))
        }
    }

    static func matches(_ track: MediaTrack, _ code: String) -> Bool {
        // Servers use 2-letter (ko) or 3-letter (kor, fre/fra) codes, sometimes with a region.
        if !track.language.isEmpty, PlaybackPrefs.baseLanguage(track.language) == code.lowercased() { return true }
        let name = PlaybackPrefs.languageName(code).lowercased()
        return !name.isEmpty && track.label.lowercased().contains(name)
    }

    // A name worth showing a viewer, or nil for an unlabeled track ("Track 1" means nothing).
    static func spokenName(_ track: MediaTrack) -> String? {
        track.label.replacingOccurrences(of: #"^\d+\.\s*"#, with: "", options: .regularExpression).isEmpty && track.language.isEmpty
            ? nil : displayName(track)
    }

    static func displayName(_ track: MediaTrack) -> String {
        // "14. Korean" → "Korean"
        let label = track.label.replacingOccurrences(of: #"^\d+\.\s*"#, with: "", options: .regularExpression)
        if !label.isEmpty { return label }
        if !track.language.isEmpty { return PlaybackPrefs.languageName(track.language) }
        return "Track \(track.index + 1)"
    }

    private func loadMarkers() {
        guard isEpisode, let season = request.season, let episode = request.episode else { return }
        let title = request.title
        Task {
            let found = await EpisodeMarkerStore.markers(for: title, season: season, episode: episode)
            guard self.request.season == season, self.request.episode == episode else { return }
            self.markers = found
            #if DEBUG
            print("[markers] S\(season)E\(episode) intro=\(found.intro.map { "\($0.start)-\($0.end) (\($0.source))" } ?? "none") credits=\(found.credits.map { "\($0)" } ?? "none")")
            #endif
        }
    }

    // ▼ while "Skip intro" shows: hide it for the rest of this episode.
    func dismissSkipIntro() {
        skippedIntro = true
        showSkipIntro = false
    }

    // ▲ during the intro: straight to its end when we know it (viewers'
    // timings or AniSkip), else a typical 85s.
    func skipIntro(automatic: Bool = false) {
        if !automatic, isEpisode, let season = request.season, let episode = request.episode {
            let skips = IntroSkips.recordManual(request.title, season: season, episode: episode)
            if IntroSkips.shouldOffer(request.title, skips: skips) {
                notice = "Skip intros on \(request.title.name) automatically? Turn it on in Options (swipe down)."
            }
        }
        skippedIntro = true
        showSkipIntro = false
        if let intro = markers.intro, let web, web.canSeek {
            ownIntroSkip = true
            web.send(.seekTo(intro.end))
            playback.t = intro.end
            showHUD()
        } else {
            seek(by: 85)
        }
    }

    func seek(by seconds: Double) {
        autoAdvances = 0
        guard let web, web.canSeek, !request.isLive else {
            notice = request.isLive ? "This is live — skipping isn't available." : "Skipping isn't available on this Apple TV."
            showHUD()
            return
        }
        // Skipping forward early on: remember where it started so the
        // intro's timing can be shared once the seeking settles.
        if seconds > 0, isEpisode, !ownIntroSkip, introSeekFrom == nil, playback.t < 600 { introSeekFrom = playback.t }
        introSeekAt = Date()
        if seconds < 0 { captionsForRewind(from: playback.t, web: web) }
        nowPlayingAt = .distantPast
        web.send(.seekBy(seconds))
        playback.t = max(0, playback.t + seconds) // instant HUD feedback
        clockAt = Date()
        showHUD()
    }

    private func captionsForRewind(from position: Double, web: WebEngine) {
        guard PlaybackPrefs.captionsOnRewind, subtitleLanguage == "off", started, position > 1 else { return }
        if rewindCaptionsUntil == nil {
            guard let track = bestSubtitleTrack(PlaybackPrefs.rewindLanguage) else { return }
            web.send(.textTrack(track.index))
        }
        rewindCaptionsUntil = max(rewindCaptionsUntil ?? 0, position)
    }

    func showHUD() {
        hudVisible = true
        hudHideAt = Date().addingTimeInterval(4)
    }

    // Switch this player to a live game (from a game alert).
    // Live: ◀ / ▶ change game like changing channels (the next or previous
    // live game in the schedule's order), without going back to Sports.
    private var flipping = false
    func flipGame(by step: Int) {
        guard request.isLive, !flipping else { return }
        flipping = true
        Task {
            defer { flipping = false }
            let games = await SportsFeed.load().filter { $0.isLive && !$0.streams.isEmpty }
            guard games.count > 1 else { notice = "No other live games right now."; showHUD(); return }
            let index = request.game.flatMap { current in games.firstIndex { $0.id == current.id } } ?? -1
            let next = games[(index + step + games.count) % games.count]
            notice = "Switching to \(next.title)…"
            showHUD()
            await switchToLive(next)
        }
    }

    func switchToLive(_ game: SportGame) async {
        let servers = await SportsFeed.servers(for: game)
        guard !servers.isEmpty else { notice = "Couldn't find a stream for \(game.title)."; return }
        saveProgress(force: true)
        let title = Title(kind: .movie, dbId: 0, name: game.title, year: nil, overview: nil, genre: nil, ageRating: nil)
        request = PlayRequest(title: title, liveStreams: servers, subtitle: "LIVE · \(game.league)", game: game)
        upNextCountdown = nil
        upNextClock.reset()
        stillWatching = false
        raced = []
        recoveries = 0
        handPicked = false
        startRace(servers)
    }

    // A hand-picked server plays alone, from where you were.
    func choose(_ next: StreamServer) {
        saveProgress(force: true)
        if playback.t > 30 { request.startAt = playback.t }
        notice = nil
        handPicked = true
        startRace([next])
    }

    func play(season: Int, episode: Int, automatic: Bool = false) {
        saveProgress(force: true)
        autoAdvances = automatic ? autoAdvances + 1 : 0
        skippedIntro = false
        subsNoticeShown = false
        markedWatched = false
        showSkipIntro = false
        request.season = season
        request.episode = episode
        request.startAt = nil
        refreshNext()
        upNextCountdown = nil
        upNextClock.reset()
        openedAt = Date()
        recoveries = 0
        handPicked = false
        raced = []
        markers = EpisodeMarkers()
        introSeekFrom = nil
        ownIntroSkip = false
        rewindCaptionsUntil = nil
        loadMarkers()
        external = nil
        loadExternalSubtitles()
        if let warm = Warmup.shared.take(request) {
            adopt(warm)
        } else {
            // The last episode's video must stop now: planning the next race
            // takes a moment, and its state would otherwise be read as the
            // new episode's (marking it watched, saving its position).
            race?.stop()
            race?.container.removeFromSuperview()
            race = nil
            started = false
            playback = Playback()
            startPlannedRace()
        }
    }

    // MARK: Polling

    private var polling = false

    private func tick() {
        guard let web, !polling else { return }
        polling = true
        web.poll { [weak self] state in
            guard let self else { return }
            self.polling = false
            if let state { self.apply(state, web: web) } else { self.checkLost() }
        }
    }

    // MARK: Subtitles needed but missing

    private var noSubsSince: Date?
    private var subsNoticeShown = false
    #if DEBUG
    private var lastCue = "-"
    #endif

    // A foreign-language title with subtitles wanted, on a server that has
    // none (Vidy draws its own and exposes no tracks): move to one that has.
    private func checkSubtitlesAvailable(_ state: Playback) {
        let wanted = subtitleLanguage
        guard started, !request.isLive, wanted != "off", state.text.isEmpty, !usingExternalSubtitles, !externalLoading,
              let original = originalLanguage, !original.hasPrefix(wanted) else { noSubsSince = nil; return }
        if noSubsSince == nil { noSubsSince = Date() }
        // Never give up a working video for subtitles (the other servers may
        // not have the episode at all): say so; the panel can switch servers.
        if let since = noSubsSince, Date().timeIntervalSince(since) > 8, !subsNoticeShown {
            subsNoticeShown = true
            notice = "No \(PlaybackPrefs.languageName(wanted)) subtitles found for this episode. Swipe down to try another server."
            showHUD()
        }
    }

    // MARK: Stall recovery

    private func resetStallClock() {
        lastClock = -1
        clockMovedAt = Date()
        stateAt = Date()
    }

    // The page stopped reporting its video altogether (its web process
    // died, or the server replaced the page).
    private func checkLost() {
        guard started, Date().timeIntervalSince(stateAt) > 8 else { return }
        recover(reason: "lost the video")
    }

    // Called with every state: notices buffering, and switches servers when
    // the clock has been stuck long enough that it isn't coming back.
    private func watchClock(_ state: Playback) {
        let now = Date()
        stateAt = now
        if state.paused || state.ended || abs(state.t - lastClock) > 0.15 {
            lastClock = state.t
            clockMovedAt = now
        }
        let stuck = started ? now.timeIntervalSince(clockMovedAt) : 0
        buffering = stuck > 1.5 || state.cushion
        // A backup stream is ready: switch to it now rather than wait.
        if !request.isLive, stuck > 2, backup?.winner != nil { switchToBackup(); return }
        if stuck > (request.isLive ? 12 : 20) { recover(reason: "stopped playing") }
    }

    private func recover(reason: String) {
        guard let current = server else { return }
        resetStallClock()
        // A server you chose yourself is never swapped out behind your back.
        if handPicked || recoveries >= 3 {
            notice = "\(current.name) \(reason). Swipe down to pick another server."
            hudVisible = true
            return
        }
        recoveries += 1
        saveProgress(force: true)
        if !request.isLive, playback.t > 5 { request.startAt = playback.t }
        let others = servers.filter { $0 != current }
        #if DEBUG
        print("[player] \(current.name) \(reason) — recovering (\(recoveries))")
        #endif
        let message = "\(current.name) \(reason). Switching servers…"
        startRace(others.isEmpty ? servers : others)
        notice = message
    }

    // A pause the app means (sleep timer, still watching, leaving the app):
    // treated like the viewer's own, so it isn't undone.
    private func holdPause() {
        userPaused = true
        race?.userPaused = true
        web?.send(.pause)
    }

    // MARK: Leaving the app

    private func observeLifecycle() {
        let center = NotificationCenter.default
        // Home button, Control Center or a screensaver: pause and save, like
        // any streaming app. Live streams just keep going.
        lifecycle.append(center.addObserver(forName: UIApplication.willResignActiveNotification, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated {
                guard let self, !self.closed else { return }
                self.saveProgress(force: true)
                if !self.request.isLive, self.started, !self.playback.paused {
                    self.holdPause()
                }
            }
        })
        lifecycle.append(center.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated {
                guard let self, !self.closed else { return }
                self.resetStallClock()
                self.showHUD()
            }
        })
    }

    #if DEBUG
    private var lastDebugAt = Date.distantPast
    private var debugAudioSwitched = false
    private var debugAudioReported = false
    #endif

    private func apply(_ state: Playback, web: WebEngine) {
        playback = state
        clockAt = Date()
        // A shift left alone for 20s of playing is the viewer's answer: shared.
        if syncPending, let syncKey, !state.paused, Date().timeIntervalSince(offsetChangedAt) > 20 {
            syncPending = false
            SubtitleSync.report(syncKey, offset: subtitleOffset)
        }
        // Learn what this server really delivers (Best quality ranks by it).
        if started, let server, !state.paused, state.height > 0,
           Date().timeIntervalSince(serverSince) > 30, Date().timeIntervalSince(qualityRecordedAt) > 20 {
            qualityRecordedAt = Date()
            QualityMemory.record(server, height: state.height)
        }
        watchClock(state)
        watchBuffer(state)
        // Playing, but the video's length says it's a different title.
        // The race may have dropped TMDB's length (servers agreed on another cut).
        if started, let expected, race?.expectedDuration != nil, ExpectedRuntime.isWrong(state.d, expected: expected, estimated: ExpectedRuntime.isEstimate(request)) {
            self.expected = nil
            recover(reason: "had the wrong video")
            return
        }
        #if DEBUG
        if Date().timeIntervalSince(lastDebugAt) > 4 {
            lastDebugAt = Date()
            print("[state] t=\(String(format: "%.1f", state.t)) paused=\(state.paused) ready=\(state.ready) h=\(state.height) server=\(server?.name ?? "-") started=\(started) sub=\(state.text.filter(\.on).map { "\($0.label)#\($0.index):\($0.cues)" }) cue=\(state.cue.prefix(30))")
        }
        #endif
        #if DEBUG
        // -BingeAudioTest fr: 20s in, switch audio to that language (tests
        // switching on a server with several dubs).
        if let wanted = UserDefaults.standard.string(forKey: "BingeAudioTest"), started, state.t > 20, !debugAudioSwitched,
           let target = audioTracks.first(where: { Self.matches($0, wanted) }) {
            debugAudioSwitched = true
            print("[audiotest] switching from \(audioTracks.filter(\.on).map(Self.displayName)) to \(Self.displayName(target)) at \(String(format: "%.1f", state.t))s")
            selectAudio(target)
        }
        if debugAudioSwitched, !debugAudioReported, state.t > 30 {
            debugAudioReported = true
            print("[audiotest] 10s later: on=\(audioTracks.filter(\.on).map(Self.displayName)) t=\(String(format: "%.1f", state.t)) paused=\(state.paused)")
        }
        // -BingeStallAfter N: N seconds in, the video claims to be playing
        // but its clock stops (a network stall). -BingeKillAfter N: the page
        // goes away entirely.
        let stallAfter = UserDefaults.standard.double(forKey: "BingeStallAfter")
        if stallAfter > 0, !debugFroze, recoveries == 0, started, state.t > stallAfter, let modern = web as? ModernWebView {
            debugFroze = true // once: the standby that takes over must not be frozen too
            modern.evaluate("window.__bingeRun && window.__bingeRun('debugfreeze')", nil)
        }
        let killAfter = UserDefaults.standard.double(forKey: "BingeKillAfter")
        if killAfter > 0, recoveries == 0, started, state.t > killAfter {
            web.load(URL(string: "about:blank")!)
        }
        #endif
        if state.audio != audioTracks {
            audioTracks = state.audio
            #if DEBUG
            print("[tracks] now: \(state.audio.filter(\.on).map(Self.displayName)) of \(state.audio.count) audio, \(state.text.count) subtitle, h=\(state.height)")
            #endif
        }
        // One entry per label (VidRift lists ~150 tracks, many repeats).
        // Keep the chosen one, else the one with the most lines loaded.
        var bestByLabel: [String: MediaTrack] = [:]
        var order: [String] = []
        for track in state.text {
            let label = Self.displayName(track)
            if let kept = bestByLabel[label] {
                if !kept.on && (track.on || track.cues > kept.cues) { bestByLabel[label] = track }
            } else {
                bestByLabel[label] = track
                order.append(label)
            }
        }
        let uniqueText = order.compactMap { bestByLabel[$0] }
        if uniqueText != textTracks { textTracks = uniqueText }
        checkSubtitlesAvailable(state)
        fixEmptySubtitles(state, web: web)
        #if DEBUG
        if state.cue != lastCue { lastCue = state.cue; print("[cue] \(state.cue.replacingOccurrences(of: "\n", with: " / ")) (tracks: \(state.text.count), on: \(state.text.filter(\.on).map(\.label)))") }
        #endif
        applyPreferredTracks(web)
        // A handed-over warm race is paused on its first frame; keep asking
        // it to play until the clock moves (unmuting can pause it again).
        if !started, state.video, state.paused, !userPaused {
            web.send(.unmute)
            web.send(.play)
        }
        // Some servers pause themselves a few seconds in (an overlay, a
        // second player on the page). Only the remote pauses here, so any
        // other pause is undone, at most every 2s.
        if started, state.paused, !state.ended, !userPaused, !state.cushion, switchHoldUntil == nil, Date().timeIntervalSince(lastResume) > 2 {
            lastResume = Date()
            web.send(.play)
            #if DEBUG
            print("[player] server paused itself at \(String(format: "%.1f", state.t))s — resuming")
            #endif
        }
        if !started, state.t > 0.4, !state.paused {
            started = true
            // Live: build a few seconds of buffer before settling in.
            if request.isLive { web.send(.cushionStart) }
            #if DEBUG
            print("[player] playing \(String(format: "%.1f", Date().timeIntervalSince(openedAt)))s after Play")
            #endif
        }

        if hudVisible, Date() > hudHideAt, !state.paused { hudVisible = false }
        if started, state.paused, userPaused {
            if pausedSince == nil { pausedSince = Date() }
            if let since = pausedSince, Date().timeIntervalSince(since) > 180,
               UserDefaults.standard.object(forKey: "binge.ambient") as? Bool ?? true { pausedAmbient = true }
        } else {
            pausedSince = nil
            pausedAmbient = false
        }
        if state.paused, started { hudVisible = true }

        // Keep the video pinned full screen (servers sometimes swap the
        // <video> element when they change quality or source).
        if started, Date().timeIntervalSince(lastFill) > 3 {
            lastFill = Date()
            if fillScreen { web.send(.fill) }
            // Subtitle size/background from Settings (re-sent, as servers
            // can swap the <video> element).
            web.send(.captionStyle(size: PlaybackPrefs.captionSize, background: PlaybackPrefs.captionBackground))
        }

        // Skipping intros automatically (this show, or binge mode): only when
        // the intro's timing is known, never a guessed 85s.
        if let intro = markers.intro, isEpisode, started, !skippedIntro, !state.paused, web.canSeek,
           state.t >= intro.start - 0.5, state.t < intro.end - 2,
           IntroSkips.isOn(request.title) || PlaybackPrefs.bingeMode {
            skipIntro(automatic: true)
            notice = "Skipped the intro."
            showHUD()
        }
        if let intro = markers.intro {
            showSkipIntro = PlaybackPrefs.skipIntroButton && isEpisode && started && !skippedIntro && state.t >= intro.start - 0.5 && state.t < intro.end - 2
        } else {
            showSkipIntro = PlaybackPrefs.skipIntroButton && isEpisode && started && !skippedIntro && state.t > 15 && state.t < 240
        }
        // A viewer's skip has settled: share where the intro was.
        if let from = introSeekFrom, Date().timeIntervalSince(introSeekAt) > 6 {
            introSeekFrom = nil
            if let season = request.season, let episode = request.episode {
                EpisodeMarkerStore.reportIntro(request.title, season: season, episode: episode, start: from, end: state.t, duration: state.d)
            }
        }

        if isEpisode, !markedWatched, state.d > 120, state.t / state.d > 0.9,
           let app, let season = request.season, let episode = request.episode {
            markedWatched = true
            let title = request.title
            Task { await app.markEpisodeWatched(title, season: season, episode: episode) }
        }

        if let sleepAt, Date() > sleepAt {
            self.sleepAt = nil
            sleep = .off
            holdPause()
            notice = "Sleep timer: paused."
            hudVisible = true
        }

        if let until = rewindCaptionsUntil, state.t > until + 1 {
            rewindCaptionsUntil = nil
            if subtitleLanguage == "off" { web.send(.textTrack(-1)) }
        }
        applyDisplayCriteria(web)
        updateNowPlaying(state)
        handleUpNext(state)
        saveProgress(force: false)
        #if DEBUG
        // -BingeCornerAfter N: N seconds in, move to the corner (testing).
        let cornerAfter = UserDefaults.standard.double(forKey: "BingeCornerAfter")
        if cornerAfter > 0, started, state.t > cornerAfter, !movedToCorner { moveToCorner() }
        // -BingeScrubAt N: N seconds in, the same calls a swipe makes (800
        // points right), left open on screen (the simulator can't swipe).
        let scrubAt = UserDefaults.standard.double(forKey: "BingeScrubAt")
        if scrubAt > 0, started, state.t > scrubAt, !debugScrubbed {
            debugScrubbed = true
            if scrubBegan() { scrubChanged(800) }
            print("[scrub] target \(scrubTarget.map { ScrubMath.clock($0) } ?? "none") preview=\(preview != nil)")
        }
        #endif
    }

    // MARK: Up Next

    // The episode after this one, from the season's own list (EpisodeOrder):
    // worked out when the episode or the season list changes.
    @Published private(set) var nextEpisode: (season: Int, episode: Int)?

    private func refreshNext() {
        nextEpisode = nil
        let req = request
        guard isEpisode, let s = req.season, let e = req.episode, let tmdbId = req.title.tmdbId else { return }
        Task {
            let next = await EpisodeOrder.next(tmdbId: tmdbId, season: s, episode: e, seasons: req.seasons)
            guard StreamRace.key(for: req) == StreamRace.key(for: self.request), req.seasons.count == self.request.seasons.count else { return }
            self.nextEpisode = next
        }
    }

    private var upNextClock = UpNextCountdown()

    private func handleUpNext(_ state: Playback) {
        guard let next = nextEpisode, started, state.d > 120 else { return }
        let remaining = state.d - state.t
        // Load the next episode in the background so it starts instantly.
        let atCredits = markers.credits.map { state.t >= $0 && remaining > 5 } ?? false
        if remaining < 90 || markers.credits.map({ state.t >= $0 - 60 }) == true, !warmedNext {
            warmedNext = true
            Warmup.shared.prepare(PlayRequest(title: request.title, season: next.season, episode: next.episode,
                                              seasons: request.seasons))
        }
        if state.ended || remaining < 25 || atCredits {
            // Sleep at the end of this episode, or check someone's still
            // there after 3 episodes in a row with no remote input.
            if sleep == .episode || autoAdvances >= 3 {
                if state.ended || remaining < 2 {
                    if sleep == .episode {
                        sleep = .off
                        notice = "Sleep timer: stopped after this episode."
                    } else {
                        stillWatching = true
                    }
                    holdPause()
                    upNextCountdown = nil
                }
                return
            }
            // Binge mode: straight on to the next episode at the credits
            // (unless Up Next was dismissed with Back).
            if PlaybackPrefs.bingeMode, upNextCountdown != -1 {
                playNext(automatic: true)
                return
            }
            // Real seconds: this runs on every poll (4 times a second).
            upNextCountdown = upNextClock.tick(now: Date())
            if upNextCountdown == 0 { playNext(automatic: true) }
        } else if let countdown = upNextCountdown, countdown > 0 {
            // Skipped back out of the credits: the card goes away, and comes
            // back with a fresh countdown next time.
            upNextCountdown = nil
            upNextClock.reset()
        }
    }

    func cancelUpNext() {
        upNextClock.cancel()
        upNextCountdown = -1
    }

    func playNext(automatic: Bool = false) {
        guard let next = nextEpisode else { return }
        // Moving on before Up Next showed: the credits had started.
        if !automatic, upNextCountdown == nil, let season = request.season, let episode = request.episode {
            EpisodeMarkerStore.reportCredits(request.title, season: season, episode: episode, start: playback.t, duration: playback.d)
        }
        play(season: next.season, episode: next.episode, automatic: automatic)
    }

    // MARK: Backup stream (movies and episodes)

    // Live games always keep a second stream behind the one on screen. A
    // movie or episode gets one only when it's needed: the buffer has been
    // draining (or the picture froze), so the next-best server loads, held
    // silent at this second, and takes over the moment the picture stops.
    // Nothing extra runs while playback is smooth; a backup that isn't
    // needed after a minute of full buffer is closed again.
    private var backup: StreamRace?
    private var aheadSamples: [(at: Date, ahead: Double)] = []
    private var backupStartedAt = Date.distantPast
    private var smoothSince: Date?

    var backupStatus: String? {
        guard let backup else { return nil }
        if let ready = backup.winner { return "A backup stream (\(ready.server.name)) is ready in case this one stalls." }
        return "Loading a backup stream in case this one stalls…"
    }

    var playbackDiagnosis: String {
        let p = playback
        if !started { return "Starting…" }
        if p.native, p.bandwidth > 0, p.bitrate > 0, p.bandwidth < p.bitrate * 1.2 {
            return "Downloads are only just keeping up with this stream. If it buffers, try another server; if every server does, it's the connection."
        }
        if p.stalls > 0 || buffering { return "This stream has stalled. A backup stream takes over if it keeps happening." }
        if !p.native { return "This server plays in its own page, which shares fewer details." }
        return "Playing smoothly."
    }

    private func watchBuffer(_ state: Playback) {
        guard started, !request.isLive, !handPicked, !userPaused, !state.paused else { aheadSamples = []; return }
        let now = Date()
        aheadSamples.append((now, state.ahead))
        aheadSamples.removeAll { now.timeIntervalSince($0.at) > 20 }
        if backup == nil {
            // Down to under 10s and fallen by 3s+ over the last 12s or more.
            let draining = state.ahead > 0 && state.ahead < 10
                && (aheadSamples.first.map { $0.ahead - state.ahead > 3 && now.timeIntervalSince($0.at) > 12 } ?? false)
            if draining || buffering, now.timeIntervalSince(backupStartedAt) > 60 { startBackup() }
        } else {
            if state.ahead > 30 { smoothSince = smoothSince ?? now } else { smoothSince = nil }
            if let since = smoothSince, now.timeIntervalSince(since) > 60 {
                #if DEBUG
                print("[backup] not needed after all; closing it")
                #endif
                dropBackup()
            }
        }
    }

    private func startBackup() {
        let current = server
        let others = servers.filter { $0 != current && !(race?.rejected.contains($0.id) ?? false) }
        guard !others.isEmpty, WebEngines.liveCount < (Device.isLowMemory ? 2 : 6) else { return }
        var held = request
        held.startAt = playback.t + 2
        let next = StreamRace(request: held, servers: Array(others.prefix(Device.isLowMemory ? 1 : 2)), mode: .warm)
        next.expectedDuration = expected
        next.container.frame = surface.bounds
        next.container.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        surface.insertSubview(next.container, at: 0) // behind the stream on screen
        backup = next
        backupStartedAt = Date()
        smoothSince = nil
        #if DEBUG
        print("[backup] buffer \(String(format: "%.1f", playback.ahead))s and falling on \(current?.name ?? "?"): loading \(next.candidates.map(\.server.name))")
        #endif
    }

    private func switchToBackup() {
        guard let next = backup, let winner = next.winner else { return }
        let at = playback.t
        let from = server?.name ?? "The server"
        backup = nil
        saveProgress(force: true)
        if at > 1 { request.startAt = at }
        adopt(next)
        if at > 1, winner.web.canSeek { winner.web.send(.seekTo(at)) }
        notice = "\(from) slowed down. Switched to \(winner.server.name) to keep playing."
        #if DEBUG
        print("[backup] switched to \(winner.server.name) at \(String(format: "%.1f", at))s")
        #endif
    }

    private func dropBackup() {
        backup?.stop()
        backup?.container.removeFromSuperview()
        backup = nil
        smoothSince = nil
    }

    // MARK: Now Playing and the TV's display mode

    private func updateNowPlaying(_ state: Playback) {
        guard started, state.paused != nowPlayingPaused || Date().timeIntervalSince(nowPlayingAt) > 5 else { return }
        nowPlayingAt = Date()
        nowPlayingPaused = state.paused
        NowPlaying.update(title: request.game?.title ?? request.title.name, detail: episodeLabel,
                          art: request.title.poster ?? request.title.backdrop,
                          t: state.t, d: state.d, paused: state.paused, live: request.isLive)
    }

    private func applyDisplayCriteria(_ web: WebEngine) {
        if let until = switchHoldUntil {
            let switching = surface.window?.avDisplayManager.isDisplayModeSwitchInProgress ?? false
            if Date() > until || (!switching && Date() > until.addingTimeInterval(-4.5)) {
                switchHoldUntil = nil
                if !userPaused { web.send(.play) }
            }
            return
        }
        guard !criteriaApplied, started, let window = surface.window,
              let criteria = (web as? HybridEngine)?.displayCriteria else { return }
        criteriaApplied = true
        guard window.avDisplayManager.isDisplayCriteriaMatchingEnabled else { return }
        window.avDisplayManager.preferredDisplayCriteria = criteria
        #if DEBUG
        print("[display] asked the TV to match the video")
        #endif
        // A movie or episode waits out the TV's switch; live keeps going.
        if !request.isLive, !userPaused {
            web.send(.pause)
            switchHoldUntil = Date().addingTimeInterval(5)
        }
    }

    // MARK: Progress (synced to continue_watching, like the site)

    private func saveProgress(force: Bool) {
        guard let app, started, playback.d > 0, !request.isLive else { return }
        guard force || Date().timeIntervalSince(lastSaved) > 30 else { return }
        lastSaved = Date()
        let request = self.request
        let position = playback.t, duration = playback.d
        Task { await app.saveProgress(title: request.title, season: request.season, episode: request.episode,
                                      position: position, duration: duration) }
    }
}

// Up Next's 10-second countdown, in real seconds however often it's ticked.
struct UpNextCountdown {
    static let seconds = 10
    private var startedAt: Date?
    private(set) var isCancelled = false

    // The number to show now (10…0), or -1 once cancelled.
    mutating func tick(now: Date) -> Int {
        if isCancelled { return -1 }
        let start = startedAt ?? now
        startedAt = start
        return max(0, Self.seconds - Int(now.timeIntervalSince(start)))
    }

    mutating func cancel() { isCancelled = true }

    mutating func reset() {
        startedAt = nil
        isCancelled = false
    }
}

// TMDB numbers some shows' episodes from the start of the series, not the
// season: One Piece's season 22 is episodes 1089–1155, and the servers take
// those numbers ("season 22, episode 40" played an episode from 1999). The next
// episode and a season's first come from the season's own list, never "+1" /
// "1"; a number that isn't in its season but fits its place (the 40th) is read
// as that place. Same rule as the website's realEpisodeNumber and Fire TV's
// EpisodeNumbers.
enum EpisodeOrder {
    static func numbers(tmdbId: Int, season: Int) async -> [Int] {
        let result: TMDBSeason? = try? await TMDB.shared.get("tv/\(tmdbId)/season/\(season)")
        return result?.episodes.map(\.episodeNumber) ?? []
    }

    // Only a season numbered from the series' start (its first number past its
    // own length) is read by place.
    static func real(_ numbers: [Int], _ episode: Int) -> Int {
        guard let first = numbers.first, !numbers.contains(episode), first > numbers.count,
              episode >= 1, episode <= numbers.count else { return episode }
        return numbers[episode - 1]
    }

    static func real(tmdbId: Int, season: Int, episode: Int) async -> Int {
        real(await numbers(tmdbId: tmdbId, season: season), episode)
    }

    // "Watched up to here" with the real numbers: in a season numbered from the
    // series' start, every earlier season's own list and this season's episodes
    // up to this one (counting 1…N marked episodes that don't exist, and in the
    // season you're on, 1…1128). A normal show keeps the counts (no requests).
    static func upTo(tmdbId: Int, target: EpisodeKey, seasons: [TMDBDetails.Season], lastAired: EpisodeKey?) async -> [EpisodeKey] {
        let current = await numbers(tmdbId: tmdbId, season: target.season)
        guard let first = current.first, first > current.count else {
            return EpisodeMarking.upTo(target, seasons: seasons, lastAired: lastAired)
        }
        let earlier = seasons.filter { $0.seasonNumber > 0 && $0.seasonNumber < target.season }.sorted { $0.seasonNumber < $1.seasonNumber }
        var lists: [Int: [Int]] = [:]
        await withTaskGroup(of: (Int, [Int]).self) { group in
            for season in earlier { group.addTask { (season.seasonNumber, await numbers(tmdbId: tmdbId, season: season.seasonNumber)) } }
            for await (number, list) in group { lists[number] = list }
        }
        var out: [EpisodeKey] = []
        for season in earlier {
            let list = lists[season.seasonNumber].flatMap { $0.isEmpty ? nil : $0 } ?? Array(0..<max(0, season.episodeCount ?? 0)).map { $0 + 1 }
            out += list.map { EpisodeKey(season: season.seasonNumber, episode: $0) }
        }
        out += current.filter { $0 <= target.episode }.map { EpisodeKey(season: target.season, episode: $0) }
        guard let lastAired else { return out }
        return out.filter { ($0.season, $0.episode) <= (lastAired.season, lastAired.episode) || $0 == target }
    }

    // Without the season's list (TMDB unreachable): by the episode counts.
    static func next(season: Int, episode: Int, seasons: [TMDBDetails.Season]) -> (season: Int, episode: Int)? {
        if let count = seasons.first(where: { $0.seasonNumber == season })?.episodeCount, episode < count { return (season, episode + 1) }
        if seasons.contains(where: { $0.seasonNumber == season + 1 && ($0.episodeCount ?? 0) > 0 }) { return (season + 1, 1) }
        return nil
    }

    // The episode after this one: the next in the season's list, else the next
    // season's first (if it has episodes).
    static func next(tmdbId: Int, season: Int, episode: Int, seasons: [TMDBDetails.Season]) async -> (season: Int, episode: Int)? {
        let list = await numbers(tmdbId: tmdbId, season: season)
        guard !list.isEmpty else { return next(season: season, episode: episode, seasons: seasons) }
        let current = real(list, episode)
        if let following = list.first(where: { $0 > current }) { return (season, following) }
        guard let following = seasons.filter({ $0.seasonNumber > season && ($0.episodeCount ?? 0) > 0 }).min(by: { $0.seasonNumber < $1.seasonNumber }) else { return nil }
        return (following.seasonNumber, await numbers(tmdbId: tmdbId, season: following.seasonNumber).first ?? 1)
    }
}

extension Comparable {
    func clamped(to range: ClosedRange<Self>) -> Self { min(max(self, range.lowerBound), range.upperBound) }
}
