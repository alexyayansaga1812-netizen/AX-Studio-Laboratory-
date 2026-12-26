import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Truck } from 'lucide-react';

const IconInstagram = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const IconWhatsapp = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const IconTiktok = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.27 8.27 0 0 0 4.83 1.55V6.79a4.85 4.85 0 0 1-1.06-.1z" />
  </svg>
);

export const WHATSAPP_NUMBER = '525538527830';
export const INSTAGRAM_URL = 'https://www.instagram.com/ax.lab_studio/?utm_source=ig_web_button_share_sheet';
export const TIKTOK_URL = 'https://www.tiktok.com/@ax.studiolab?is_from_webapp=1&sender_device=pc';

export default function Header({ cartCount, onCartClick, onSearchSubmit, onSelectCategory }) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    onSearchSubmit(query);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const jumpTo = (id, category) => {
    setMobileOpen(false);
    if (category && onSelectCategory) {
      onSelectCategory(category);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Barra superior de anuncios */}
      <div className="announcement-bar" role="region" aria-label="Anuncio promocional">
        <span className="announcement-bar__inner">
          <Truck size={15} />
          <em><strong>¡Envíos gratis en compras +$2,099!</strong> — Código -5%: AXLAB</em>
        </span>
      </div>

      {/* Header principal */}
      <header className={`site-header${scrolled ? ' scrolled' : ''}`} role="banner">
        <div className="container header__inner">
          {/* Logo + Nombre AX Studio Laboratory */}
          <a href="#inicio" className="header__brand" aria-label="AX Studio Laboratory — Inicio">
            <img
              src="/assets/logo-dark.png"
              alt="AX Studio Laboratory"
              className="header__logo"
              id="header-logo"
            />
            <span className="header__brand-text">
              <span className="header__brand-name">AX Studio Laboratory</span>
              <span className="header__brand-sub">Mayoreo &amp; Ropa Urbana</span>
            </span>
          </a>

          {/* Navegación principal (sin Rastrea tu pedido ni Grupo VIP) */}
          <nav className="header__nav" aria-label="Navegación principal">
            <button type="button" className="header__nav-link" onClick={() => jumpTo('inicio')}>
              Inicio
            </button>
            <button type="button" className="header__nav-link" onClick={() => jumpTo('categorias')}>
              Categorías
            </button>
            <button type="button" className="header__nav-link" onClick={() => jumpTo('catalogo-completo')}>
              Catálogo
            </button>
            <button type="button" className="header__nav-link" onClick={() => jumpTo(null, 'paquetes')}>
              Paquetes
            </button>
            <button type="button" className="header__nav-link highlight" onClick={() => jumpTo('ax-apparel')}>
              AX Ropa &amp; Drop
            </button>
            <button type="button" className="header__nav-link" onClick={() => jumpTo('historia')}>
              Historia
            </button>
          </nav>

          {/* Acciones */}
          <div className="header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Buscar productos"
              id="header-search-toggle"
            >
              {searchOpen ? <X size={19} /> : <Search size={19} />}
            </button>

            <div className="header__social" aria-label="Redes sociales">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="Instagram"
                id="header-instagram-link"
              >
                <IconInstagram size={16} />
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="TikTok"
                id="header-tiktok-link"
              >
                <IconTiktok size={16} />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="WhatsApp"
                id="header-whatsapp-link"
              >
                <IconWhatsapp size={16} />
              </a>
            </div>

            <button
              type="button"
              className="btn-cart"
              onClick={onCartClick}
              id="header-order-btn"
              aria-label="Abrir carrito y pedido"
            >
              <ShoppingBag size={16} />
              <span className="btn-cart__label">Pedido</span>
              {cartCount > 0 && <span className="btn-cart__badge">{cartCount}</span>}
            </button>

            <button
              type="button"
              className="header__menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menú móvil"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Buscador desplegable */}
        {searchOpen && (
          <div className="header-search">
            <div className="container">
              <form className="header-search__form" onSubmit={submitSearch}>
                <Search size={18} color="var(--blue)" />
                <input
                  type="search"
                  className="header-search__input"
                  placeholder="Buscar AirPods, perfumes, gorras, sneakers, packs..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn-blue" style={{ padding: '7px 16px', fontSize: '0.8rem' }}>
                  Buscar
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Menú móvil */}
        {mobileOpen && (
          <nav className="mobile-nav" aria-label="Menú móvil">
            <button type="button" className="mobile-nav__link" onClick={() => jumpTo('inicio')}>Inicio</button>
            <button type="button" className="mobile-nav__link" onClick={() => jumpTo('categorias')}>Categorías</button>
            <button type="button" className="mobile-nav__link" onClick={() => jumpTo('catalogo-completo')}>Catálogo completo</button>
            <button type="button" className="mobile-nav__link" onClick={() => jumpTo(null, 'paquetes')}>Paquetes &amp; Packs</button>
            <button type="button" className="mobile-nav__link" onClick={() => jumpTo('calculadora')}>Calculadora de ganancias</button>
            <button type="button" className="mobile-nav__link" onClick={() => jumpTo('ax-apparel')}>AX Ropa &amp; Drop</button>
            <button type="button" className="mobile-nav__link" onClick={() => jumpTo('historia')}>Nuestra Historia</button>
            <div className="mobile-nav__socials">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Instagram">
                <IconInstagram size={18} />
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="TikTok">
                <IconTiktok size={18} />
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="WhatsApp">
                <IconWhatsapp size={18} />
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
