import React from "react";

/**
 * Componente Sidebar.
 * Muestra el panel lateral con las oraciones preestablecidas de la guia de practica,
 * organizadas por Actividad (2, 3 y 4), y una ficha tecnica del estudiante.
 * 
 * Props:
 * - onSelectSentence (function): Callback ejecutado al seleccionar una oracion.
 */
export default function Sidebar({ onSelectSentence }) {
  // Lista de oraciones preestablecidas de la guia de laboratorio
  const presets = {
    actividad2: [
      { text: "María estudia todos los días.", label: "Oración básica" }
    ],
    actividad3: [
      { text: "Pedro compró un automóvil.", label: "Pedro compró..." },
      { text: "Ana cocina la cena.", label: "Ana cocina..." },
      { text: "Luis juega fútbol.", label: "Luis juega..." }
    ],
    actividad4: [
      { text: "María estudia porque mañana tiene un examen.", label: "María estudia..." },
      { text: "Pedro llegó y Ana salió.", label: "Pedro llegó y..." },
      { text: "Juan cocina mientras Ana limpia.", label: "Juan cocina..." }
    ]
  };

  return (
    <aside style={styles.sidebar}>
      {/* Tarjeta de Oraciones de la Guia */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>
          <svg style={styles.cardTitleIcon} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
          </svg>
          Oraciones de la Guía
        </div>
        
        <div style={styles.activitiesContainer}>
          {/* Actividad 2 */}
          <div style={styles.activityGroup}>
            <div style={styles.activityLabel}>Actividad 2 (Básica)</div>
            <ul style={styles.presetList}>
              {presets.actividad2.map((item, idx) => (
                <li key={idx} style={styles.presetItem} onClick={() => onSelectSentence(item.text)}>
                  <span style={styles.presetText}>{item.text}</span>
                  <span style={styles.arrow}>→</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actividad 3 */}
          <div style={styles.activityGroup}>
            <div style={styles.activityLabel}>Actividad 3 (Simples)</div>
            <ul style={styles.presetList}>
              {presets.actividad3.map((item, idx) => (
                <li key={idx} style={styles.presetItem} onClick={() => onSelectSentence(item.text)}>
                  <span style={styles.presetText}>{item.text}</span>
                  <span style={styles.arrow}>→</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actividad 4 */}
          <div style={styles.activityGroup}>
            <div style={styles.activityLabel}>Actividad 4 (Compuestas)</div>
            <ul style={styles.presetList}>
              {presets.actividad4.map((item, idx) => (
                <li key={idx} style={styles.presetItem} onClick={() => onSelectSentence(item.text)}>
                  <span style={styles.presetText}>{item.text}</span>
                  <span style={styles.arrow}>→</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tarjeta de Ficha Tecnica */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>
          <svg style={styles.cardTitleIcon} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A5.906 5.906 0 0 1 1.75 4.901a5.907 5.907 0 0 1 8.014-2.585l.192.112c.983.57 2.072.87 3.176.87.5 0 1-.059 1.492-.178a5.905 5.905 0 0 1 8.163 2.624 5.906 5.906 0 0 1-2.32 7.524 50.56 50.56 0 0 0-2.658.813m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M12 2.25V13.5m0-11.25L10.5 3.5M12 2.25L13.5 3.5" />
          </svg>
          Ficha Técnica
        </div>
        <div style={styles.technicalInfo}>
          <p><strong>Estudiante:</strong> Francis Jaramillo</p>
          <p><strong>Curso:</strong> 6to Ciclo</p>
          <p><strong>Asignatura:</strong> Teoría de Autómatas</p>
          <p><strong>Unidad:</strong> Análisis Léxico y Sintáctico</p>
        </div>
      </div>
    </aside>
  );
}

// Estilos locales del componente
const styles = {
  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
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
  activitiesContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  activityGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  activityLabel: {
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "var(--text-muted)",
    fontWeight: 700,
  },
  presetList: {
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  presetItem: {
    background: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    padding: "0.75rem 1rem",
    borderRadius: "12px",
    fontSize: "0.85rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
    color: "var(--text-main)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  presetText: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: "90%",
  },
  arrow: {
    color: "var(--secondary)",
    fontWeight: "bold",
    transition: "transform 0.2s ease",
  },
  technicalInfo: {
    fontSize: "0.85rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    color: "var(--text-muted)",
  },
};
export { styles };
