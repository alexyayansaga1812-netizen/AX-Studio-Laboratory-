import React from 'react';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function FeaturedRow({
  id,
  eyebrow,
  title,
  subtitle,
  products,
  actionLabel,
  onAction,
  onAddToCart,
  onQuickView,
  variant = '',
}) {
  if (!products || products.length === 0) return null;

  return (
    <section className={`sec ${variant}`} id={id} aria-label={title}>
      <div className="container">
        <div className="sec__head">
          <div>
            {eyebrow && <span className="sec__eyebrow">{eyebrow}</span>}
            <h2 className="sec__title">{title}</h2>
            {subtitle && <p className="sec__subtitle">{subtitle}</p>}
          </div>
          {actionLabel && onAction && (
            <button type="button" className="sec__action" onClick={onAction}>
              {actionLabel} <ArrowRight size={14} />
            </button>
          )}
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
