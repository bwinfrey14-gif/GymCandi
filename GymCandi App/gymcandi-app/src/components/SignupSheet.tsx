import { useState, type FormEvent } from 'react';
import { SheetDialog } from './SheetDialog';

interface SignupSheetProps {
  open: boolean;
  onClose: () => void;
  initialEmail: string | null;
  initialName: string | null;
  onSave: (email: string, name: string) => void;
}

export function SignupSheet({ open, onClose, initialEmail, initialName, onSave }: SignupSheetProps) {
  const [email, setEmail] = useState(initialEmail ?? '');
  const [name, setName] = useState(initialName ?? '');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address for the preview.');
      return;
    }
    setError('');
    onSave(trimmed, name.trim());
    onClose();
  };

  return (
    <SheetDialog
      open={open}
      onClose={onClose}
      eyebrow="GymCandi Privé"
      title="Preview email signup"
      titleId="signup-sheet-title"
    >
      <div className="stripe-divider" aria-hidden="true" />
      <p className="dialog-note">
        Working UI preview only. Entering an email saves it locally on this device to test the joined state — nothing is transmitted to a server.
      </p>

      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span className="field-label">Email address</span>
          <input
            type="email"
            className="field-input"
            placeholder="you@example.com"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            required
          />
        </label>

        <label className="field">
          <span className="field-label">First name (optional)</span>
          <input
            type="text"
            className="field-input"
            placeholder="Your name"
            autoComplete="given-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary btn-block">
          Join preview list (demo)
        </button>
      </form>
    </SheetDialog>
  );
}
