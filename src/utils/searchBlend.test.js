import { blendSearch, normTitle, resultKey, strongMatches, titleStrength } from './searchBlend';

const movie = (id, title, extra = {}) => ({ id, title, media_type: 'movie', ...extra });
const show = (id, title, extra = {}) => ({ id, title, _type: 'tv', ...extra });
const titlesOf = (items) => items.map((item) => item.title);

describe('normTitle', () => {
  it('ignores case, accents, punctuation and a leading article', () => {
    expect(normTitle('The Office')).toBe('office');
    expect(normTitle('Amélie!')).toBe('amelie');
    expect(normTitle('Fast & Furious')).toBe('fast and furious');
    expect(normTitle('Spider-Man: No Way Home')).toBe('spider man no way home');
  });

  it('keeps letters from other scripts', () => {
    expect(normTitle('ആവേശം')).not.toBe('');
  });
});

describe('titleStrength', () => {
  it('ranks exact, then starts-with, then the words inside, then nothing', () => {
    expect(titleStrength('office', show(1, 'The Office'))).toBe(3);
    expect(titleStrength('breaking', show(2, 'Breaking Bad'))).toBe(2);
    expect(titleStrength('harry pot', movie(3, 'Harry Potter and the Goblet of Fire'))).toBe(2);
    expect(titleStrength('office', movie(4, 'Back to the Office'))).toBe(1);
    expect(titleStrength('brekaing bad', show(2, 'Breaking Bad'))).toBe(0);
  });

  it('counts the original title too', () => {
    expect(titleStrength('aavesham', movie(5, 'Avesham', { original_title: 'Aavesham' }))).toBe(3);
  });

  it('needs more than a couple of letters before a prefix counts', () => {
    expect(titleStrength('up', movie(6, 'Upgrade'))).toBe(0);
    expect(titleStrength('up', movie(7, 'Up'))).toBe(3);
  });
});

describe('strongMatches', () => {
  it('puts exact matches before starts-with ones, keeping the search order otherwise', () => {
    const titles = [movie(1, 'Office Space'), show(2, 'The Office'), movie(3, 'Officer Down'), movie(4, 'Back to the Office')];
    expect(titlesOf(strongMatches('office', titles))).toEqual(['The Office', 'Office Space', 'Officer Down']);
  });
});

describe('blendSearch', () => {
  const titles = [movie(1, 'Inception'), movie(2, 'Inception: The Cobol Job'), movie(3, 'Before Inception')];
  const ai = [movie(1, 'Inception'), movie(10, 'Interstellar'), movie(11, 'Tenet')];
  const related = [movie(20, 'Paprika'), movie(10, 'Interstellar')];

  it('shows only the leading title matches while the AI thinks', () => {
    const result = blendSearch({ query: 'inception', titles, ai: null, related });
    expect(result.waiting).toBe(true);
    expect(titlesOf(result.items)).toEqual(['Inception', 'Inception: The Cobol Job']);
  });

  it('then the AI picks, the other title matches and the description matches, each once', () => {
    const result = blendSearch({ query: 'inception', titles, ai, related });
    expect(result.waiting).toBe(false);
    expect(result.leadsWithTitle).toBe(true);
    expect(titlesOf(result.items)).toEqual([
      'Inception', 'Inception: The Cobol Job', 'Interstellar', 'Tenet', 'Before Inception', 'Paprika',
    ]);
  });

  it('lets the AI lead when nothing is named what was typed', () => {
    const result = blendSearch({
      query: 'brekaing bad',
      titles: [show(5, 'Bad Sisters')],
      ai: [show(6, 'Breaking Bad'), show(7, 'Better Call Saul')],
    });
    expect(result.leadsWithTitle).toBe(false);
    expect(titlesOf(result.items)).toEqual(['Breaking Bad', 'Better Call Saul', 'Bad Sisters']);
  });

  it("puts a person's titles after an exact title match but before ones that only start with the name", () => {
    const result = blendSearch({
      query: 'tom hanks',
      titles: [movie(34, 'Tom Hanks: The Nomad'), movie(35, 'Tom Hanks')],
      person: { items: [movie(31, 'Forrest Gump')] },
      ai: [],
    });
    expect(titlesOf(result.items)).toEqual(['Tom Hanks', 'Forrest Gump', 'Tom Hanks: The Nomad']);
  });

  it("puts a person's titles before the AI's and the loose matches", () => {
    const result = blendSearch({
      query: 'tom hanks',
      titles: [movie(30, 'Meeting Tom Hanks')],
      person: { items: [movie(31, 'Forrest Gump'), movie(32, 'Cast Away')] },
      ai: [movie(33, 'Big'), movie(31, 'Forrest Gump')],
    });
    expect(titlesOf(result.items)).toEqual(['Forrest Gump', 'Cast Away', 'Big', 'Meeting Tom Hanks']);
  });

  it('puts picks that arrive after the wait at the end, so nothing on screen moves', () => {
    const late = blendSearch({ query: 'inception', titles, ai: null, aiLate: true, related });
    expect(titlesOf(late.items)).toEqual(['Inception', 'Inception: The Cobol Job', 'Before Inception', 'Paprika', 'Interstellar']);
    const arrived = blendSearch({ query: 'inception', titles, ai, aiLate: true, related });
    expect(titlesOf(arrived.items).slice(0, 5)).toEqual(titlesOf(late.items));
    expect(titlesOf(arrived.items)).toContain('Tenet');
  });

  it('treats a movie and a series with the same id as different titles', () => {
    expect(resultKey(movie(1, 'A'))).not.toBe(resultKey(show(1, 'A')));
    expect(blendSearch({ query: 'a', titles: [], ai: [movie(1, 'A'), show(1, 'A')] }).items).toHaveLength(2);
  });

  it('stops at the limit', () => {
    const many = Array.from({ length: 100 }, (_, i) => movie(i + 100, `Pick ${i}`));
    expect(blendSearch({ query: 'pick', titles: [], ai: many, limit: 80 }).items).toHaveLength(80);
  });
});
