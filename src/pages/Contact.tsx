import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Store,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { FiligreeCornerSmall } from '../components/BotanicalFiligree';
import { Button, ExternalLinkButton } from '../components/Button';

interface FormState {
  name: string;
  contact: string;
  item: string;
  service: string;
  message: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const itemFromQuery = searchParams.get('item') ?? '';

  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    item: itemFromQuery,
    service: 'Takeaway',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (itemFromQuery) {
      setForm((prev) => ({ ...prev, item: itemFromQuery }));
    }
  }, [itemFromQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.item.trim()) {
      setError('Please fill in your name, phone or email, and occasion/item.');
      setSubmitted(false);
      return;
    }
    const val = form.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const isPhone = /^[+\d][\d\s-]{7,}$/.test(val);
    if (!isEmail && !isPhone) {
      setError('Please enter a valid phone number or email address.');
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 280);
  };

  const handleClear = () => {
    setForm({ name: '', contact: '', item: '', service: 'Takeaway', message: '' });
    setError(null);
    setSubmitted(false);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-page-margin py-gutter-lg pb-section-sm flex flex-col gap-gutter-xl">
      {/* Sage Banner */}
      <section className="rounded-xl bg-sage text-white p-gutter-lg sm:p-gutter-xl shadow-botanical-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-white/85 uppercase tracking-wider">
            Visit {BUSINESS.name} {BUSINESS.branch}
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-white">
            Contact &amp; Directions
          </h1>
          <p className="font-body text-body-md text-white/90 max-w-prose">
            Find our Rajarampuri 1st Lane bakery near Janta Bazaar or prepare a takeaway, delivery,
            or custom cake enquiry.
          </p>
        </div>
        <ExternalLinkButton href={BUSINESS.googleMapsUrl} variant="primary" size="lg" className="shrink-0">
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Open Google Maps</span>
        </ExternalLinkButton>
      </section>

      {/* Botanical Split Card */}
      <section className="relative rounded-xl bg-surface-container border border-outline-variant p-gutter-lg sm:p-gutter-xl shadow-botanical-sm overflow-hidden">
        <FiligreeCornerSmall side="left" className="hidden md:block absolute bottom-0 left-0 w-28 h-28" />
        <FiligreeCornerSmall side="right" className="hidden md:block absolute bottom-0 right-0 w-28 h-28" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Left: Store Info */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg lg:border-r lg:border-outline-variant lg:pr-gutter-xl">
            <div className="flex items-start gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-sage-dark shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-sage-dark">Address</h2>
                <p className="font-body text-body-md text-on-surface-variant">{BUSINESS.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-sage-dark shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-sage-dark">Opening Hours</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {BUSINESS.openingHoursNote}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-sage-dark shrink-0">
                <Store className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-sage-dark">Counter &amp; Pickup</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Takeaway and delivery available ({BUSINESS.priceRange}). Check Google Maps or
                  visit the counter directly to confirm custom cake orders.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Accessible Cake & Café Enquiry Form */}
          <div id="enquiry-form" className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-display text-headline-md text-sage-dark">
                Send a Cake or Café Enquiry
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Share your details for takeaway, delivery, or custom celebration cakes.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="cust-name" className="font-label text-label-md text-sage-dark">
                    Your Name <span className="text-non-veg">*</span>
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    aria-required="true"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Aarav Patil"
                    className="rounded-sm border border-outline-variant bg-surface-container-lowest px-gutter-md py-2.5 text-body-md text-on-surface focus:border-sage-dark focus:ring-1 focus:ring-sage-dark outline-none"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="cust-contact" className="font-label text-label-md text-sage-dark">
                    Phone or Email <span className="text-non-veg">*</span>
                  </label>
                  <input
                    id="cust-contact"
                    type="text"
                    required
                    aria-required="true"
                    value={form.contact}
                    onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                    placeholder="e.g. +91 98XXXXXXXX or email"
                    className="rounded-sm border border-outline-variant bg-surface-container-lowest px-gutter-md py-2.5 text-body-md text-on-surface focus:border-sage-dark focus:ring-1 focus:ring-sage-dark outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="cust-item" className="font-label text-label-md text-sage-dark">
                    Occasion or Item <span className="text-non-veg">*</span>
                  </label>
                  <input
                    id="cust-item"
                    type="text"
                    required
                    aria-required="true"
                    value={form.item}
                    onChange={(e) => setForm((f) => ({ ...f, item: e.target.value }))}
                    placeholder="e.g. Rasmalai Cake 1kg"
                    className="rounded-sm border border-outline-variant bg-surface-container-lowest px-gutter-md py-2.5 text-body-md text-on-surface focus:border-sage-dark focus:ring-1 focus:ring-sage-dark outline-none"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="cust-service" className="font-label text-label-md text-sage-dark">
                    Preferred Service
                  </label>
                  <select
                    id="cust-service"
                    value={form.service}
                    onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                    className="rounded-sm border border-outline-variant bg-surface-container-lowest px-gutter-md py-2.5 text-body-md text-on-surface focus:border-sage-dark focus:ring-1 focus:ring-sage-dark outline-none"
                  >
                    <option value="Takeaway">Takeaway</option>
                    <option value="Delivery">Delivery</option>
                    <option value="Dine-in">Dine-in</option>
                    <option value="Kerbside pickup">Kerbside pickup</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="cust-msg" className="font-label text-label-md text-sage-dark">
                  Message &amp; Preferred Time
                </label>
                <textarea
                  id="cust-msg"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Share preferred pickup date, flavour, or weight..."
                  className="rounded-sm border border-outline-variant bg-surface-container-lowest px-gutter-md py-2.5 text-body-md text-on-surface focus:border-sage-dark focus:ring-1 focus:ring-sage-dark outline-none resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="font-body text-body-sm text-non-veg flex items-center gap-gutter-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              {submitted && (
                <p role="status" className="font-body text-body-sm text-veg flex items-center gap-gutter-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Thank you, <strong>{form.name}</strong>! Your {form.service.toLowerCase()}{' '}
                    enquiry for <strong>{form.item}</strong> is ready—visit our Rajarampuri 1st
                    Lane counter for immediate confirmation.
                  </span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                  {submitting ? 'Preparing…' : 'Send Enquiry'}
                </Button>
                <Button type="button" variant="outline-sage" size="md" onClick={handleClear}>
                  Clear Form
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
