import React from "react";

/**
 * Componente Footer.
 * Renderiza el pie de pagina con la firma de derechos de autor y referencias academicas.
 */
export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>&copy; 2026 Francis Jaramillo. Desarrollado con spaCy y React para la materia de Teoría de Autómatas.</p>
    </footer>
  );
}

// Estilos locales del componente
const styles = {
  footer: {
    textAlign: "center",
    padding: "2rem",
    color: "var(--text-muted)",
    fontSize: "0.8rem",
    borderTop: "1px solid var(--border-color)",
    marginTop: "auto",
    background: "rgba(11, 15, 25, 0.8)",
  },
};
export { styles };
