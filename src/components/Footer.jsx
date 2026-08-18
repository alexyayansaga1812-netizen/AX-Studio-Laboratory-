import React from 'react';

// SVG Icons inline para redes sociales
const IconInstagram = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
  </svg>
);
const IconWhatsapp = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);
const IconTiktok = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.27 8.27 0 0 0 4.83 1.55V6.79a4.85 4.85 0 0 1-1.06-.1z"/>
  </svg>
);

const INSTAGRAM_URL = 'https://www.instagram.com/ax.lab_studio/?utm_source=ig_web_button_share_sheet';
const TIKTOK_URL = 'https://www.tiktok.com/@ax.studiolab?is_from_webapp=1&sender_device=pc';
const WHATSAPP_NUMBER = '525538527830';

export default function Footer({ onOrderClick }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__inner">
          <img
            src="/assets/logo-light.png"
            alt="AX Studio Laboratory"
            className="footer__logo"
          />

          <p className="footer__copy">
            © {year} AX Studio Laboratory. Todos los derechos reservados.
          </p>

          <nav className="footer__links" aria-label="Enlace de pie de página">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
              id="footer-instagram-link"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
              id="footer-tiktok-link"
              aria-label="TikTok"
            >
              TikTok
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
              id="footer-whatsapp-link"
              aria-label="WhatsApp"
            >
              WhatsApp
            </a>
            <button
              className="footer__link"
              onClick={onOrderClick}
              style={{ cursor: 'pointer' }}
              id="footer-order-btn"
              aria-label="Realizar pedido"
            >
              Pedidos
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
