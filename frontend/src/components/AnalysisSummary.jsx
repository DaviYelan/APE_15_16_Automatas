import React from "react";

/**
 * Componente AnalysisSummary.
 * Muestra el resumen del analisis estructural de la oracion.
 * Segun la clasificacion (Simple o Compuesta), muestra tarjetas informativas correspondientes:
 * - Simple: Sujeto, Verbo Principal y Objeto Directo.
 * - Compuesta: Numero de proposiciones, lista ordenada de proposiciones, verbos y nexos conectores.
 * 
 * Props:
 * - data (object): Objeto con los datos devueltos por el backend (/api/analyze).
 */
export default function AnalysisSummary({ data }) {
  if (!data) return null;

  const { text, is_simple, type, details } = data;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div>
          <span style={styles.label}>Oración Analizada</span>
          <h2 style={styles.analyzedText}>{text}</h2>
        </div>
        <span style={is_simple ? styles.pillSimple : styles.pillCompound}>
          {type}
        </span>
      </div>

      <div style={styles.grid}>
        {is_simple ? (
          // Vista detallada para oracion simple
          <>
            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>Sujeto de la Oración</div>
              <div style={styles.infoValue}>{details.sujeto}</div>
            </div>
            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>Verbo Principal</div>
              <div style={{ ...styles.infoValue, color: "#fbbf24", fontFamily: "monospace" }}>
                {details.verbo}
              </div>
            </div>
            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>Objeto Directo</div>
              <div style={styles.infoValue}>{details.objeto_directo}</div>
            </div>
          </>
        ) : (
          // Vista detallada para oracion compuesta
          <>
            <div style={{ ...styles.infoBox, gridColumn: "span 1" }}>
              <div style={styles.infoLabel}>Número de Proposiciones</div>
              <div style={{ ...styles.infoValue, color: "#c084fc" }}>
                {details.num_proposiciones} proposiciones
              </div>
            </div>
            <div style={{ ...styles.infoBox, gridColumn: "span 2" }}>
              <div style={styles.infoLabel}>Conectores Encontrados</div>
              <div style={styles.badgeContainer}>
                {details.conectores && details.conectores.length > 0 ? (
                  details.conectores.map((conn, idx) => (
                    <span key={idx} style={styles.sconjBadge}>{conn}</span>
                  ))
                ) : (
                  <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Ninguno</span>
                )}
              </div>
            </div>
            <div style={{ ...styles.infoBox, gridColumn: "span 1" }}>
              <div style={styles.infoLabel}>Verbos Principales</div>
              <div style={styles.badgeContainer}>
                {details.verbos_proposiciones && details.verbos_proposiciones.map((verb, idx) => (
                  <span key={idx} style={styles.verbBadge}>{verb}</span>
                ))}
              </div>
            </div>
            <div style={{ ...styles.infoBox, gridColumn: "span 3" }}>
              <div style={styles.infoLabel}>Listado de Proposiciones</div>
              <ol style={styles.orderedList}>
                {details.proposiciones && details.proposiciones.map((prop, idx) => (
                  <li key={idx} style={styles.listItem}>
                    {prop}
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}
      </div>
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
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "1rem",
  },
  label: {
    fontSize: "0.75rem",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    fontWeight: 600,
  },
  analyzedText: {
    fontSize: "1.4rem",
    fontWeight: 700,
    marginTop: "0.25rem",
  },
  pillSimple: {
    display: "inline-flex",
    alignItems: "center",
    padding: "0.35rem 0.8rem",
    borderRadius: "9999px",
    fontSize: "0.8rem",
    fontWeight: 600,
    letterSpacing: "0.5px",
    background: "rgba(16, 185, 129, 0.15)",
    border: "1px solid rgba(16, 185, 129, 0.3)",
    color: "#34d399",
    boxShadow: "0 0 10px rgba(16, 185, 129, 0.1)",
  },
  pillCompound: {
    display: "inline-flex",
    alignItems: "center",
    padding: "0.35rem 0.8rem",
    borderRadius: "9999px",
    fontSize: "0.8rem",
    fontWeight: 600,
    letterSpacing: "0.5px",
    background: "rgba(168, 85, 247, 0.15)",
    border: "1px solid rgba(168, 85, 247, 0.3)",
    color: "#c084fc",
    boxShadow: "0 0 10px rgba(168, 85, 247, 0.1)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "1rem",
    marginTop: "1rem",
  },
  infoBox: {
    background: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: "14px",
    padding: "1rem",
  },
  infoLabel: {
    fontSize: "0.75rem",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    fontWeight: 600,
  },
  infoValue: {
    fontSize: "1.1rem",
    fontWeight: 500,
    color: "var(--text-main)",
    marginTop: "0.25rem",
  },
  badgeContainer: {
    marginTop: "0.5rem",
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
  },
  sconjBadge: {
    background: "rgba(236, 72, 153, 0.12)",
    color: "#f472b6",
    border: "1px solid rgba(236, 72, 153, 0.2)",
    padding: "0.15rem 0.4rem",
    borderRadius: "6px",
    fontFamily: "monospace",
    fontSize: "0.75rem",
  },
  verbBadge: {
    background: "rgba(245, 158, 11, 0.12)",
    color: "#fbbf24",
    border: "1px solid rgba(245, 158, 11, 0.2)",
    padding: "0.15rem 0.4rem",
    borderRadius: "6px",
    fontFamily: "monospace",
    fontSize: "0.75rem",
  },
  orderedList: {
    marginLeft: "1.5rem",
    marginTop: "0.5rem",
    color: "var(--text-main)",
    fontWeight: 500,
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  },
  listItem: {
    fontSize: "0.95rem",
  },
};
export { styles };
