import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

export default function EnquireModal({ isOpen, onClose, initialContext = {} }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setDestination(initialContext.destination || initialContext.tourTitle || '');
      setDates(initialContext.dates || '');
      setTravellers(String(initialContext.travellers || 2));
      setNotes(initialContext.style ? `Preferred style: ${initialContext.style}` : '');
    }
  }, [isOpen, initialContext]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Enquire with a regional specialist">
      {submitted ? (
        <div className="py-4">
          <div className="flex items-center gap-2 text-pine mb-2">
            <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
            <span className="font-medium">Enquiry recorded</span>
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Thank you, {name || 'traveller'}. A regional route planner will prepare a draft itinerary
            {destination ? ` for ${destination}` : ''} and reply to {email || 'your email'} within 48 hours.
          </p>
          <p className="mt-3 text-xs text-ink-muted">
            Demo mockup notice: no network request was sent.
          </p>
          <div className="mt-5 flex justify-end">
            <Button variant="secondary" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-ink-secondary">
            Tell us where you want to go and how you like to travel. Our planners respond within two business days.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="enq-name" className="block text-xs font-medium text-ink-muted mb-1">
                Full name
              </label>
              <input
                id="enq-name"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Claire Whitfield"
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="enq-email" className="block text-xs font-medium text-ink-muted mb-1">
                Email address
              </label>
              <input
                id="enq-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="claire@example.com"
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-1">
              <label htmlFor="enq-dest" className="block text-xs font-medium text-ink-muted mb-1">
                Destination or tour
              </label>
              <input
                id="enq-dest"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Amalfi Coast"
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="enq-dates" className="block text-xs font-medium text-ink-muted mb-1">
                Target month
              </label>
              <input
                id="enq-dates"
                type="text"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder="September 2027"
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="enq-count" className="block text-xs font-medium text-ink-muted mb-1">
                Travellers
              </label>
              <input
                id="enq-count"
                type="number"
                min="1"
                max="24"
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy tabular-nums focus:border-sea-blue focus:bg-white focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="enq-notes" className="block text-xs font-medium text-ink-muted mb-1">
              Pace, rooming, or special requests
            </label>
            <textarea
              id="enq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="E-bikes preferred, twin beds, 7 to 10 days"
              className="w-full rounded-[8px] border border-hairline bg-sand/40 p-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Send enquiry
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
