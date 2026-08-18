import React from 'react';

export default function StorySection() {
  return (
    <section
      id="historia"
      className="story-section"
      aria-label="Historia de la marca AX Studio Laboratory"
    >
      <div className="container">
        <div className="story-grid">
          {/* Left: Text */}
          <div className="story-left">
            <p className="story-eyebrow">Origen // Historia</p>
            <h2 className="story-title">
              Cada prenda,<br />
              <span style={{ color: 'var(--white-mute)' }}>un experimento.</span>
            </h2>

            <div className="story-content-flow">
              <div className="story-paragraph highlight-entry">
                <span className="story-para-number">01</span>
                <p>
                  Me gusta mostrar quién soy en público. Siempre ha sido así.
                </p>
              </div>

              <div className="story-paragraph">
                <span className="story-para-number">02</span>
                <p>
                  Una de mis formas favoritas de hacerlo es la <strong className="highlight-text">música</strong> — es parte de mi alma, de lo que soy. Pero la música tiene un problema: no se puede poner en todos los lugares públicos. No siempre puedes traerla contigo en voz alta.
                </p>
              </div>

              <div className="story-divider-pulse" aria-hidden="true">
                <span className="pulse-line" />
                <span className="pulse-badge">PROPÓSITO // AX LAB</span>
                <span className="pulse-line" />
              </div>

              <div className="story-paragraph highlight-brand">
                <span className="story-para-number">03</span>
                <p className="story-statement">
                  Por esa razón nacimos.
                </p>
              </div>

              <div className="story-paragraph">
                <span className="story-para-number">04</span>
                <p>
                  Si no podemos llevar el sonido, llevamos lo que representa. Queremos que nuestras prendas sean una extensión de tu personalidad — que griten tu carácter, que muestren quién eres, aunque no digas una sola palabra.
                </p>
              </div>

              <div className="story-paragraph">
                <span className="story-para-number">05</span>
                <p>
                  Empezamos desde cero, aprendiendo en el camino. Sin fórmula, sin fábrica detrás — cada pieza pasa por mis manos. Ya tuve otros negocios antes, pero ninguno fue completamente mío hasta este.
                </p>
              </div>

              <div className="story-terminal-box">
                <div className="terminal-header" aria-hidden="true">
                  <div className="terminal-dots">
                    <span className="terminal-dot red" />
                    <span className="terminal-dot yellow" />
                    <span className="terminal-dot green" />
                  </div>
                  <span className="terminal-title">DECLARACIÓN_DE_PRINCIPIOS.EXE</span>
                </div>
                <div className="terminal-body">
                  <p className="terminal-text-highlight">
                    "AX Studio Lab no es ropa. Es tu volumen, cuando no puedes subirlo."
                  </p>
                  
                  {/* Visualizador de espectro interactivo */}
                  <div className="sound-visualizer-mini" aria-hidden="true" title="Espectro de frecuencia AX Studio Lab">
                    <span className="bar bar-1"></span>
                    <span className="bar bar-2"></span>
                    <span className="bar bar-3"></span>
                    <span className="bar bar-4"></span>
                    <span className="bar bar-5"></span>
                    <span className="bar bar-6"></span>
                    <span className="bar bar-7"></span>
                    <span className="bar bar-8"></span>
                    <span className="bar bar-9"></span>
                    <span className="bar bar-10"></span>
                    <span className="bar bar-11"></span>
                    <span className="bar bar-12"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Logo + Stats */}
          <div className="story-logo-container">
            <div className="story-logo-frame" aria-hidden="true">
              <img
                src="/assets/logo-dark.png"
                alt="AX Studio Laboratory logotipo"
                className="story-logo"
              />
            </div>

            <div className="story-stats" role="list" aria-label="Cifras del estudio">
              <div className="stat-card" role="listitem">
                <span className="stat-value">AX</span>
                <span className="stat-label">Studio Lab</span>
              </div>
              <div className="stat-card" role="listitem">
                <span className="stat-value">01</span>
                <span className="stat-label">Primer Drop</span>
              </div>
              <div className="stat-card" role="listitem">
                <span className="stat-value">∞</span>
                <span className="stat-label">Posibilidades</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
