import { useState } from 'react';
import Modal from './Modal';
import Button from './Button';

export default function SignInModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        setSent(false);
        onClose();
      }}
      title="Traveller sign in"
    >
      {sent ? (
        <div className="space-y-4">
          <p className="text-sm text-ink-secondary">
            If an account exists for {email}, a one-time sign-in link has been prepared.
          </p>
          <p className="text-xs text-ink-muted">
            Demo mockup: authentication is not connected to a backend.
          </p>
          <div className="flex justify-end">
            <Button
              variant="secondary"
              onClick={() => {
                setSent(false);
                onClose();
              }}
            >
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-ink-secondary">
            Access saved routes, rooming preferences, and pre-departure GPS packs.
          </p>
          <div>
            <label htmlFor="signin-email" className="block text-xs font-medium text-ink-muted mb-1">
              Email address
            </label>
            <input
              id="signin-email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="secondary">
              Send sign-in link
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
