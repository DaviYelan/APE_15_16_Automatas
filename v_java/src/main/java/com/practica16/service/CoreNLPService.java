package com.practica16.service;

import com.practica16.model.AnalysisResult;
import com.practica16.model.TokenInfo;
import com.practica16.util.TreeRenderer;
import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.ling.CoreLabel;
import edu.stanford.nlp.pipeline.Annotation;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;
import edu.stanford.nlp.semgraph.SemanticGraph;
import edu.stanford.nlp.semgraph.SemanticGraphCoreAnnotations;
import edu.stanford.nlp.semgraph.SemanticGraphEdge;
import edu.stanford.nlp.trees.Tree;
import edu.stanford.nlp.trees.TreeCoreAnnotations;
import edu.stanford.nlp.util.CoreMap;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class CoreNLPService {

    private final StanfordCoreNLP pipeline;
    private final StanfordCoreNLP tokenizerPipeline;

    public CoreNLPService(StanfordCoreNLP stanfordCoreNLP,
                          @Qualifier("tokenizerPipeline") StanfordCoreNLP tokenizerPipeline) {
        this.pipeline = stanfordCoreNLP;
        this.tokenizerPipeline = tokenizerPipeline;
    }

    public AnalysisResult analyze(String text) {
        long startTime = System.currentTimeMillis();

        Annotation annotation = new Annotation(text);
        pipeline.annotate(annotation);

        List<TokenInfo> allTokens = new ArrayList<>();
        List<Map<String, String>> allDependencies = new ArrayList<>();
        StringBuilder treeBuilder = new StringBuilder();

        List<CoreMap> sentences = annotation.get(CoreAnnotations.SentencesAnnotation.class);
        if (sentences == null || sentences.isEmpty()) {
            AnalysisResult result = new AnalysisResult();
            result.setSentence(text);
            result.setTokens(allTokens);
            result.setDependencies(allDependencies);
            result.setSyntacticTree("(no se detectaron oraciones)");
            result.setProcessingTimeMs(System.currentTimeMillis() - startTime);
            return result;
        }

        for (CoreMap sentence : sentences) {
            List<CoreLabel> tokens = sentence.get(CoreAnnotations.TokensAnnotation.class);
            if (tokens != null) {
                for (CoreLabel token : tokens) {
                    String word = token.get(CoreAnnotations.TextAnnotation.class);
                    String pos = token.get(CoreAnnotations.PartOfSpeechAnnotation.class);
                    String lemma = token.get(CoreAnnotations.LemmaAnnotation.class);
                    int index = token.get(CoreAnnotations.IndexAnnotation.class);
                    allTokens.add(new TokenInfo(word, pos, lemma, index));
                }
            }

            SemanticGraph dependencies = sentence.get(SemanticGraphCoreAnnotations.BasicDependenciesAnnotation.class);
            if (dependencies != null) {
                for (SemanticGraphEdge edge : dependencies.edgeListSorted()) {
                    Map<String, String> depMap = new LinkedHashMap<>();
                    depMap.put("governor", edge.getGovernor().word());
                    depMap.put("governorIndex", String.valueOf(edge.getGovernor().index()));
                    depMap.put("dependency", edge.getRelation().toString());
                    depMap.put("dependent", edge.getDependent().word());
                    depMap.put("dependentIndex", String.valueOf(edge.getDependent().index()));
                    allDependencies.add(depMap);
                }
            }

            Tree parseTree = sentence.get(TreeCoreAnnotations.TreeAnnotation.class);
            if (parseTree != null) {
                treeBuilder.append(TreeRenderer.render(parseTree));
                treeBuilder.append("\n");
            }
        }

        AnalysisResult result = new AnalysisResult();
        result.setSentence(text);
        result.setTokens(allTokens);
        result.setDependencies(allDependencies);
        result.setSyntacticTree(treeBuilder.toString().trim());
        result.setProcessingTimeMs(System.currentTimeMillis() - startTime);

        return result;
    }

    public List<CoreLabel> getTokensForSentence(String text) {
        Annotation annotation = new Annotation(text);
        pipeline.annotate(annotation);
        List<CoreMap> sentences = annotation.get(CoreAnnotations.SentencesAnnotation.class);
        if (sentences != null && !sentences.isEmpty()) {
            return sentences.get(0).get(CoreAnnotations.TokensAnnotation.class);
        }
        return Collections.emptyList();
    }

    /**
     * Tokeniza la oración usando únicamente el pipeline ligero (tokenize, ssplit).
     * Devuelve los mismos tokens que el pipeline completo pero sin ejecutar
     * pos, lemma, parse ni depparse. Pensado para la clasificación de conectores,
     * que solo necesita las palabras de la oración.
     */
    public List<CoreLabel> getTokensLight(String text) {
        Annotation annotation = new Annotation(text);
        tokenizerPipeline.annotate(annotation);
        List<CoreMap> sentences = annotation.get(CoreAnnotations.SentencesAnnotation.class);
        if (sentences != null && !sentences.isEmpty()) {
            return sentences.get(0).get(CoreAnnotations.TokensAnnotation.class);
        }
        return Collections.emptyList();
    }

    public SemanticGraph getDependenciesForSentence(String text) {
        Annotation annotation = new Annotation(text);
        pipeline.annotate(annotation);
        List<CoreMap> sentences = annotation.get(CoreAnnotations.SentencesAnnotation.class);
        if (sentences != null && !sentences.isEmpty()) {
            return sentences.get(0).get(SemanticGraphCoreAnnotations.BasicDependenciesAnnotation.class);
        }
        return null;
    }

    public Tree getParseTreeForSentence(String text) {
        Annotation annotation = new Annotation(text);
        pipeline.annotate(annotation);
        List<CoreMap> sentences = annotation.get(CoreAnnotations.SentencesAnnotation.class);
        if (sentences != null && !sentences.isEmpty()) {
            return sentences.get(0).get(TreeCoreAnnotations.TreeAnnotation.class);
        }
        return null;
    }

    public com.practica16.service.SimpleAnalysisService.AnnotationResult annotateSentence(String text) {
        Annotation annotation = new Annotation(text);
        pipeline.annotate(annotation);
        List<CoreMap> sentences = annotation.get(CoreAnnotations.SentencesAnnotation.class);
        com.practica16.service.SimpleAnalysisService.AnnotationResult result = new com.practica16.service.SimpleAnalysisService.AnnotationResult();
        if (sentences != null && !sentences.isEmpty()) {
            CoreMap sentence = sentences.get(0);
            result.tokens = sentence.get(CoreAnnotations.TokensAnnotation.class);
            result.basicDeps = sentence.get(SemanticGraphCoreAnnotations.BasicDependenciesAnnotation.class);
            result.enhancedDeps = sentence.get(SemanticGraphCoreAnnotations.EnhancedDependenciesAnnotation.class);
            result.parseTree = sentence.get(TreeCoreAnnotations.TreeAnnotation.class);
        }
        return result;
    }
}
