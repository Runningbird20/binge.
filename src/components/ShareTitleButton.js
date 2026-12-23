import { useEffect, useState } from 'react';
import { Check, ShareNetwork } from '@phosphor-icons/react';
import { toast } from 'sonner';
import { haptic } from '../utils/haptics';
import { copyText, titleLink } from '../utils/shareLink';

// The title popup's share button: copies the title's link (utils/shareLink.js)
// and turns into a tick for a moment. Anyone signed in to binge. can open the
// link, and chat apps show its preview card.
export default function ShareTitleButton({ item, mediaType }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  if (!item?.id) return null;

  async function share() {
    const url = titleLink(item, mediaType);
    if (await copyText(url)) {
      haptic('success');
      setCopied(true);
      toast('Link copied', { description: `Paste it anywhere to share ${item.title}.` });
    } else {
      toast('Couldn’t copy the link', { description: url });
    }
  }

  return (
    <button
      type="button"
      className="td-round-btn"
      onClick={share}
      aria-label={`Copy link to ${item.title}`}
      title="Copy link"
    >
      {copied ? <Check size={20} weight="bold" /> : <ShareNetwork size={20} weight="bold" />}
    </button>
  );
}
