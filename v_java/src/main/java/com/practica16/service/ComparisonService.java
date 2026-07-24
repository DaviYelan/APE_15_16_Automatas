package com.practica16.service;

import com.practica16.model.ComparisonResult;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ComparisonService {

    public List<ComparisonResult> getComparison() {
        List<ComparisonResult> results = new ArrayList<>();

        results.add(new ComparisonResult(
                "Motor NLP",
                "Stanford CoreNLP (Java)",
                "spaCy (Python/Cython)",
                "CoreNLP es académico; spaCy es orientado a producción"
        ));
        results.add(new ComparisonResult(
                "Tiempo de ejecución",
                "~200-500ms por oración (pipeline completo con parse tree)",
                "~5-20ms por oración (modelos estadísticos ligeros)",
                "spaCy es significativamente más rápido en inferencia"
        ));
        results.add(new ComparisonResult(
                "Precisión POS Tagger",
                "~97% (modelos CRF entrenados en Universal Dependencies)",
                "~93-95% (modelos CNN entrenados en CoNLL)",
                "CoreNLP tiende a ser más preciso en análisis detallado"
        ));
        results.add(new ComparisonResult(
                "Árbol Sintáctico",
                "PCFG completo con anotaciones jerárquicas (Penn Treebank style)",
                "No genera árbol sintáctico completo (dependencias únicamente)",
                "CoreNLP produce árboles constituyentes; spaCy solo dependencias"
        ));
        results.add(new ComparisonResult(
                "Dependencias",
                "Universal Dependencies (Basic + Enhanced)",
                "Universal Dependencies (solo basic)",
                "Ambos usan UD, pero CoreNLP ofrece dependencias mejoradas"
        ));
        results.add(new ComparisonResult(
                "Facilidad de uso",
                "API más verbosa; requiere configuración explícita del pipeline",
                "API muy elegante y simplificada (nlp('texto'))",
                "spaCy es más fácil de usar para desarrollo rápido"
        ));
        results.add(new ComparisonResult(
                "Consumo de memoria",
                "~500MB-1GB con todos los modelos cargados",
                "~50-200MB con modelo español base",
                "spaCy es mucho más eficiente en memoria gracias a Cython"
        ));
        results.add(new ComparisonResult(
                "Lenguaje",
                "Java (JVM)",
                "Python (con backend Cython/C)",
                "CoreNLP requiere JVM; spaCy integra nativamente con ecosistema Python"
        ));
        results.add(new ComparisonResult(
                "Arquitectura",
                "Pipeline de anotadores encadenados (tokenize→ssplit→pos→lemma→parse→depparse)",
                "Pipeline de componentes (tagger, parser, NER) sobre un objeto Doc",
                "CoreNLP separa cada anotador de forma explícita; spaCy encapsula el pipeline en un único objeto"
        ));
        results.add(new ComparisonResult(
                "Escalabilidad",
                "Alta con JVM y multihilo, pero mayor coste de arranque y memoria",
                "Alta en procesamiento por lotes (nlp.pipe) con bajo consumo por documento",
                "spaCy escala mejor en cargas masivas; CoreNLP en análisis profundo por oración"
        ));
        results.add(new ComparisonResult(
                "Modelos disponibles",
                "Multiidioma robusto: inglés, español, chino, alemán, etc.",
                "Modelos por idioma separados (es_core_news_sm, md, lg)",
                "CoreNLP tiene soporte más amplio para análisis lingüístico profundo"
        ));
        results.add(new ComparisonResult(
                "Uso académico vs producción",
                "Excelente para investigación y análisis lingüístico detallado",
                "Ideal para producción, pipelines de ML, y procesamiento en lote",
                "La elección depende del caso de uso específico"
        ));

        return results;
    }
}
