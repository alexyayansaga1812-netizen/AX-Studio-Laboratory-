import React, { useState } from 'react';
import { Bell } from 'lucide-react';

export default function DropSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section
      id="panel-drop"
      role="tabpanel"
      aria-labelledby="tab-drop"
      className="drop-section"
    >
      {/* Background rings */}
      <div className="drop-bg" aria-hidden="true" />
      <div className="drop-circle" aria-hidden="true" />
      <div className="drop-circle" aria-hidden="true" />
      <div className="drop-circle" aria-hidden="true" />

      {/* Tag de estado */}
      <div className="drop-tag" aria-live="polite">
        <span className="led" aria-hidden="true" />
        Laboratorio activo — Experimento en progreso
      </div>

      {/* Título */}
      <h2 className="drop-title" aria-label="Drop — 4U-ONE Multibrand Store">
        <span className="drop-word-ax">AX</span>
        DROP
      </h2>

      {/* Subtítulo */}
      <p className="drop-subtitle">
        Studio Laboratory
      </p>

      {/* Mensaje principal */}
      <div className="drop-status">
        <div className="drop-status-line" aria-hidden="true" />
        <p className="drop-status-text">
          Manténganse atentos.
        </p>
        <div className="drop-status-line" aria-hidden="true" />
      </div>

      {/* Formulario de notificación */}
      {!submitted ? (
        <form
          className="drop-notify"
          onSubmit={handleSubmit}
          aria-label="Formulario de notificación para el próximo drop"
        >
          <label htmlFor="drop-email" className="visually-hidden">
            Correo electrónico para notificación
          </label>
          <input
            id="drop-email"
            type="email"
            placeholder="correo para notificarte..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-required="true"
          />
          <button type="submit" id="drop-notify-btn" aria-label="Quiero ser notificado">
            <Bell size={12} style={{ display: 'inline', marginRight: 6 }} />
            Notificarme
          </button>
        </form>
      ) : (
        <p className="drop-tag" style={{ marginTop: 12 }} role="status" aria-live="assertive">
          <span className="led" style={{ background: '#45ad58' }} aria-hidden="true" />
          Registrado — Serás el primero en saberlo
        </p>
      )}
    </section>
  );
}
