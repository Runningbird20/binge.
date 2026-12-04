import LoadingBar from './components/LoadingBar';
import { Suspense, useEffect } from 'react';
import lazyWithReload from './utils/lazyWithReload';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Analytics } from '@vercel/analytics/react';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { AuthProvider } from './contexts/AuthContext';
import { UndoToaster } from './components/UndoToast';
import { useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import BottomNav from './components/BottomNav';
import ErrorBoundary, { PageError } from './components/ErrorBoundary';
import OfflineBanner from './components/OfflineBanner';
import AnnouncementBanner from './components/AnnouncementBanner';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import ReminderWatcher from './components/ReminderWatcher';
import PushOpenedWatcher from './components/PushOpenedWatcher';
import useDeviceType from './hooks/useDeviceType';
import { captureInstallPrompt } from './utils/installApp';
import { loadSupabaseRoutes } from './api';
import Landing from './pages/Landing';
// Stylesheets, in cascade order: App.css (base + design tokens), then
// mobile.css (small-screen adaptations), then streaming.css (rows, hero,
// cards, search, shared controls), whose rules win over both, then one file
// per area. The area files come last, so at equal specificity their rules win
// over streaming.css; keep this order.
import './styles/App.css';
import './styles/mobile.css';
import './styles/streaming.css';
import './styles/player.css';
import './styles/title.css';
import './styles/sports.css';
import './styles/profile.css';
import './styles/wrapped.css';
import './styles/admin.css';

// Every page's code, fetched in the background once the first screen is up,
// so moving between pages never waits on a download (no loading skeleton
// between Home, Movies, Series, Sports, Search, Profile…). Skipped
// with data saver / Save-Data. First the api router (src/api.js), which
// pages need for their first api call.
const PAGE_LOADERS = [
  loadSupabaseRoutes,
  () => import('./pages/Home'),
  () => import('./pages/Movies'),
  () => import('./pages/TVShows'),
  () => import('./pages/Sports'),
  () => import('./pages/SearchResults'),
  () => import('./components/MediaOverlay'),
  () => import('./pages/Profile'),
  () => import('./pages/History'),
  () => import('./pages/Settings'),
  () => import('./pages/ReleaseCalendar'),
  () => import('./pages/Wrapped'),
  () => import('./pages/Person'),
  () => import('./pages/Collections'),
  () => import('./pages/CollectionDetail'),
];

// The sign-in pages stay out of the main bundle, since a signed-in visit never
// needs them. Signed-out visitors get them fetched in the background instead
// (AppShell), so Sign in from the landing page doesn't wait on a download.
// The account-request review page is only opened from the admin's email link.
const SIGN_IN_PAGE_LOADERS = [
  () => import('./pages/Login'),
  () => import('./pages/Signup'),
  () => import('./pages/PasswordReset'),
];

// Fetches each page's code in turn while the browser is idle.
function prefetchWhenIdle(loaders) {
  if (typeof window === 'undefined' || navigator.connection?.saveData) return;
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  let index = 0;
  const next = () => {
    if (index >= loaders.length) return;
    loaders[index++]().catch(() => {}).finally(() => idle(next));
  };
  idle(next);
}

if (typeof window !== 'undefined') {
  window.addEventListener('load', () => prefetchWhenIdle(PAGE_LOADERS), { once: true });
}

// Chrome's offer to install the site can come before any header is on screen:
// hold on to it for the Install button (utils/installApp.js).
captureInstallPrompt();

const Home           = lazyWithReload(() => import('./pages/Home'));
const Movies         = lazyWithReload(() => import('./pages/Movies'));
const TVShows        = lazyWithReload(() => import('./pages/TVShows'));
const SearchResults  = lazyWithReload(() => import('./pages/SearchResults'));
const ProfilePicker  = lazyWithReload(() => import('./pages/ProfilePicker'));
const EditProfile    = lazyWithReload(() => import('./pages/EditProfile'));
const AccountSettings = lazyWithReload(() => import('./pages/AccountSettings'));
const AdminHome      = lazyWithReload(() => import('./pages/AdminHome'));
const Sports         = lazyWithReload(() => import('./pages/Sports'));
const Profile        = lazyWithReload(() => import('./pages/Profile'));
const History        = lazyWithReload(() => import('./pages/History'));
const Wrapped        = lazyWithReload(() => import('./pages/Wrapped'));
const Settings       = lazyWithReload(() => import('./pages/Settings'));
const ShareTarget    = lazyWithReload(() => import('./pages/ShareTarget'));
const ReleaseCalendar = lazyWithReload(() => import('./pages/ReleaseCalendar'));
const Person         = lazyWithReload(() => import('./pages/Person'));
const Collections    = lazyWithReload(() => import('./pages/Collections'));
const CollectionDetail = lazyWithReload(() => import('./pages/CollectionDetail'));
const ImportHistory  = lazyWithReload(() => import('./pages/ImportHistory'));
const MediaOverlay   = lazyWithReload(() => import('./components/MediaOverlay'));
const Login          = lazyWithReload(() => import('./pages/Login'));
const Signup         = lazyWithReload(() => import('./pages/Signup'));
const PasswordReset  = lazyWithReload(() => import('./pages/PasswordReset'));
const AccountRequestReview = lazyWithReload(() => import('./pages/AccountRequestReview'));

// Routes where we never show the bottom nav
const NO_NAV_PATHS = ['/', '/login', '/signup', '/forgot-password', '/reset-password', '/account-requests/review'];

function AppShell({ children }) {
  const { isMobile } = useDeviceType();
  const { user, authLoading } = useAuth();
  const location     = useLocation();
  const showBottomNav = isMobile && !!user && !NO_NAV_PATHS.includes(location.pathname);

  useEffect(() => {
    if (!authLoading && !user) prefetchWhenIdle(SIGN_IN_PAGE_LOADERS);
  }, [authLoading, user]);

  // Search and profile move to the bottom nav on phones (thumb reach).
  useEffect(() => {
    document.documentElement.classList.toggle('has-bottom-nav', showBottomNav);
  }, [showBottomNav]);

  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          const main = document.querySelector('main');
          if (!main) return;
          main.setAttribute('tabindex', '-1');
          main.focus();
        }}
      >
        Skip to content
      </a>
      <OfflineBanner />
      {!NO_NAV_PATHS.includes(location.pathname) && <AnnouncementBanner />}
      <ErrorBoundary resetKey={location.pathname} fallback={PageError}>
        {children}
      </ErrorBoundary>
      {showBottomNav && <BottomNav />}
      <KeyboardShortcuts />
      {user && <ReminderWatcher />}
      {user && <PushOpenedWatcher />}
    </>
  );
}

// Movie/TV detail routes, registered both in the main switch (so a
// direct link/refresh still works) and — when a backgroundLocation is
// present — in a second overlay switch so the modal renders on top of
// whatever page the user was already on instead of navigating away.
function MediaOverlayRoutes() {
  return (
    <>
      <Route path="/movie/:id"   element={<ProtectedRoute><MediaOverlay mediaType="movie" /></ProtectedRoute>} />
      <Route path="/tv-show/:id" element={<ProtectedRoute><MediaOverlay mediaType="tv_show" /></ProtectedRoute>} />
    </>
  );
}

function AppRoutes() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  return (
    <>
      <Routes location={backgroundLocation || location}>
        <Route path="/"          element={<Landing />} />
        <Route path="/login"     element={<Login />} />
        <Route path="/signup"    element={<Signup />} />
        <Route path="/forgot-password" element={<PasswordReset />} />
        <Route path="/reset-password" element={<PasswordReset recovery />} />
        {/* The admin's link from an account-request email (invite-only sign-up). */}
        <Route path="/account-requests/review" element={<AccountRequestReview />} />
        <Route path="/home"      element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/movies"    element={<ProtectedRoute><Movies /></ProtectedRoute>} />
        <Route path="/tv-shows"  element={<ProtectedRoute><TVShows /></ProtectedRoute>} />
        {/* Books and Manga were removed (2026-11-18); old links land on Home. */}
        <Route path="/books"     element={<Navigate to="/home" replace />} />
        <Route path="/book/:id"  element={<Navigate to="/home" replace />} />
        <Route path="/search"    element={<ProtectedRoute><SearchResults /></ProtectedRoute>} />
        <Route path="/profiles"  element={<ProtectedRoute><ProfilePicker /></ProtectedRoute>} />
        <Route path="/profiles/:profileId/edit" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
        <Route path="/profile"   element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/history"   element={<ProtectedRoute><History /></ProtectedRoute>} />
        <Route path="/wrapped"   element={<ProtectedRoute><Wrapped /></ProtectedRoute>} />
        <Route path="/settings"  element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/share"     element={<ProtectedRoute><ShareTarget /></ProtectedRoute>} />
        <Route path="/calendar"  element={<ProtectedRoute><ReleaseCalendar /></ProtectedRoute>} />
        <Route path="/person/:id" element={<ProtectedRoute><Person /></ProtectedRoute>} />
        <Route path="/collections" element={<ProtectedRoute><Collections /></ProtectedRoute>} />
        <Route path="/collections/:id" element={<ProtectedRoute><CollectionDetail /></ProtectedRoute>} />
        <Route path="/import"    element={<ProtectedRoute><ImportHistory /></ProtectedRoute>} />
        <Route path="/account-settings" element={<ProtectedRoute><AccountSettings /></ProtectedRoute>} />
        {/* Old address for user management — now a tab in the admin panel. */}
        <Route path="/admin/users"      element={<Navigate to="/admin?tab=users" replace />} />
        <Route path="/admin"            element={<ProtectedRoute allowedUserTypes={['admin']}><AdminHome /></ProtectedRoute>} />
        <Route path="/sports"  element={<ProtectedRoute><Sports /></ProtectedRoute>} />
        {MediaOverlayRoutes()}
        <Route path="*" element={
          <div className="app-layout">
            <div className="page-content" style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'60vh',textAlign:'center',gap:'1rem'}}>
              <MagnifyingGlass size={48} weight="duotone" aria-hidden="true" />
              <h2 style={{color:'#e0e0e0',margin:0}}>Page not found</h2>
              <p style={{color:'#555',margin:0}}>The page you're looking for doesn't exist.</p>
              <a href="/home" style={{color:'#f4f6f8',fontSize:'0.9rem'}}>← Go home</a>
            </div>
          </div>
        } />
      </Routes>

      {backgroundLocation && (
        <Routes>
          {MediaOverlayRoutes()}
        </Routes>
      )}
    </>
  );
}

function AppRouteFallback() {
  return <div className="app-layout"><main className="page-content"><LoadingBar /></main></div>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<AppRouteFallback />}>
          <AppShell>
            <AppRoutes />
          </AppShell>
        </Suspense>

        {/* "Removed · Undo" popups, bottom right. */}
        <UndoToaster />
        {/* Sonner toasts — positioned above bottom nav on mobile */}
        <Toaster
          theme="dark"
          position="bottom-center"
          offset={{ bottom: 80 }}
          toastOptions={{
            style: {
              background: '#1c1c1e',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
              borderRadius: '12px',
              fontSize: '14px',
            },
          }}
        />
      </BrowserRouter>
      <Analytics />
    </AuthProvider>
  );
}
