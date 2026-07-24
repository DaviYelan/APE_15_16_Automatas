import React, { useState } from "react";

/**
 * Componente ControlQuestions.
 * Renderiza una seccion tipo acordeon interactivo con las preguntas de control de la guia de practica.
 * Permite al usuario alternar la visualizacion de las respuestas academicas oficiales.
 */
export default function ControlQuestions() {
  // Estado para rastrear que items del acordeon estan abiertos
  const [openItems, setOpenItems] = useState({});

  // Preguntas y respuestas correspondientes de la seccion 7 de la guia
  const questions = [
    {
      id: "q1",
      question: "¿Qué diferencia existe entre un token y un lema?",
      answer: (
        <>
          <p><strong>Token:</strong> Es la unidad minima de analisis de texto devuelta por la tokenizacion. Puede ser una palabra completa, un numero o un signo de puntuacion en su forma exacta tal y como aparece en la oracion (ej. <em>&quot;compró&quot;</em>, <em>&quot;.&quot;</em>).</p>
          <p style={{ marginTop: "0.5rem" }}><strong>Lema:</strong> Es la raiz o forma de diccionario de una palabra. Reduce las variantes flexivas de genero, numero o conjugacion a su forma canonica (ej. el lema de <em>&quot;compró&quot;</em> es <em>&quot;comprar&quot;</em>; el lema de <em>&quot;días&quot;</em> es <em>&quot;día&quot;</em>).</p>
        </>
      )
    },
    {
      id: "q2",
      question: "¿Qué representa una etiqueta POS?",
      answer: (
        <>
          <p>La etiqueta <strong>POS (Part of Speech)</strong> indica la categoria gramatical de una palabra basandose tanto en sus propiedades morfologicas como en su funcion sintactica dentro de la oracion.</p>
          <p style={{ marginTop: "0.5rem" }}>Ejemplos comunes:</p>
          <ul style={{ marginLeft: "1.5rem", marginTop: "0.25rem", listStyleType: "square" }}>
            <li><code>VERB</code>: Verbo (accion/estado)</li>
            <li><code>PROPN</code>: Nombre propio</li>
            <li><code>NOUN</code>: Sustantivo comun</li>
            <li><code>DET</code>: Determinante</li>
            <li><code>SCONJ</code> / <code>CCONJ</code>: Conjuncion subordinante / coordinante</li>
          </ul>
        </>
      )
    },
    {
      id: "q3",
      question: "¿Qué es una dependencia sintáctica?",
      answer: (
        <>
          <p>Es la relacion estructural de subordinacion gramatical que une un termino subordinado (<em>dependiente</em>) con el termino del que depende o rige (<em>cabeza/head</em>).</p>
          <p style={{ marginTop: "0.5rem" }}>Por ejemplo, en <em>&quot;Pedro compró&quot;</em>, <em>&quot;Pedro&quot;</em> es un dependiente del verbo <em>&quot;compró&quot;</em> con la relacion <code>nsubj</code> (sujeto nominal). Las dependencias forman un grafo jerarquico dirigido (arbol sintactico) que describe la gramatica de la oracion.</p>
        </>
      )
    },
    {
      id: "q4",
      question: "¿Cómo identifica spaCy el sujeto de una oración?",
      answer: (
        <>
          <p>spaCy utiliza un modelo estadistico de red neuronal para el <strong>Dependency Parsing</strong>. Este analizador ha sido entrenado con miles de oraciones anotadas a mano en espanol.</p>
          <p style={{ marginTop: "0.5rem" }}>Al procesar la oracion, el parser calcula las probabilidades de relaciones sintacticas de acuerdo con el contexto de las palabras y asigna la etiqueta de relacion <code>nsubj</code> (nominal subject) al token que actua como sujeto, vinculandolo con su verbo regente.</p>
        </>
      )
    },
    {
      id: "q5",
      question: "¿Qué limitaciones presenta spaCy en el análisis semántico?",
      answer: (
        <>
          <p>Aunque spaCy cuenta con excelentes herramientas sintacticas, presenta limitaciones significativas a nivel de semantica profunda:</p>
          <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem", listStyleType: "square", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            <li><strong>Falta de comprension del contexto real:</strong> No entiende metaforas, sarcasmo ni dobles sentidos.</li>
            <li><strong>Semantica lexica estatica:</strong> Sus funciones semanticas basicas se apoyan en distancias de vectores (Word Embeddings), que representan similitud de uso contextual pero no razonamiento semantico formal.</li>
            <li><strong>Sensibilidad a la ambiguedad:</strong> Como se observa en <em>&quot;Juan cocina mientras Ana limpia&quot;</em>, spaCy a veces confunde categorias lexicas homologas (ej. sustantivo <em>cocina</em> vs. verbo <em>cocina</em>) si no tiene suficiente contexto para discernir el sentido preciso.</li>
          </ul>
        </>
      )
    }
  ];

  /**
   * Alterna la visibilidad de la respuesta de una pregunta.
   */
  const toggleItem = (id) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div style={styles.accordion}>
      {questions.map((q) => {
        const isOpen = !!openItems[q.id];
        return (
          <div key={q.id} style={styles.item}>
            <button style={styles.header} onClick={() => toggleItem(q.id)}>
              {q.question}
              <span style={{ 
                ...styles.icon, 
                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" 
              }}>
                ▼
              </span>
            </button>
            <div style={{ 
              ...styles.content, 
              maxHeight: isOpen ? "1000px" : "0px",
              padding: isOpen ? "1rem" : "0 1rem",
              borderTop: isOpen ? "1px solid var(--border-color)" : "none"
            }}>
              {q.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Estilos locales del componente
const styles = {
  accordion: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    width: "100%",
  },
  item: {
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid var(--border-color)",
    borderRadius: "12px",
    overflow: "hidden",
    transition: "all 0.3s ease",
  },
  header: {
    background: "none",
    border: "none",
    width: "100%",
    padding: "1rem",
    textAlign: "left",
    fontFamily: "inherit",
    fontSize: "0.95rem",
    fontWeight: 600,
    color: "var(--text-main)",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    outline: "none",
    transition: "background-color 0.2s ease",
  },
  icon: {
    fontSize: "0.8rem",
    color: "var(--secondary)",
    transition: "transform 0.3s ease",
  },
  content: {
    overflow: "hidden",
    transition: "all 0.3s ease-out",
    color: "var(--text-muted)",
    fontSize: "0.9rem",
    background: "rgba(0, 0, 0, 0.1)",
  },
};
export { styles };
