import Foundation

// Which AniList entry and episode a TMDB title is, for the anime server
// (AniXo finds a show by its AniList id): the site's /anime-map.json, written
// by scripts/generate-anime-map.js from Fribb's anime-lists. Twin of the
// website's utils/animeMap.js and Fire TV's data/AnimeMap.kt. tv rows are
// [tmdbSeason, anilistId, offset]: season -1 is an AniList entry running the
// series' own numbers (One Piece), and AniList episode = TMDB episode - offset
// (Frieren's season 1 holds three AniList entries, from episodes 1, 29 and 39).
enum AnimeMap {
    struct File: Decodable, Sendable {
        var tv: [String: [[Int]]] = [:]
        var movie: [String: Int] = [:]
    }

    struct Ref: Equatable { let id: Int; let episode: Int }

    private actor Store {
        var file: File?
        func load() async -> File? {
            if let file { return file }
            guard let (data, response) = try? await URLSession.shared.data(from: Config.siteURL.appending(path: "anime-map.json")),
                  (response as? HTTPURLResponse)?.statusCode == 200,
                  let decoded = try? JSONDecoder().decode(File.self, from: data) else { return nil }   // never remember a failure
            file = decoded
            return decoded
        }
    }
    private static let store = Store()

    // Animated and not known to be non-Japanese (the catalog's language is often empty).
    static func maybeAnime(_ title: Title) -> Bool {
        let language = title.originalLanguage ?? ""
        return language == "ja" || (language.isEmpty && (title.genre ?? "").localizedCaseInsensitiveContains("animation"))
    }

    // The map's rows for this title, or nil when it isn't anime the map has.
    static func rows(for title: Title) async -> [[Int]]? {
        guard let tmdbId = title.tmdbId, maybeAnime(title),
              let file = await ServerPlan.within(1.5, nil as File?, { await store.load() }) else { return nil }
        if title.kind == .tvShow { return file.tv["\(tmdbId)"].flatMap { $0.isEmpty ? nil : $0 } }
        return file.movie["\(tmdbId)"].map { [[-1, $0, 0]] }
    }

    // A season split over several AniList entries is matched by offset. A
    // series-wide entry is used for the first season, or for a season numbered
    // from the series' start (its episode numbers run past any one season's).
    static func episode(_ rows: [[Int]], kind: MediaKind, season: Int, episode: Int) -> Ref? {
        guard kind == .tvShow else { return rows.first.map { Ref(id: $0[1], episode: 1) } }
        if let part = rows.first(where: { $0.count >= 3 && $0[0] == season && episode > $0[2] }) {
            return Ref(id: part[1], episode: episode - part[2])
        }
        guard let whole = rows.first(where: { $0.count >= 2 && $0[0] == -1 }) else { return nil }
        return season == 1 || episode > 50 ? Ref(id: whole[1], episode: episode) : nil
    }
}

// Sub or dub on the anime server: per show what was last picked in the player,
// else the profile's default (Settings › Anime on the website,
// account_profiles.settings.animeTrack), else sub.
enum AnimeTrack {
    nonisolated(unsafe) static var profileDefault = "sub"
    nonisolated(unsafe) static var profileId = "none"

    private static func key(_ title: Title) -> String { "binge.animeTrack.\(profileId).\(title.id)" }

    static func get(_ title: Title) -> String {
        if let saved = UserDefaults.standard.string(forKey: key(title)), saved == "sub" || saved == "dub" { return saved }
        return profileDefault == "dub" ? "dub" : "sub"
    }

    static func set(_ title: Title, _ track: String) { UserDefaults.standard.set(track, forKey: key(title)) }
}

// Captions as last chosen for a movie or series (every episode of it), per
// profile on this Apple TV, like Fire TV's TitleCaptions: "off", a language
// code (binge.'s own captions), or "server:<code>" (the server's own track in
// that language).
enum TitleCaptions {
    private static func key(_ title: Title) -> String { "binge.captions.\(AnimeTrack.profileId).\(title.id)" }
    static func get(_ title: Title) -> String? { UserDefaults.standard.string(forKey: key(title)) }
    static func set(_ title: Title, _ choice: String) { if title.dbId > 0 { UserDefaults.standard.set(choice, forKey: key(title)) } }
}
