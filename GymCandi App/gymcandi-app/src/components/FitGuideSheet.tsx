import { useState } from 'react';
import {
  INSEAM_SPECS,
  SAMPLE_SIZE_CHART,
  recommendSampleSize,
  type FitTabId,
  type InseamOptionId,
  type SampleSize
} from '../data/catalog';
import { SheetDialog } from './SheetDialog';

interface FitGuideSheetProps {
  open: boolean;
  onClose: () => void;
  activeTab: FitTabId;
  onTabChange: (tab: FitTabId) => void;
  selectedSize: SampleSize;
  selectedInseam: InseamOptionId;
  onApplyFit: (size: SampleSize, inseam: InseamOptionId) => void;
  onSelectInseam: (inseam: InseamOptionId) => void;
}

export function FitGuideSheet({
  open,
  onClose,
  activeTab,
  onTabChange,
  selectedSize,
  selectedInseam,
  onApplyFit,
  onSelectInseam
}: FitGuideSheetProps) {
  const [waist, setWaist] = useState(29);
  const [hip, setHip] = useState(40);
  const [heightInseam, setHeightInseam] = useState<InseamOptionId>(selectedInseam);

  const suggestedSize = recommendSampleSize(waist, hip);

  return (
    <SheetDialog
      open={open}
      onClose={onClose}
      eyebrow="Sample fit guidance"
      title="Find your fit"
      titleId="fit-guide-title"
    >
      <div className="dialog-tabs" role="tablist" aria-label="Fit guide sections">
        {(
          [
            { id: 'size', label: 'Size chart' },
            { id: 'inseam', label: 'Inseam' },
            { id: 'finder', label: 'Quick finder' }
          ] as { id: FitTabId; label: string }[]
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={active ? 'dialog-tab is-active' : 'dialog-tab'}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'size' && (
        <div role="tabpanel" className="fit-panel">
          <p className="dialog-note">
            Sample sizes only — confirm official GymCandi grading and fit claims before launch.
          </p>
          <div
            className="table-wrap"
            role="region"
            aria-label="Sample size chart"
            tabIndex={0}
          >
            <table className="fit-table">
              <thead>
                <tr>
                  <th scope="col">Size</th>
                  <th scope="col">Waist</th>
                  <th scope="col">Hip</th>
                  <th scope="col">Bust</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_SIZE_CHART.map((row) => (
                  <tr key={row.size} className={row.size === selectedSize ? 'is-current-row' : undefined}>
                    <th scope="row">{row.size}</th>
                    <td>{row.waist}</td>
                    <td>{row.hip}</td>
                    <td>{row.bust}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dialog-tip">
            Between sizes? Size down for firmer contour hold, or up for a more relaxed studio feel.
          </p>
        </div>
      )}

      {activeTab === 'inseam' && (
        <div role="tabpanel" className="fit-panel">
          <p className="dialog-note">
            Choose the ankle length that matches your height and styling preference.
          </p>
          <div className="inseam-cards">
            {INSEAM_SPECS.map((spec) => {
              const active = selectedInseam === spec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  className={active ? 'inseam-option is-selected' : 'inseam-option'}
                  onClick={() => {
                    onSelectInseam(spec.id);
                    onClose();
                  }}
                >
                  <div className="inseam-option-head">
                    <strong>{spec.title}</strong>
                    <span>{spec.heightRange}</span>
                  </div>
                  <p>{spec.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'finder' && (
        <div role="tabpanel" className="fit-panel">
          <p className="dialog-note">
            Prototype calculator using sample measurements only. Adjust sliders to preview a suggested size and inseam.
          </p>
          <div className="finder-form">
            <label className="field">
              <span className="field-label">
                Natural waist: <strong>{waist}&quot;</strong>
              </span>
              <input
                type="range"
                min={24}
                max={44}
                step={1}
                value={waist}
                onChange={(e) => setWaist(Number(e.target.value))}
              />
            </label>
            <label className="field">
              <span className="field-label">
                Fullest hip: <strong>{hip}&quot;</strong>
              </span>
              <input
                type="range"
                min={34}
                max={55}
                step={1}
                value={hip}
                onChange={(e) => setHip(Number(e.target.value))}
              />
            </label>
            <label className="field">
              <span className="field-label">Height range</span>
              <select
                className="field-select"
                value={heightInseam}
                onChange={(e) => setHeightInseam(e.target.value as InseamOptionId)}
              >
                <option value='25" Petite'>5&apos;0&quot;–5&apos;3&quot; (25&quot; Petite)</option>
                <option value='27" Reg'>5&apos;4&quot;–5&apos;7&quot; (27&quot; Regular)</option>
                <option value='29" Tall'>5&apos;8&quot; and up (29&quot; Tall)</option>
              </select>
            </label>

            <div className="finder-result" aria-live="polite">
              <span className="eyebrow">Sample suggestion</span>
              <p className="display-serif finder-result-value">
                Size {suggestedSize} · {heightInseam}
              </p>
              <button
                type="button"
                className="btn-primary btn-block"
                onClick={() => {
                  onApplyFit(suggestedSize, heightInseam);
                  onClose();
                }}
              >
                Apply to Contour Set
              </button>
            </div>
          </div>
        </div>
      )}
    </SheetDialog>
  );
}
