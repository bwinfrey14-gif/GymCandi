import { HANDOFF_SECTIONS } from '../data/catalog';
import { SheetDialog } from './SheetDialog';

interface BriefSheetProps {
  open: boolean;
  onClose: () => void;
  checks: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onOpenWelcomePreview: () => void;
}

const CHECK_ITEMS = [
  { key: 'fit', label: 'Find fit, size, and inseam guidance' },
  { key: 'shop', label: 'Reach the current GymCandi.com store' },
  { key: 'prive', label: 'Explain what GymCandi Privé is previewing' }
];

export function BriefSheet({
  open,
  onClose,
  checks,
  onToggleCheck,
  onOpenWelcomePreview
}: BriefSheetProps) {
  return (
    <SheetDialog
      open={open}
      onClose={onClose}
      eyebrow="Working brief · Page 07"
      title="Prototype handoff"
      titleId="brief-sheet-title"
    >
      <div className="brief-grid">
        {HANDOFF_SECTIONS.map((sec) => (
          <div key={sec.heading} className="brief-block">
            <h2 className="brief-h">{sec.heading}</h2>
            <p>{sec.body}</p>
          </div>
        ))}
      </div>

      <div className="review-box">
        <p className="eyebrow">Prototype review</p>
        <p className="review-prompt">
          Can someone complete these three tasks without being walked through it?
        </p>
        {CHECK_ITEMS.map((item) => (
          <label key={item.key} className="check-row">
            <input
              type="checkbox"
              checked={Boolean(checks[item.key])}
              onChange={() => onToggleCheck(item.key)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>

      <button
        type="button"
        className="btn-secondary btn-block"
        onClick={() => {
          onClose();
          onOpenWelcomePreview();
        }}
      >
        Preview Radial Echo welcome motion
      </button>
    </SheetDialog>
  );
}
