import { copyText, shareLink, titleLink } from './shareLink';

afterEach(() => {
  delete navigator.clipboard;
  delete navigator.share;
  delete document.execCommand;
});

const useClipboard = (writeText) => Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

test('a title’s link is its page on this site', () => {
  expect(titleLink({ id: 7 }, 'movie', 'https://binge.example')).toBe('https://binge.example/movie/7');
  expect(titleLink({ id: 42 }, 'tv_show', 'https://binge.example')).toBe('https://binge.example/tv-show/42');
});

test('copying uses the clipboard', async () => {
  const writeText = jest.fn(() => Promise.resolve());
  useClipboard(writeText);
  await expect(copyText('https://x/movie/7')).resolves.toBe(true);
  expect(writeText).toHaveBeenCalledWith('https://x/movie/7');
});

test('where the clipboard is missing or refused, the copy command stands in', async () => {
  document.execCommand = jest.fn(() => true);
  await expect(copyText('https://x/movie/7')).resolves.toBe(true);
  useClipboard(jest.fn(() => Promise.reject(new Error('NotAllowedError'))));
  await expect(copyText('https://x/movie/7')).resolves.toBe(true);
  expect(document.execCommand).toHaveBeenCalledTimes(2);
  expect(document.execCommand).toHaveBeenCalledWith('copy');
  // The hidden field is gone again.
  expect(document.body).toBeEmptyDOMElement();
});

test('nothing copied says so', async () => {
  useClipboard(jest.fn(() => Promise.reject(new Error('NotAllowedError'))));
  document.execCommand = jest.fn(() => false);
  await expect(copyText('https://x')).resolves.toBe(false);
  await expect(shareLink('https://x', 'The Film')).resolves.toBe('failed');
});

test('a watch party link goes to the share sheet when asked, else the clipboard', async () => {
  navigator.share = jest.fn(() => Promise.resolve());
  useClipboard(jest.fn(() => Promise.resolve()));
  await expect(shareLink('https://x/p', 'The Film', { preferSheet: true })).resolves.toBe('shared');
  expect(navigator.share).toHaveBeenCalledWith({ title: 'Watch The Film together', url: 'https://x/p' });
  await expect(shareLink('https://x/p', 'The Film')).resolves.toBe('copied');
  navigator.share = jest.fn(() => Promise.reject(Object.assign(new Error('closed'), { name: 'AbortError' })));
  await expect(shareLink('https://x/p', 'The Film', { preferSheet: true })).resolves.toBe('cancelled');
});
