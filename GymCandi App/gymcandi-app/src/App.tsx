import { useEffect, useRef, useState } from 'react';
import {
  type ColorwayId,
  type FitTabId,
  type GalleryViewId,
  type InseamOptionId,
  type SampleSize,
  type ScreenId
} from './data/catalog';
import { HomeScreen } from './screens/HomeScreen';
import { ProductScreen } from './screens/ProductScreen';
import { PriveScreen } from './screens/PriveScreen';
import { FitGuideSheet } from './components/FitGuideSheet';
import { SignupSheet } from './components/SignupSheet';
import { BriefSheet } from './components/BriefSheet';
import { WelcomePreview } from './components/WelcomePreview';
import { HomeIcon, InfoIcon, PriveIcon, ShopIcon } from './components/Icons';

const STORAGE_KEYS = {
  email: 'gymcandi_prive_demo_email',
  name: 'gymcandi_prive_demo_name',
  checks: 'gymcandi_review_checks'
};

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

function getInitialScreen(): ScreenId {
  const hash = window.location.hash.replace('#', '');
  return hash === 'shop' || hash === 'prive' ? hash : 'home';
}

function getInitialChecks(): Record<string, boolean> {
  try {
    const raw = readStorage(STORAGE_KEYS.checks);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function App() {
  const [screen, setScreen] = useState<ScreenId>(getInitialScreen);
  const [frameMode, setFrameMode] = useState<'phone' | 'full'>('phone');

  // Product preview state
  const [colorway, setColorway] = useState<ColorwayId>('espresso');
  const [activeView, setActiveView] = useState<GalleryViewId>('front');
  const [selectedSize, setSelectedSize] = useState<SampleSize>('M');
  const [selectedInseam, setSelectedInseam] = useState<InseamOptionId>('27" Reg');

  // Privé state (stripe is default per PDF Page 04; RadialEcho toggleable)
  const [priveMotion, setPriveMotion] = useState(false);
  const [savedEmail, setSavedEmail] = useState<string | null>(() => readStorage(STORAGE_KEYS.email));
  const [savedName, setSavedName] = useState<string | null>(() => readStorage(STORAGE_KEYS.name));

  // Sheet states
  const [fitOpen, setFitOpen] = useState(false);
  const [fitTab, setFitTab] = useState<FitTabId>('size');
  const [signupOpen, setSignupOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  // Review checklist state (PDF Page 07)
  const [checks, setChecks] = useState<Record<string, boolean>>(getInitialChecks);

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const navigate = (next: ScreenId) => {
    if (next === screen) {
      if (mainRef.current) mainRef.current.scrollTop = 0;
      return;
    }

    const apply = () => {
      setScreen(next);
      if (mainRef.current) mainRef.current.scrollTop = 0;
      try {
        window.history.replaceState(null, '', `#${next}`);
      } catch {
        // Ignore restricted history APIs
      }
    };

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (doc.startViewTransition && !reduced) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const handleOpenFitGuide = (tab: FitTabId) => {
    setFitTab(tab);
    setFitOpen(true);
  };

  const handleSaveSignup = (email: string, name: string) => {
    setSavedEmail(email);
    setSavedName(name || null);
    writeStorage(STORAGE_KEYS.email, email);
    writeStorage(STORAGE_KEYS.name, name || null);
    showToast('Preview email saved locally');
  };

  const handleResetSignup = () => {
    setSavedEmail(null);
    setSavedName(null);
    writeStorage(STORAGE_KEYS.email, null);
    writeStorage(STORAGE_KEYS.name, null);
    showToast('Preview signup cleared');
  };

  const handleToggleCheck = (key: string) => {
    setChecks((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      writeStorage(STORAGE_KEYS.checks, JSON.stringify(next));
      return next;
    });
  };

  const navItems: { id: ScreenId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <HomeIcon /> },
    { id: 'shop', label: 'Shop', icon: <ShopIcon /> },
    { id: 'prive', label: 'Privé', icon: <PriveIcon /> }
  ];

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* Desktop prototype review bar (hidden on phones < 760px) */}
      <aside className="desktop-stage-bar" aria-label="Prototype review controls">
        <div className="stage-brand">
          <img
            src="./assets/monogram-gc-gold-trim.png"
            alt="GC"
            className="stage-monogram"
            width={1137}
            height={603}
          />
          <div className="stage-meta">
            <span className="stage-title">GymCandi App Prototype</span>
            <span className="stage-sub">Mood Board Brief · React + Vite + Radial Echo</span>
          </div>
        </div>
        <div className="stage-controls">
          <button
            type="button"
            className="stage-btn"
            onClick={() => setWelcomeOpen(true)}
          >
            Welcome Motion
          </button>
          <button
            type="button"
            className="stage-btn"
            onClick={() => setBriefOpen(true)}
          >
            Brief &amp; Checklist
          </button>
          <button
            type="button"
            className="stage-btn"
            aria-pressed={frameMode === 'phone'}
            onClick={() => setFrameMode((m) => (m === 'phone' ? 'full' : 'phone'))}
          >
            {frameMode === 'phone' ? 'Phone Frame' : 'Full Width'}
          </button>
        </div>
      </aside>

      <div className="viewport-stage" data-frame={frameMode}>
        <div className="phone-shell">
          <div className="phone-notch" aria-hidden="true" />

          {/* Compact app header */}
          <header className="app-header">
            <button
              type="button"
              className="header-logo-btn"
              onClick={() => navigate('home')}
              aria-label="GymCandi Home"
            >
              <img
                src="./assets/wordmark-dark-trim.png"
                alt="GymCandi"
                className="header-wordmark"
                width={1497}
                height={535}
              />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Open prototype brief and review checklist"
              onClick={() => setBriefOpen(true)}
            >
              <InfoIcon />
            </button>
          </header>

          {/* Main scrollable view area */}
          <main id="main-content" className="app-main" ref={mainRef} tabIndex={-1}>
            {screen === 'home' && <HomeScreen onNavigate={navigate} />}
            {screen === 'shop' && (
              <ProductScreen
                colorway={colorway}
                onColorwayChange={setColorway}
                activeView={activeView}
                onViewChange={setActiveView}
                selectedSize={selectedSize}
                selectedInseam={selectedInseam}
                onOpenFitGuide={handleOpenFitGuide}
                onStoreClick={() => showToast('Opening GymCandi.com in a new tab')}
              />
            )}
            {screen === 'prive' && (
              <PriveScreen
                motionEnabled={priveMotion}
                onToggleMotion={() => setPriveMotion((v) => !v)}
                savedEmail={savedEmail}
                savedName={savedName}
                onOpenSignup={() => setSignupOpen(true)}
                onResetSignup={handleResetSignup}
              />
            )}
          </main>

          {/* Bottom navigation: Home / Shop / Privé */}
          <nav className="bottom-nav" aria-label="Primary">
            {navItems.map((item) => {
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={active ? 'nav-tab is-active' : 'nav-tab'}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => navigate(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Non-blocking status toast */}
          {toast && (
            <div className="toast" role="status" aria-live="polite">
              {toast}
            </div>
          )}
        </div>
      </div>

      {/* Native accessible modal sheets */}
      <FitGuideSheet
        open={fitOpen}
        onClose={() => setFitOpen(false)}
        activeTab={fitTab}
        onTabChange={setFitTab}
        selectedSize={selectedSize}
        selectedInseam={selectedInseam}
        onApplyFit={(size, inseam) => {
          setSelectedSize(size);
          setSelectedInseam(inseam);
          navigate('shop');
          showToast(`Applied sample ${size} · ${inseam}`);
        }}
        onSelectInseam={(inseam) => {
          setSelectedInseam(inseam);
          navigate('shop');
          showToast(`Inseam updated to ${inseam}`);
        }}
      />

      <SignupSheet
        key={`${signupOpen}-${savedEmail ?? ''}-${savedName ?? ''}`}
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        initialEmail={savedEmail}
        initialName={savedName}
        onSave={handleSaveSignup}
      />

      <BriefSheet
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        checks={checks}
        onToggleCheck={handleToggleCheck}
        onOpenWelcomePreview={() => setWelcomeOpen(true)}
      />

      <WelcomePreview open={welcomeOpen} onClose={() => setWelcomeOpen(false)} />
    </>
  );
}
