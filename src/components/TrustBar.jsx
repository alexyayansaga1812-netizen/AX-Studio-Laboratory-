import React from 'react';
import { Truck, ShieldCheck, TrendingUp, MessageCircle } from 'lucide-react';

const BENEFITS = [
  {
    icon: Truck,
    title: 'ENVÍOS GRATIS',
    text: '¡En compras arriba de $2,099 MXN a todo México!',
  },
  {
    icon: ShieldCheck,
    title: 'GARANTÍA',
    text: 'Ofrecemos garantía de hasta 3 semanas en productos.',
  },
  {
    icon: TrendingUp,
    title: 'INVERSIÓN',
    text: 'Precios competitivos para retorno rápido de tu inversión.',
  },
  {
    icon: MessageCircle,
    title: 'ATENCIÓN DIRECTA',
    text: 'Resolvemos dudas y armamos tu pedido por WhatsApp.',
  },
];

export default function TrustBar() {
  return (
    <section className="trust-section" aria-label="Beneficios 4U-ONE Multibrand Store">
      <div className="container">
        <div className="trust-grid">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="trust-item">
                <div className="trust-icon">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="trust-title">{item.title}</h3>
                  <p className="trust-text">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
