# Práctica 16 - Análisis NLP en Español con Stanford CoreNLP

## Teoría de Autómatas y Computabilidad Avanzada

Sistema completo de análisis de lenguaje natural para español utilizando Stanford CoreNLP, con interfaz web interactiva y backend en Java/Spring Boot.

---

## Tabla de contenidos

1. [Requisitos](#requisitos)
2. [Instalación](#instalación)
3. [Ejecución](#ejecución)
4. [Arquitectura del proyecto](#arquitectura-del-proyecto)
5. [Pipeline de Stanford CoreNLP](#pipeline-de-stanford-corenlp)
6. [Clasificador basado en reglas](#clasificador-basado-en-reglas)
7. [Actividades implementadas](#actividades-implementadas)
8. [API REST](#api-rest)
9. [Frontend](#frontend)
10. [Comparación CoreNLP vs spaCy](#comparación-corenlp-vs-spacy)

---

## Requisitos

| Componente | Versión mínima |
|------------|---------------|
| Java | 17+ (se recomienda 21 LTS) |
| Maven | 3.8+ |
| Navegador web | Chrome, Firefox, Edge (última versión) |
| RAM | 4 GB mínimo (se recomienda 8 GB) |
| Disco | ~1 GB para modelos de CoreNLP |

### Verificar instalación

```bash
java -version
mvn -version
```

---

## Instalación

### 1. Clonar o copiar el proyecto

```bash
cd APE_15_16_U3/v_java
```

### 2. Descargar dependencias

Maven descargará automáticamente Stanford CoreNLP y sus modelos (incluyendo el modelo de español). Las descargas iniciales ocupan aproximadamente 1 GB.

```bash
mvn clean install
```

> **Nota:** La primera ejecución tardará varios minutos en descargar los modelos de CoreNLP desde Maven Central.

### 3. Modelos descargados automáticamente

| Modelo | Descripción | Tamaño aprox. |
|--------|-------------|---------------|
| `stanford-corenlp-4.5.7.jar` | Código CoreNLP | ~9 MB |
| `stanford-corenlp-4.5.7-models.jar` | Modelos generales (parser, NER) | ~474 MB |
| `stanford-corenlp-4.5.7-models-spanish.jar` | Modelos específicos para español | ~200 MB |

Los modelos incluyen:
- **POS Tagger** para español: `spanish-ud.tagger`
- **Parser** constituency: `spanishPCFG.ser.gz`
- **Dependency Parser**: `UD_Spanish.gz`

---

## Ejecución

### Opción 1: Maven (recomendado)

```bash
mvn spring-boot:run
```

### Opción 2: JAR empaquetado

```bash
mvn clean package -DskipTests
java -jar target/practica16-corenlp-1.0.0.jar
```

### Abrir el frontend

Una vez que el servidor esté ejecutándose, abrir en el navegador:

```
http://localhost:8081
```

> **Nota:** El servidor se ejecuta en el puerto 8081. Si necesitas cambiarlo, edita `src/main/resources/application.properties` y modifica `server.port`.

---

## Arquitectura del proyecto

```
v_java/
├── pom.xml                                         # Configuración Maven
├── README.md                                       # Este archivo
├── main.java                                       # Archivo original (sin modificar)
└── src/main/
    ├── java/com/practica16/
    │   ├── Practica16Application.java              # Clase principal Spring Boot
    │   ├── config/
    │   │   └── CoreNLPConfig.java                  # Configuración del pipeline CoreNLP
    │   ├── controller/
    │   │   ├── AnalysisController.java             # Endpoints: /analyze, /classify, /simple-analysis
    │   │   └── ComparisonController.java           # Endpoint: /comparison
    │   ├── model/
    │   │   ├── TokenInfo.java                      # DTO: información por token
    │   │   ├── AnalysisResult.java                 # DTO: resultado completo del análisis
    │   │   ├── ClassificationResult.java           # DTO: clasificación de oración
    │   │   ├── SimpleAnalysisResult.java           # DTO: sujeto/verbo/objeto
    │   │   └── ComparisonResult.java               # DTO: tabla comparativa
    │   ├── rules/
    │   │   ├── ConnectorType.java                  # Enum: COORDINANTE, SUBORDINANTE
    │   │   ├── SentenceType.java                   # Enum: SIMPLE, COMPUESTA_COORDINADA, etc.
    │   │   ├── SemanticRelation.java               # Enum: COPULATIVA, CAUSAL, etc.
    │   │   ├── ConnectorRule.java                  # Modelo de regla de conector
    │   │   └── ConnectorRegistry.java              # Registro centralizado de reglas
    │   ├── service/
    │   │   ├── CoreNLPService.java                 # Servicio principal de CoreNLP
    │   │   ├── ClassificationService.java          # Clasificador basado en reglas
    │   │   ├── SimpleAnalysisService.java          # Análisis de sujeto/verbo/objeto
    │   │   └── ComparisonService.java              # Servicio de comparación
    │   └── util/
    │       └── TreeRenderer.java                   # Renderizado de árboles sintácticos
    └── resources/
        ├── application.properties                  # Configuración de Spring Boot
        └── static/
            ├── index.html                          # Página principal
            ├── css/style.css                       # Estilos (CSS puro, sin Bootstrap)
            └── js/app.js                           # Lógica del frontend
```

### Principios de diseño

- **Separación de responsabilidades:** Cada clase tiene una única responsabilidad
- **Patrón MVC:** Controllers para HTTP, Services para lógica, Models para datos
- **Registro de reglas:** El `ConnectorRegistry` centraliza todas las reglas sin if-else anidados
- **Inyección de dependencias:** Spring gestiona los beans y sus dependencias
- **DTOs separados:** Cada endpoint tiene su propio objeto de transferencia de datos

---

## Pipeline de Stanford CoreNLP

El pipeline está configurado con los siguientes anotadores en orden:

```
tokenize → ssplit → pos → lemma → parse → depparse
```

| Anotador | Función | Modelo utilizado |
|----------|---------|-----------------|
| `tokenize` | Segmenta el texto en tokens | Spanish tokenizer |
| `ssplit` | Divide en oraciones | Reglas de punctuación |
| `pos` | Etiquetado de partes del discurso | `spanish-ud.tagger` |
| `lemma` | Obtención de lemas | Integrado |
| `parse` | Análisis de constituyentes (árbol sintáctico) | `spanishPCFG.ser.gz` |
| `depparse` | Análisis de dependencias | `UD_Spanish.gz` |

### Configuración

```java
Properties props = new Properties();
props.setProperty("annotators", "tokenize,ssplit,pos,lemma,parse,depparse");
props.setProperty("tokenize.language", "es");
props.setProperty("pos.model", "edu/stanford/nlp/models/pos-tagger/spanish-ud.tagger");
props.setProperty("parse.model", "edu/stanford/nlp/models/lexparser/spanishPCFG.ser.gz");
props.setProperty("depparse.model", "edu/stanford/nlp/models/parser/nndep/UD_Spanish.gz");
props.setProperty("depparse.language", "spanish");
```

---

## Clasificador basado en reglas

El clasificador utiliza un **registro centralizado** de conectores (`ConnectorRegistry`) en lugar de múltiples condicionales.

### Estructura de reglas

```java
// Cada regla define: palabra → tipo → relación semántica
register("y",          COORDINANTE,   COPULATIVA);
register("pero",       COORDINANTE,   ADVERSATIVA);
register("porque",     SUBORDINANTE,  CAUSAL);
register("si",         SUBORDINANTE,  CONDICIONAL);
// ...
```

### Conectores implementados

| Conector | Tipo | Relación |
|----------|------|----------|
| y, e | Coordinante | Copulativa |
| ni | Coordinante | Disyuntiva |
| o, u | Coordinante | Disyuntiva |
| pero, sin embargo | Coordinante | Adversativa |
| porque, ya que, puesto que | Subordinante | Causal |
| si | Subordinante | Condicional |
| aunque | Subordinante | Concesiva |
| mientras, cuando | Subordinante | Temporal |
| para que | Subordinante | Final |
| por lo tanto | Subordinante | Consecutiva |

### Clasificación de oraciones

| Tipo | Descripción |
|------|-------------|
| Simple | Una sola cláusula, sin conectores |
| Compuesta Coordinada | Dos o más cláusulas unidas por conector coordinante |
| Compuesta Subordinada | Cláusula principal + cláusula subordinada |

---

## Actividades implementadas

### Actividad 1: Configuración de Stanford CoreNLP

Pipeline configurado y funcionando para español con los 6 anotadores requeridos.

### Actividad 2: Análisis de oraciones

Las 5 oraciones solicitadas son analizadas mostrando:
- Tokens con POS tagging
- Lemas
- Dependencias gramaticales
- Árbol sintáctico completo (formato legible con indentación)

**Oraciones:**
1. María estudia porque mañana tiene un examen.
2. Pedro llegó y Ana salió.
3. Aunque llueve iremos al parque.
4. Si estudias aprobarás.
5. Juan cocina mientras Ana limpia.

### Actividad 3: Análisis de sujeto/verbo/objeto

Extracción automática mediante dependencias gramaticales:
- **Sujeto:** relación `nsubj`
- **Verbo principal:** relación `root` o análisis de gobernante
- **Objeto directo:** relación `obj`/`dobj`

Con fallback para cuando el parser produce dependencias `flat`.

### Actividad 4: Clasificador basado en reglas

Sistema reutilizable con `ConnectorRegistry` que detecta automáticamente conectores coordinantes y subordinantes.

### Actividad 5: Clasificación semántica

Asigna automáticamente:
- Tipo de oración (Simple, Compuesta Coordinada, Compuesta Subordinada)
- Relación semántica (Causal, Condicional, Concesiva, Temporal, etc.)

### Actividad 6: Comparación CoreNLP vs spaCy

Tabla comparativa con métricas fundamentadas sobre:
- Tiempo de ejecución
- Precisión POS
- Árbol sintáctico
- Dependencias
- Facilidad de uso
- Consumo de memoria

---

## API REST

### POST `/api/analyze`

Análisis completo de una oración.

**Request:**
```json
{ "text": "Pedro compró un automóvil." }
```

**Response:**
```json
{
  "sentence": "Pedro compró un automóvil.",
  "tokens": [
    { "word": "Pedro", "pos": "PROPN", "lemma": "pedro", "index": 1 },
    { "word": "compró", "pos": "VERB", "lemma": "comprar", "index": 2 }
  ],
  "dependencies": [
    { "governor": "compró", "governorIndex": "2", "dependency": "nsubj", "dependent": "Pedro", "dependentIndex": "1" }
  ],
  "syntacticTree": "\\-- ROOT\n    \\-- sentence\n        ...",
  "processingTimeMs": 233
}
```

### POST `/api/classify`

Clasificación de tipo y relación semántica.

**Request:**
```json
{ "text": "Pedro llegó y Ana salió." }
```

**Response:**
```json
{
  "sentence": "Pedro llegó y Ana salió.",
  "sentenceType": "Compuesta Coordinada",
  "semanticRelation": "Copulativa",
  "detectedConnector": "y"
}
```

### POST `/api/simple-analysis`

Análisis de sujeto, verbo y objeto directo.

**Request:**
```json
{ "text": "Pedro compró un automóvil." }
```

**Response:**
```json
{
  "sentence": "Pedro compró un automóvil.",
  "subject": "Pedro",
  "mainVerb": "compró",
  "directObject": "automóvil"
}
```

### GET `/api/comparison`

Tabla comparativa CoreNLP vs spaCy.

**Response:**
```json
[
  {
    "feature": "Tiempo de ejecución",
    "corenlp": "~200-500ms por oración",
    "spacy": "~5-20ms por oración",
    "notes": "spaCy es significativamente más rápido"
  }
]
```

---

## Frontend

Interfaz web construida con HTML5, CSS3 y JavaScript vanilla (sin frameworks externos ni Bootstrap).

### Características

- **Diseño responsive** con Flexbox y CSS Grid
- **Tema claro** profesional
- **Actualización dinámica** mediante fetch API
- **Oraciones de ejemplo** con un clic
- **Tarjetas organizadas** por tipo de resultado
- **Tabla comparativa** siempre visible
- **Manejo de errores** con mensajes amigables
- **Atajo de teclado:** Ctrl+Enter para analizar

### Estructura visual

```
┌──────────────────────────────────────┐
│         PRÁCTICA 16 - HEADER         │
├──────────────────────────────────────┤
│  [Área de texto]                     │
│  [Analizar] [Simple] [Clasificar] [Limpiar] │
│  [Oraciones de ejemplo]              │
├──────────────────────────────────────┤
│  ┌─Tokens─┐  ┌─Dependencias─┐       │
│  │ #│Word │  │ Gov│Rel│Dep  │       │
│  │ 1│Pedro│  │ ...│...│...  │       │
│  └────────┘  └──────────────┘       │
│  ┌──────Árbol Sintáctico──────┐     │
│  │ \-- ROOT                   │     │
│  │     \-- sentence           │     │
│  └────────────────────────────┘     │
│  ┌─Clasificación─┐ ┌─Relación──┐   │
│  │ Tipo: Comp. Coor. │ │ Copulativa│   │
│  └────────────────┘ └──────────┘   │
├──────────────────────────────────────┤
│  Tabla: CoreNLP vs spaCy             │
└──────────────────────────────────────┘
```

---

## Comparación CoreNLP vs spaCy

| Característica | Stanford CoreNLP | spaCy |
|----------------|-----------------|-------|
| Motor | Java (JVM) | Python/Cython |
| Tiempo de ejecución | ~200-500ms/oración | ~5-20ms/oración |
| Precisión POS | ~97% | ~93-95% |
| Árbol sintáctico | PCFG completo | No disponible |
| Dependencias | Basic + Enhanced (UD) | Basic (UD) |
| Facilidad de uso | API verbosa | API elegante |
| Memoria | ~500MB-1GB | ~50-200MB |
| Uso ideal | Investigación, análisis profundo | Producción, ML pipelines |

---

## Manejo de errores

El sistema valida:
- **Texto vacío:** Mensaje "El texto no puede estar vacío"
- **Texto largo:** Límite de 5000 caracteres
- **Errores del parser:** Mensaje descriptivo del error
- **Errores internos:** Respuesta HTTP 500 con detalles

---

## Solución de problemas

### El servidor no inicia

1. Verificar que el puerto 8081 no esté ocupado:
   ```bash
   netstat -ano | findstr 8081
   ```
2. Si está ocupado, cambiar el puerto en `application.properties`

### Primer inicio lento

Los modelos de CoreNLP se cargan en memoria al inicio. El primer inicio puede tardar 30-60 segundos dependiendo del hardware.

### OutOfMemoryError

Aumentar la memoria heap:
```bash
set MAVEN_OPTS=-Xmx4g
mvn spring-boot:run
```

---

## Tecnologías utilizadas

- **Java 17** - Lenguaje principal
- **Spring Boot 3.2.5** - Framework web
- **Stanford CoreNLP 4.5.7** - Procesamiento de lenguaje natural
- **Maven 3.9** - Gestión de dependencias
- **HTML5/CSS3/JavaScript** - Frontend
