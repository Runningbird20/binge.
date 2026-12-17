// One list of search results, the way Netflix and Prime Video search: no
// sections to pick between, just the titles in the order the viewer most
// likely wants them.
//
//   1. Titles whose name is what was typed ("office" → The Office).
//   2. A person's titles, when the search is their name ("tom hanks"), so
//      their films come before documentaries named after them.
//   3. Titles that start with what was typed ("breaking" → Breaking Bad).
//      Parts 1–3 show at once.
//   4. Ask binge.'s picks: the AI reads the search the way a person would
//      (a misspelt title and its sequels first, or titles that fit a request
//      like "cozy mysteries under 2 hours").
//   5. The other title matches (the word somewhere in the name, typos).
//   6. Titles whose description matches the words.
//
// While the AI is thinking only parts 1–3 show, so nothing on screen
// moves when its picks arrive. If it takes too long, the page shows the rest
// without it, and picks arriving after that go at the end (`aiLate`).

const ARTICLE = /^(the|a|an) /;

export function normTitle(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(ARTICLE, '');
}

// 3 = the title is the search, 2 = it starts with it, 1 = it holds the
// search's words, 0 = no name match (a typo hit, or only the description).
export function titleStrength(query, item) {
  const q = normTitle(query);
  if (!q) return 0;
  let best = 0;
  for (const name of [item?.title, item?.original_title]) {
    const t = normTitle(name);
    if (!t) continue;
    if (t === q) return 3;
    if (t.startsWith(`${q} `) || (q.length >= 4 && t.startsWith(q))) best = Math.max(best, 2);
    else if (q.length >= 3 && ` ${t} `.includes(` ${q} `)) best = Math.max(best, 1);
  }
  return best;
}

const MEDIA = { movie: 'movie', tv: 'tv_show', tv_show: 'tv_show' };
export const resultKey = (item) => `${MEDIA[item?.media_type] || MEDIA[item?._type] || ''}:${item?.id}`;

// Title matches that lead the results: exact first, then "starts with",
// each in the catalog search's own order.
export function strongMatches(query, titles) {
  return (titles || [])
    .map((item, index) => ({ item, index, strength: titleStrength(query, item) }))
    .filter((entry) => entry.strength >= 2)
    .sort((a, b) => b.strength - a.strength || a.index - b.index)
    .map((entry) => entry.item);
}

// titles: the catalog's title matches (best first); person: { items } when
// the search is someone's name; ai: Ask binge.'s picks, or null while it
// thinks; related: description matches. Returns { items, waiting }: waiting
// means only the leading titles are in and the AI's are still to come.
export function blendSearch({ query, titles = [], person = null, ai = null, aiLate = false, related = [], limit = 80 }) {
  const strong = strongMatches(query, titles);
  const strongKeys = new Set(strong.map(resultKey));
  const weak = titles.filter((item) => !strongKeys.has(resultKey(item)));
  const exact = strong.filter((item) => titleStrength(query, item) === 3);
  const prefix = strong.filter((item) => titleStrength(query, item) < 3);
  const head = [...exact, ...(person?.items || []), ...prefix];

  const waiting = ai === null && !aiLate;
  const tail = waiting ? [] : aiLate ? [...weak, ...related, ...(ai || [])] : [...ai, ...weak, ...related];

  const seen = new Set();
  const items = [];
  for (const item of [...head, ...tail]) {
    const key = resultKey(item);
    if (seen.has(key)) continue;
    seen.add(key);
    items.push(item);
    if (items.length >= limit) break;
  }
  return { items, waiting, leadsWithTitle: strong.length > 0 };
}
