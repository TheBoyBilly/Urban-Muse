import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { getProductById, products } from '../lib/data';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;

  if (!product) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center"
        style={{ paddingTop: '5rem', backgroundColor: 'var(--color-surface-lowest)' }}
      >
        <p className="label-text opacity-40 mb-6">404 — Piece Not Found</p>
        <Link to="/collections" className="btn-primary">
          Return to Collections
        </Link>
      </div>
    );
  }

  // Suggest next product
  const allIds = products.map((p) => p.id);
  const currentIndex = allIds.indexOf(product.id);
  const nextProduct = products[(currentIndex + 1) % products.length];

  return (
    <div style={{ paddingTop: '5rem' }}>
      {/* ── BACK NAVIGATION ──────────────────────────────── */}
      <div
        className="page-margin py-8"
        style={{ backgroundColor: 'var(--color-surface-lowest)' }}
      >
        <Link
          to="/collections"
          className="btn-tertiary"
          style={{ color: 'var(--color-on-surface-variant)' }}
        >
          <ArrowLeft size={14} /> Return to Collections
        </Link>
      </div>

      {/* ── ART PLACARD HERO ─────────────────────────────── */}
      <section className="page-margin pb-32" style={{ backgroundColor: 'var(--color-surface-lowest)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-24 items-start">
          
          {/* Image Column with Vertical Typography */}
          <div className="relative flex">
            {/* Vertical Art Placard Label */}
            <div className="hidden md:flex flex-col justify-end items-center py-10 pr-10">
              <p 
                className="label-text whitespace-nowrap opacity-30 origin-bottom-left -rotate-90 translate-y-[-100%]"
                style={{ fontSize: '0.6rem', letterSpacing: '0.3em' }}
              >
                URBAN MUSE — ARCHIVE — {product.id} — {product.collection.toUpperCase()}
              </p>
            </div>

            <AnimatedSection reveal="curtain" className="flex-1">
              <div
                className="aspect-portrait overflow-hidden relative"
                style={{ backgroundColor: 'var(--color-surface-highest)' }}
              >
                {product.chip && (
                  <span className="chip-curated absolute top-8 left-8 z-10">
                    {product.chip}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="img-cover scale-105"
                />
              </div>
            </AnimatedSection>
          </div>

          {/* Detail Text Column */}
          <AnimatedSection
            delay={0.2}
            className="lg:pt-20 sticky top-24 self-start"
          >
            {/* Meta */}
            <div className="flex items-center gap-6 mb-10">
              <p className="label-text opacity-40">{product.collection}</p>
              <div className="w-1.5 h-1.5 rounded-full bg-copper-accent opacity-30" style={{ backgroundColor: 'var(--color-secondary)' }} />
              <p className="label-text opacity-40">{product.category}</p>
            </div>

            {/* Product Title */}
            <h1
              className="font-display leading-[0.85] mb-8"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: 'var(--tracking-display)',
                fontSize: 'var(--text-display-h1)',
                color: 'var(--color-primary)',
              }}
            >
              {product.name}
            </h1>

            {/* Price Placard */}
            <p
              className="text-3xl font-semibold mb-12"
              style={{
                color: 'var(--color-primary)',
                fontFamily: 'var(--font-body)',
                letterSpacing: 'var(--tracking-body)',
              }}
            >
              £{product.price.toLocaleString()}
            </p>

            {/* Narrative Box */}
            <div
              className="p-10 mb-12"
              style={{ backgroundColor: 'var(--color-surface-low)' }}
            >
              <p className="label-text mb-5" style={{ color: 'var(--color-secondary)' }}>
                Master Narrative
              </p>
              <p
                className="text-base leading-loose opacity-80"
                style={{ letterSpacing: 'var(--tracking-body)' }}
              >
                {product.description}
              </p>
            </div>

            {/* Editorial Chiaroscuro */}
            <p
              className="italic text-xl leading-loose mb-16 opacity-70"
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.01em',
              }}
            >
              "{product.editorial}"
            </p>

            {/* Material & Specification (No-Line) */}
            <div className="grid grid-cols-2 gap-10 mb-16">
              <div>
                <p className="label-text mb-3 opacity-30">Material Discipline</p>
                <div className="p-4" style={{ backgroundColor: 'var(--color-surface-high)' }}>
                  <p className="text-sm font-medium opacity-80">{product.material}</p>
                </div>
              </div>
              <div>
                <p className="label-text mb-3 opacity-30">Preservation</p>
                <div className="p-4" style={{ backgroundColor: 'var(--color-surface-high)' }}>
                  <p className="text-sm font-medium opacity-80">{product.care}</p>
                </div>
              </div>
            </div>

            {/* Action Group */}
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="btn-primary px-12 py-5 text-sm flex-1">
                Acquire for Collection
              </button>
              <Link to="/concierge" className="btn-tertiary self-center">
                Private Consultation <ArrowRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CONTINUATION ─────────────────────────────────── */}
      <section
        className="section-gap"
        style={{ backgroundColor: 'var(--color-surface-low)' }}
      >
        <AnimatedSection className="page-margin">
          <div className="flex items-end justify-between mb-20">
            <div>
              <p className="label-text opacity-30 mb-4">Editorial Continuity</p>
              <h2 className="font-display text-4xl" style={{ color: 'var(--color-primary)' }}>Sequential Selection</h2>
            </div>
            <Link to="/collections" className="btn-tertiary">
              Full Archive <ArrowRight size={14} />
            </Link>
          </div>
          
          <Link
            to={`/archive/${nextProduct.id}`}
            className="group grid grid-cols-1 md:grid-cols-[200px_1fr] gap-12 items-center no-underline"
          >
            <div
              className="overflow-hidden"
              style={{
                aspectRatio: '2/3',
                backgroundColor: 'var(--color-surface-highest)',
              }}
            >
              <img
                src={nextProduct.image}
                alt={nextProduct.imageAlt}
                className="img-cover transition-transform duration-1200 group-hover:scale-110"
              />
            </div>
            <div>
              <p className="label-text mb-4 opacity-30">{nextProduct.collection}</p>
              <h3
                className="font-display leading-[0.9] mb-5"
                style={{
                  fontFamily: 'var(--font-display)',
                  letterSpacing: 'var(--tracking-display)',
                  fontSize: 'var(--text-display-h3)',
                  color: 'var(--color-primary)',
                }}
              >
                {nextProduct.name}
              </h3>
              <p
                className="text-lg font-semibold"
                style={{ color: 'var(--color-secondary)', letterSpacing: 'var(--tracking-body)' }}
              >
                £{nextProduct.price.toLocaleString()}
              </p>
            </div>
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}