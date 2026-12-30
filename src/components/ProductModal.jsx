import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, MessageCircle, Minus, Plus, Check } from 'lucide-react';
import { formatMoney } from './ProductCard';
import { WHATSAPP_NUMBER } from './Header';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedVar, setSelectedVar] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImg(0);
      setSelectedVar(product.v && product.v.length > 0 ? product.v[0] : null);
      setQty(1);
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const images = product.imgs && product.imgs.length > 0 ? product.imgs : [product.img];
  const savings = product.cp > product.p ? product.cp - product.p : 0;

  const handleAdd = () => {
    if (!product.av) return;
    onAddToCart(product, selectedVar, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const handleDirectWhatsApp = () => {
    const lines = [
      '🛍️ *PEDIDO — 4U-ONE MULTIBRAND STORE*',
      '─────────────────',
      `📦 Producto: ${product.t}`,
      selectedVar ? `🔹 Variante: ${selectedVar}` : null,
      `🔢 Cantidad: ${qty}`,
      `💵 Precio c/u: ${formatMoney(product.p)} MXN`,
      `💰 Total estimado: ${formatMoney(product.p * qty)} MXN`,
      '─────────────────',
      '¡Hola! Quiero pedir este artículo.',
    ].filter(Boolean);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.t}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar vista rápida"
        >
          <X size={18} />
        </button>

        {/* Galería */}
        <div className="modal-gallery">
          <img
            src={images[selectedImg] || product.img}
            alt={product.t}
            className="modal-main-img"
          />
          {images.length > 1 && (
            <div className="modal-thumbs">
              {images.map((im, idx) => (
                <img
                  key={idx}
                  src={im}
                  alt={`${product.t} vista ${idx + 1}`}
                  className={`modal-thumb${selectedImg === idx ? ' active' : ''}`}
                  onClick={() => setSelectedImg(idx)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="modal-info">
          <span className="modal-brand">{product.br}</span>
          <h2 className="modal-title">{product.t}</h2>

          <div className="modal-price-box">
            <div className="modal-price-row">
              <span className="modal-price">{formatMoney(product.p)}</span>
              {product.cp > product.p && (
                <span className="modal-compare">{formatMoney(product.cp)}</span>
              )}
              {product.d > 0 && <span className="badge-discount">-{product.d}%</span>}
            </div>
            {savings > 0 && (
              <span className="modal-save">Ahorras {formatMoney(savings)} MXN por pieza</span>
            )}
          </div>

          {product.desc && (
            <p className="modal-desc">{product.desc}</p>
          )}

          {product.v && product.v.length > 0 && (
            <div className="drawer-field">
              <span className="field-label">
                Selecciona opción: <strong style={{ color: 'var(--ink)' }}>{selectedVar}</strong>
              </span>
              <div className="modal-variant-grid">
                {product.v.map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    className={`variant-btn${selectedVar === variant ? ' selected' : ''}`}
                    onClick={() => setSelectedVar(variant)}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="drawer-field">
            <span className="field-label">Cantidad</span>
            <div className="qty-control">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Disminuir cantidad"
              >
                <Minus size={14} />
              </button>
              <span className="qty-value">{qty}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Aumentar cantidad"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-blue"
              style={{ width: '100%' }}
              onClick={handleAdd}
              disabled={!product.av}
            >
              {!product.av ? (
                'Agotado'
              ) : added ? (
                <>
                  <Check size={17} /> ¡Agregado al carrito!
                </>
              ) : (
                <>
                  <ShoppingBag size={17} /> Añadir al pedido ({formatMoney(product.p * qty)})
                </>
              )}
            </button>

            <button
              type="button"
              className="btn-whatsapp"
              onClick={handleDirectWhatsApp}
              disabled={!product.av}
            >
              <MessageCircle size={17} />
              Pedir directo por WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
