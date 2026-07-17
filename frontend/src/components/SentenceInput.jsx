import React, { useState, useEffect } from "react";

/**
 * Componente SentenceInput.
 * Proporciona un formulario con un campo de texto y un boton de submit con efectos de brillo
 * para enviar oraciones de forma personalizada al backend.
 * 
 * Props:
 * - value (string): Valor actual de la oracion cargada en el input.
 * - onAnalyze (function): Callback que inicia el analisis de la oracion.
 */
export default function SentenceInput({ value, onAnalyze }) {
  const [inputValue, setInputValue] = useState(value);

  // Sincroniza el valor del input cuando cambia externamente (ej: al hacer clic en un preset de la sidebar)
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  /**
   * Manejador del submit del formulario. Envia el texto limpio para su analisis.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      onAnalyze(trimmed);
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.cardTitle}>
        <svg style={styles.cardTitleIcon} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
        </svg>
        Ingresar Oración
      </div>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={styles.inputField}
            placeholder="Escribe una oración en español o selecciona una guía..."
            required
            autoComplete="off"
          />
          <button type="submit" style={styles.btn}>
            <svg style={styles.btnIcon} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.636Z" />
            </svg>
            Analizar
          </button>
        </div>
      </form>
    </div>
  );
}

// Estilos locales del componente
const styles = {
  card: {
    background: "var(--bg-card)",
    border: "1px solid var(--border-color)",
    borderRadius: "20px",
    padding: "1.5rem",
    boxShadow: "var(--card-shadow)",
  },
  cardTitle: {
    fontSize: "1.1rem",
    fontWeight: 600,
    marginBottom: "1rem",
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
    color: "var(--text-main)",
    borderBottom: "1px solid var(--border-color)",
    paddingBottom: "0.75rem",
  },
  cardTitleIcon: {
    width: "20px",
    height: "20px",
    color: "var(--secondary)",
  },
  form: {
    width: "100%",
  },
  inputGroup: {
    display: "flex",
    gap: "1rem",
  },
  inputField: {
    flex: 1,
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid var(--border-color)",
    padding: "1rem 1.25rem",
    borderRadius: "16px",
    color: "var(--text-main)",
    fontFamily: "inherit",
    fontSize: "1rem",
    outline: "none",
    transition: "all 0.3s ease",
  },
  btn: {
    background: "linear-gradient(135deg, var(--primary), var(--accent))",
    color: "var(--text-inverse)",
    border: "none",
    padding: "1rem 2rem",
    borderRadius: "16px",
    fontWeight: 600,
    fontSize: "0.95rem",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px var(--primary-glow)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
  },
  btnIcon: {
    width: "18px",
    height: "18px",
  },
};
export { styles };
