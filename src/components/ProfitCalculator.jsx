import React, { useState } from 'react';
import { TrendingUp, ArrowRight, Award } from 'lucide-react';

const formatMXN = (n) => '$' + Math.round(n).toLocaleString('es-MX');

export default function ProfitCalculator({ onExplorePacks }) {
  const [investment, setInvestment] = useState(5000);

  const margin = 1.5; // 150% ganancia estimada (como en Air One)
  const profit = investment * margin;
  const totalReturn = investment + profit;
  const pct = ((investment - 1000) / (50000 - 1000)) * 100;

  let tier = 'Emprendedor';
  let tierTip = 'Ideal para empezar y validar productos en tu ciudad.';
  if (investment >= 30000) {
    tier = 'Distribuidor Pro';
    tierTip = 'Volumen alto para surtir clientes y escalar tu marca.';
  } else if (investment >= 15000) {
    tier = 'Mayorista';
    tierTip = 'Buen stock variado para vender en redes y entregas locales.';
  } else if (investment >= 7000) {
    tier = 'Revendedor Activo';
    tierTip = 'Combina tecnología, perfumes y gorras de alta rotación.';
  }

  return (
    <section className="calc-section" id="calculadora" aria-label="Calculadora de ganancias">
      <div className="container">
        <div className="calc-card">
          <div>
            <span className="calc-eyebrow">Calcula tu ganancia</span>
            <h2 className="calc-title">¿Cuánto ganas revendiendo?</h2>
            <p className="calc-desc">
              Mueve la barra para elegir cuánto quieres invertir y mira tu retorno estimado con un margen promedio del 150%.
            </p>

            <div className="calc-slider-label">
              <span>¿Cuánto quieres invertir?</span>
              <span className="calc-slider-value">{formatMXN(investment)}</span>
            </div>

            <input
              type="range"
              min={1000}
              max={50000}
              step={500}
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className="calc-range"
              aria-label="Monto de inversión en pesos mexicanos"
              style={{
                background: `linear-gradient(to right, #2b8fd3 0%, #4aa8e8 ${pct}%, #2a3a4e ${pct}%, #2a3a4e 100%)`,
              }}
            />
            <div className="calc-marks">
              <span>$1k</span>
              <span>$15k</span>
              <span>$30k</span>
              <span>$50k</span>
            </div>

            <div style={{ marginTop: 24 }}>
              <button type="button" className="btn-primary" onClick={onExplorePacks}>
                Explorar Packs de inicio <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="calc-results">
            <div className="calc-box">
              <span className="calc-box__label">Tu inversión</span>
              <span className="calc-box__value">{formatMXN(investment)}</span>
            </div>
            <div className="calc-box">
              <span className="calc-box__label">Ganancia estimada</span>
              <span className="calc-box__value calc-box__value--green">+{formatMXN(profit)}</span>
            </div>
            <div className="calc-box calc-box--full">
              <div>
                <span className="calc-box__label">Venta total estimada</span>
                <span className="calc-box__value" style={{ fontSize: '1.9rem' }}>
                  {formatMXN(totalReturn)} MXN
                </span>
              </div>
              <TrendingUp size={34} color="#4aa8e8" />
            </div>
            <div className="calc-box" style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <span className="calc-box__label" style={{ margin: 0 }}>Tu nivel</span>
                <span className="calc-tier">
                  <Award size={14} /> {tier}
                </span>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.78)', margin: 0 }}>{tierTip}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
