import Foundation

enum MediaKind: String, Codable, Hashable, Sendable {
    case movie
    case tvShow = "tv_show"

    var table: String { self == .movie ? "movies" : "tv_shows" }
    var tmdbPath: String { self == .movie ? "movie" : "tv" }
    var sitePath: String { self == .movie ? "movie" : "tv-show" }
}

// A title from binge.'s catalog (the site's movies / tv_shows tables),
// optionally decorated with TMDB art.
struct Title: Identifiable, Hashable, Sendable, Codable {
    let kind: MediaKind
    let dbId: Int
    let name: String
    let year: Int?
    let overview: String?
    let genre: String?
    let ageRating: String?
    var poster: URL?
    var backdrop: URL?
    var tmdbId: Int?
    var comingSoon = false
    var badge: String?
    var originalLanguage: String?

    var id: String { "\(kind.rawValue):\(dbId)" }

    // The site's own deep link: /movie/:id?play=1 or
    // /tv-show/:id?play=1&season=&episode=, plus &t= to resume.
    func watchURL(season: Int? = nil, episode: Int? = nil, seconds: Double? = nil) -> URL {
        var components = URLComponents(url: Config.siteURL.appending(path: "\(kind.sitePath)/\(dbId)"), resolvingAgainstBaseURL: false)!
        var items = [URLQueryItem(name: "play", value: "1")]
        if kind == .tvShow, let season, let episode {
            items.append(URLQueryItem(name: "season", value: String(season)))
            items.append(URLQueryItem(name: "episode", value: String(episode)))
        }
        if let seconds, seconds > 30 {
            items.append(URLQueryItem(name: "t", value: String(Int(seconds))))
        }
        components.queryItems = items
        return components.url!
    }
}

struct CatalogRow: Decodable {
    static let columns = "id,title,year,genre,overview,poster_url,source_key,age_rating,original_language"

    let id: Int
    let title: String
    let year: Int?
    let genre: String?
    let overview: String?
    let posterUrl: String?
    let sourceKey: String?
    let ageRating: String?
    let originalLanguage: String?

    func asTitle(_ kind: MediaKind) -> Title {
        let tmdbId = sourceKey.flatMap { $0.split(separator: ":").last.flatMap { Int($0) } }
        return Title(
            kind: kind,
            dbId: id,
            name: title,
            year: year,
            overview: overview,
            genre: genre,
            ageRating: ageRating,
            poster: posterUrl.flatMap(URL.init(string:)),
            backdrop: nil,
            tmdbId: tmdbId,
            originalLanguage: originalLanguage
        )
    }
}

struct AccountProfile: Decodable, Identifiable, Hashable {
    static let columns = "id,name,avatar_url,avatar_color,is_kids,is_default,audio_pref,subtitle_pref,settings"

    let id: String
    let name: String
    let avatarUrl: String?
    let avatarColor: String?
    let isKids: Bool
    let isDefault: Bool
    var audioPref: String?
    var subtitlePref: String?
    // account_profiles.settings (jsonb): only the maturity level and the anime track are read here.
    var settings: ProfileSettings? = nil

    // The profile's maturity level, as on the website (Edit Profile).
    var maturity: Maturity { Maturity(isKids: isKids, level: settings?.maturity) }

    var avatarImageURL: URL? {
        guard let avatarUrl, !avatarUrl.isEmpty else { return nil }
        if avatarUrl.hasPrefix("/") { return Config.siteURL.appending(path: String(avatarUrl.dropFirst())) }
        return URL(string: avatarUrl)
    }
}

struct ContinueRow: Decodable {
    static let columns = "id,media_type,media_id,current_season,current_episode,position_seconds,duration_seconds,updated_at"

    let id: Int
    let mediaType: String
    let mediaId: Int
    let currentSeason: Int?
    let currentEpisode: Int?
    let positionSeconds: Double?
    let durationSeconds: Double?
    let updatedAt: String?

    var updatedDate: Date? { updatedAt.flatMap(ISODate.parse) }
}

enum ISODate {
    private static let withFraction: ISO8601DateFormatter = {
        let f = ISO8601DateFormatter(); f.formatOptions = [.withInternetDateTime, .withFractionalSeconds]; return f
    }()
    private static let plain = ISO8601DateFormatter()
    static func parse(_ text: String) -> Date? {
        if let date = withFraction.date(from: text) ?? plain.date(from: text) { return date }
        // Postgres sends microseconds (.123456); the formatter reliably reads milliseconds.
        let trimmed = text.replacingOccurrences(of: #"(\.\d{3})\d+"#, with: "$1", options: .regularExpression)
        return trimmed == text ? nil : withFraction.date(from: trimmed)
    }
}

struct ContinueItem: Identifiable, Hashable, Codable {
    var title: Title
    let season: Int?
    let episode: Int?
    let position: Double?
    let duration: Double?
    // Set when an episode newer than the one you're on aired recently.
    var newEpisode: String?
    // "2 episodes left in Season 3", "New season Friday" (SeasonStatus).
    var seasonNote: String?
    // The newest aired episode is watched and nothing's saved partway:
    // left out of the Continue Watching row (New Episodes still has it).
    var finished = false

    var id: String { title.id }

    var progress: Double? {
        guard let position, let duration, duration > 0 else { return nil }
        return min(1, max(0, position / duration))
    }

    var episodeLabel: String? {
        guard title.kind == .tvShow, let season, let episode else { return nil }
        return "S\(season):E\(episode)"
    }
}

struct WatchlistRow: Decodable {
    let id: Int
    let mediaType: String
    let mediaId: Int
}

// Same rule as the site's getResumePosition (playbackPositions.js): nothing
// to resume when barely started, or when effectively finished (in the last
// two minutes, i.e. the credits), so Resume doesn't open on the credits.
enum ResumeRule {
    static func start(position: Double?, duration: Double?) -> Double? {
        guard let position, position > 30 else { return nil }
        if let duration, duration > 0, position > duration - 120 { return nil }
        return position
    }
}

// Same rule as the site's releaseWindow.js: released → shown; out within
// 30 days → shown as Coming Soon; later → hidden.
enum ReleaseWindow {
    private static let formatter: DateFormatter = {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.dateFormat = "yyyy-MM-dd"
        return formatter
    }()

    // Whole calendar days from today (0 = today), so a daylight-saving
    // change in between doesn't push "30 days out" to 30 and an hour.
    private static func days(until value: String?) -> Double? {
        guard let value, let date = formatter.date(from: String(value.prefix(10))) else { return nil }
        let calendar = Calendar.current
        return calendar.dateComponents([.day], from: calendar.startOfDay(for: Date()), to: calendar.startOfDay(for: date)).day.map(Double.init)
    }

    static func isRecent(_ value: String?, days: Double) -> Bool {
        guard let until = self.days(until: value) else { return false }
        return until <= 0 && until > -days
    }

    static func isVisible(_ value: String?) -> Bool { (days(until: value) ?? 0) <= 30 }
    static func isComingSoon(_ value: String?) -> Bool {
        guard let days = days(until: value) else { return false }
        return days > 0 && days <= 30
    }
}

// Read leniently: settings is free-form JSON the website owns, and a value
// of an unexpected shape must never stop the profiles from loading.
struct ProfileSettings: Decodable, Hashable {
    var maturity: String?
    // Sub or dub on the anime server by default (Settings › Anime on the website).
    var animeTrack: String?

    init(maturity: String? = nil, animeTrack: String? = nil) { self.maturity = maturity; self.animeTrack = animeTrack }

    private enum CodingKeys: String, CodingKey { case maturity, animeTrack }

    init(from decoder: Decoder) throws {
        let container = try? decoder.container(keyedBy: CodingKeys.self)
        maturity = (try? container?.decodeIfPresent(String.self, forKey: .maturity)) ?? nil
        animeTrack = (try? container?.decodeIfPresent(String.self, forKey: .animeTrack)) ?? nil
    }
}

// Maturity levels, the same as the website's (src/utils/kidsMode.js):
// is_kids is the master switch and settings.maturity picks the level (Kids
// when it's missing). Toddler and Kids get the kids-only rows; Teens browse
// the normal rows, filtered by rating; No restrictions sees everything.
enum Maturity: String, CaseIterable, Hashable {
    case toddler, kids, teens, all

    init(isKids: Bool, level: String?) {
        guard isKids else { self = .all; return }
        switch level {
        case "toddler": self = .toddler
        case "teens": self = .teens
        default: self = .kids
        }
    }

    // Ratings this level may see; nil = no restrictions.
    var ratings: Set<String>? {
        switch self {
        case .toddler: return ["G", "TV-Y"]
        case .kids: return KidsFilter.allowed
        case .teens: return KidsFilter.allowed.union(["PG-13", "TV-14"])
        case .all: return nil
        }
    }

    // Toddler and Kids: the kids-only rows (no Sports tab).
    var isChild: Bool { self == .toddler || self == .kids }

    // The age pill on profile pickers (none without restrictions).
    var label: String? {
        switch self {
        case .toddler: return "Toddler"
        case .kids: return "Kids"
        case .teens: return "Teens"
        case .all: return nil
        }
    }

    // Unknown ratings are left out on every restricted level.
    func allows(_ rating: String?) -> Bool {
        guard let ratings else { return true }
        guard let rating else { return false }
        return ratings.contains(rating.trimmingCharacters(in: .whitespacesAndNewlines).uppercased())
    }
}

// Kids profiles only see titles rated for kids (unknown ratings are left out).
enum KidsFilter {
    static let allowed: Set<String> = ["G", "PG", "TV-Y", "TV-Y7", "TV-Y7-FV", "TV-G", "TV-PG"]
    static func allows(_ rating: String?, for maturity: Maturity = .kids) -> Bool { maturity.allows(rating) }
}
