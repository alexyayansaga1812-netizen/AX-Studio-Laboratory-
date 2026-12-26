import React from 'react';
import { FlaskConical, ShoppingBag } from 'lucide-react';

const CATEGORY_META = {
  sudaderas: {
    title: 'Sudaderas',
    subtitle: 'Heavyweight Collection',
    description: 'Prendas de alto gramaje, construcción premium. Experimentos textiles en proceso.',
  },
  playeras: {
    title: 'Playeras',
    subtitle: 'Essential Series',
    description: 'La base del laboratorio. Básicos que no son básicos.',
  },
  oversize: {
    title: 'Oversize',
    subtitle: 'Extended Cut',
    description: 'Proporciones redefinidas. Siluetas que desafían la norma.',
  },
};

export default function CatalogSection({ category, onOrderCustom }) {
  const meta = CATEGORY_META[category];

  return (
    <section
      id={`panel-${category}`}
      role="tabpanel"
      aria-labelledby={`tab-${category}`}
      className="catalog-area"
    >
      <div className="container">
        <div className="empty-category">
          <div className="empty-category__icon" aria-hidden="true">
            <FlaskConical size={26} />
          </div>

          <p className="empty-category__label">{meta.subtitle}</p>
          <h2 className="empty-category__title">{meta.title}</h2>

          <p className="empty-category__text">
            {meta.description}
            <br /><br />
            <strong style={{ color: 'var(--blue)' }}>Manténganse atentos — o haz un pedido personalizado hoy.</strong>
          </p>

          {onOrderCustom && (
            <button
              type="button"
              className="btn-blue"
              style={{ marginTop: 8 }}
              onClick={onOrderCustom}
            >
              <ShoppingBag size={16} />
              Pedir {meta.title.toLowerCase()} personalizada
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
