import React, { useState, useRef } from 'react';
import './index.css';

import Header from './components/Header';
import TabNav from './components/TabNav';
import DropSection from './components/DropSection';
import CatalogSection from './components/CatalogSection';
import StorySection from './components/StorySection';
import FloatingSocial from './components/FloatingSocial';
import FloatingOrder from './components/FloatingOrder';
import OrderDrawer from './components/OrderDrawer';
import Footer from './components/Footer';

import { ChevronDown } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('drop');
  const [orderOpen, setOrderOpen] = useState(false);
  const catalogRef = useRef(null);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    scrollToCatalog();
  };

  return (
    <>
      {/* Header fijo */}
      <Header onOrderClick={() => setOrderOpen(true)} />

      {/* Hero Section */}
      <main id="main-content">
        <section className="hero" aria-label="Bienvenida a AX Studio Laboratory">
          <div className="hero__bg" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />

          <div className="hero__content">
            <p className="hero__eyebrow">AX Studio Laboratory</p>

            <h1 className="hero__title">
              DISEÑO<br />
              <span>EXPERI</span><br />
              MENTAL
            </h1>

            <p className="hero__subtitle">
              No es ropa. Es un laboratorio de identidad.<br />
              Cada pieza, un experimento. Cada drop, un evento.
            </p>

            <div className="hero__cta">
              <button
                className="btn-primary"
                onClick={scrollToCatalog}
                id="hero-explore-btn"
                aria-label="Explorar colecciones"
              >
                Explorar colecciones
              </button>
              <button
                className="btn-ghost"
                onClick={() => setOrderOpen(true)}
                id="hero-order-btn"
                aria-label="Realizar un pedido"
              >
                Realizar pedido
              </button>
            </div>
          </div>

          <div className="hero__scroll" aria-hidden="true">
            <span className="t-label" style={{ fontSize: '0.55rem' }}>scroll</span>
            <ChevronDown size={14} color="var(--white-mute)" />
          </div>
        </section>

        {/* Tabs de catálogo */}
        <div ref={catalogRef}>
          <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Paneles de catálogo */}
          {activeTab === 'drop' && <DropSection />}
          {activeTab === 'sudaderas' && <CatalogSection category="sudaderas" />}
          {activeTab === 'playeras'  && <CatalogSection category="playeras" />}
          {activeTab === 'oversize'  && <CatalogSection category="oversize" />}
        </div>

        {/* Historia de la marca */}
        <StorySection />
      </main>

      {/* Footer */}
      <Footer onOrderClick={() => setOrderOpen(true)} />

      {/* Floating social sidebar */}
      <FloatingSocial />

      {/* Floating order button */}
      <FloatingOrder onOrderClick={() => setOrderOpen(true)} />

      {/* Order Drawer */}
      <OrderDrawer isOpen={orderOpen} onClose={() => setOrderOpen(false)} />
    </>
  );
}
