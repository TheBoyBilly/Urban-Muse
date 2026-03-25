import { useState, useRef } from 'react';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const contactInfo = [
  {
    Icon: Mail,
    label: 'Email',
    value: 'atelier@urbanmuse.com',
    detail: 'We respond within 48 hours',
  },
  {
    Icon: Phone,
    label: 'Telephone',
    value: '+44 20 7946 0958',
    detail: 'Mon–Fri, 10:00–18:00 GMT',
  },
  {
    Icon: MapPin,
    label: 'Visit',
    value: '12 Mayfair Quarter, London W1K',
    detail: 'By appointment only',
  },
];

const inquiryTypes = [
  'Bespoke Commission',
  'Private Styling',
  'Press & Editorial',
  'Wholesale',
  'General Enquiry',
];

export default function Concierge() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div style={{ paddingTop: '5rem' }}>
      {/* ── HEADER ───────────────────────────────────────── */}
      <section
        className="section-gap-md"
        style={{ backgroundColor: 'var(--color-surface-low)' }}
      >
        <div className="page-margin">
          <AnimatedSection>
            <p className="label-text mb-6" style={{ color: 'var(--color-secondary)' }}>
              Private Services
            </p>
            <h1
              className="font-display leading-[0.85]"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: 'var(--tracking-display)',
                fontSize: 'var(--text-display-h1)',
                color: 'var(--color-primary)',
              }}
            >
              THE<br />
              <em>CONCIERGE</em>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.3} className="mt-12 max-w-xl">
            <p
              className="text-base leading-loose opacity-60"
              style={{ letterSpacing: 'var(--tracking-body)' }}
            >
              Our Atelier is at your full disposition. For bespoke commissions, private consultations,
              or press matters — we value directness and precision in all correspondence.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── MAIN CONTENT ─────────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface-lowest)' }}>
        <div className="page-margin grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-16 md:gap-32 items-start">

          {/* Contact Info */}
          <AnimatedSection>
            <p className="label-text mb-12" style={{ color: 'var(--color-secondary)' }}>
              Direct Lines
            </p>
            <div className="space-y-12">
              {contactInfo.map(({ Icon, label, value, detail }) => (
                <div key={label} className="flex items-start gap-8">
                  <div
                    className="mt-1 p-3.5 flex-shrink-0"
                    style={{ backgroundColor: 'var(--color-surface-high)' }}
                  >
                    <Icon size={18} style={{ color: 'var(--color-secondary)' }} />
                  </div>
                  <div>
                    <p className="label-text mb-2 opacity-40">{label}</p>
                    <p
                      className="text-lg font-medium mb-1"
                      style={{ color: 'var(--color-primary)', letterSpacing: 'var(--tracking-body)' }}
                    >
                      {value}
                    </p>
                    <p
                      className="text-sm opacity-45"
                      style={{ letterSpacing: 'var(--tracking-body)' }}
                    >
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Studio Image */}
            <AnimatedSection reveal="curtain" className="mt-20">
              <div
                className="overflow-hidden relative"
                style={{
                  aspectRatio: '4/5',
                  backgroundColor: 'var(--color-surface-highest)',
                }}
              >
                <img
                  src="/assets/editorial/concierge_lounge.png"
                  alt="URBAN MUSE Concierge Lounge"
                  className="img-cover opacity-90 scale-105"
                />
              </div>
            </AnimatedSection>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection delay={0.2}>
            {sent ? (
              <div
                className="p-16 text-center"
                style={{ backgroundColor: 'var(--color-surface-low)' }}
              >
                <p className="label-text mb-6" style={{ color: 'var(--color-secondary)' }}>
                  Received
                </p>
                <h2
                  className="font-display text-4xl mb-8"
                  style={{
                    fontFamily: 'var(--font-display)',
                    letterSpacing: 'var(--tracking-display)',
                    color: 'var(--color-primary)',
                  }}
                >
                  Your Message Has Been Noted.
                </h2>
                <p
                  className="text-base opacity-55 leading-loose"
                  style={{ letterSpacing: 'var(--tracking-body)' }}
                >
                  A member of our Atelier will be in contact within 48 hours.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-12">
                {/* Name */}
                <div className="space-y-4">
                  <label className="label-text block opacity-50" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="E.g. Alexander McQueen"
                    className="input-editorial py-6"
                  />
                </div>

                {/* Email */}
                <div className="space-y-4">
                  <label className="label-text block opacity-50" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="archive@urbanmuse.com"
                    className="input-editorial py-6"
                  />
                </div>

                {/* Inquiry Type */}
                <div className="space-y-4">
                  <label className="label-text block opacity-50" htmlFor="subject">
                    Nature of Enquiry
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className="input-editorial py-6 bg-transparent"
                    style={{ cursor: 'pointer', borderRadius: 0 }}
                  >
                    <option value="" disabled>
                      SELECT ENQUIRY TYPE
                    </option>
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-4">
                  <label className="label-text block opacity-50" htmlFor="message">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Please detail your commission or inquiry..."
                    className="input-editorial resize-none py-6"
                  />
                </div>

                {/* Submit */}
                <div className="pt-8">
                  <button type="submit" className="btn-primary w-full justify-center py-6 text-base tracking-widest">
                    Submit Enquiry <ArrowRight size={16} />
                  </button>
                  <p
                    className="text-xs opacity-30 text-center mt-6"
                    style={{ letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase' }}
                  >
                    All correspondence is treated with absolute discretion.
                  </p>
                </div>
              </form>
            )}
          </AnimatedSection>
        </div>
      </section>

      {/* ── BOTTOM BANNER ────────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-primary)' }}>
        <AnimatedSection className="page-margin text-center">
          <h2
            className="font-display leading-[0.9]"
            style={{
              fontFamily: 'var(--font-display)',
              letterSpacing: 'var(--tracking-display)',
              fontSize: 'var(--text-display-h2)',
              color: 'white',
            }}
          >
            Exceptional Fashion<br />
            <em>DEMANDS EXCEPTIONAL SERVICE.</em>
          </h2>
        </AnimatedSection>
      </section>
    </div>
  );
}
