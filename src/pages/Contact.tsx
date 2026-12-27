import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  Map,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { Button, ExternalLinkButton } from '../components/Button';

interface FormState {
  name: string;
  contact: string;
  item: string;
  service: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  item?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const itemFromQuery = searchParams.get('item') ?? '';

  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    item: itemFromQuery,
    service: 'Takeaway',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (itemFromQuery) {
      setForm((prev) => ({ ...prev, item: itemFromQuery }));
    }
  }, [itemFromQuery]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (form.item.trim().length < 2) {
      next.item = 'Please tell us what cake, item, or occasion you are enquiring about.';
    }
    const contactVal = form.contact.trim();
    if (!contactVal) {
      next.contact = 'Please enter a phone number or email so the bakery can follow up.';
    } else {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
      const isPhone = /^[+\d][\d\s-]{7,}$/.test(contactVal);
      if (!isEmail && !isPhone) {
        next.contact = 'Enter a valid phone number or email address.';
      }
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 300);
  };

  const handleReset = () => {
    setForm({
      name: '',
      contact: '',
      item: '',
      service: 'Takeaway',
      preferredDate: '',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="min-h-screen py-section-sm lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Verified Location & Hours */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div>
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              Visit {BUSINESS.name} {BUSINESS.branch}
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-gutter-xs">
              Contact &amp; Directions
            </h1>
          </div>

          <div className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-cocoa-sm">
            <div className="flex items-start gap-gutter-sm">
              <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-title text-title-md text-on-surface">Address</h2>
                <p className="text-body-md text-on-surface-variant">{BUSINESS.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <Clock className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-title text-title-md text-on-surface">Opening Hours</h2>
                <p className="text-body-md text-on-surface-variant">{BUSINESS.openingHoursNote}</p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-title text-title-md text-on-surface">Phone</h2>
                {BUSINESS.phone ? (
                  <a
                    href={`tel:${BUSINESS.phone.replace(/\s+/g, '')}`}
                    className="text-body-md text-primary underline hover:text-secondary"
                  >
                    {BUSINESS.phone}
                  </a>
                ) : (
                  <p className="text-body-sm text-on-surface-variant">
                    Visit us in Rajarampuri 1st Lane or check Google Maps for store contact details.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <MessageCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-title text-title-md text-on-surface">WhatsApp</h2>
                {BUSINESS.whatsapp ? (
                  <a
                    href={`https://wa.me/${BUSINESS.whatsapp.replace(/[^\d]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-md text-primary underline hover:text-secondary"
                  >
                    Chat on WhatsApp
                  </a>
                ) : (
                  <p className="text-body-sm text-on-surface-variant">
                    Use the enquiry form alongside or visit the counter for cake orders.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-gutter-sm">
              <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-title text-title-md text-on-surface">Email</h2>
                {BUSINESS.email ? (
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-body-md text-primary underline hover:text-secondary"
                  >
                    {BUSINESS.email}
                  </a>
                ) : (
                  <p className="text-body-sm text-on-surface-variant">
                    In-store &amp; Google Maps listing enquiries currently supported.
                  </p>
                )}
              </div>
            </div>

            <div className="pt-gutter-xs flex flex-wrap gap-gutter-sm">
              <ExternalLinkButton href={BUSINESS.googleMapsUrl} variant="accent" size="md">
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </ExternalLinkButton>
            </div>
          </div>

          {/* Landmark & Directions Card */}
          <div className="rounded-md border border-outline-variant bg-vanilla p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-sm shadow-cocoa-sm">
            <Map className="w-10 h-10 text-secondary" aria-hidden="true" />
            <p className="font-title text-title-md text-on-surface">
              Rajarampuri 1st Lane · Kolhapur
            </p>
            <p className="text-body-sm text-on-surface-variant">
              Landmark: Near Janta Bazaar, E Ward, Mahalaxminagar (416008)
            </p>
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 font-label text-label-md text-primary underline hover:text-secondary"
            >
              Open Location in Google Maps
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Enquiry Form */}
        <section className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant p-gutter-lg sm:p-gutter-xl shadow-cocoa-sm">
          <h2 className="font-headline text-headline-md text-on-surface mb-gutter-xs">
            Send a Cake or Café Enquiry
          </h2>
          <p className="text-body-md text-on-surface-variant mb-gutter-lg">
            Let us know what you are celebrating or planning to order for takeaway, delivery, or
            dine-in. We’ll prepare your request details ready to share at the counter.
          </p>

          {errorCount > 0 && !submitted && (
            <div
              role="alert"
              className="mb-gutter-lg rounded-md bg-non-veg/10 border border-non-veg/30 p-gutter-md flex items-start gap-gutter-sm"
            >
              <AlertCircle className="w-5 h-5 text-non-veg shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-body-sm text-non-veg">
                Please fix the {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'}{' '}
                below before submitting your enquiry.
              </p>
            </div>
          )}

          {submitted && (
            <div
              role="status"
              className="mb-gutter-lg rounded-md bg-veg/10 border border-veg/30 p-gutter-md flex items-start gap-gutter-sm text-on-surface"
            >
              <CheckCircle2 className="w-5 h-5 text-veg shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-title text-title-md text-veg">Enquiry ready!</p>
                <p className="text-body-sm text-on-surface-variant">
                  Thank you, <strong>{form.name}</strong>. Your {form.service.toLowerCase()} enquiry
                  for <strong>{form.item}</strong>
                  {form.preferredDate ? ` on ${form.preferredDate}` : ''} is validated (reply
                  contact: <strong>{form.contact}</strong>). Please visit us at 1st Lane, near
                  Janta Bazaar, Rajarampuri or open Google Maps Directions to confirm availability.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="self-start text-label-md font-label text-primary underline mt-1"
                >
                  Send another enquiry
                </button>
              </div>
            </div>
          )}

          <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="enquiry-name" className="font-label text-label-md text-on-surface">
                  Your Name <span className="text-non-veg">*</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                  value={form.name}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, name: e.target.value }));
                    if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                  }}
                  placeholder="e.g. Aarav Patil"
                  className="rounded-sm border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
                {errors.name && (
                  <span id="enquiry-name-error" className="text-body-sm text-non-veg" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="enquiry-item" className="font-label text-label-md text-on-surface">
                  Occasion or Item <span className="text-non-veg">*</span>
                </label>
                <input
                  id="enquiry-item"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.item)}
                  aria-describedby={errors.item ? 'enquiry-item-error' : undefined}
                  value={form.item}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, item: e.target.value }));
                    if (errors.item) setErrors((err) => ({ ...err, item: undefined }));
                  }}
                  placeholder="e.g. Rasmalai Cake / Pizza"
                  className="rounded-sm border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
                {errors.item && (
                  <span id="enquiry-item-error" className="text-body-sm text-non-veg" role="alert">
                    {errors.item}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="enquiry-contact"
                  className="font-label text-label-md text-on-surface"
                >
                  Phone or Email <span className="text-non-veg">*</span>
                </label>
                <input
                  id="enquiry-contact"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? 'enquiry-contact-error' : undefined}
                  value={form.contact}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, contact: e.target.value }));
                    if (errors.contact) setErrors((err) => ({ ...err, contact: undefined }));
                  }}
                  placeholder="e.g. +91 98XXXXXXXX or email"
                  className="rounded-sm border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
                {errors.contact && (
                  <span
                    id="enquiry-contact-error"
                    className="text-body-sm text-non-veg"
                    role="alert"
                  >
                    {errors.contact}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="enquiry-service"
                  className="font-label text-label-md text-on-surface"
                >
                  Preferred Service
                </label>
                <select
                  id="enquiry-service"
                  value={form.service}
                  onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                  className="rounded-sm border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                >
                  <option>Takeaway</option>
                  <option>Delivery</option>
                  <option>Dine-in</option>
                  <option>Kerbside pickup</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="enquiry-date" className="font-label text-label-md text-on-surface">
                Preferred Date / Time (Optional)
              </label>
              <input
                id="enquiry-date"
                type="text"
                value={form.preferredDate}
                onChange={(e) => setForm((f) => ({ ...f, preferredDate: e.target.value }))}
                placeholder="e.g. Sunday evening, around 6 PM"
                className="rounded-sm border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="enquiry-message" className="font-label text-label-md text-on-surface">
                Message
              </label>
              <textarea
                id="enquiry-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Share preferred flavour, weight, custom text on cake, or questions..."
                className="rounded-sm border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                {submitting ? 'Preparing Enquiry…' : 'Send Enquiry'}
              </Button>
              <button
                type="button"
                onClick={handleReset}
                className="font-label text-label-md text-on-surface-variant hover:text-on-surface px-gutter-md py-2"
              >
                Clear Form
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
