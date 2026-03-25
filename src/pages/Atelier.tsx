import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const timeline = [
  { year: '2019', event: 'The Founding', detail: 'Born in a Shoreditch studio with a single sewing machine and an absolute refusal to compromise.' },
  { year: '2021', event: 'First Collection', detail: 'The Void Collection debuted at the ICA London, selling out within 72 hours of the private viewing.' },
  { year: '2023', event: 'The Atelier Opens', detail: 'A permanent space opens in Mayfair; part showroom, part studio, entirely uncompromising.' },
  { year: '2025', event: 'The Digital Atelier', detail: 'URBAN MUSE extends its editorial vision into the digital space, creating this very experience.' },
];

const values = [
  { title: 'Precision', body: 'We do not approximate. Every seam, every press, every fold is executed to specification.' },
  { title: 'Permanence', body: 'We reject the ephemeral. Our pieces are designed to outlast trends, seasons, and decades.' },
  { title: 'Restraint', body: 'We regard excess as failure. What we leave out is as important as what we include.' },
];

export default function Atelier() {
  return (
    <div style={{ paddingTop: '5rem' }}>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="relative min-h-[70vh] flex flex-col justify-center overflow-hidden"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        {/* Background image bleed */}
        <div className="absolute inset-0 opacity-30">
          <img
            src="/assets/editorial/atelier_studio.png"
            alt="URBAN MUSE studio"
            className="img-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 page-margin">
          <AnimatedSection>
            <p className="label-text mb-8 opacity-40" style={{ color: 'white' }}>
              The Atelier — Est. 2019
            </p>
            <h1
              className="font-display leading-[0.85]"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: 'var(--tracking-display)',
                fontSize: 'var(--text-display-h1)',
                color: 'white',
              }}
            >
              WE DO NOT<br />
              <em>FOLLOW.</em><br />
              WE FORGE.
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FOUNDING STORY ───────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface-lowest)' }}>
        <div className="page-margin grid md:grid-cols-[1fr_1.5fr] gap-16 md:gap-32 items-start">
          <AnimatedSection reveal="curtain">
            <div
              className="aspect-portrait overflow-hidden relative"
              style={{ backgroundColor: 'var(--color-surface-highest)' }}
            >
              <img
                src="/assets/editorial/atelier_process.png"
                alt="Architectural tailoring process"
                className="img-cover translate-y-4"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="md:pt-20">
            <p className="label-text mb-8" style={{ color: 'var(--color-secondary)' }}>
              The Origin
            </p>
            <h2
              className="font-display leading-[0.9] mb-12"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: 'var(--tracking-display)',
                fontSize: 'var(--text-display-h2)',
                color: 'var(--color-primary)',
              }}
            >
              A studio.<br />
              A conviction.<br />
              A house.
            </h2>
            <div className="space-y-10 max-w-2xl">
              <p
                className="text-base leading-loose opacity-70"
                style={{ letterSpacing: 'var(--tracking-body)' }}
              >
                URBAN MUSE was not conceived as a brand. It emerged as a philosophy — that fashion,
                at its truest, is a rigorous discipline; a form of thinking made visible in cloth and
                structure.
              </p>
              <p
                className="text-base leading-loose opacity-70"
                style={{ letterSpacing: 'var(--tracking-body)' }}
              >
                Founded in East London, the house rejects the seasonal churn of the industry.
                We produce when we are ready. We release when it is right. We believe in clothes
                that exist beyond the moment they are purchased.
              </p>
              <p
                className="text-base leading-loose opacity-70"
                style={{ letterSpacing: 'var(--tracking-body)' }}
              >
                Every person who wears URBAN MUSE enters into a wordless agreement with the
                idea that how we dress is how we think. Intentionally. Deliberately. Without apology.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface-low)' }}>
        <div className="page-margin">
          <AnimatedSection className="mb-24">
            <p className="label-text mb-5" style={{ color: 'var(--color-secondary)' }}>
              The Pillars
            </p>
            <h2
              className="font-display"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: 'var(--tracking-display)',
                fontSize: 'var(--text-display-h3)',
                color: 'var(--color-primary)',
              }}
            >
              What We Stand For
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
            {values.map((v, i) => (
              <AnimatedSection
                key={v.title}
                delay={i * 0.15}
                className="flex flex-col"
              >
                <p
                  className="font-display text-5xl mb-10 opacity-20"
                  style={{
                    fontFamily: 'var(--font-display)',
                    letterSpacing: 'var(--tracking-display)',
                    color: 'var(--color-primary)',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3
                  className="font-display text-3xl mb-6"
                  style={{
                    fontFamily: 'var(--font-display)',
                    letterSpacing: 'var(--tracking-display)',
                    color: 'var(--color-primary)',
                  }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-base leading-loose opacity-60"
                  style={{ letterSpacing: 'var(--tracking-body)' }}
                >
                  {v.body}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface-lowest)' }}>
        <div className="page-margin">
          <AnimatedSection className="mb-24">
            <p className="label-text mb-5" style={{ color: 'var(--color-secondary)' }}>
              The Chronicle
            </p>
            <h2
              className="font-display"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: 'var(--tracking-display)',
                fontSize: 'var(--text-display-h3)',
                color: 'var(--color-primary)',
              }}
            >
              A Record of Intent
            </h2>
          </AnimatedSection>

          <div className="space-y-16 lg:space-y-24">
            {timeline.map((item, i) => (
              <AnimatedSection
                key={item.year}
                delay={i * 0.1}
                className="grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-8 md:gap-24 items-start"
              >
                <p
                  className="font-display text-5xl opacity-20"
                  style={{
                    fontFamily: 'var(--font-display)',
                    letterSpacing: 'var(--tracking-display)',
                    color: 'var(--color-primary)',
                  }}
                >
                  {item.year}
                </p>
                <div className="max-w-3xl">
                  <h3
                    className="font-display text-4xl mb-6"
                    style={{
                      fontFamily: 'var(--font-display)',
                      letterSpacing: 'var(--tracking-display)',
                      color: 'var(--color-primary)',
                    }}
                  >
                    {item.event}
                  </h3>
                  <p
                    className="text-base opacity-60 leading-loose"
                    style={{ letterSpacing: 'var(--tracking-body)' }}
                  >
                    {item.detail}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface-low)' }}>
        <AnimatedSection className="page-margin flex flex-col md:flex-row items-center justify-between gap-16">
          <h2
            className="font-display leading-[0.9]"
            style={{
              fontFamily: 'var(--font-display)',
              letterSpacing: 'var(--tracking-display)',
              fontSize: 'var(--text-display-h2)',
              color: 'var(--color-primary)',
            }}
          >
            Ready to Enter<br />
            <em>THE GALLERY?</em>
          </h2>
          <div className="flex flex-col sm:flex-row gap-8">
            <Link to="/collections" className="btn-primary px-12 py-5">
              Explore Collections <ArrowRight size={14} />
            </Link>
            <Link to="/concierge" className="btn-tertiary self-center">
              Request Consultation
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
