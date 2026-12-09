package com.binge.tv.data

import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.coroutineScope

// The personalized rows: Top Picks (recommendations shared by several of
// your titles score highest), "Because you watched/liked X", New Episodes.
// Same rules as the Apple TV app's Personal.build.
object Personal {
    @kotlinx.serialization.Serializable
    data class Rows(val topPicks: LoadedRow? = null, val because: List<LoadedRow> = emptyList(), val newEpisodes: LoadedRow? = null)

    internal data class Seed(val title: Title, val verb: String, val weight: Double)

    private const val BECAUSE_LIMIT = 4
    private const val BECAUSE_MIN_TITLES = 5
    // A row whose first 10 titles are mostly in an earlier row is the same
    // row again under another name (Divergent, then Allegiant: one franchise,
    // one set of TMDB recommendations), so it isn't shown.
    private const val LOOKALIKE_HEAD = 10
    private const val LOOKALIKE_SHARE = 0.4
    // Top Picks' first cards: a "Because you…" row doesn't open with them.
    private const val TOP_PICKS_LEAD = 10

    suspend fun build(watched: List<ContinueItem>, loved: List<Title>, exclude: Set<String>, maturity: Maturity, name: String?): Rows = coroutineScope {
        val seeds = seeds(watched, loved)
        val recs = seeds.map { seed ->
            async {
                val tmdbId = seed.title.tmdbId ?: return@async emptyList<Title>()
                Catalog.load(RowSpec("rec-${seed.title.id}", "", seed.title.kind, "${seed.title.kind.tmdbPath}/$tmdbId/recommendations"), maturity)?.items.orEmpty()
            }
        }.awaitAll()
        assemble(watched, seeds, recs, exclude, name)
    }

    // Up to 4 recent watches and 3 favourites seed the picks.
    internal fun seeds(watched: List<ContinueItem>, loved: List<Title>): List<Seed> {
        val seeds = ArrayList<Seed>()
        watched.take(4).forEachIndexed { i, item -> seeds += Seed(item.title, "watched", 1.0 - i * 0.12) }
        for (title in loved) if (seeds.none { it.title.id == title.id } && seeds.size < 7) seeds += Seed(title, "liked", 0.9)
        return seeds
    }

    // The rows, from each seed's TMDB recommendations (`recommendations[i]`
    // belongs to `seeds[i]`).
    internal fun assemble(watched: List<ContinueItem>, seeds: List<Seed>, recommendations: List<List<Title>>,
                          exclude: Set<String>, name: String?): Rows {
        val fresh = watched.filter { it.newEpisode != null }.map { it.title.copy(badge = "New ${it.newEpisode}") }
        val newEpisodes = if (fresh.isNotEmpty()) LoadedRow("new-episodes", "New Episodes", fresh) else null
        if (seeds.isEmpty()) return Rows(newEpisodes = newEpisodes)

        // Each seed's recommendations in TMDB's order, without excluded
        // titles, the seeds themselves or repeats.
        val seedIds = seeds.mapTo(HashSet()) { it.title.id }
        val lists = seeds.mapIndexed { index, seed ->
            val seen = HashSet<String>()
            seed to recommendations.getOrElse(index) { emptyList() }.filter { it.id !in exclude && it.id !in seedIds && seen.add(it.id) }
        }

        val scores = LinkedHashMap<String, Pair<Title, Double>>()
        for ((seed, candidates) in lists) {
            candidates.forEachIndexed { position, title ->
                val add = seed.weight * (1 - position / 25.0)
                scores[title.id] = title to ((scores[title.id]?.second ?: 0.0) + add)
            }
        }
        // After 4 titles in one non-English language, further ones are nudged down.
        val languageCount = HashMap<String, Int>()
        val picks = scores.values.sortedByDescending { it.second }
            .map { (title, score) ->
                val language = title.originalLanguage ?: "en"
                val seen = languageCount.getOrDefault(language, 0)
                languageCount[language] = seen + 1
                title to (score - if (language == "en") 0.0 else maxOf(0, seen - 3) * 0.35)
            }
            .sortedByDescending { it.second }.map { it.first }.take(24)
        val topPicks = if (picks.size >= 5) LoadedRow("top-picks", "Top Picks for ${name ?: "You"}", picks) else null
        val lead = topPicks?.items.orEmpty().take(TOP_PICKS_LEAD).mapTo(HashSet()) { it.id }
        return Rows(topPicks = topPicks, because = becauseRows(lists, lead), newEpisodes = newEpisodes)
    }

    // "Because you…" rows, the same rules as the website's pickBecauseRows:
    // no title is in two of them, a row that mostly repeats an earlier one is
    // skipped (the next seed takes its place), and titles in `lead` move to
    // the back of a row instead of opening it.
    internal fun becauseRows(lists: List<Pair<Seed, List<Title>>>, lead: Set<String>): List<LoadedRow> {
        val rows = ArrayList<LoadedRow>()
        val shown = HashSet<String>()
        val usedFlavours = HashSet<String>()
        for ((seed, candidates) in lists) {
            if (rows.size >= BECAUSE_LIMIT) break
            // Seeds that look alike (same language and main genre) share one
            // row, so two recent K-dramas don't fill the page.
            val flavour = "${seed.title.originalLanguage ?: ""}|${seed.title.genre?.split(",")?.firstOrNull() ?: ""}"
            if (flavour in usedFlavours) continue
            val head = candidates.take(LOOKALIKE_HEAD)
            if (head.isEmpty() || head.count { it.id in shown }.toDouble() / head.size > LOOKALIKE_SHARE) continue
            val fresh = candidates.filter { it.id !in shown }
            if (fresh.size < BECAUSE_MIN_TITLES) continue
            usedFlavours += flavour
            fresh.forEach { shown += it.id }
            val (leading, rest) = fresh.partition { it.id in lead }
            rows += LoadedRow("because-${seed.title.id}", "Because you ${seed.verb} ${seed.title.name}", rest + leading)
        }
        return rows
    }
}
