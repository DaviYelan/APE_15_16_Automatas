import React from "react";

/**
 * Componente DependencyTree.
 * Renderiza de forma segura el SVG del arbol de dependencias sintacticas
 * generado por displaCy en el servidor backend.
 * Permite desplazamiento horizontal fluido para oraciones largas.
 * 
 * Props:
 * - svg (string): Cadena con el SVG crudo generado por displaCy.
 */
export default function DependencyTree({ svg }) {
  if (!svg) return null;

  return (
    <div style={styles.container}>
      <div 
        style={styles.svgWrapper} 
        dangerouslySetInnerHTML={{ __html: svg }} 
      />
      <div style={styles.hint}>
        💡 Puedes desplazarte horizontalmente sobre el gráfico para ver el árbol completo.
      </div>
    </div>
  );
}

// Estilos locales del componente
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    width: "100%",
  },
  svgWrapper: {
    background: "#111827",
    borderRadius: "12px",
    border: "1px solid var(--border-color)",
    padding: "1.5rem",
    overflowX: "auto",
    maxWidth: "100%",
    display: "flex",
    justifyContent: "flex-start",
  },
  hint: {
    textAlign: "center",
    fontSize: "0.8rem",
    color: "var(--text-muted)",
    marginTop: "0.25rem",
  },
};
export { styles };
