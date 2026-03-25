import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { products } from '../lib/data';

export default function Collections() {
  return (
    <div style={{ paddingTop: '5rem' }}>
      {/* ── PAGE HEADER ────────────────────────────────────── */}
      <section
        className="section-gap-md"
        style={{ backgroundColor: 'var(--color-surface-low)' }}
      >
        <div className="page-margin">
          <AnimatedSection>
            <p className="label-text mb-6" style={{ color: 'var(--color-secondary)' }}>
              The Gallery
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
              <em>COLLECTIONS</em>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.3} className="mt-12 max-w-xl">
            <p
              className="text-base leading-loose opacity-60"
              style={{ letterSpacing: 'var(--tracking-body)' }}
            >
              Every piece shown here is the product of obsession. An exhaustive interrogation of
              material, silhouette, and intention. Select a piece to enter its world.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── PRODUCT GRID (Visual Tension / Split-Screen) ───── */}
      <section
        className="section-gap"
        style={{ backgroundColor: 'var(--color-surface-lowest)' }}
      >
        <div className="page-margin space-y-48 md:space-y-72">
          {products.map((product, i) => {
            const isEven = i % 2 === 0;

            return (
              <div key={product.id}>
                <Link
                  to={`/archive/${product.id}`}
                  className="group grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-16 md:gap-32 items-center no-underline"
                >
                  {/* Image Column */}
                  <div
                    className={`relative ${isEven ? 'md:order-1' : 'md:order-2'}`}
                  >
                    <AnimatedSection reveal="curtain">
                      <div
                        className="aspect-portrait overflow-hidden"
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
                          className="img-cover transition-transform duration-1200 group-hover:scale-110"
                        />
                      </div>
                    </AnimatedSection>
                  </div>

                  {/* Text Column */}
                  <div
                    className={`${isEven ? 'md:order-2' : 'md:order-1'} flex flex-col justify-center`}
                  >
                    <AnimatedSection delay={0.2}>
                      <p className="label-text mb-6 opacity-40">{product.collection}</p>
                      <h2
                        className="font-display leading-[0.9] mb-8"
                        style={{
                          fontFamily: 'var(--font-display)',
                          letterSpacing: 'var(--tracking-display)',
                          fontSize: 'var(--text-display-h2)',
                          color: 'var(--color-primary)',
                        }}
                      >
                        {product.name}
                      </h2>
                      <p
                        className="italic text-lg leading-loose opacity-70 mb-8"
                        style={{
                          fontFamily: 'var(--font-display)',
                          letterSpacing: '0.01em',
                        }}
                      >
                        {product.editorial}
                      </p>
                      <p
                        className="text-sm leading-loose opacity-55 mb-12 max-w-md"
                        style={{ letterSpacing: 'var(--tracking-body)' }}
                      >
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between pt-8 border-t border-transparent">
                        <p
                          className="text-2xl font-semibold"
                          style={{
                            color: 'var(--color-primary)',
                            fontFamily: 'var(--font-body)',
                            letterSpacing: 'var(--tracking-body)',
                          }}
                        >
                          £{product.price.toLocaleString()}
                        </p>
                        <span className="btn-tertiary">
                          View Piece <ArrowRight size={14} />
                        </span>
                      </div>
                    </AnimatedSection>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
