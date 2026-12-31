import { PRIVE_PREVIEW_ITEMS } from '../data/catalog';
import { GymCandiEcho } from '../components/GymCandiEcho';

interface PriveScreenProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
  savedEmail: string | null;
  savedName: string | null;
  onOpenSignup: () => void;
  onResetSignup: () => void;
}

export function PriveScreen({
  motionEnabled,
  onToggleMotion,
  savedEmail,
  savedName,
  onOpenSignup,
  onResetSignup
}: PriveScreenProps) {
  return (
    <section className="screen screen--prive" aria-labelledby="prive-title">
      <div className="screen-topbar">
        <p className="eyebrow">Members&apos; first look</p>
        <button
          type="button"
          className="subtle-pill-btn"
          aria-pressed={motionEnabled}
          onClick={onToggleMotion}
        >
          {motionEnabled ? 'Stripe view' : 'Echo motion'}
        </button>
      </div>

      {/* Signature Ivory & Beige Stripe Header (PDF Pages 04 & 06) */}
      <div className={motionEnabled ? 'prive-banner prive-banner--echo' : 'prive-banner'}>
        {motionEnabled && (
          <div className="prive-banner-echo" aria-hidden="true">
            <GymCandiEcho />
          </div>
        )}
        <div className="prive-banner-inner">
          <span className="display-serif prive-banner-title">Privé</span>
        </div>
      </div>

      {/* Solid Ivory surface for all body copy, perks, and controls */}
      <div className="screen-body prive-body">
        <h1 className="display-serif screen-title" id="prive-title">
          First look preview
        </h1>
        <p className="lead-copy">
          A place for collection previews and future member perks.
        </p>

        {savedEmail && (
          <div className="prive-status-card" role="status">
            <img
              src="./assets/monogram-gc-gold-trim.png"
              alt="Interlocking GC monogram"
              className="status-monogram"
              width={1137}
              height={603}
            />
            <div className="status-body">
              <p className="status-title">Preview signup saved on this device</p>
              <p className="status-email">{savedName ? `${savedName} (${savedEmail})` : savedEmail}</p>
              <button type="button" className="text-link-btn" onClick={onResetSignup}>
                Clear preview signup
              </button>
            </div>
          </div>
        )}

        <button type="button" className="btn-primary btn-block" onClick={onOpenSignup}>
          {savedEmail ? 'Update preview email' : 'Preview email signup'}
        </button>
        <p className="cta-footnote">Demo preview only — no live account, email dispatch, or rewards balance.</p>

        <div className="stripe-band stripe-band--thin" aria-hidden="true" />

        <h2 className="section-heading">What Privé is exploring</h2>
        <ul className="perks-list">
          {PRIVE_PREVIEW_ITEMS.map((item) => (
            <li key={item.num} className="perk-item">
              <span className="perk-num" aria-hidden="true">
                {item.num}
              </span>
              <div>
                <h3 className="perk-title">{item.title}</h3>
                <p className="perk-copy">{item.copy}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="approval-note">Future member benefits require approval before launch.</p>

        <figure className="unboxing-card">
          <img
            src="./assets/prive-box.jpg"
            alt="GymCandi cream gift box with gold wordmark, satin ribbon handle, thank you card, and care guide"
            className="unboxing-img"
            width={753}
            height={1024}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="unboxing-caption">
            Unboxing concept — reference for ivory and warm beige rhythm.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
