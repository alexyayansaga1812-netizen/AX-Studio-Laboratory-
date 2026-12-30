import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Minus, Plus, Trash2, ShoppingBag, Tag, Check } from 'lucide-react';
import { formatMoney } from './ProductCard';
import { WHATSAPP_NUMBER } from './Header';

const FREE_SHIPPING_THRESHOLD = 2099;
const CATEGORIES = ['DROP', 'Sudaderas', 'Playeras', 'Oversize'];

const PRODUCT_CONFIGS = {
  Sudaderas: {
    colors: ['JAS', 'BLA', 'KAK', 'MAR', 'NEG', 'REY', 'ROJ'],
    sizes: ['CH', 'M', 'G', 'EXG', '2EG'],
  },
  Oversize: {
    colors: ['BLA', 'NEG', 'JAS', 'MAR', 'HUE', 'CIE'],
    sizes: ['CH', 'M', 'G', 'XG', '2XG'],
  },
  Playeras: {
    colors: [
      'BLA', 'MAR', 'NEG', 'REY', 'ROJ', 'CAN', 'CHA', 'CHE', 'HEL', 'KAK', 'NAR',
      'OXF', 'PET', 'PEY', 'TUR', 'AQU', 'BAN', 'CEL', 'FLA', 'LIM', 'MEN', 'MIL',
      'MOR', 'NAN', 'RNE', 'ROS', 'SAL', 'TAB', 'VNE', 'JAS', 'VIN', 'HUE', 'PER',
      'BOT', 'MON', 'AMA',
    ],
    sizes: ['CH', 'M', 'G', 'XG', '3XG'],
  },
};

const COLOR_MAP = {
  BLA: { name: 'Blanco', hex: '#FFFFFF', border: true },
  NEG: { name: 'Negro', hex: '#111111' },
  JAS: { name: 'Gris Jaspe', hex: '#A3A3A3' },
  MAR: { name: 'Azul Marino', hex: '#0F172A' },
  REY: { name: 'Azul Rey', hex: '#1D4ED8' },
  ROJ: { name: 'Rojo', hex: '#DC2626' },
  KAK: { name: 'Kaki', hex: '#C2B280' },
  HUE: { name: 'Hueso', hex: '#EAE6DF', border: true },
  CIE: { name: 'Celeste Cielo', hex: '#A9D3F8' },
  CAN: { name: 'Amarillo Canario', hex: '#F2C94C' },
  CHA: { name: 'Carbón / Charcoal', hex: '#374151' },
  CHE: { name: 'Cherry', hex: '#7F1D1D' },
  HEL: { name: 'Heliconia / Fuchsia', hex: '#DB2777' },
  NAR: { name: 'Naranja', hex: '#F97316' },
  OXF: { name: 'Oxford Gray', hex: '#4B5563' },
  PET: { name: 'Petróleo', hex: '#155E75' },
  PEY: { name: 'Peyote / Sage', hex: '#319795' },
  TUR: { name: 'Turquesa', hex: '#06B6D4' },
  AQU: { name: 'Aqua', hex: '#99F6E4' },
  BAN: { name: 'Verde Bandera', hex: '#15803D' },
  CEL: { name: 'Celeste', hex: '#60A5FA' },
  FLA: { name: 'Fluorescente / Lime Neon', hex: '#CCFF00' },
  LIM: { name: 'Verde Limón', hex: '#84CC16' },
  MEN: { name: 'Verde Menta', hex: '#A7F3D0' },
  MIL: { name: 'Verde Militar', hex: '#4D5C35' },
  MOR: { name: 'Morado', hex: '#5B21B6' },
  NAN: { name: 'Naranja Mandarin', hex: '#FF7A00' },
  RNE: { name: 'Rosa Neón', hex: '#FF1493' },
  ROS: { name: 'Rosa Pastel', hex: '#FBCFE8' },
  SAL: { name: 'Salmón', hex: '#FDA4AF' },
  TAB: { name: 'Tabaco / Marrón', hex: '#543D2B' },
  VNE: { name: 'Verde Neón', hex: '#39FF14' },
  VIN: { name: 'Vino', hex: '#58111A' },
  PER: { name: 'Gris Perla', hex: '#E5E7EB', border: true },
  BOT: { name: 'Verde Botella', hex: '#064E3B' },
  MON: { name: 'Indio / Monterrey', hex: '#312E81' },
  AMA: { name: 'Amarillo', hex: '#FDE047' },
};

export default function OrderDrawer({
  isOpen,
  initialTab = 'cart',
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [drawerTab, setDrawerTab] = useState(initialTab);
  const [customerName, setCustomerName] = useState('');
  const [cartNotes, setCartNotes] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  // Original AX Studio Laboratory custom apparel form state
  const [form, setForm] = useState({
    name: '',
    category: '',
    dropPrendaType: '',
    product: '',
    size: '',
    color: '',
    qty: 1,
    notes: '',
  });

  useEffect(() => {
    if (isOpen) setDrawerTab(initialTab);
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const setField = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleCategoryChange = (cat) => {
    setForm((prev) => ({
      name: prev.name,
      category: cat,
      dropPrendaType: '',
      product: '',
      size: '',
      color: '',
      qty: 1,
      notes: '',
    }));
  };

  // Cart calculations
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = couponApplied ? subtotal * 0.05 : 0;
  const total = Math.max(0, subtotal - discount);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - total);
  const shippingPct = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === '4UONE' || code === 'AXLAB' || code === 'REVENTA') {
      setCouponApplied(true);
    } else {
      alert('Código no válido. Usa el código 4UONE para obtener -5% de descuento.');
    }
  };

  const handleSendCartWhatsApp = () => {
    if (cart.length === 0) return;
    if (!customerName.trim()) {
      alert('Por favor, ingresa tu nombre antes de enviar el pedido.');
      return;
    }

    const lines = [
      '🛒 *PEDIDO TIENDA — 4U-ONE MULTIBRAND STORE*',
      '─────────────────',
      `👤 Cliente: ${customerName.trim()}`,
      '',
      ...cart.map(
        (item, idx) =>
          `${idx + 1}. ${item.title}${item.variant ? ` (${item.variant})` : ''} × ${item.qty} = ${formatMoney(item.price * item.qty)}`
      ),
      '─────────────────',
      `Subtotal: ${formatMoney(subtotal)} MXN`,
      couponApplied ? `Descuento (-5% ${couponInput.trim().toUpperCase() || '4UONE'}): -${formatMoney(discount)} MXN` : null,
      `*Total estimado: ${formatMoney(total)} MXN*`,
      remainingForFreeShip === 0 ? '🚚 ¡Aplica para ENVÍO GRATIS!' : '🚚 Envío por cotizar / confirmar',
      cartNotes.trim() ? `📝 Notas: ${cartNotes.trim()}` : null,
      '─────────────────',
      '¡Hola! Quiero confirmar este pedido.',
    ].filter((l) => l !== null);

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendApparelWhatsApp = () => {
    if (!form.name.trim()) {
      alert('Por favor, ingresa tu nombre antes de enviar el pedido.');
      return;
    }
    if (!form.category) {
      alert('Por favor, selecciona una categoría.');
      return;
    }
    if (form.category === 'DROP' && !form.dropPrendaType) {
      alert('Por favor, selecciona el tipo de prenda para el DROP.');
      return;
    }

    const lines = [
      '✨ *PEDIDO ROPA — 4U-ONE MULTIBRAND STORE*',
      '─────────────────',
      `👤 Nombre: ${form.name || 'No especificado'}`,
      `📦 Categoría: ${form.category || 'No especificada'}`,
      form.category === 'DROP' ? `👕 Prenda del Drop: ${form.dropPrendaType || 'No especificada'}` : null,
      `👕 Modelo/Diseño: ${form.product || 'No especificado'}`,
      `📏 Talla: ${form.size || 'No especificada'}`,
      `🎨 Color: ${form.color || 'No especificado'}`,
      `🔢 Cantidad: ${form.qty}`,
      form.notes ? `📝 Notas: ${form.notes}` : null,
      '─────────────────',
      '¡Hola! Me gustaría hacer este pedido de ropa.',
    ].filter(Boolean);

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  };

  const effectiveType = form.category === 'DROP' ? form.dropPrendaType : form.category;
  const config = PRODUCT_CONFIGS[effectiveType] || null;
  const colors = config ? config.colors : [];
  const sizes = config ? config.sizes : [];

  return (
    <>
      <div
        className={`drawer-overlay${isOpen ? ' open' : ''}`}
        onClick={onClose}
        role="presentation"
        aria-hidden={!isOpen}
      />

      <aside
        className={`drawer${isOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito y formulario de pedido"
        aria-hidden={!isOpen}
        id="order-drawer"
      >
        {/* Header */}
        <div className="drawer-header">
          <div>
            <h2 className="drawer-title">
              {drawerTab === 'cart' ? `Mi Carrito (${totalItems})` : 'Pedido AX Ropa'}
            </h2>
            <p className="drawer-label">4U-ONE Multibrand Store — Envío por WhatsApp</p>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            id="drawer-close-btn"
            aria-label="Cerrar panel"
          >
            <X size={18} />
          </button>
        </div>

        {/* Selector de pestaña */}
        <div className="drawer-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={drawerTab === 'cart'}
            className={`drawer-tab${drawerTab === 'cart' ? ' active' : ''}`}
            onClick={() => setDrawerTab('cart')}
          >
            Carrito ({totalItems})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={drawerTab === 'apparel'}
            className={`drawer-tab${drawerTab === 'apparel' ? ' active' : ''}`}
            onClick={() => setDrawerTab('apparel')}
          >
            Pedido AX Ropa
          </button>
        </div>

        {/* Barra de envío gratis (en carrito) */}
        {drawerTab === 'cart' && (
          <div className="shipping-meter">
            {remainingForFreeShip === 0 ? (
              <span style={{ color: 'var(--green)' }}>
                🎉 ¡Felicidades! Tu pedido califica para <strong>ENVÍO GRATIS</strong>
              </span>
            ) : (
              <span>
                Te faltan <strong>{formatMoney(remainingForFreeShip)}</strong> para envío gratis (+$2,099)
              </span>
            )}
            <div className="shipping-meter__bar">
              <div className="shipping-meter__fill" style={{ width: `${shippingPct}%` }} />
            </div>
          </div>
        )}

        {/* Body */}
        {drawerTab === 'cart' ? (
          <>
            <div className="drawer-body">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <ShoppingBag size={42} color="var(--blue)" />
                  <p style={{ fontWeight: 700, color: 'var(--ink)' }}>Tu carrito está vacío</p>
                  <p style={{ fontSize: '0.86rem' }}>
                    Agrega productos del catálogo o cambia a la pestaña <strong>Pedido AX Ropa</strong> para pedir sudaderas, playeras u oversize.
                  </p>
                  <button type="button" className="btn-blue" onClick={onClose}>
                    Explorar productos
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {cart.map((item) => (
                      <div key={item.key} className="cart-item">
                        <img src={item.img} alt={item.title} className="cart-item__img" />
                        <div className="cart-item__info">
                          <span className="cart-item__title">{item.title}</span>
                          {item.variant && <span className="cart-item__var">Opción: {item.variant}</span>}
                          <div className="cart-item__bottom">
                            <span className="cart-item__price">{formatMoney(item.price * item.qty)}</span>
                            <div className="cart-qty">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, item.qty - 1)}
                                aria-label="Reducir cantidad"
                              >
                                <Minus size={12} />
                              </button>
                              <span>{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, item.qty + 1)}
                                aria-label="Aumentar cantidad"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="cart-item__del"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Eliminar ${item.title}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Cupón */}
                  <div className="drawer-field">
                    <label className="field-label" htmlFor="cart-coupon">Código de descuento (-5%)</label>
                    <div className="cart-coupon">
                      <input
                        id="cart-coupon"
                        type="text"
                        className="field-input"
                        placeholder="4UONE"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        disabled={couponApplied}
                      />
                      <button
                        type="button"
                        className="btn-blue"
                        style={{ padding: '0 16px', flexShrink: 0 }}
                        onClick={handleApplyCoupon}
                        disabled={couponApplied}
                      >
                        {couponApplied ? <Check size={16} /> : <Tag size={16} />}
                        {couponApplied ? 'Aplicado' : 'Aplicar'}
                      </button>
                    </div>
                  </div>

                  {/* Resumen */}
                  <div className="cart-totals">
                    <div className="cart-totals__row">
                      <span>Subtotal</span>
                      <span>{formatMoney(subtotal)}</span>
                    </div>
                    {couponApplied && (
                      <div className="cart-totals__row cart-totals__row--discount">
                        <span>Descuento (-5%)</span>
                        <span>-{formatMoney(discount)}</span>
                      </div>
                    )}
                    <div className="cart-totals__row cart-totals__row--total">
                      <span>Total estimado</span>
                      <span>{formatMoney(total)} MXN</span>
                    </div>
                  </div>

                  {/* Datos cliente */}
                  <div className="drawer-field">
                    <label className="field-label" htmlFor="cart-customer-name">Tu nombre *</label>
                    <input
                      id="cart-customer-name"
                      type="text"
                      className="field-input"
                      placeholder="Nombre completo..."
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>

                  <div className="drawer-field">
                    <label className="field-label" htmlFor="cart-notes">Notas o ciudad de envío</label>
                    <textarea
                      id="cart-notes"
                      className="field-textarea"
                      placeholder="Ciudad, código postal o dudas..."
                      value={cartNotes}
                      onChange={(e) => setCartNotes(e.target.value)}
                    />
                  </div>

                  <button
                    type="button"
                    style={{ fontSize: '0.78rem', color: 'var(--red)', fontWeight: 700, alignSelf: 'flex-start' }}
                    onClick={onClearCart}
                  >
                    Vaciar carrito
                  </button>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="drawer-footer">
                <button
                  type="button"
                  className="btn-whatsapp"
                  onClick={handleSendCartWhatsApp}
                  id="send-cart-whatsapp-btn"
                >
                  <MessageCircle size={18} />
                  Enviar pedido ({formatMoney(total)}) por WhatsApp
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Pestaña original: Pedido personalizado de ropa AX Studio Laboratory */}
            <div className="drawer-body">
              <div className="drawer-field">
                <label className="field-label" htmlFor="order-name">Nombre *</label>
                <input
                  id="order-name"
                  type="text"
                  className="field-input"
                  placeholder="Tu nombre..."
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  required
                />
              </div>

              <div className="drawer-field">
                <label className="field-label" htmlFor="order-category">Categoría *</label>
                <select
                  id="order-category"
                  className="field-select"
                  value={form.category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                >
                  <option value="">Selecciona una categoría...</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {form.category === 'DROP' && (
                <div className="drawer-field">
                  <label className="field-label" htmlFor="order-drop-prenda">Prenda del Drop *</label>
                  <select
                    id="order-drop-prenda"
                    className="field-select"
                    value={form.dropPrendaType}
                    onChange={(e) => setForm((prev) => ({ ...prev, dropPrendaType: e.target.value, size: '', color: '' }))}
                  >
                    <option value="">Selecciona tipo de prenda...</option>
                    <option value="Sudaderas">Sudaderas</option>
                    <option value="Playeras">Playeras</option>
                    <option value="Oversize">Oversize</option>
                  </select>
                </div>
              )}

              <div className="drawer-field">
                <label className="field-label" htmlFor="order-product">Prenda / Modelo</label>
                <input
                  id="order-product"
                  type="text"
                  className="field-input"
                  placeholder="Nombre o diseño de la prenda..."
                  value={form.product}
                  onChange={(e) => setField('product', e.target.value)}
                />
              </div>

              <div className="drawer-field">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <label className="field-label">Color</label>
                  {form.color && (
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--blue)' }}>
                      {COLOR_MAP[form.color]?.name || form.color} ({form.color})
                    </span>
                  )}
                </div>

                {!effectiveType ? (
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    Selecciona categoría primero...
                  </p>
                ) : (
                  <div className="color-grid" role="group" aria-label="Selecciona un color">
                    {colors.map((c) => {
                      const info = COLOR_MAP[c] || { name: c, hex: '#cccccc' };
                      const isSelected = form.color === c;
                      return (
                        <button
                          key={c}
                          type="button"
                          className={`color-dot-btn${isSelected ? ' selected' : ''}`}
                          onClick={() => setField('color', c)}
                          aria-pressed={isSelected}
                          title={`${info.name} (${c})`}
                        >
                          <span
                            className="color-dot-swatch"
                            style={{ backgroundColor: info.hex }}
                          />
                          <span className="color-dot-label">{c}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="drawer-field">
                <span className="field-label" id="order-size-label">Talla</span>
                {!effectiveType ? (
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    Selecciona categoría primero...
                  </p>
                ) : (
                  <div className="size-grid" role="group" aria-labelledby="order-size-label">
                    {sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={`size-btn${form.size === s ? ' selected' : ''}`}
                        onClick={() => setField('size', s)}
                        aria-pressed={form.size === s}
                        id={`size-btn-${s.toLowerCase()}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="drawer-field">
                <span className="field-label">Cantidad</span>
                <div className="qty-control">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setForm((p) => ({ ...p, qty: Math.max(1, p.qty - 1) }))}
                    aria-label="Disminuir cantidad"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="qty-value">{form.qty}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setForm((p) => ({ ...p, qty: p.qty + 1 }))}
                    aria-label="Aumentar cantidad"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="drawer-field">
                <label className="field-label" htmlFor="order-notes">Notas adicionales</label>
                <textarea
                  id="order-notes"
                  className="field-textarea"
                  placeholder="Especificaciones, dirección de envío, etc..."
                  value={form.notes}
                  onChange={(e) => setField('notes', e.target.value)}
                />
              </div>
            </div>

            <div className="drawer-footer">
              <button
                type="button"
                className="btn-whatsapp"
                onClick={handleSendApparelWhatsApp}
                id="send-order-whatsapp-btn"
              >
                <MessageCircle size={18} />
                Enviar pedido de ropa por WhatsApp
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
