import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function FloatingOrder({ cartCount, onOrderClick }) {
  return (
    <button
      type="button"
      onClick={onOrderClick}
      className="floating-order-btn"
      id="floating-order-whatsapp-btn"
      aria-label="Abrir carrito o realizar pedido"
    >
      <ShoppingBag size={18} />
      <span>{cartCount > 0 ? 'Ver mi pedido' : 'Realiza tu pedido'}</span>
      {cartCount > 0 && <span className="floating-order-badge">{cartCount}</span>}
    </button>
  );
}
