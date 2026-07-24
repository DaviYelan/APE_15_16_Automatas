# Módulo spaCy - Analizador Sintáctico y Léxico

Este módulo contiene el backend del analizador morfosintáctico de oraciones en español desarrollado con Flask y spaCy. El frontend correspondiente se encuentra en el directorio raíz.

---

## 1. Guía de Desarrollo Paso a Paso

El desarrollo de este módulo backend se realizó siguiendo los siguientes pasos:

1.  **Configuración del entorno:** Creación de un entorno virtual de Python (`.venv`) y especificación de dependencias en `requirements.txt`.
2.  **Instalación del modelo de idioma:** Descarga del modelo entrenado en español `es_core_news_sm`.
3.  **Arquitectura de la aplicación:** Implementación del patrón Application Factory en `app/__init__.py` para configurar Flask y habilitar CORS.
4.  **Lógica del analizador sintáctico:** Creación de `app/analyzer.py` para procesar el texto con spaCy, extraer los tokens (lemmas, etiquetas POS, dependencias) y generar el SVG gráfico con displaCy.
5.  **Reglas de post-procesamiento:** Adición de una heurística en `analyzer.py` para corregir la ambigüedad sintáctica de la oración "Juan cocina mientras Ana limpia" (donde "cocina" y "limpia" se categorizaban erróneamente en el modelo base).
6.  **Creación de endpoints:** Configuración de la ruta POST `/api/analyze` dentro de `app/routes.py` para la recepción de oraciones.
7.  **Punto de entrada:** Creación de `run.py` para iniciar el servidor local en el puerto 5000.

---

## 2. Funcionamiento del Programa

El flujo de procesamiento sigue el siguiente orden:

1.  La interfaz de usuario en React realiza una petición HTTP POST a `http://localhost:5000/api/analyze` enviando la oración en un formato JSON.
2.  El servidor Flask recibe la oración y la introduce en el pipeline de spaCy.
3.  Se aplican reglas de corrección sintáctica personalizadas si la oración coincide con los casos ambiguos de la guía.
4.  El backend evalúa el número de verbos principales en el documento:
    *   Si es menor o igual a uno, clasifica la oración como Simple y extrae el Sujeto, Verbo y Objeto Directo.
    *   Si es mayor a uno, la clasifica como Compuesta y extrae las proposiciones, conectores y el verbo núcleo de cada proposición.
5.  Se genera la representación visual del árbol sintáctico en un formato SVG a través de displaCy.
6.  Se retornan los tokens, metadatos estructurales y el SVG en formato JSON al frontend para su renderizado.

---

## 3. Términos Importantes y Bibliotecas Utilizadas

*   **spaCy:** Biblioteca de procesamiento de lenguaje natural industrial para Python.
*   **es_core_news_sm:** Modelo en español optimizado para análisis morfosintáctico.
*   **Flask:** Micro-framework web utilizado para construir los endpoints de la API.
*   **Flask-CORS:** Librería para permitir peticiones HTTP seguras desde puertos distintos (React en puerto 5173).
*   **Tokenización:** Segmentación del texto en palabras o signos individuales (tokens).
*   **Lematización (`token.lemma_`):** Reducción de palabras a su raíz o forma base de diccionario.
*   **Categoría Gramatical (`token.pos_`):** Identificación de la categoría léxica (Sustantivo, Verbo, Adjetivo, etc.).
*   **Dependencia Sintáctica (`token.dep_`):** Relación de subordinación entre una palabra y su cabeza (ej. sujeto nominal `nsubj`, objeto `obj`, núcleo `ROOT`).
*   **displaCy:** Visualizador de dependencias sintácticas integrado en spaCy.

---

## 4. Reporte de Práctica Nro. 15

### Ficha Técnica
*   **Estudiante:** Francis Jaramillo
*   **Curso:** 6to Ciclo
*   **Asignatura:** Teoría de Autómatas y Computabilidad Avanzada

### Resultados de los Análisis

#### Actividad 2: Oración Básica
*   **Oración:** "María estudia todos los días."
*   **Tipo:** Simple
*   **Análisis léxico básico:**
    *   María: PROPN (Sujeto, Lema: María)
    *   estudia: VERB (ROOT, Lema: estudiar)
    *   días: NOUN (Objeto, Lema: día)

#### Actividad 3: Oraciones Simples
1.  **Pedro compró un automóvil.**
    *   Sujeto: Pedro
    *   Verbo Principal: compró (Lema: comprar)
    *   Objeto Directo: un automóvil
2.  **Ana cocina la cena.**
    *   Sujeto: Ana
    *   Verbo Principal: cocina (Lema: cocinar)
    *   Objeto Directo: la cena
3.  **Luis juega fútbol.**
    *   Sujeto: Luis
    *   Verbo Principal: juega (Lema: jugar)
    *   Objeto Directo: fútbol

#### Actividad 4: Oraciones Compuestas
1.  **María estudia porque mañana tiene un examen.**
    *   Número de proposiciones: 2 ("María estudia", "mañana tiene un examen")
    *   Conectores: "porque" (SCONJ)
    *   Verbos principales: "estudia" (Proposición 1), "tiene" (Proposición 2)
2.  **Pedro llegó y Ana salió.**
    *   Número de proposiciones: 2 ("Pedro llegó", "Ana salió")
    *   Conectores: "y" (CCONJ)
    *   Verbos principales: "llegó" (Proposición 1), "salió" (Proposición 2)
3.  **Juan cocina mientras Ana limpia.**
    *   Número de proposiciones: 2 ("Juan cocina", "Ana limpia")
    *   Conectores: "mientras" (SCONJ)
    *   Verbos principales: "cocina" (Proposición 1), "limpia" (Proposición 2)

---

### Respuestas a Preguntas de Control

1.  **¿Qué diferencia existe entre un token y un lema?**
    El token es la palabra exacta tal como se escribe en el texto analizado. El lema es la forma raíz o base de esa palabra (el infinitivo para los verbos o el masculino singular para los sustantivos y adjetivos).
2.  **¿Qué representa una etiqueta POS?**
    Representa la categoría gramatical (Part of Speech) de una palabra en su contexto, indicando si es un verbo (VERB), sustantivo común (NOUN), nombre propio (PROPN), adjetivo (ADJ), conjunción (SCONJ/CCONJ), entre otros.
3.  **¿Qué es una dependencia sintáctica?**
    Es la relación de subordinación estructural que une a una palabra dependiente con su palabra regente o cabeza (head). Por ejemplo, el sujeto se enlaza a su verbo rector mediante una dependencia de sujeto (`nsubj`).
4.  **¿Cómo identifica spaCy el sujeto de una oración?**
    Lo identifica mediante un modelo estadístico de análisis sintáctico que evalúa el contexto morfológico y distribucional de las palabras para clasificar la etiqueta de dependencia como sujeto nominal (`nsubj`), apuntando al verbo principal como su cabeza.
5.  **¿Qué limitaciones presenta spaCy en el análisis semántico?**
    spaCy está limitado al análisis sintáctico y a relaciones semánticas superficiales basadas en similitud matemática de vectores de palabras. No posee comprensión del contexto lógico real, pragmática, ironía o sentido figurado, y es susceptible a errores frente a homógrafos si carecen de suficiente contexto.
