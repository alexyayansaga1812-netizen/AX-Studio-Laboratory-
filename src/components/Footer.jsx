import React from 'react';
import { INSTAGRAM_URL, TIKTOK_URL, WHATSAPP_NUMBER } from './Header';

export default function Footer({ onOpenCart, onOpenApparelOrder, onSelectCategory }) {
  const year = new Date().getFullYear();

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          <div>
            <img
              src="/assets/logo-4u-one.png"
              alt="4U-ONE® Multibrand Store"
              className="footer__logo"
            />
            <p className="footer__desc">
              4U-ONE® Multibrand Store — Wear Your Style. Catálogo de mayoreo y menudeo en México con diseño urbano, tecnología, perfumes, gorras y sneakers.
            </p>
            <div className="footer__payments" aria-label="Métodos de pago">
              <span className="pay-pill">Visa</span>
              <span className="pay-pill">Mastercard</span>
              <span className="pay-pill">SPEI</span>
              <span className="pay-pill">OXXO</span>
              <span className="pay-pill">Mercado Pago</span>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Tienda</h4>
            <ul className="footer__list">
              <li><button type="button" className="footer__link" onClick={() => jump('inicio')}>Inicio</button></li>
              <li><button type="button" className="footer__link" onClick={() => onSelectCategory('tecnologia')}>Tecnología &amp; Audio</button></li>
              <li><button type="button" className="footer__link" onClick={() => onSelectCategory('perfumes')}>Perfumes</button></li>
              <li><button type="button" className="footer__link" onClick={() => onSelectCategory('gorras')}>Gorras</button></li>
              <li><button type="button" className="footer__link" onClick={() => onSelectCategory('sneakers')}>Sneakers</button></li>
              <li><button type="button" className="footer__link" onClick={() => onSelectCategory('paquetes')}>Paquetes / Packs</button></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">4U-ONE®</h4>
            <ul className="footer__list">
              <li><button type="button" className="footer__link" onClick={() => jump('ax-apparel')}>4U-ONE Ropa &amp; DROP</button></li>
              <li><button type="button" className="footer__link" onClick={() => jump('historia')}>Nuestra Historia</button></li>
              <li><button type="button" className="footer__link" onClick={() => jump('calculadora')}>Calculadora de ganancias</button></li>
              <li><button type="button" className="footer__link" onClick={onOpenApparelOrder}>Pedido personalizado</button></li>
              <li><button type="button" className="footer__link" onClick={onOpenCart}>Mi carrito</button></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Redes &amp; Contacto</h4>
            <ul className="footer__list">
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="footer__link" id="footer-instagram-link">
                  Instagram
                </a>
              </li>
              <li>
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="footer__link" id="footer-tiktok-link">
                  TikTok
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="footer__link" id="footer-whatsapp-link">
                  WhatsApp Directo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} 4U-ONE® Multibrand Store. Todos los derechos reservados.</p>
          <p>Envíos a todo México · Pedidos directos por WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}
