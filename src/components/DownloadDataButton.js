import { useState } from 'react';
import { DownloadSimple } from '@phosphor-icons/react';
import { downloadMyData } from '../utils/dataExport';

// "Download my data", a row of Settings › Your history (under Import): the
// active profile's ratings, My List, history and episode progress as a .zip
// (JSON + Letterboxd-style CSVs; see utils/dataExport.js).
export default function DownloadDataButton({ profileName }) {
  const [state, setState] = useState('idle'); // idle | working | done | error
  const [message, setMessage] = useState('');

  async function handleClick() {
    setState('working');
    setMessage('');
    try {
      const { summary } = await downloadMyData({ profileName });
      setState('done');
      setMessage(`Downloaded ${summary}.`);
    } catch (error) {
      setState('error');
      setMessage(error?.message || 'Couldn’t prepare your data. Try again in a moment.');
    }
  }

  return (
    <div className="set-row set-row--stack">
      <div className="set-row-text">
        <span className="set-row-label">Download your data</span>
        <span className="set-row-desc">
          {profileName ? `${profileName}’s` : 'This profile’s'} ratings, My List and watch history as a .zip. Import loads it back in, and Letterboxd takes its CSVs.
        </span>
        {message && (
          <span id="set-download-note" className={`set-row-note${state === 'error' ? ' is-error' : ''}`} role={state === 'error' ? 'alert' : 'status'}>
            {message}
          </span>
        )}
      </div>
      <button
        type="button"
        className="st-btn st-btn--ghost set-download"
        onClick={handleClick}
        disabled={state === 'working'}
        aria-busy={state === 'working'}
        aria-describedby={message ? 'set-download-note' : undefined}
      >
        <DownloadSimple size={16} weight="bold" />
        {state === 'working' ? 'Preparing your data…' : 'Download my data'}
      </button>
    </div>
  );
}
