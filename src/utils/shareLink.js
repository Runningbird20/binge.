// Links to pass on: a title's page (the title popup's share button) and a
// watch party's (useWatchParty).

// A title's page on this site, /movie/{id} or /tv-show/{id}. Chat apps get
// its preview card (title, description, backdrop) from server/routes/og.js.
export function titleLink(item, mediaType, origin = window.location.origin) {
  return `${origin}/${mediaType === 'tv_show' ? 'tv-show' : 'movie'}/${item.id}`;
}

// Puts text on the clipboard: the Clipboard API, else (an older browser, or
// an app's web view that refuses it) a hidden text field and the copy
// command. Whether it was copied.
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithCommand(text);
  }
}

function copyWithCommand(text) {
  if (typeof document === 'undefined' || typeof document.execCommand !== 'function') return false;
  const before = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  // 16px so iPhones don't zoom in on it.
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;font-size:16px';
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, text.length);
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  field.remove();
  before?.focus?.({ preventScroll: true });
  return copied;
}

// Hands a watch party's link on: the share sheet on phones, else the
// clipboard. 'shared' | 'copied' | 'failed' | 'cancelled' (the sheet was closed).
export async function shareLink(url, title, { preferSheet = false } = {}) {
  if (preferSheet && typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title: `Watch ${title} together`, url });
      return 'shared';
    } catch (error) {
      if (error?.name === 'AbortError') return 'cancelled';
    }
  }
  return (await copyText(url)) ? 'copied' : 'failed';
}
