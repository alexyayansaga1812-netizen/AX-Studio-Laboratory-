import React from 'react';
import { ArrowRight, Calculator, Grid } from 'lucide-react';

export default function CategoriesGrid({ categories, products, onSelectCategory, onOpenApparel }) {
  // Get a representative image for each category
  const getCategoryImg = (catId) => {
    const found = products.find((p) => p.c.includes(catId) && p.img);
    return found ? found.img : '/assets/logo-dark.png';
  };

  const packImg = getCategoryImg('paquetes');

  return (
    <section className="sec" id="categorias" aria-label="Explora por categoría">
      <div className="container">
        {/* Botón rápido a la calculadora (estilo AirOne) */}
        <div className="calc-jump-wrap" style={{ paddingTop: 0, marginBottom: 20 }}>
          <button
            type="button"
            className="calc-jump-btn"
            onClick={() => document.getElementById('calculadora')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Calculator size={16} />
            ¿Cuánto ganas revendiendo? Calcúlalo aquí ↓
          </button>
        </div>

        <div className="sec__head">
          <div>
            <span className="sec__eyebrow"><Grid size={13} /> Colecciones</span>
            <h2 className="sec__title">Explora nuestras categorías</h2>
            <p className="sec__subtitle">Todo el catálogo organizado para ti — haz clic para filtrar al instante.</p>
          </div>
          <button
            type="button"
            className="sec__action"
            onClick={() => onSelectCategory('all')}
          >
            Ver los {products.length} productos <ArrowRight size={14} />
          </button>
        </div>

        {/* Tarjetas promocionales destacadas (Packs + AX Ropa) */}
        <div className="promo-cards-row">
          <button
            type="button"
            className="promo-card promo-card--packs"
            onClick={() => onSelectCategory('paquetes')}
          >
            <div className="promo-card__text">
              <span className="promo-card__eyebrow">🔥 Lo más vendido</span>
              <span className="promo-card__title">Nuestros packs más vendidos</span>
              <span className="promo-card__sub">Arma tu inventario y gana más por pieza</span>
              <span className="promo-card__cta">
                Ver packs <ArrowRight size={14} />
              </span>
            </div>
            <img src={packImg} alt="Paquetes 4U-ONE Multibrand Store" className="promo-card__img" loading="lazy" />
          </button>

          <button
            type="button"
            className="promo-card promo-card--apparel"
            onClick={onOpenApparel}
          >
            <div className="promo-card__text">
              <span className="promo-card__eyebrow">✨ Wear Your Style</span>
              <span className="promo-card__title">4U-ONE Ropa &amp; DROP</span>
              <span className="promo-card__sub">Sudaderas, playeras y oversize personalizadas</span>
              <span className="promo-card__cta">
                Ir a 4U-ONE Ropa <ArrowRight size={14} />
              </span>
            </div>
            <img src="/assets/logo-4u-one.png" alt="4U-ONE Ropa" className="promo-card__img" style={{ objectFit: 'contain', background: '#ffffff', padding: '10px' }} loading="lazy" />
          </button>
        </div>

        {/* Cuadrícula visual de categorías */}
        <div className="categories-grid">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="cat-card"
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="cat-card__img-wrap">
                <img
                  src={getCategoryImg(cat.id)}
                  alt={cat.label}
                  className="cat-card__img"
                  loading="lazy"
                />
              </div>
              <span className="cat-card__title">{cat.label}</span>
              <span className="cat-card__count">{cat.count} prod.</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
