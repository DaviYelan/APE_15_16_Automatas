import React from "react";

/**
 * Componente Header.
 * Renderiza la cabecera principal de la aplicacion con el titulo del laboratorio,
 * la asignatura y un badge que describe la version de spaCy utilizada en el backend.
 */
export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.logoContainer}>
        <div style={styles.logoIcon}>S</div>
        <div>
          <h1 style={styles.title}>Analizador Sintáctico y Léxico</h1>
          <p style={styles.subtitle}>Teoría de Autómatas y Computabilidad Avanzada &bull; Práctica 15</p>
        </div>
      </div>
      <div>
        <span style={styles.badge}>spaCy es_core_news_sm v3.8</span>
      </div>
    </header>
  );
}

// Estilos locales del componente
const styles = {
  header: {
    background: "rgba(21, 29, 48, 0.7)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderBottom: "1px solid var(--border-color)",
    padding: "1.2rem 2rem",
    position: "sticky",
    top: 0,
    zIndex: 100,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.8rem",
  },
  logoIcon: {
    background: "linear-gradient(135deg, var(--primary), var(--secondary))",
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: "1.2rem",
    color: "white",
    boxShadow: "0 4px 15px var(--primary-glow)",
  },
  title: {
    fontSize: "1.25rem",
    fontWeight: 700,
    letterSpacing: "-0.5px",
    background: "linear-gradient(to right, #ffffff, #9ca3af)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    fontSize: "0.8rem",
    color: "var(--text-muted)",
  },
  badge: {
    background: "rgba(79, 70, 229, 0.15)",
    border: "1px solid rgba(79, 70, 229, 0.3)",
    color: "#818cf8",
    padding: "0.25rem 0.6rem",
    borderRadius: "9999px",
    fontSize: "0.75rem",
    fontWeight: 600,
  },
};
