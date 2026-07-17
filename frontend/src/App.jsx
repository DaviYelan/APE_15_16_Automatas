import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SentenceInput from "./components/SentenceInput";
import AnalysisSummary from "./components/AnalysisSummary";
import TokenTable from "./components/TokenTable";
import DependencyTree from "./components/DependencyTree";
import ControlQuestions from "./components/ControlQuestions";
import Footer from "./components/Footer";

/**
 * Componente App.
 * Coordinador principal de la aplicacion en React.
 * Gestiona los estados globales de la oracion actual, los datos del analisis lingüistico,
 * los estados de carga y la navegacion entre pestanas.
 */
export default function App() {
  const [selectedSentence, setSelectedSentence] = useState("");
  const [analysisData, setAnalysisData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("visualizer");

  /**
   * Invoca el endpoint del backend para realizar el analisis morfosintactico de la oracion.
   * Actualiza el estado con la respuesta del servidor o muestra una alerta en caso de error.
   * 
   * @param {string} text - Oracion a analizar.
   */
  const analyzeSentence = async (text) => {
    setLoading(true);
    setAnalysisData(null);
    setSelectedSentence(text);

    try {
      // Peticion POST a la API de Flask
      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error("Ocurrió un error al procesar el análisis en el servidor.");
      }

      const data = await response.json();
      setAnalysisData(data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Manejador para cuando el usuario hace clic sobre una oracion preestablecida en la Sidebar.
   * Actualiza el input y gatilla el analisis de inmediato de forma automatica.
   * 
   * @param {string} text - Oracion preestablecida seleccionada.
   */
  const handleSelectSentence = (text) => {
    analyzeSentence(text);
  };

  return (
    <>
      <Header />
      
      <main style={styles.mainGrid}>
        {/* Panel Izquierdo: Sidebar de Guías e Informacion Tecnica */}
        <Sidebar onSelectSentence={handleSelectSentence} />

        {/* Panel Derecho: Input y Resultados del Analisis */}
        <div style={styles.workspace}>
          <SentenceInput value={selectedSentence} onAnalyze={analyzeSentence} />

          {/* Spinner de Carga */}
          {loading && (
            <div style={styles.loaderContainer}>
              <div style={styles.spinner}></div>
            </div>
          )}

          {/* Estado Vacio (Antes del primer analisis) */}
          {!loading && !analysisData && (
            <div style={styles.emptyState}>
              <svg style={styles.emptyStateIcon} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v1.244c0 .41-.195.798-.54 1.012l-.74.459a1.012 1.012 0 0 1-1.095 0l-.74-.459a1.012 1.012 0 0 0-1.095 0l-.74.459a1.012 1.012 0 0 1-1.095 0l-.74-.459a1.012 1.012 0 0 0-1.095 0l-.74.459a1.012 1.012 0 0 1-1.095 0l-.74-.459a1.012 1.012 0 0 0-1.095 0l-.74.459a1.012 1.012 0 0 1-1.095 0l-.74-.459a1.012 1.012 0 0 0-1.095 0l-.74.459a1.012 1.012 0 0 1-1.095 0l-.74-.459a1.012 1.012 0 0 0-1.095 0l-.74.459a1.012 1.012 0 0 1-1.095 0l-.74-.459a1.012 1.012 0 0 0-1.095 0l-.74.459a1.012 1.012 0 0 1-1.095 0L19.5 3" />
              </svg>
              <h3 style={styles.emptyTitle}>Listo para analizar</h3>
              <p style={styles.emptyText}>Escribe tu propia oración o selecciona una del panel izquierdo para ver el análisis gramatical y árbol de dependencias.</p>
            </div>
          )}

          {/* Resultados del Analisis */}
          {!loading && analysisData && (
            <div style={styles.resultsContainer}>
              {/* Tarjeta de Resumen Estructural */}
              <AnalysisSummary data={analysisData} />

              {/* Tarjeta Detallada con Pestanas */}
              <div style={styles.card}>
                <div style={styles.tabsHeader}>
                  <button
                    style={{ ...styles.tabBtn, ...(activeTab === "visualizer" ? styles.tabBtnActive : {}) }}
                    onClick={() => setActiveTab("visualizer")}
                  >
                    Árbol de Dependencias
                  </button>
                  <button
                    style={{ ...styles.tabBtn, ...(activeTab === "table" ? styles.tabBtnActive : {}) }}
                    onClick={() => setActiveTab("table")}
                  >
                    Análisis Léxico (Tokens)
                  </button>
                  <button
                    style={{ ...styles.tabBtn, ...(activeTab === "questions" ? styles.tabBtnActive : {}) }}
                    onClick={() => setActiveTab("questions")}
                  >
                    Preguntas de Control
                  </button>
                </div>

                {/* Contenidos de las pestanas */}
                <div>
                  {activeTab === "visualizer" && (
                    <DependencyTree svg={analysisData.svg} />
                  )}
                  {activeTab === "table" && (
                    <TokenTable tokens={analysisData.tokens} />
                  )}
                  {activeTab === "questions" && (
                    <ControlQuestions />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

// Estilos globales de la estructura de App
const styles = {
  mainGrid: {
    flex: 1,
    maxWidth: "1400px",
    width: "100%",
    margin: "0 auto",
    padding: "2rem",
    display: "grid",
    gridTemplateColumns: "350px 1fr",
    gap: "2rem",
  },
  workspace: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  loaderContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "3rem",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "3px solid rgba(6, 182, 212, 0.1)",
    borderRadius: "50%",
    borderTopColor: "var(--secondary)",
    animation: "spin 1s linear infinite",
    boxShadow: "0 0 15px rgba(6, 182, 212, 0.2)",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "5rem 2rem",
    textAlign: "center",
    color: "var(--text-muted)",
    background: "var(--bg-card)",
    border: "1px solid var(--border-color)",
    borderRadius: "20px",
    boxShadow: "var(--card-shadow)",
  },
  emptyStateIcon: {
    width: "60px",
    height: "60px",
    color: "rgba(255, 255, 255, 0.1)",
    marginBottom: "1rem",
  },
  emptyTitle: {
    color: "var(--text-main)",
    fontSize: "1.2rem",
    fontWeight: 600,
    marginBottom: "0.5rem",
  },
  emptyText: {
    fontSize: "0.95rem",
    maxWidth: "400px",
  },
  resultsContainer: {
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
  tabsHeader: {
    display: "flex",
    borderBottom: "1px solid var(--border-color)",
    gap: "1.5rem",
    marginBottom: "1rem",
  },
  tabBtn: {
    background: "none",
    border: "none",
    color: "var(--text-muted)",
    fontFamily: "inherit",
    fontSize: "0.95rem",
    fontWeight: 600,
    padding: "0.75rem 0.5rem",
    cursor: "pointer",
    position: "relative",
    outline: "none",
    transition: "color 0.2s ease",
  },
  tabBtnActive: {
    color: "var(--secondary)",
    borderBottom: "2px solid var(--secondary)",
  },
};

// Agrega animacion de spin mediante CSS inyectado para el loader
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = `
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @media (max-width: 1024px) {
      main {
        grid-template-columns: 1fr !important;
      }
    }
  `;
  document.head.appendChild(styleSheet);
}
