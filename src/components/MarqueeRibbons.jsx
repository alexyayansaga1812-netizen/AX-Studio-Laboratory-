import React from 'react';

const ITEMS_TOP = [
  'CÓDIGO DE DESCUENTO -5%: 4UONE',
  'COMPRA BARATO Y REVENDE AL DOBLE',
  '4U-ONE® MULTIBRAND STORE — WEAR YOUR STYLE',
  'ENVÍO GRATIS EN COMPRAS +$2,099',
];

const ITEMS_BOTTOM = [
  'ENVÍOS A TODO MÉXICO',
  'TECNOLOGÍA · PERFUMES · GORRAS · SNEAKERS',
  'ROPA URBANA EXPERIMENTAL — DROP PRÓXIMAMENTE',
  'GARANTÍA HASTA 3 SEMANAS',
];

export default function MarqueeRibbons() {
  const topLoop = [...ITEMS_TOP, ...ITEMS_TOP];
  const botLoop = [...ITEMS_BOTTOM, ...ITEMS_BOTTOM];

  return (
    <div className="marquee-stack" aria-hidden="true">
      <div className="marquee-bar marquee-bar--dark">
        <div className="marquee-track">
          {topLoop.map((text, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot" />
              {text}
            </span>
          ))}
        </div>
      </div>
      <div className="marquee-bar marquee-bar--blue">
        <div className="marquee-track">
          {botLoop.map((text, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot" style={{ background: '#ffffff' }} />
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
