import React from "react";

/**
 * Componente TokenTable.
 * Muestra el desglose morfologico y sintactico palabra por palabra en una tabla interactiva.
 * Clasifica y da estilos de color a los badges de POS de acuerdo a su categoria.
 * 
 * Props:
 * - tokens (array): Lista de tokens devueltos por el backend, cada uno con text, lemma, pos, dep, head, etc.
 */
export default function TokenTable({ tokens }) {
  if (!tokens || tokens.length === 0) return null;

  /**
   * Obtiene la clase CSS y estilos en base al POS tag para dar color diferenciado.
   */
  const getBadgeStyle = (pos) => {
    const posLower = pos.toLowerCase();
    
    if (["verb", "aux"].includes(posLower)) {
      return { background: "rgba(245, 158, 11, 0.12)", color: "#fbbf24", borderColor: "rgba(245, 158, 11, 0.2)" };
    }
    if (posLower === "noun") {
      return { background: "rgba(59, 130, 246, 0.12)", color: "#60a5fa", borderColor: "rgba(59, 130, 246, 0.2)" };
    }
    if (posLower === "propn") {
      return { background: "rgba(168, 85, 247, 0.12)", color: "#c084fc", borderColor: "rgba(168, 85, 247, 0.2)" };
    }
    if (posLower === "adj") {
      return { background: "rgba(16, 185, 129, 0.12)", color: "#34d399", borderColor: "rgba(16, 185, 129, 0.2)" };
    }
    if (["sconj", "cconj"].includes(posLower)) {
      return { background: "rgba(236, 72, 153, 0.12)", color: "#f472b6", borderColor: "rgba(236, 72, 153, 0.2)" };
    }
    
    // Por defecto
    return { background: "rgba(255, 255, 255, 0.06)", color: "var(--text-main)", borderColor: "rgba(255, 255, 255, 0.08)" };
  };

  return (
    <div style={styles.tableWrapper}>
      <div style={styles.responsiveContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Token</th>
              <th style={styles.th}>Categoría (POS)</th>
              <th style={styles.th}>Relación (Dep)</th>
              <th style={styles.th}>Lema</th>
              <th style={styles.th}>Cabeza (Head)</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((tok, idx) => {
              const badgeStyle = getBadgeStyle(tok.pos);
              return (
                <tr key={idx} style={styles.tr}>
                  <td style={{ ...styles.td, ...styles.tokenText }}>{tok.text}</td>
                  <td style={styles.td}>
                    <span
                      style={{ ...styles.badge, ...badgeStyle }}
                      title={tok.pos_explain}
                    >
                      {tok.pos}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span
                      style={{ ...styles.badge, ...styles.depBadge }}
                      title={tok.dep_explain}
                    >
                      {tok.dep}
                    </span>
                  </td>
                  <td style={{ ...styles.td, ...styles.lemmaText }}>{tok.lemma}</td>
                  <td style={{ ...styles.td, ...styles.headText }}>
                    {tok.head} <span style={styles.headId}>(ID: {tok.head_id})</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Estilos locales del componente
const styles = {
  tableWrapper: {
    borderRadius: "12px",
    border: "1px solid var(--border-color)",
    overflow: "hidden",
    background: "rgba(0, 0, 0, 0.15)",
  },
  responsiveContainer: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
    fontSize: "0.9rem",
  },
  th: {
    background: "rgba(255, 255, 255, 0.03)",
    color: "var(--text-main)",
    fontWeight: 600,
    padding: "0.75rem 1rem",
    borderBottom: "1px solid var(--border-color)",
  },
  tr: {
    transition: "background-color 0.2s ease",
  },
  td: {
    padding: "0.85rem 1rem",
    borderBottom: "1px solid var(--border-color)",
    color: "var(--text-muted)",
  },
  tokenText: {
    fontWeight: 600,
    color: "var(--text-main)",
  },
  lemmaText: {
    fontFamily: "monospace",
    color: "var(--secondary)",
  },
  headText: {
    fontSize: "0.85rem",
  },
  headId: {
    color: "var(--text-muted)",
    fontSize: "0.75rem",
  },
  badge: {
    display: "inline-block",
    padding: "0.15rem 0.4rem",
    borderRadius: "6px",
    fontFamily: "monospace",
    fontSize: "0.75rem",
    border: "1px solid transparent",
    cursor: "help",
  },
  depBadge: {
    background: "rgba(255, 255, 255, 0.03)",
    color: "var(--text-muted)",
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
};
export { styles };
