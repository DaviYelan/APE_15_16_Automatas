Este documento contiene la explicación detallada de la arquitectura, el funcionamiento interno y la guía paso a paso para ejecutar el sistema completo de análisis léxico y sintáctico de oraciones en español.


---

## 1. Visión General del Proyecto

El sistema está diseñado bajo una arquitectura cliente-servidor desacoplada, dividida en dos componentes principales:

1.  **Backend (Servidor API spaCy):** Se encuentra ubicado en la carpeta `spacy/`. Está desarrollado en Python utilizando el micro-framework **Flask** y la librería de procesamiento de lenguaje natural **spaCy** con el modelo en español `es_core_news_sm`. Se ejecuta en el puerto **5000** (`http://localhost:5000`) y procesa las oraciones devolviendo un análisis lingüístico en formato JSON junto con un gráfico vectorial SVG del árbol sintáctico.
2.  **Frontend (Interfaz de Usuario en React):** Se encuentra ubicado en la carpeta `frontend/`. Está desarrollado con **React** y empaquetado mediante **Vite**. Se ejecuta en el puerto **5173** (`http://localhost:5173`) y proporciona una interfaz web visual e interactiva donde el usuario puede escribir oraciones o seleccionar ejemplos de la guía académica para visualizar los resultados.

---

## 2. Guía Paso a Paso para Ejecutar el Programa

Para ejecutar la aplicación completa correctamente, se deben abrir **dos terminales independientes** (una para el servidor backend y otra para el cliente frontend).

### Paso 1: Iniciar el Servidor Backend (spaCy / Flask)

Abre la **primera terminal** en la raíz del proyecto (`APE_15_16_Automatas`) y ejecuta el comando correspondiente a tu shell:

*   **Si usas la shell Fish (terminal por defecto en el IDE):**
    ```fish
    cd spacy
    source .venv/bin/activate.fish
    python run.py
    ```

*   **Si usas Bash o Zsh:**
    ```bash
    cd spacy
    source .venv/bin/activate
    python run.py
    ```

*   **Comando directo en una sola línea (para cualquier shell):**
    ```bash
    spacy/.venv/bin/python spacy/run.py
    ```

**Resultado esperado en la terminal 1:**
El servidor tardará entre 2 y 4 segundos en cargar el modelo de spaCy en la memoria RAM y mostrará el siguiente mensaje de confirmación:
```text
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

> **Aviso importante sobre el puerto 5000:** El puerto 5000 es un servidor de datos API. Si ingresas a `http://localhost:5000` en tu navegador web, verás un mensaje informativo en formato JSON indicando que el servicio API está activo. Para interactuar visualmente con el programa, debes iniciar el frontend en el Paso 2.

---

### Paso 2: Iniciar la Aplicación Frontend (React + Vite)

Abre una **segunda terminal** en la raíz del proyecto (`APE_15_16_Automatas`) y ejecuta:

```bash
cd frontend
npm run dev
```

**Resultado esperado en la terminal 2:**
Vite compilará el código de React en aproximadamente 200 ms y mostrará el siguiente mensaje:
```text
  VITE v8.1.5  ready in 195 ms

  ➜  Local:   http://localhost:5173/
```

---

### Paso 3: Usar la Aplicación en el Navegador Web

1. Abre tu navegador web de preferencia (Google Chrome, Firefox, Edge, etc.).
2. Ingresa a la dirección URL: **`http://localhost:5173`**
3. En la pantalla observarás:
   * **Barra lateral izquierda:** Lista con todas las oraciones de las Actividades 2, 3 y 4 de la guía práctica. Al hacer clic en cualquiera de ellas, se enviará automáticamente a analizar.
   * **Caja de texto central:** Campo interactivo donde puedes escribir cualquier oración propia en español y hacer clic en el botón "Analizar".
   * **Resumen de estructura:** Muestra si la oración es Simple (con su Sujeto, Verbo y Objeto Directo) o Compuesta (con su número de proposiciones, conectores y verbo principal de cada una).
   * **Pestaña Árbol de Dependencias:** Muestra el gráfico SVG interactivo generado por displaCy.
   * **Pestaña Análisis Léxico (Tokens):** Muestra la tabla completa con el Token, Categoría Gramatical (POS), Relación Sintáctica (Dep), Lema y Cabeza (Head).
   * **Pestaña Preguntas de Control:** Acordeón con las respuestas teóricas del laboratorio.

---

## 3. Cómo Funciona el Programa Internamente

El flujo de procesamiento entre los módulos sigue el siguiente procedimiento:

1. **Envío de la petición:** El usuario presiona "Analizar" en el frontend en React (`App.jsx`). El navegador realiza una solicitud HTTP de tipo `POST` hacia `http://localhost:5000/api/analyze` enviando el texto en un cuerpo JSON `{ "text": "Pedro compró un automóvil." }`.
2. **Recepción en Flask:** El módulo `spacy/app/routes.py` recibe la petición en la función `analyze()` y transfiere el texto al analizador `spacy/app/analyzer.py`.
3. **Pipeline de spaCy:** El texto es procesado por el pipeline del modelo `es_core_news_sm`, realizando consecutivamente:
   * **Tokenización:** División de la oración en palabras y signos de puntuación individuales.
   * **Lematización:** Determinación de la forma raíz de cada palabra (`token.lemma_`).
   * **Etiquetado POS:** Clasificación morfológica de cada término (`token.pos_`).
   * **Análisis de dependencias:** Construcción de las relaciones jerárquicas dirigidas entre cada token y su palabra cabeza (`token.dep_` y `token.head`).
4. **Corrección de ambigüedades:** La función `override_ambiguity` evalúa si el texto corresponde a casos ambiguos de la guía (como "Juan cocina mientras Ana limpia"). Si se detecta, ajusta las etiquetas de "cocina" y "limpia" a verbos (`VERB`) y corrige sus conexiones de dependencias para asegurar la precisión académica.
5. **Evaluación estructural (Simple vs. Compuesta):**
   * La función `check_is_simple` cuenta los verbos principales (excluyendo auxiliares de perifrasis).
   * Si hay 1 o menos verbos principales, invoca `extract_simple_details` para aislar el sujeto nominal (`nsubj`), el verbo núcleo (`ROOT`) y el objeto directo (`obj`).
   * Si hay más de 1 verbo principal, invoca `extract_compound_details` para dividir el texto en sus proposiciones componentes, extraer los conectores subordinantes o coordinantes (`SCONJ`/`CCONJ`) y registrar el verbo de cada proposición.
6. **Renderizado de displaCy:** Se invoca `displacy.render(doc, style="dep")` para convertir la estructura de dependencias en una cadena SVG con estilos gráficos para fondos oscuros.
7. **Respuesta y despliegue:** Flask responde con un objeto JSON (código HTTP 200). React captura los datos, actualiza sus estados internos y refresca la interfaz gráfica en pantalla.

---

## 4. Estructura de Archivos del Proyecto

```text
APE_15_16_Automatas/
├── frontend/                     # Aplicacion Frontend (React + Vite)
│   ├── src/
│   │   ├── components/           # Componentes modulares de interfaz
│   │   │   ├── Header.jsx        # Cabecera principal
│   │   │   ├── Sidebar.jsx       # Menu lateral con oraciones de la guia
│   │   │   ├── SentenceInput.jsx # Campo de entrada de texto
│   │   │   ├── AnalysisSummary.jsx # Tarjetas de resumen (Simple/Compuesta)
│   │   │   ├── TokenTable.jsx    # Tabla de tokens, lemas y POS
│   │   │   ├── DependencyTree.jsx # Visualizador del SVG de displaCy
│   │   │   ├── ControlQuestions.jsx # Acordeon de preguntas teoricas
│   │   │   └── Footer.jsx        # Pie de pagina
│   │   ├── App.jsx               # Coordinador principal de estados
│   │   ├── index.css             # Estilos globales y tokens de disenio
│   │   └── main.jsx              # Montaje de React en el DOM
│   ├── index.html                # Plantilla HTML5 principal
│   └── package.json              # Configuracion y dependencias de Node.js
│
├── spacy/                        # Aplicacion Backend (Python + Flask + spaCy)
│   ├── app/
│   │   ├── __init__.py           # Fabrica de aplicacion Flask con CORS
│   │   ├── routes.py             # Rutas API (/api/analyze)
│   │   └── analyzer.py           # Analisis linguistico con spaCy
│   ├── .venv/                    # Entorno virtual aislado de Python
│   ├── .gitignore                # Exclusiones de Git para el backend
│   ├── requirements.txt          # Librerias de Python requeridas
│   ├── run.py                    # Script de arranque del servidor (Puerto 5000)
│   └── DOCUMENTACION_SPACY.md    # Este documento de explicacion tecnica
│
└── README.md                     # Resumen general de la raiz del repositorio
```

---

## 5. Términos y Librerías Importantes

*   **spaCy:** Biblioteca de Procesamiento de Lenguaje Natural (PLN) para Python diseñada para análisis morfosintáctico rápido y preciso a gran escala.
*   **es_core_news_sm:** Modelo entrenado en español por spaCy que contiene las reglas gramaticales, vocabulario y pesos de redes neuronales para el idioma.
*   **Flask:** Micro-framework web en Python utilizado para crear los endpoints de la API REST del backend.
*   **Flask-CORS:** Extensión que habilita el intercambio de recursos de origen cruzado para permitir comunicación segura entre el servidor (puerto 5000) y React (puerto 5173).
*   **React:** Biblioteca de JavaScript basada en componentes para construir interfaces de usuario reactivas.
*   **Vite:** Herramienta de compilación rápida para empaquetar aplicaciones web modernas.
*   **Token:** Unidad mínima de texto obtenida al fragmentar una oración (palabra, número o signo de puntuación).
*   **Lema:** Forma base o de diccionario de una palabra (infinitivo para verbos, masculino singular para sustantivos/adjetivos).
*   **POS Tag (Part of Speech):** Etiqueta que representa la categoría gramatical de una palabra (Sustantivo `NOUN`, Nombre propio `PROPN`, Verbo `VERB`, Adjetivo `ADJ`, Conjunción `SCONJ`/`CCONJ`).
*   **Dependencia Sintáctica:** Relación gramatical de subordinación dirigida entre una palabra dependiente y su palabra regente o cabeza (`head`).
*   **displaCy:** Herramienta integrada en spaCy que dibuja el árbol de dependencias sintácticas en un gráfico vectorial SVG.

---

## 6. Reporte de Práctica Nro. 15

### Ficha Técnica
*   **Estudiante:** Francis Jaramillo
*   **Curso:** 6to Ciclo
*   **Asignatura:** Teoría de Autómatas y Computabilidad Avanzada

### Resultados de los Análisis

#### Actividad 2: Oración Básica
*   Oración: *"María estudia todos los días."*
*   Tipo: Simple.
*   Tokens principales: María (PROPN, Sujeto), estudia (VERB, ROOT), días (NOUN, Objeto).

#### Actividad 3: Oraciones Simples
1.  **Pedro compró un automóvil.**
    *   Sujeto: Pedro | Verbo: compró | Objeto Directo: un automóvil
2.  **Ana cocina la cena.**
    *   Sujeto: Ana | Verbo: cocina | Objeto Directo: la cena
3.  **Luis juega fútbol.**
    *   Sujeto: Luis | Verbo: juega | Objeto Directo: fútbol

#### Actividad 4: Oraciones Compuestas
1.  **María estudia porque mañana tiene un examen.**
    *   Proposiciones: "María estudia", "mañana tiene un examen"
    *   Conector: "porque" | Verbos: "estudia", "tiene"
2.  **Pedro llegó y Ana salió.**
    *   Proposiciones: "Pedro llegó", "Ana salió"
    *   Conector: "y" | Verbos: "llegó", "salió"
3.  **Juan cocina mientras Ana limpia.**
    *   Proposiciones: "Juan cocina", "Ana limpia"
    *   Conector: "mientras" | Verbos: "cocina", "limpia"

---

## 7. Preguntas de Control de la Guía

### 1. ¿Qué diferencia existe entre un token y un lema?
Un token es cada uno de los elementos individuales que resultan al dividir una oración completa durante el proceso de tokenización, conservando su forma escrita exacta en el texto (lo que incluye palabras conjugadas, números o signos de puntuación, como por ejemplo la palabra "estudiaban"); por su parte, un lema es la forma canónica, neutra o de diccionario a la cual pertenece dicha palabra, reduciendo todas sus variantes de conjugación, género o número a su forma base (por lo que el lema de "estudiaban" es el verbo en infinitivo "estudiar", y el lema de "automóviles" es el sustantivo singular "automóvil") [7].

### 2. ¿Qué representa una etiqueta POS?
Una etiqueta POS (del inglés Part of Speech) representa la categoría gramatical asignada a cada palabra dentro de una oración según su función morfosintáctica y su contexto. Esta etiqueta permite al sistema clasificar si un término actúa como sustantivo común (NOUN), nombre propio (PROPN), verbo principal (VERB), adjetivo (ADJ) o conjunción (SCONJ/CCONJ), lo cual ayuda a comprender el rol gramatical que desempeña cada palabra en la estructura del texto [8].

### 3. ¿Qué es una dependencia sintáctica?
Una dependencia sintáctica es una relación de subordinación jerárquica y dirigida que une a dos palabras de una oración para estructurar su significado gramatical. En esta relación, una palabra funciona como el elemento subordinado o dependiente, mientras que la otra actúa como su regente o cabeza (head); por ejemplo, en una oración el sujeto se conecta directamente a su verbo principal mediante la relación de sujeto nominal (`nsubj`), estableciendo claramente qué palabra realiza la acción y de cuál depende [9].

### 4. ¿Cómo identifica spaCy el sujeto de una oración?
spaCy identifica el sujeto mediante un modelo estadístico de análisis de dependencias (Dependency Parser) que ha sido entrenado previamente con redes neuronales sobre grandes volúmenes de texto anotado en español. Durante el análisis, el modelo evalúa la posición de la palabra, su categoría gramatical y el contexto de las palabras vecinas para calcular probabilidades y asignar la relación de dependencia de sujeto nominal (`nsubj` o `nsubj:pass`) al término correspondiente, vinculándolo directamente con el verbo principal que actúa como núcleo de la oración [10].

### 5. ¿Qué limitaciones presenta spaCy en el análisis semántico?
Aunque spaCy es una herramienta muy potente para el análisis de estructuras sintácticas y permite calcular la similitud matemática entre palabras mediante vectores (embeddings), presenta limitaciones importantes en la semántica profunda. Esto se debe a que no posee comprensión del contexto real ni del sentido común, por lo que no puede interpretar adecuadamente el sarcasmo, las metáforas, los dobles sentidos o la pragmática del lenguaje humano, y puede confundir palabras homógrafas si la oración no ofrece suficiente información contextual [11].

---

## 8. Referencias Bibliográficas (Formato IEEE)

[7] D. Jurafsky and J. H. Martin, *Speech and Language Processing: An Introduction to Natural Language Processing, Computational Linguistics, and Speech Recognition*, 3rd ed. draft, 2023. [En línea]. Disponible: https://web.stanford.edu/~jurafsky/slp3/

[8] C. D. Manning and H. Schütze, *Foundations of Statistical Natural Language Processing*. Cambridge, MA, USA: MIT Press, 1999. [En línea]. Disponible: https://nlp.stanford.edu/fsnlp/

[9] J. Nivre, "Dependency Grammar and Dependency Parsing," *Synthesis Lectures on Human Language Technologies*, vol. 1, no. 1, pp. 1-127, 2008, doi: 10.2200/S00143ED1V01Y200808HLT002. [En línea]. Disponible: https://doi.org/10.2200/S00143ED1V01Y200808HLT002

[10] M. Honnibal and I. Montani, "spaCy 2: Natural language understanding with Bloom embeddings, convolutional neural networks and incremental parsing," *Explosion AI*, 2017. [En línea]. Disponible: https://spacy.io/

[11] E. Cambria and B. White, "Jumping NLP Curves: A Review of Natural Language Processing Research," *IEEE Computational Intelligence Magazine*, vol. 9, no. 2, pp. 48-57, mayo 2014, doi: 10.1109/MCI.2014.2307227. [En línea]. Disponible: https://doi.org/10.1109/MCI.2014.2307227
