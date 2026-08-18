import React from 'react';

const TABS = [
  { id: 'drop',      label: 'DROP',      badge: 'PRÓXIMO', dot: true },
  { id: 'sudaderas', label: 'Sudaderas', badge: null },
  { id: 'playeras',  label: 'Playeras',  badge: null },
  { id: 'oversize',  label: 'Oversize',  badge: null },
];

export default function TabNav({ activeTab, onTabChange }) {
  return (
    <section className="tabs-section" id="catalogo" aria-label="Catálogo de colecciones">
      <div className="container">
        <nav className="tabs-nav" role="tablist" aria-label="Categorías de ropa">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              <span className="tab-dot" aria-hidden="true" />
              {tab.label}
              {tab.badge && (
                <span className="tab-badge" aria-label={`Estado: ${tab.badge}`}>
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
