import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Flame, Layers } from 'lucide-react';

const formatMXN = (n) => '$' + Number(n || 0).toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

export default function HeroBanner({ featuredProducts, onExploreCatalog, onOpenApparel, onOpenCustomOrder, onQuickView }) {
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      id: 'mayoreo',
      theme: '',
      eyebrow: 'AX Studio Laboratory — Nuevo Catálogo',
      icon: Flame,
      titleBefore: 'Compra barato y ',
      titleAccent: 'revende al doble',
      subtitle: 'Más de 550 productos seleccionados en tecnología, perfumes, gorras, sneakers, joyería y streetwear. Precios de mayoreo y menudeo desde 1 pieza.',
      primaryLabel: 'Ver catálogo completo',
      primaryAction: () => onExploreCatalog('all'),
      secondaryLabel: 'Ver Packs',
      secondaryAction: () => onExploreCatalog('paquetes'),
      stats: [
        { val: '550+', label: 'Productos activos' },
        { val: '150%', label: 'Margen estimado' },
        { val: '+$2,099', label: 'Envío gratis MX' },
      ],
      cards: featuredProducts.slice(0, 4),
    },
    {
      id: 'ax-lab',
      theme: 'hero-banner--light',
      eyebrow: 'AX Studio Laboratory — Esencia Original',
      icon: Sparkles,
      titleBefore: 'Diseño urbano ',
      titleAccent: 'experimental',
      subtitle: 'No es ropa. Es un laboratorio de identidad. Cada pieza, un experimento. Cada drop, un evento. Explora sudaderas, playeras y oversize personalizadas.',
      primaryLabel: 'Explorar AX Ropa & Drop',
      primaryAction: onOpenApparel,
      secondaryLabel: 'Pedido personalizado',
      secondaryAction: onOpenCustomOrder,
      stats: [
        { val: 'DROP 01', label: 'Próximo lanzamiento' },
        { val: '36', label: 'Colores disponibles' },
        { val: 'CH–3XG', label: 'Tallas unisex' },
      ],
      cards: featuredProducts.slice(4, 8),
    },
    {
      id: 'packs',
      theme: 'hero-banner--dark',
      eyebrow: 'Lo más vendido',
      icon: Layers,
      titleBefore: 'Arma tu negocio con ',
      titleAccent: 'nuestros Packs',
      subtitle: 'Paquetes listos para emprender desde $1,500 MXN con los productos de mayor demanda en México. Empieza hoy y recupera tu inversión rápido.',
      primaryLabel: 'Explorar Paquetes',
      primaryAction: () => onExploreCatalog('paquetes'),
      secondaryLabel: 'Calcular ganancias',
      secondaryAction: () => document.getElementById('calculadora')?.scrollIntoView({ behavior: 'smooth' }),
      stats: [
        { val: '3 sem', label: 'Garantía incluida' },
        { val: '-5%', label: 'Código AXLAB' },
        { val: '24/7', label: 'Atención WhatsApp' },
      ],
      cards: featuredProducts.slice(8, 12),
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[slide];
  const Icon = current.icon;

  return (
    <section className="hero-store" id="inicio" aria-label="Destacados AX Studio Laboratory">
      <div className="container">
        <div className={`hero-banner ${current.theme}`}>
          <div className="hero-banner__bg-grid" aria-hidden="true" />

          <div className="hero-banner__content">
            <span className="hero-banner__eyebrow">
              <Icon size={13} />
              {current.eyebrow}
            </span>

            <h1 className="hero-banner__title">
              {current.titleBefore}
              <span>{current.titleAccent}</span>
            </h1>

            <p className="hero-banner__subtitle">{current.subtitle}</p>

            <div className="hero-banner__cta">
              <button type="button" className="btn-primary" onClick={current.primaryAction}>
                {current.primaryLabel}
                <ArrowRight size={16} />
              </button>
              <button type="button" className="btn-outline-light" onClick={current.secondaryAction}>
                {current.secondaryLabel}
              </button>
            </div>

            <div className="hero-banner__stats">
              {current.stats.map((st) => (
                <div key={st.label} className="hero-stat">
                  <strong>{st.val}</strong>
                  <span>{st.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-banner__visual">
            <div className="hero-collage">
              {current.cards.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  className="hero-collage__card"
                  onClick={() => onQuickView(prod)}
                  aria-label={`Ver ${prod.t}`}
                >
                  <img
                    src={prod.img}
                    alt={prod.t}
                    className="hero-collage__img"
                    loading="eager"
                  />
                  <div className="hero-collage__meta">
                    <span className="hero-collage__title">{prod.t}</span>
                    <span className="hero-collage__price">{formatMXN(prod.p)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Indicadores de diapositivas */}
        <div className="hero-controls" role="tablist" aria-label="Cambiar diapositiva">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={slide === idx}
              aria-label={`Ir al banner ${idx + 1}`}
              className={`hero-dot${slide === idx ? ' active' : ''}`}
              onClick={() => setSlide(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
