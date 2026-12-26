import React, { useState, useMemo, useEffect } from 'react';
import './index.css';

import catalogData from './data/catalog.json';

import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import MarqueeRibbons from './components/MarqueeRibbons';
import CategoriesGrid from './components/CategoriesGrid';
import FeaturedRow from './components/FeaturedRow';
import ProfitCalculator from './components/ProfitCalculator';
import StoreCatalog from './components/StoreCatalog';
import TabNav from './components/TabNav';
import DropSection from './components/DropSection';
import CatalogSection from './components/CatalogSection';
import StorySection from './components/StorySection';
import TrustBar from './components/TrustBar';
import FloatingSocial from './components/FloatingSocial';
import FloatingOrder from './components/FloatingOrder';
import OrderDrawer from './components/OrderDrawer';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';

const CART_STORAGE_KEY = 'ax-studio-cart-v1';

export default function App() {
  const { categories, products } = catalogData;

  const [activeTab, setActiveTab] = useState('drop');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('cart');

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const addToCart = (product, variant = null, qty = 1) => {
    const key = `${product.id}__${variant || 'default'}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          title: product.t,
          price: product.p,
          img: product.img,
          variant,
          qty,
        },
      ];
    });
  };

  const updateQty = (key, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty: newQty } : i)));
  };

  const removeItem = (key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setCart([]);

  const openCart = () => {
    setDrawerTab('cart');
    setDrawerOpen(true);
  };

  const openCustomApparelOrder = () => {
    setDrawerTab('apparel');
    setDrawerOpen(true);
  };

  const handleSelectCategoryAndScroll = (catId) => {
    setSelectedCategory(catId);
    setSearchQuery('');
    setTimeout(() => {
      document.getElementById('catalogo-completo')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleHeaderSearch = (q) => {
    setSearchQuery(q);
    setSelectedCategory('all');
    setTimeout(() => {
      document.getElementById('catalogo-completo')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const jumpToApparel = () => {
    document.getElementById('ax-apparel')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Curated rows matching AirOne's homepage rhythm
  const heroFeatured = useMemo(() => {
    const picks = [
      ...products.filter((p) => p.c.includes('tecnologia')).slice(0, 4),
      ...products.filter((p) => p.c.includes('perfumes')).slice(0, 4),
      ...products.filter((p) => p.c.includes('paquetes')).slice(0, 4),
    ];
    return picks;
  }, [products]);

  const techHighlights = useMemo(
    () => products.filter((p) => p.c.includes('tecnologia') && p.av).slice(0, 8),
    [products]
  );

  const packHighlights = useMemo(
    () => products.filter((p) => p.c.includes('paquetes') && p.av).slice(0, 8),
    [products]
  );

  const perfumeHighlights = useMemo(
    () => products.filter((p) => p.c.includes('perfumes') && p.av).slice(0, 8),
    [products]
  );

  return (
    <>
      {/* Header + Barra de anuncio (sin Rastrea tu pedido ni Grupo VIP) */}
      <Header
        cartCount={cartCount}
        onCartClick={openCart}
        onSearchSubmit={handleHeaderSearch}
        onSelectCategory={handleSelectCategoryAndScroll}
      />

      <main id="main-content">
        {/* Hero Carousel estilo AirOne */}
        <HeroBanner
          featuredProducts={heroFeatured}
          onExploreCatalog={handleSelectCategoryAndScroll}
          onOpenApparel={jumpToApparel}
          onOpenCustomOrder={openCustomApparelOrder}
          onQuickView={setQuickViewProduct}
        />

        {/* Doble Marquee promocional */}
        <MarqueeRibbons />

        {/* Cuadrícula visual de colecciones + promos */}
        <CategoriesGrid
          categories={categories}
          products={products}
          onSelectCategory={handleSelectCategoryAndScroll}
          onOpenApparel={jumpToApparel}
        />

        {/* Sección 1: ¡A Precio de Mayoreo! (Tecnología & Audio) */}
        <FeaturedRow
          id="destacados-tech"
          eyebrow="¡A Precio de Mayoreo!"
          title="Compra barato y revende al doble"
          subtitle="Audífonos, relojes, bocinas, cargadores y gadgets de mayor rotación."
          products={techHighlights}
          actionLabel="Ver toda la tecnología"
          onAction={() => handleSelectCategoryAndScroll('tecnologia')}
          onAddToCart={addToCart}
          onQuickView={setQuickViewProduct}
          variant="sec--soft"
        />

        {/* Sección 2: Paquetes & Packs */}
        <FeaturedRow
          id="destacados-packs"
          eyebrow="Lo más vendido"
          title="Paquetes listos para emprender"
          subtitle="Arma tu inventario en un clic y obtén el mejor margen por pieza."
          products={packHighlights}
          actionLabel="Ver todos los packs"
          onAction={() => handleSelectCategoryAndScroll('paquetes')}
          onAddToCart={addToCart}
          onQuickView={setQuickViewProduct}
        />

        {/* Sección 3: Perfumes */}
        <FeaturedRow
          id="destacados-perfumes"
          eyebrow="Alta demanda"
          title="Perfumería & Fragancias"
          subtitle="Más de 100 opciones para venta directa o reventa con excelente margen."
          products={perfumeHighlights}
          actionLabel="Ver los 110 perfumes"
          onAction={() => handleSelectCategoryAndScroll('perfumes')}
          onAddToCart={addToCart}
          onQuickView={setQuickViewProduct}
          variant="sec--blue"
        />

        {/* Calculadora interactiva de ganancias */}
        <ProfitCalculator onExplorePacks={() => handleSelectCategoryAndScroll('paquetes')} />

        {/* Catálogo completo interactivo (559 productos) */}
        <StoreCatalog
          categories={categories}
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddToCart={addToCart}
          onQuickView={setQuickViewProduct}
        />

        {/* LO NUESTRO: AX Studio Laboratory Ropa & DROP (preservado) */}
        <div id="ax-apparel" className="ax-apparel-section">
          <div className="container" style={{ paddingTop: 48, paddingBottom: 24 }}>
            <div className="sec__head" style={{ marginBottom: 0 }}>
              <div>
                <span className="sec__eyebrow">🧪 AX Studio Laboratory Original</span>
                <h2 className="sec__title">Nuestra Línea de Ropa &amp; DROP</h2>
                <p className="sec__subtitle">
                  Diseño urbano experimental: DROP próximo, sudaderas, playeras y oversize personalizadas.
                </p>
              </div>
              <button type="button" className="btn-blue" onClick={openCustomApparelOrder}>
                Hacer pedido de ropa
              </button>
            </div>
          </div>

          <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

          {activeTab === 'drop' && <DropSection />}
          {activeTab === 'sudaderas' && (
            <CatalogSection category="sudaderas" onOrderCustom={openCustomApparelOrder} />
          )}
          {activeTab === 'playeras' && (
            <CatalogSection category="playeras" onOrderCustom={openCustomApparelOrder} />
          )}
          {activeTab === 'oversize' && (
            <CatalogSection category="oversize" onOrderCustom={openCustomApparelOrder} />
          )}
        </div>

        {/* LO NUESTRO: Historia de AX Studio Laboratory (preservado) */}
        <StorySection />

        {/* Franja de beneficios y confianza */}
        <TrustBar />
      </main>

      {/* Footer limpio (sin Rastrea tu pedido ni Grupo VIP) */}
      <Footer
        onOpenCart={openCart}
        onOpenApparelOrder={openCustomApparelOrder}
        onSelectCategory={handleSelectCategoryAndScroll}
      />

      {/* Accesos rápidos flotantes */}
      <FloatingSocial />
      <FloatingOrder cartCount={cartCount} onOrderClick={openCart} />

      {/* Modal de vista rápida de producto */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
      />

      {/* Drawer de Carrito + Pedido personalizado AX Ropa */}
      <OrderDrawer
        isOpen={drawerOpen}
        initialTab={drawerTab}
        onClose={() => setDrawerOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />
    </>
  );
}
