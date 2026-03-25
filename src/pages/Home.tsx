import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { products, collections } from '../lib/data';

export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* ── HERO ───────────────────────────────────────────── */}
      <section
        className="relative min-h-[110vh] flex flex-col justify-end overflow-hidden"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        {/* Background Image with Parallax */}
        <motion.div className="absolute inset-0" style={{ y: heroY, opacity: heroOpacity }}>
          <img
            src="/assets/editorial/phantom_hero.png"
            alt="URBAN MUSE — The Phantom Silhouette"
            className="img-cover opacity-60"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(1,1,1,1) 0%, rgba(1,1,1,0.4) 40%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 page-margin pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <p className="label-text mb-8 opacity-40" style={{ color: 'white' }}>
              The Digital Atelier — Vol. 01
            </p>

            <h1
              className="font-display leading-[0.85] mb-12"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: 'var(--tracking-display)',
                color: 'white',
                fontSize: 'var(--text-display-hero)',
              }}
            >
              WE BUILD<br />
              <em>BEYOND</em><br />
              SIGHT
            </h1>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <Link to="/collections" className="btn-primary">
                The Collection <ArrowRight size={14} />
              </Link>
              <Link
                to="/atelier"
                className="btn-tertiary"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                Atelier Narrative
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="absolute right-12 bottom-12 flex items-center gap-3"
          style={{ color: 'white' }}
        >
          <span className="label-text opacity-30" style={{ color: 'white' }}>Scroll to Enter</span>
          <ArrowDownRight size={16} className="opacity-30" />
        </motion.div>
      </section>

      {/* ── DIVIDER STRIP ──────────────────────────────────── */}
      <div
        className="page-margin py-8 flex items-center justify-between overflow-hidden"
        style={{ backgroundColor: 'var(--color-surface-highest)' }}
      >
        {['Editorial Fashion', 'High Craft', 'Urban Sophistication', 'The Digital Atelier', 'London Based'].map(
          (t, i) => (
            <span key={i} className="label-text opacity-40 whitespace-nowrap mx-6">
              {t}
            </span>
          )
        )}
      </div>

      {/* ── EDITORIAL INTRO ────────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface-lowest)' }}>
        <div className="page-margin grid md:grid-cols-[2fr_1fr] gap-16 md:gap-24 items-end">
          <AnimatedSection>
            <h2
              className="font-display leading-[0.9]"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: 'var(--tracking-display)',
                fontSize: 'var(--text-display-h2)',
                color: 'var(--color-primary)',
              }}
            >
              We do not follow seasons.<br />
              <em>We curate permanence.</em>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="label-text mb-6" style={{ color: 'var(--color-secondary)' }}>
              Our Philosophy
            </p>
            <p
              className="text-sm leading-loose opacity-70"
              style={{ letterSpacing: 'var(--tracking-body)' }}
            >
              URBAN MUSE was founded on a single conviction: that fashion is not a commodity but a
              discipline. Every piece we create is a rigorous inquiry into form, material, and the
              body that carries it.
            </p>
            <Link to="/atelier" className="btn-tertiary mt-8 inline-flex">
              Read Our Story <ArrowRight size={12} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ──────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface-low)' }}>
        <div className="page-margin">
          <AnimatedSection className="flex items-end justify-between mb-20">
            <div>
              <p className="label-text mb-4" style={{ color: 'var(--color-secondary)' }}>
                Current Selection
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
                The Curated Edit
              </h2>
            </div>
            <Link to="/collections" className="btn-tertiary hidden md:inline-flex">
              View All <ArrowRight size={12} />
            </Link>
          </AnimatedSection>

          {/* Asymmetric grid: 1 large + 3 smaller */}
          <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-12 items-start">
            {/* Large feature */}
            <AnimatedSection delay={0.1} reveal="curtain">
              <Link to={`/archive/${featured[0].id}`} className="group block no-underline">
                <div
                  className="aspect-portrait overflow-hidden relative"
                  style={{ backgroundColor: 'var(--color-surface-highest)' }}
                >
                  {featured[0].chip && (
                    <span className="chip-curated absolute top-6 left-6 z-10">
                      {featured[0].chip}
                    </span>
                  )}
                  <img
                    src={featured[0].image}
                    alt={featured[0].imageAlt}
                    className="img-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
                <div className="pt-8">
                  <p className="label-text mb-3 opacity-40">{featured[0].collection}</p>
                  <div className="flex items-end justify-between">
                    <h3
                      className="font-display text-4xl"
                      style={{
                        fontFamily: 'var(--font-display)',
                        letterSpacing: 'var(--tracking-display)',
                        color: 'var(--color-primary)',
                      }}
                    >
                      {featured[0].name}
                    </h3>
                    <p
                      className="text-lg font-semibold"
                      style={{ color: 'var(--color-secondary)', letterSpacing: 'var(--tracking-body)' }}
                    >
                      £{featured[0].price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </Link>
            </AnimatedSection>

            {/* Stack of 3 smaller */}
            <div className="flex flex-col gap-12">
              {featured.slice(1).map((product, i) => (
                <AnimatedSection key={product.id} delay={0.2 + i * 0.1}>
                  <Link to={`/archive/${product.id}`} className="group flex gap-8 no-underline items-start">
                    <div
                      className="flex-shrink-0 overflow-hidden"
                      style={{
                        width: '140px',
                        aspectRatio: '2/3',
                        backgroundColor: 'var(--color-surface-highest)',
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="img-cover transition-transform duration-1000 group-hover:scale-110 h-full"
                      />
                    </div>
                    <div className="pt-2 flex-1">
                      <p className="label-text mb-2 opacity-40" style={{ fontSize: '0.65rem' }}>
                        {product.collection}
                      </p>
                      <h3
                        className="font-display text-2xl leading-tight mb-2"
                        style={{
                          fontFamily: 'var(--font-display)',
                          letterSpacing: 'var(--tracking-display)',
                          color: 'var(--color-primary)',
                        }}
                      >
                        {product.name}
                      </h3>
                      <p
                        className="text-sm leading-loose opacity-55 mb-6"
                        style={{ letterSpacing: 'var(--tracking-body)' }}
                      >
                        {product.description.substring(0, 75)}…
                      </p>
                      <p
                        className="text-base font-semibold"
                        style={{ color: 'var(--color-secondary)', letterSpacing: 'var(--tracking-body)' }}
                      >
                        £{product.price.toLocaleString()}
                      </p>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-20 md:hidden">
            <Link to="/collections" className="btn-tertiary">
              View All Pieces <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS BANNER ─────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface-lowest)' }}>
        <div className="page-margin">
          <AnimatedSection className="mb-20">
            <p className="label-text mb-4" style={{ color: 'var(--color-secondary)' }}>
              Collections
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
              The Archive
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-12">
            {collections.map((col, i) => (
              <AnimatedSection key={col.name} delay={i * 0.2} reveal="curtain">
                <Link to="/collections" className="group block no-underline relative overflow-hidden">
                  <div
                    className="overflow-hidden"
                    style={{ aspectRatio: '16/10', backgroundColor: 'var(--color-surface-highest)' }}
                  >
                    <img
                      src={col.image}
                      alt={col.name}
                      className="img-cover transition-transform duration-1000 group-hover:scale-110 opacity-90"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(to top, rgba(1,1,1,0.8) 0%, transparent 50%)',
                      }}
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 p-8 md:p-12">
                    <p className="label-text opacity-60 mb-3" style={{ color: 'white' }}>
                      {col.season}
                    </p>
                    <h3
                      className="font-display text-3xl md:text-5xl"
                      style={{
                        fontFamily: 'var(--font-display)',
                        letterSpacing: 'var(--tracking-display)',
                        color: 'white',
                      }}
                    >
                      {col.name}
                    </h3>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── ETHOS QUOTE ────────────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-primary)' }}>
        <AnimatedSection className="page-margin text-center">
          <p className="label-text mb-10 opacity-30" style={{ color: 'white' }}>
            The Manifesto
          </p>
          <blockquote
            className="font-display leading-tight"
            style={{
              fontFamily: 'var(--font-display)',
              letterSpacing: 'var(--tracking-display)',
              fontSize: 'var(--text-display-h2)',
              color: 'white',
              fontStyle: 'italic',
            }}
          >
            "The garment is an argument.<br />
            Every seam, a full stop."
          </blockquote>
          <p className="label-text mt-10 opacity-30" style={{ color: 'white' }}>
            — Urban Muse, Founding Document
          </p>
        </AnimatedSection>
      </section>

      {/* ── CONCIERGE CTA ──────────────────────────────────── */}
      <section className="section-gap" style={{ backgroundColor: 'var(--color-surface)' }}>
        <AnimatedSection className="page-margin flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="max-w-xl">
            <p className="label-text mb-4" style={{ color: 'var(--color-secondary)' }}>
              Private Services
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
              The Concierge Awaits
            </h2>
            <p
              className="text-base leading-loose opacity-60 mt-6"
              style={{ letterSpacing: 'var(--tracking-body)' }}
            >
              For bespoke commissions, private consultations, or press inquiries — our Atelier is
              at your disposition. We invite you to experience the singular attention of our house.
            </p>
          </div>
          <Link to="/concierge" className="btn-primary flex-shrink-0">
            Contact the Atelier <ArrowRight size={14} />
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}
