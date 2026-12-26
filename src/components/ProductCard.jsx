import React, { useState } from 'react';
import { Plus, Check, Eye } from 'lucide-react';

export const formatMoney = (n) =>
  '$' + Number(n || 0).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    if (!product.av) return;
    onAddToCart(product, product.v?.[0] || null, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const savings = product.cp > product.p ? product.cp - product.p : 0;

  return (
    <article className="product-card">
      <div
        className="product-card__media"
        onClick={() => onQuickView(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onQuickView(product)}
        aria-label={`Ver detalles de ${product.t}`}
      >
        <img
          src={product.img}
          alt={product.t}
          className="product-card__img"
          loading="lazy"
        />

        <div className="product-card__badges">
          {product.d > 0 && <span className="badge-discount">-{product.d}%</span>}
          {!product.av && <span className="badge-soldout">Agotado</span>}
        </div>

        <button
          type="button"
          className="product-card__quick-view"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          aria-label={`Vista rápida de ${product.t}`}
        >
          <Eye size={16} />
        </button>
      </div>

      <div className="product-card__body">
        <span className="product-card__brand">{product.br}</span>

        <h3
          className="product-card__title"
          onClick={() => onQuickView(product)}
        >
          {product.t}
        </h3>

        <div className="product-card__pricing">
          {savings > 0 && (
            <div className="product-card__retail-row">
              <span className="product-card__compare">{formatMoney(product.cp)}</span>
              <span className="product-card__save">Ahorras {formatMoney(savings)}</span>
            </div>
          )}
          <div className="product-card__price-row">
            <span className="product-card__price">{formatMoney(product.p)}</span>
            <span className="product-card__price-label">MXN</span>
          </div>
        </div>

        <button
          type="button"
          className={`product-card__add-btn${justAdded ? ' added' : ''}`}
          onClick={handleAdd}
          disabled={!product.av}
        >
          {!product.av ? (
            'Agotado'
          ) : justAdded ? (
            <>
              <Check size={15} /> Agregado
            </>
          ) : (
            <>
              <Plus size={15} /> Añadir
            </>
          )}
        </button>
      </div>
    </article>
  );
}
