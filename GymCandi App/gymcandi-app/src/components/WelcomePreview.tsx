import { GymCandiEcho } from './GymCandiEcho';
import { SheetDialog } from './SheetDialog';

interface WelcomePreviewProps {
  open: boolean;
  onClose: () => void;
}

/**
 * On-demand full-screen preview of the user's RadialEcho motion exploration
 * (never blocks initial Home load per content-first-noise-reduction guidance).
 */
export function WelcomePreview({ open, onClose }: WelcomePreviewProps) {
  return (
    <SheetDialog
      open={open}
      onClose={onClose}
      eyebrow="Ambient motion preview"
      title="GymCandi Privé"
      titleId="welcome-preview-title"
      fullScreen
    >
      <div className="welcome-stage">
        {open && <GymCandiEcho className="welcome-echo-bg" />}
        <div className="welcome-scrim" aria-hidden="true" />
        <div className="welcome-content">
          <div className="welcome-top">
            <span className="eyebrow welcome-eyebrow">GymCandi · Welcome Concept</span>
            <form method="dialog">
              <button type="submit" className="welcome-skip">
                Close
              </button>
            </form>
          </div>

          <div className="welcome-center">
            <img
              src="./assets/monogram-gc-gold-trim.png"
              alt="Interlocking GC monogram"
              className="welcome-monogram"
              width={1137}
              height={603}
            />
            <h1 className="display-serif welcome-title" id="welcome-preview-title">
              GymCandi Privé
            </h1>
            <p className="welcome-copy">
              Luxury activewear designed around curves. Subtle ambient motion preview built with the brand palette.
            </p>
          </div>

          <form method="dialog" className="welcome-actions">
            <button type="submit" className="btn-primary btn-block" autoFocus>
              Enter the prototype
            </button>
            <p className="welcome-note">Demo concept · Checkout stays on GymCandi.com</p>
          </form>
        </div>
      </div>
    </SheetDialog>
  );
}
