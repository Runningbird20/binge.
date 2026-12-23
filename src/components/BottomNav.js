import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarBlank,
  ClockCounterClockwise,
  FilmSlate,
  GearSix,
  House,
  MonitorPlay,
  SignOut,
  Sparkle,
  Stack,
  Trophy,
  UserCircle,
  UsersFour,
} from '@phosphor-icons/react';
import { useAuth } from '../contexts/AuthContext';
import BottomSheet from './BottomSheet';
import ProfileAvatar from './ProfileAvatar';
import { haptic } from '../utils/haptics';

// Phone navigation, all at thumb height. Me holds profile, settings and sign out.
// Search lives at the top right of the header.
const NAV_LINKS = [
  { to: '/home',     label: 'Home', Icon: House },
  { to: '/sports',   label: 'Sports', Icon: Trophy },
  { to: '/movies',   label: 'Movies', Icon: FilmSlate },
  { to: '/tv-shows', label: 'Series', Icon: MonitorPlay },
  { to: '/collections', label: 'Collections', Icon: Stack, wide: true },
];
export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, activeProfile, profiles, logout } = useAuth();
  const [meOpen, setMeOpen] = useState(false);

  function tab(isActive) {
    return `bottom-nav-item${isActive ? ' active' : ''}`;
  }

  const name = activeProfile?.name || user?.username || 'Me';

  return (
    <>
      <nav className="bottom-nav" aria-label="Main navigation">
        {NAV_LINKS.map(({ to, label, Icon, wide }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `${tab(isActive)}${wide ? ' bottom-nav-item--wide' : ''}`} onClick={() => haptic()}>
            {({ isActive }) => (
              <>
                <span className="bottom-nav-icon"><Icon size={21} weight={isActive ? 'fill' : 'regular'} aria-hidden="true" /></span>
                <span className="bottom-nav-label">{label}</span>
              </>
            )}
          </NavLink>
        ))}
        <button
          type="button"
          className={tab(['/profile', '/settings', '/history', '/wrapped', '/profiles', '/calendar'].some((path) => location.pathname.startsWith(path)))}
          aria-haspopup="dialog"
          onClick={() => { haptic(); setMeOpen(true); }}
        >
          <span className="bottom-nav-icon">
            {activeProfile ? <ProfileAvatar profile={activeProfile} size={22} /> : <UserCircle size={22} aria-hidden="true" />}
          </span>
          <span className="bottom-nav-label">Me</span>
        </button>
      </nav>

      <BottomSheet open={meOpen} onClose={() => setMeOpen(false)} title={name}>
        {[
          { to: '/profile', label: 'Profile & stats', Icon: UserCircle },
          { to: '/settings', label: 'Settings', Icon: GearSix },
          { to: '/calendar', label: 'Release calendar', Icon: CalendarBlank },
          { to: '/history', label: 'Watch history', Icon: ClockCounterClockwise },
          { to: '/wrapped', label: `${new Date().getFullYear()} Wrapped`, Icon: Sparkle },
          { to: '/profiles', label: profiles?.length > 1 ? 'Switch profile' : 'Manage profiles', Icon: UsersFour },
        ].map(({ to, label, Icon }) => (
          <button key={to} type="button" className="bsheet-option bn-me-item" onClick={() => { setMeOpen(false); navigate(to); }}>
            <span><Icon size={19} weight="bold" aria-hidden="true" /> {label}</span>
          </button>
        ))}
        <button
          type="button"
          className="bsheet-option bn-me-item bn-me-logout"
          onClick={async () => { setMeOpen(false); try { await logout(); } finally { navigate('/'); } }}
        >
          <span><SignOut size={19} weight="bold" aria-hidden="true" /> Log out</span>
        </button>
      </BottomSheet>
    </>
  );
}
