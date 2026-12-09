package com.binge.tv.data

import com.binge.tv.player.StreamServer
import kotlinx.coroutines.async
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.doubleOrNull
import java.util.UUID

// ESPN's public scoreboard feed (same as the site's live score panel).
data class League(val id: String, val name: String, val path: String) {
    companion object {
        val all = listOf(
            League("nfl", "NFL", "football/nfl"), League("nba", "NBA", "basketball/nba"), League("mlb", "MLB", "baseball/mlb"),
            League("nhl", "NHL", "hockey/nhl"), League("cfb", "College Football", "football/college-football"),
            League("wnba", "WNBA", "basketball/wnba"), League("epl", "Premier League", "soccer/eng.1"),
            League("ucl", "Champions League", "soccer/uefa.champions"), League("mls", "MLS", "soccer/usa.1"),
        )
    }
}

object Scoreboard {
    @Serializable data class Board(val events: List<Event> = emptyList())
    @Serializable data class Event(val id: String, val shortName: String? = null, val date: String? = null, val status: Status, val competitions: List<Competition> = emptyList()) {
        val competitors get() = competitions.firstOrNull()?.competitors.orEmpty()
        val away get() = competitors.firstOrNull { it.homeAway == "away" } ?: competitors.firstOrNull()
        val home get() = competitors.firstOrNull { it.homeAway == "home" } ?: competitors.lastOrNull()
        val isLive get() = status.type.state == "in"
        val isFinal get() = status.type.state == "post"
        val sortRank get() = if (isLive) 0 else if (isFinal) 2 else 1
    }
    @Serializable data class Status(val type: Kind, val period: Int? = null, val displayClock: String? = null, val clock: Double? = null) {
        @Serializable data class Kind(val state: String, val shortDetail: String? = null)
    }
    @Serializable data class Competition(val competitors: List<Competitor> = emptyList())
    @Serializable data class Competitor(val homeAway: String? = null, val score: String? = null, val winner: Boolean? = null, val team: Team) {
        @Serializable data class Team(val id: String? = null, val displayName: String? = null, val shortDisplayName: String? = null,
                                      val abbreviation: String? = null, val logo: String? = null, val color: String? = null)
        val name get() = team.shortDisplayName ?: team.displayName ?: team.abbreviation ?: "TBD"
    }

    private val espnJson = kotlinx.serialization.json.Json { ignoreUnknownKeys = true; isLenient = true; coerceInputValues = true; explicitNulls = false }

    suspend fun load(league: League): List<Event> {
        val body = Net.text("https://site.api.espn.com/apis/site/v2/sports/${league.path}/scoreboard") ?: return emptyList()
        return runCatching { espnJson.decodeFromString<Board>(body).events.sortedBy { it.sortRank } }.getOrDefault(emptyList())
    }
}

data class SportStream(val label: String, val embed: String? = null) {
    // Admin switches (server_config, same keys as the website's sportsSwitchKeys).
    val switchKeys: List<String>
        get() = listOf(when {
            label.startsWith("PPV") -> "sports:ppv"
            label.contains("TimStreams") -> "sports:timstreams"
            else -> "sports:streamfree"
        })
}

// Feed abbreviations shown as the site names leagues (its canonicalLeague).
private val LEAGUE_NAMES = mapOf("NCAAF" to "College Football", "NCAAB" to "College Basketball", "CFB" to "College Football", "CBB" to "College Basketball")

data class SportGame(
    val id: String,
    val title: String,
    val category: String,
    val startsAt: Long? = null,
    val endsAt: Long? = null,
    val alwaysLive: Boolean = false,
    val teams: Pair<String, String>? = null, // home, away
    val logos: Pair<String?, String?>? = null,
    val poster: String? = null,
    val streams: List<SportStream> = emptyList(),
    val tag: String? = null,
    val colors: List<String>? = null,
) {
    override fun equals(other: Any?) = other is SportGame && other.id == id
    override fun hashCode() = id.hashCode()

    val isLive: Boolean
        get() {
            if (alwaysLive) return true
            val start = startsAt ?: return false
            val now = System.currentTimeMillis()
            return start <= now + 10 * 60_000 && now <= (endsAt ?: (start + 3 * 3_600_000))
        }
    // Worked out once per game: the merge and the Sports screen compare these
    // thousands of times, and recomputing them froze the app on a Fire TV (ANRs).
    val teamTokens: Set<String>? by lazy { SportsFeed.tokens(teams, title) }
    val sides: List<Set<String>>? by lazy { SportsFeed.sides(teams, title) }
    val titleKey: String by lazy { title.lowercase().filter { it.isLetterOrDigit() } }
    val is247 get() = alwaysLive || (tag?.contains("24/7") ?: false)

    // Same rules as the site's inferLeague (sportsProviders.js).
    val league: String
        get() {
            if (!tag.isNullOrEmpty() && !tag.contains("24/7")) return LEAGUE_NAMES[tag.uppercase()] ?: tag
            if (is247) return "24/7 Channels"
            val tokens = teamTokens
            if (tokens != null) {
                fun inSet(set: Set<String>) = tokens.all { it in set }
                when {
                    category == "American Football" -> return if (inSet(SportsFeed.nflTeams)) "NFL" else "College Football"
                    category == "Basketball" && inSet(SportsFeed.nbaTeams) -> return "NBA"
                    category == "Hockey" && inSet(SportsFeed.nhlTeams) -> return "NHL"
                    category == "Baseball" -> return "MLB"
                }
            }
            return category
        }
}

// The same three feeds the website's Sports page uses, fetched directly,
// merged into one entry per game; each game's feeds become the servers raced
// by the player, exactly like movie servers.
object SportsFeed {
    val nflTeams = setOf("cardinals", "falcons", "ravens", "bills", "panthers", "bears", "bengals", "browns", "cowboys", "broncos", "lions", "packers", "texans", "colts", "jaguars", "chiefs", "raiders", "chargers", "rams", "dolphins", "vikings", "patriots", "saints", "giants", "jets", "eagles", "steelers", "49ers", "seahawks", "buccaneers", "titans", "commanders")
    val nbaTeams = setOf("hawks", "celtics", "nets", "hornets", "bulls", "cavaliers", "mavericks", "nuggets", "pistons", "warriors", "rockets", "pacers", "clippers", "lakers", "grizzlies", "heat", "bucks", "timberwolves", "pelicans", "knicks", "thunder", "magic", "76ers", "suns", "blazers", "kings", "spurs", "raptors", "jazz", "wizards")
    val nhlTeams = setOf("ducks", "bruins", "sabres", "flames", "hurricanes", "blackhawks", "avalanche", "jackets", "stars", "wings", "oilers", "panthers", "kings", "wild", "canadiens", "predators", "devils", "islanders", "rangers", "senators", "flyers", "penguins", "sharks", "kraken", "blues", "lightning", "leafs", "canucks", "knights", "capitals", "jets", "mammoth")
    private val ppvCategories = mapOf("Ice Hockey" to "Hockey", "Football" to "Soccer", "MMA" to "Combat Sports", "Boxing" to "Combat Sports",
        "Wrestling" to "Combat Sports", "Motorsport" to "Racing", "Motorsports" to "Racing")
    private val durations = mapOf("Basketball" to 3.0, "Soccer" to 2.25, "American Football" to 3.5, "Baseball" to 3.5, "Hockey" to 3.0,
        "Combat Sports" to 5.0, "Tennis" to 3.0, "Golf" to 5.0, "Racing" to 3.0, "Rugby" to 2.0, "Cricket" to 8.0)
    private val streamfreeCategories = mapOf("soccer" to "Soccer", "basketball" to "Basketball", "hockey" to "Hockey", "combat" to "Combat Sports",
        "baseball" to "Baseball", "football" to "American Football", "racing" to "Racing", "tennis" to "Tennis", "cricket" to "Cricket")

    // All of it (parsing three feeds, merging) off the main thread: on a Fire TV
    // this took seconds and froze the remote ("app not responding").
    // The last schedule loaded (Sports page or search), reused for 2 minutes by search.
    @Volatile private var latest: List<SportGame> = emptyList()
    @Volatile private var latestAt = 0L
    suspend fun recent(): List<SportGame> =
        if (latest.isNotEmpty() && System.currentTimeMillis() - latestAt < 120_000) latest else load()

    suspend fun load(): List<SportGame> = loadFresh().also { latest = it; latestAt = System.currentTimeMillis() }

    private suspend fun loadFresh(): List<SportGame> = kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.Default) {
        val ppv = async { fetchPPV() }
        val streamfree = async { fetchStreamFree() }
        val tim = async { runCatching { fetchTimStreams() }.getOrDefault(emptyList()) }
        val college = async { runCatching { fetchTvChannelGames() }.getOrDefault(emptyList()) }
        val disabled = ServerSwitches.disabledServers()
        // A fixed order, never arrival order (a game's id comes from its first
        // listing): PPV, StreamFree, TimStreams, then TV-channel college games,
        // as the website's FEEDS.
        if (com.binge.tv.BuildConfig.DEBUG) android.util.Log.i("binge-sports", "feeds: ppv=${ppv.await().size} streamfree=${streamfree.await().size} timstreams=${tim.await().size} tv-channels=${college.await().size}")
        val all = (ppv.await() + streamfree.await() + tim.await() + college.await()).mapNotNull { game ->
            if (disabled.isEmpty()) game else game.copy(streams = game.streams.filter { s -> s.switchKeys.none { it in disabled } })
                .takeIf { it.streams.isNotEmpty() }
        }
        // Off the main thread: ~300 listings, compared pairwise.
        kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.Default) {
            merge(all).sortedWith(compareBy({ if (it.isLive) 0 else 1 }, { it.startsAt ?: Long.MAX_VALUE }))
        }
    }

    private suspend fun fetch(url: String): JsonElement? {
        val body = Net.text(url, mapOf("Accept" to "application/json", "User-Agent" to "Mozilla/5.0 (Linux; Android) binge.")) ?: return null
        return runCatching { plainJson.parseToJsonElement(body) }.getOrNull()
    }

    private fun JsonElement?.obj() = this as? JsonObject
    private fun JsonElement?.arr() = (this as? JsonArray).orEmpty()
    private fun JsonElement?.str() = (this as? JsonPrimitive)?.contentOrNull?.takeIf { it.isNotEmpty() }
    private fun JsonElement?.num() = (this as? JsonPrimitive)?.doubleOrNull
    private fun JsonElement?.truthy(): Boolean { val p = this as? JsonPrimitive ?: return false; return p.booleanOrNull ?: (p.contentOrNull == "1" || p.contentOrNull == "true") || (p.doubleOrNull ?: 0.0) > 0 }
    private fun date(value: JsonElement?): Long? { val v = value.num() ?: return null; if (v <= 0) return null; return if (v > 1e11) v.toLong() else (v * 1000).toLong() }

    private suspend fun fetchPPV(): List<SportGame> {
        val categories = fetch("https://api.ppv.st/api/streams").obj()?.get("streams").arr()
        val now = System.currentTimeMillis()
        val out = ArrayList<SportGame>()
        for (category in categories) {
            val c = category.obj() ?: continue
            val catLive = c["always_live"].truthy()
            for (stream in c["streams"].arr()) {
                val s = stream.obj() ?: continue
                val iframe = s["iframe"].str() ?: continue
                val rawName = s["category_name"].str() ?: c["category"].str() ?: "Other"
                if (rawName == "24/7 Streams") continue
                val alwaysLive = catLive || s["always_live"].truthy()
                val ends = date(s["ends_at"])
                if (!alwaysLive && ends != null && ends < now) continue
                val tag = s["source_tag"].str()
                val streams = mutableListOf(SportStream(tag?.let { "PPV · $it" } ?: "PPV", embed = iframe))
                for (sub in s["substreams"].arr()) {
                    val so = sub.obj() ?: continue
                    val url = so["iframe"].str() ?: continue
                    if (url == iframe) continue
                    streams += SportStream(so["source_tag"].str()?.let { "PPV · $it" } ?: "PPV mirror", embed = url)
                }
                out += SportGame(
                    id = "ppv:${s["id"].str() ?: s["name"].str() ?: UUID.randomUUID()}", title = s["name"].str() ?: "Live",
                    category = ppvCategories[rawName] ?: rawName, startsAt = date(s["starts_at"]), endsAt = ends, alwaysLive = alwaysLive,
                    poster = s["poster"].str(), streams = streams, tag = s["tag"].str(),
                    colors = s["colors"].arr().mapNotNull { it.str() }.ifEmpty { null },
                )
            }
        }
        return out
    }

    // ── TimStreams (tim-streams.com, the website's sportsFeeds.js) ─────────
    // /api/live-upcoming lists events with their embeds, times in US Eastern
    // without an offset; VIP streams need a TimStreams login and are skipped.
    private val timGenres = mapOf(1 to "Soccer", 2 to "Racing", 3 to "Combat Sports", 6 to "Combat Sports", 7 to "Basketball", 8 to "American Football",
        9 to "Baseball", 10 to "Tennis", 11 to "Hockey", 12 to "Darts", 13 to "Cricket", 15 to "Rugby", 16 to "Rugby")
    private val timLeagues = mapOf("National Basketball Association" to "NBA", "National Football League" to "NFL", "NCAA Football" to "College Football",
        "National Hockey League" to "NHL", "Major League Baseball" to "MLB", "Major League Soccer" to "MLS",
        "UEFA Champions League" to "Champions League", "La Liga" to "LaLiga", "Ligue One" to "Ligue 1")
    private val eastern = java.time.ZoneId.of("America/New_York")
    private fun easternMillis(local: String?): Long? = runCatching {
        java.time.LocalDateTime.parse(local!!.take(16)).atZone(eastern).toInstant().toEpochMilli()
    }.getOrNull()
    // TimStreams' /channels lists nearly every stream without the "/" after
    // the host (2026-12-08: 222 of 223, "https://prodigyliquise.ddns.netaqwidk96-2985"),
    // an address that can't be found, so every college game on a TV channel
    // failed to play. Same repair as the website's sportsFeeds.js: a broken one
    // is a known host run into the path, the host its well-formed addresses
    // use (every event, the odd channel), or this one.
    private val timEmbedHosts = listOf("prodigyliquise.ddns.net")
    private val urlParts = Regex("^(https?://)([^/?#]+)(.*)$", RegexOption.IGNORE_CASE)

    private fun timHosts(streamLists: List<JsonElement?>): List<String> {
        val hosts = LinkedHashSet(timEmbedHosts)
        for (streams in streamLists) for (stream in streams.arr()) {
            val parts = urlParts.find(stream.obj()?.get("url").str() ?: continue) ?: continue
            if (Regex("^/[^?#]").containsMatchIn(parts.groupValues[3])) hosts += parts.groupValues[2]
        }
        return hosts.toList()
    }

    // "https://host.netabc-1" → "https://host.net/abc-1" when "host.net" is
    // known and what follows it has no dot or port (so it isn't another host).
    private fun repairTimUrl(url: String, hosts: List<String>): String {
        val (scheme, authority, rest) = urlParts.find(url)?.destructured ?: return url
        val host = hosts.firstOrNull { known ->
            val after = authority.drop(known.length)
            authority.startsWith(known, ignoreCase = true) && after.isNotEmpty() && after.none { it == '.' || it == ':' }
        } ?: return url
        return "$scheme${authority.take(host.length)}/${authority.drop(host.length)}$rest"
    }

    private fun timStreams(streams: JsonElement?, hosts: List<String>, label: (JsonObject, Int, Int) -> String): List<SportStream> {
        val free = streams.arr().mapNotNull { it.obj() }.filter { it["url"].str() != null && !it["vip"].truthy() }
        return free.mapIndexed { index, s -> SportStream(label(s, index, free.size), embed = s["url"].str()?.let { repairTimUrl(it, hosts) }) }
    }

    private suspend fun fetchTimStreams(): List<SportGame> {
        val data = fetch("https://tim-streams.com/api/live-upcoming").obj() ?: return emptyList()
        val leagueNames = HashMap<String, String>()
        for (genre in data["genres"].arr()) {
            val g = genre.obj() ?: continue
            for (sub in g["sub_categories"].arr()) { val o = sub.obj() ?: continue; leagueNames["${g["id"].str()}:${o["id"].str()}"] = o["name"].str() ?: continue }
        }
        val now = System.currentTimeMillis()
        val hosts = timHosts(data["events"].arr().map { it.obj()?.get("streams") })
        val out = ArrayList<SportGame>()
        for (event in data["events"].arr()) {
            val e = event.obj() ?: continue
            val category = timGenres[e["genre"].num()?.toInt()] ?: "Other"
            val starts = easternMillis(e["time"].str())
            val ends = starts?.plus(((durations[category] ?: 3.0) * 3_600_000).toLong())
            if (ends != null && now > ends) continue
            val streams = timStreams(e["streams"], hosts) { s, _, _ -> "TimStreams · ${s["name"].str() ?: "Live"}" }
            if (streams.isEmpty()) continue
            val name = e["name"].str() ?: "Live"
            // "Away @ Home"
            val parts = name.split(Regex("""\s+@\s+"""))
            val league = leagueNames["${e["genre"].str()}:${e["sub_genre"].str()}"]
            out += SportGame(
                id = "timstreams:${e["url"].str() ?: name}", title = name, category = category, startsAt = starts, endsAt = ends,
                alwaysLive = starts == null, teams = if (parts.size == 2) parts[1].trim() to parts[0].trim() else null,
                poster = e["logo"].str()?.let { if (it.startsWith("http")) it else "https://tim-streams.com/${it.trimStart('/')}" },
                streams = streams, tag = league?.let { timLeagues[it] ?: it },
            )
        }
        return out
    }

    // ── College games on TV channels (the website's fetchTvChannelGames) ──
    // Most college games are on no feed's schedule, but many air on a national
    // network TimStreams carries live: ESPN's scoreboards are joined with its
    // channel list, and a game on a carried network gets that channel's
    // stream as a server. Football is listed a week ahead (ESPN's undated
    // scoreboard is the current week), basketball today and tomorrow.
    private data class CollegeSchedule(val league: String, val category: String, val path: String, val groups: Int, val byWeek: Boolean, val aheadHours: Int)
    private val collegeSchedules = listOf(
        CollegeSchedule("College Football", "American Football", "football/college-football", 80, true, 7 * 24),
        CollegeSchedule("College Basketball", "Basketball", "basketball/mens-college-basketball", 50, false, 30),
        CollegeSchedule("Women's College Basketball", "Basketball", "basketball/womens-college-basketball", 50, false, 30),
    )
    private val channelForNetwork = mapOf("ESPN" to "ESPN", "ESPN2" to "ESPN2", "ESPNU" to "ESPNU", "ESPNEWS" to "ESPNEWS",
        "SEC Network" to "SEC Network", "ACC Network" to "ACC Network", "BTN" to "Big Ten Network", "CBSSN" to "CBS Sports Network",
        "FS1" to "Fox Sports 1", "FS2" to "Fox Sports 2", "truTV" to "TruTV", "TNT" to "TNT", "TBS" to "TBS", "USA Net" to "USA Network",
        "CW" to "CW", "ABC" to "ABC", "CBS" to "CBS", "Fox" to "Fox", "FOX" to "Fox", "NBC" to "NBC")
    // Over-the-air networks split the country on busy Saturdays and TimStreams
    // carries one feed of each: listed only with nothing else of ours on that
    // network within 3 hours.
    private val regionalNetworks = setOf("ABC", "CBS", "Fox", "NBC", "CW")

    private data class ChannelGame(val schedule: CollegeSchedule, val startsAt: Long, val home: JsonObject, val away: JsonObject, val networks: List<String>)

    private suspend fun fetchTvChannelGames(): List<SportGame> = kotlinx.coroutines.coroutineScope {
        val now = System.currentTimeMillis()
        val dayFormat = java.time.format.DateTimeFormatter.ofPattern("yyyyMMdd")
        val days = listOf(now, now + 86_400_000).map { java.time.Instant.ofEpochMilli(it).atZone(eastern).format(dayFormat) }.distinct()
        val channelsJob = async { fetch("https://tim-streams.com/api/channels").obj()?.get("channels").arr() }
        val boardJobs = collegeSchedules.flatMap { schedule ->
            (if (schedule.byWeek) listOf<String?>(null) else days).map { day ->
                async {
                    val query = "${day?.let { "dates=$it&" } ?: ""}groups=${schedule.groups}&limit=500"
                    schedule to fetch("https://site.api.espn.com/apis/site/v2/sports/${schedule.path}/scoreboard?$query").obj()?.get("events").arr()
                }
            }
        }
        val channels = channelsJob.await().mapNotNull { it.obj() }.associateBy { it["name"].str() ?: "" }
        if (channels.isEmpty()) return@coroutineScope emptyList<SportGame>()
        val hosts = timHosts(channels.values.map { it["streams"] })
        val games = ArrayList<ChannelGame>()
        val seen = HashSet<String>()
        for ((schedule, events) in boardJobs.map { it.await() }) {
            for (event in events) {
                val e = event.obj() ?: continue
                val id = e["id"].str() ?: continue
                val competition = e["competitions"].arr().firstOrNull()?.obj() ?: continue
                val state = e["status"].obj()?.get("type")?.obj()?.get("state").str()
                if (state == "post" || !seen.add(id)) continue
                val starts = runCatching { java.time.OffsetDateTime.parse(e["date"].str()!!.let { if (it.length == 17) it.replace("Z", ":00Z") else it }).toInstant().toEpochMilli() }.getOrNull() ?: continue
                if (starts > now + schedule.aheadHours * 3_600_000L) continue
                val networks = competition["broadcasts"].arr().mapNotNull { it.obj() }.filter { it["market"].str() == "national" }
                    .flatMap { b -> b["names"].arr().mapNotNull { it.str() } }.mapNotNull { channelForNetwork[it] }.filter { it in channels }.distinct()
                if (networks.isEmpty()) continue
                fun team(side: String) = competition["competitors"].arr().mapNotNull { it.obj() }.firstOrNull { it["homeAway"].str() == side }?.get("team")?.obj()
                val home = team("home") ?: continue
                val away = team("away") ?: continue
                games += ChannelGame(schedule, starts, home, away, networks)
            }
        }
        fun sharesRegionalWindow(game: ChannelGame, network: String) = games.any { other ->
            other !== game && network in other.networks && Math.abs(other.startsAt - game.startsAt) < 3 * 3_600_000L
        }
        val out = ArrayList<SportGame>()
        for (game in games) {
            fun name(team: JsonObject) = team["location"].str() ?: team["shortDisplayName"].str() ?: team["displayName"].str() ?: "TBD"
            fun color(team: JsonObject) = team["color"].str()?.takeIf { Regex("^[0-9a-fA-F]{6}$").matches(it) }?.let { "#$it" }
            val homeName = name(game.home)
            val awayName = name(game.away)
            val streams = game.networks.filterNot { it in regionalNetworks && sharesRegionalWindow(game, it) }.flatMap { network ->
                timStreams(channels[network]?.get("streams"), hosts) { _, index, count -> "$network${if (count > 1) " ${index + 1}" else ""} · TimStreams" }
            }
            if (streams.isEmpty()) continue
            val homeColor = color(game.home)
            val awayColor = color(game.away)
            out += SportGame(
                id = "tvchannel:${game.schedule.league}:$awayName-$homeName:${game.startsAt / 60_000}",
                title = "$awayName at $homeName", category = game.schedule.category, startsAt = game.startsAt,
                endsAt = game.startsAt + ((durations[game.schedule.category] ?: 3.0) * 3_600_000).toLong(),
                teams = homeName to awayName, logos = game.home["logo"].str() to game.away["logo"].str(),
                streams = streams, tag = game.schedule.league,
                colors = if (homeColor != null && awayColor != null) listOf(homeColor, awayColor) else null,
            )
        }
        out
    }

    private suspend fun fetchStreamFree(): List<SportGame> {
        val streams = fetch("https://streamfree.top/api/v1/streams").obj()?.get("streams").arr()
        val now = System.currentTimeMillis()
        val out = ArrayList<SportGame>()
        for (stream in streams) {
            val s = stream.obj() ?: continue
            val seen = HashSet<String>()
            // Its embeds have changed shape more than once (as on the website):
            // since 2026-11-26 one "iframe" plus "additional_sources"; before
            // that "sources" ({quality, url, live} objects, plain strings before
            // 2026-11), and embed_url before that. Every shape is read.
            val listed = s["additional_sources"].arr() + s["sources"].arr()
            val qualities = listed.mapNotNull { src -> src.obj()?.let { o -> o["url"].str()?.let { it to o["quality"].str() } } }.toMap()
            val embeds = (listOfNotNull(s["iframe"].str()) + listed.mapNotNull { it.str() ?: it.obj()?.get("url").str() ?: it.obj()?.get("iframe").str() } + listOfNotNull(s["embed_url"].str()))
                .filter { it.startsWith("http") && seen.add(it) }
            if (embeds.isEmpty()) continue
            val category = streamfreeCategories[s["category"].str() ?: ""] ?: "Other"
            var starts = date(s["match_timestamp"])
            var ends = starts?.plus(((durations[category] ?: 3.0) * 3_600_000).toLong())
            // Channels keep a weeks-old timestamp; with embeds and 2+ days "in", it's a channel.
            if (starts != null && now - starts > 2 * 86_400_000L) { starts = null; ends = null }
            if (ends != null && now > ends) continue
            val t1 = s["team1"].obj(); val t2 = s["team2"].obj()
            val names = t1?.get("name").str()?.let { h -> t2?.get("name").str()?.let { a -> h to a } }
            out += SportGame(
                id = "streamfree:${s["id"].str() ?: s["name"].str() ?: UUID.randomUUID()}", title = s["name"].str() ?: "Live",
                category = category, startsAt = starts, endsAt = ends, alwaysLive = starts == null, teams = names,
                logos = if (names == null) null else t1?.get("logo").str() to t2?.get("logo").str(),
                poster = s["thumbnail_url"].str(),
                streams = embeds.mapIndexed { index, url -> SportStream(qualities[url]?.let { "StreamFree $it" } ?: streamfreeLabel(url, index, embeds.size), embed = url) },
                tag = s["league"].str(),
            )
        }
        return out
    }

    private val quality = Regex("(2160|1080|720|480)p")
    // "…/football/redzone1080p" → "StreamFree 1080p" (same as the website).
    fun streamfreeLabel(url: String, index: Int, count: Int): String {
        quality.find(url)?.value?.let { return "StreamFree " + if (it == "2160p") "4K" else it }
        return if (count > 1) "StreamFree ${index + 1}" else "StreamFree"
    }

    fun tokens(teams: Pair<String, String>?, name: String): Set<String>? {
        fun nickname(team: String) = team.lowercase().split(nonWord).lastOrNull { it.isNotEmpty() }
        if (teams != null) { val a = nickname(teams.first); val b = nickname(teams.second); if (a != null && b != null) return setOf(a, b) }
        val lower = " ${name.lowercase()} "
        for (separator in listOf(" vs. ", " vs ", " v ", " at ", " @ ", " - ")) {
            if (!lower.contains(separator)) continue
            val parts = lower.split(separator)
            if (parts.size != 2) continue
            val left = parts[0].split(":").last()
            val a = nickname(left); val b = nickname(parts[1])
            if (a != null && b != null) return setOf(a, b)
        }
        return null
    }

    // Each side of a matchup as a set of distinctive words ("iowa", "cyclones"),
    // from the feed's team names or the title ("A vs B", "A at B", "A @ B").
    private val filler = setOf("state", "university", "univ", "college", "fc", "cf", "sc", "afc", "club", "the", "of", "de", "united", "city", "real", "st", "u")
    private val nonWord = Regex("[^a-z0-9]+")
    private fun words(text: String) = text.lowercase().split(nonWord).filter { it.length > 1 && it !in filler }.toSet()

    fun sides(teams: Pair<String, String>?, title: String): List<Set<String>>? {
        if (teams != null) return listOf(words(teams.first), words(teams.second)).takeIf { it.all { side -> side.isNotEmpty() } }
        val lower = " ${title.lowercase()} "
        for (separator in listOf(" vs. ", " vs ", " v ", " at ", " @ ", " - ")) {
            val parts = lower.split(separator)
            if (parts.size != 2) continue
            val left = words(parts[0].substringAfterLast(":")); val right = words(parts[1])
            if (left.isNotEmpty() && right.isNotEmpty()) return listOf(left, right)
        }
        return null
    }

    // Same matchup when each side of one shares a word with a side of the
    // other, in either order ("Iowa State Cyclones at BYU Cougars" = "BYU vs Iowa State").
    fun sameMatchup(a: List<Set<String>>, b: List<Set<String>>): Boolean {
        fun overlap(x: Set<String>, y: Set<String>) = x.any { it in y }
        return (overlap(a[0], b[0]) && overlap(a[1], b[1])) || (overlap(a[0], b[1]) && overlap(a[1], b[0]))
    }

    private fun merge(entries: List<SportGame>): List<SportGame> {
        val games = ArrayList<SportGame>()
        for (entry in entries) {
            val tokens = entry.teamTokens
            val sb = entry.sides
            val index = games.indexOfFirst { game ->
                // The cheap time check first; names only for games close in time.
                if (game.startsAt != null && entry.startsAt != null && Math.abs(game.startsAt - entry.startsAt) > 3 * 3_600_000) return@indexOfFirst false
                val other = game.teamTokens
                val sa = game.sides
                when {
                    tokens != null && other != null && tokens == other -> true
                    sa != null && sb != null -> sameMatchup(sa, sb)
                    else -> game.titleKey == entry.titleKey
                }
            }
            if (index < 0) { games += entry; continue }
            val game = games[index]
            games[index] = game.copy(
                streams = game.streams + entry.streams.filter { it !in game.streams },
                teams = game.teams ?: entry.teams, logos = game.logos ?: entry.logos, poster = game.poster ?: entry.poster,
                tag = game.tag ?: entry.tag, colors = game.colors ?: entry.colors,
                category = if (game.category == "Other") entry.category else game.category,
                alwaysLive = game.alwaysLive && entry.alwaysLive,
            )
        }
        return games
    }

    // MARK: Streams → player servers

    private val serverCache = HashMap<String, Pair<Long, List<StreamServer>>>()

    // Cached for 90s: focusing a card and then pressing Play shouldn't resolve the same streams twice.
    suspend fun servers(game: SportGame, limit: Int = 10): List<StreamServer> {
        val key = "${game.id}:$limit"
        serverCache[key]?.let { (at, list) -> if (System.currentTimeMillis() - at < 90_000) return list }
        val fresh = resolve(game, limit)
        if (fresh.isNotEmpty()) serverCache[key] = System.currentTimeMillis() to fresh
        return fresh
    }

    // Each feed's embed, in feed order, once each; feed families that played
    // here go first.
    private fun resolve(game: SportGame, limit: Int): List<StreamServer> {
        val seen = HashSet<String>()
        val urls = game.streams.mapNotNull { stream -> stream.embed?.takeIf { seen.add(it) }?.let { stream.label to it } }
        return com.binge.tv.player.SportsMemory.rank(urls) { it.first }.take(limit).map { (label, url) -> StreamServer(url, label) { _, _, _, _ -> url } }
    }
}
