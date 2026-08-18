import React, { useState } from 'react';
import { X, MessageCircle, Minus, Plus } from 'lucide-react';

const WHATSAPP_NUMBER = '525538527830';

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
      'BOT', 'MON', 'AMA'
    ],
    sizes: ['CH', 'M', 'G', 'XG', '3XG'],
  }
};

const COLOR_MAP = {
  // Sudaderas & General
  BLA: { name: 'Blanco', hex: '#FFFFFF', border: true },
  NEG: { name: 'Negro', hex: '#111111' },
  JAS: { name: 'Gris Jaspe', hex: '#A3A3A3' },
  MAR: { name: 'Azul Marino', hex: '#0F172A' },
  REY: { name: 'Azul Rey', hex: '#1D4ED8' },
  ROJ: { name: 'Rojo', hex: '#DC2626' },
  KAK: { name: 'Kaki', hex: '#C2B280' },
  
  // Oversize & General
  HUE: { name: 'Hueso', hex: '#EAE6DF', border: true },
  CIE: { name: 'Celeste Cielo', hex: '#A9D3F8' },

  // Playeras Specific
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
  AMA: { name: 'Amarillo', hex: '#FDE047' }
};

export default function OrderDrawer({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '',
    category: '',
    dropPrendaType: '', // Para cuando la categoría es 'DROP'
    product: '',
    size: '',
    color: '',
    qty: 1,
    notes: '',
  });

  const setField = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleCategoryChange = (cat) => {
    setForm({
      name: form.name, // Preservar el nombre
      category: cat,
      dropPrendaType: '',
      product: '',
      size: '',
      color: '',
      qty: 1,
      notes: '',
    });
  };

  const handleQty = (delta) => {
    setForm((prev) => ({ ...prev, qty: Math.max(1, prev.qty + delta) }));
  };

  const buildMessage = () => {
    const lines = [
      '🧪 *PEDIDO — AX STUDIO LABORATORY*',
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
      '¡Hola! Me gustaría hacer este pedido.',
    ].filter(Boolean);

    return encodeURIComponent(lines.join('\n'));
  };

  const handleSend = () => {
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
    const msg = buildMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  // Determinar la categoría efectiva para tallas y colores
  const effectiveType = form.category === 'DROP' ? form.dropPrendaType : form.category;
  const config = PRODUCT_CONFIGS[effectiveType] || null;
  const colors = config ? config.colors : [];
  const sizes = config ? config.sizes : [];

  return (
    <>
      {/* Overlay */}
      <div
        className={`drawer-overlay${isOpen ? ' open' : ''}`}
        onClick={onClose}
        role="presentation"
        aria-hidden={!isOpen}
      />

      {/* Drawer */}
      <aside
        className={`drawer${isOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Formulario de pedido"
        aria-hidden={!isOpen}
        id="order-drawer"
      >
        {/* Header */}
        <div className="drawer-header">
          <div>
            <h2 className="drawer-title">Realizar pedido</h2>
            <p className="drawer-label">AX Studio Laboratory — Lab Order</p>
          </div>
          <button
            className="drawer-close"
            onClick={onClose}
            id="drawer-close-btn"
            aria-label="Cerrar panel de pedido"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="drawer-body">
          {/* Nombre */}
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

          {/* Categoría */}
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

          {/* Sub-categoría si es DROP */}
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

          {/* Prenda / Modelo */}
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

          {/* Color */}
          <div className="drawer-field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <label className="field-label" htmlFor="order-color">Color</label>
              {form.color && (
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--white-dim)' }}>
                  {COLOR_MAP[form.color]?.name || form.color} ({form.color})
                </span>
              )}
            </div>

            {!effectiveType ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--white-mute)', fontFamily: 'var(--font-mono)' }}>
                Selecciona categoría primero...
              </p>
            ) : (
              <div className="color-grid" role="group" aria-label="Selecciona un color">
                {colors.map((c) => {
                  const colorInfo = COLOR_MAP[c] || { name: c, hex: '#cccccc' };
                  const isSelected = form.color === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      className={`color-dot-btn${isSelected ? ' selected' : ''}`}
                      onClick={() => setField('color', c)}
                      aria-pressed={isSelected}
                      title={`${colorInfo.name} (${c})`}
                    >
                      <span
                        className="color-dot-swatch"
                        style={{
                          backgroundColor: colorInfo.hex,
                          border: colorInfo.border ? '1px solid rgba(255, 255, 255, 0.25)' : 'none'
                        }}
                      />
                      <span className="color-dot-label">{c}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Talla */}
          <div className="drawer-field">
            <span className="field-label" id="order-size-label">Talla</span>
            {!effectiveType ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--white-mute)', fontFamily: 'var(--font-mono)' }}>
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

          {/* Cantidad */}
          <div className="drawer-field">
            <span className="field-label">Cantidad</span>
            <div className="qty-control" role="group" aria-label="Control de cantidad">
              <button
                type="button"
                className="qty-btn"
                onClick={() => handleQty(-1)}
                aria-label="Disminuir cantidad"
                id="qty-decrease-btn"
              >
                <Minus size={14} />
              </button>
              <span className="qty-value" aria-live="polite" aria-label={`Cantidad: ${form.qty}`}>
                {form.qty}
              </span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => handleQty(1)}
                aria-label="Aumentar cantidad"
                id="qty-increase-btn"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Notas */}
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

        {/* Footer */}
        <div className="drawer-footer">
          <button
            type="button"
            className="btn-whatsapp"
            onClick={handleSend}
            id="send-order-whatsapp-btn"
            aria-label="Enviar pedido por WhatsApp"
          >
            <MessageCircle size={16} />
            Enviar pedido por WhatsApp
          </button>
        </div>
      </aside>
    </>
  );
}
