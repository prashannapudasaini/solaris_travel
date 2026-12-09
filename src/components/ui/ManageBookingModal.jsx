import { useState } from 'react';
import Modal from './Modal';
import Button from './Button';

export default function ManageBookingModal({ isOpen, onClose }) {
  const [reference, setReference] = useState('');
  const [surname, setSurname] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLookupResult({
      ref: reference.trim().toUpperCase() || 'SOL-2027-418',
      surname: surname.trim() || 'Whitfield',
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        setLookupResult(null);
        onClose();
      }}
      title="Manage booking"
    >
      {lookupResult ? (
        <div className="space-y-4">
          <div className="rounded-[8px] border border-hairline bg-mist p-4">
            <p className="text-xs text-ink-muted">Sample booking preview</p>
            <p className="mt-1 text-base font-semibold text-ink-navy tabular-nums">
              {lookupResult.ref} — {lookupResult.surname}
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Amalfi and Capri Coastal Walk · 14 Sep 2027 · 2 adults · Confirmed deposit
            </p>
          </div>
          <p className="text-xs text-ink-muted">
            Frontend mockup: live booking records require a backend API connection.
          </p>
          <div className="flex justify-end">
            <Button
              variant="secondary"
              onClick={() => {
                setLookupResult(null);
                onClose();
              }}
            >
              Close
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-ink-secondary">
            Enter your Solaris Holidays booking reference and lead traveller surname to view departure documents or request date changes.
          </p>
          <div>
            <label htmlFor="mb-ref" className="block text-xs font-medium text-ink-muted mb-1">
              Booking reference
            </label>
            <input
              id="mb-ref"
              required
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="SOL-2027-418"
              className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="mb-name" className="block text-xs font-medium text-ink-muted mb-1">
              Lead traveller surname
            </label>
            <input
              id="mb-name"
              required
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              placeholder="Whitfield"
              className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Find booking
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
