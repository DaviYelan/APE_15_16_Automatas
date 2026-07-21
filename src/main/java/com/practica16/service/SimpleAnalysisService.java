package com.practica16.service;

import com.practica16.model.SimpleAnalysisResult;
import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.ling.CoreLabel;
import edu.stanford.nlp.semgraph.SemanticGraph;
import edu.stanford.nlp.semgraph.SemanticGraphCoreAnnotations;
import edu.stanford.nlp.semgraph.SemanticGraphEdge;
import edu.stanford.nlp.trees.Tree;
import edu.stanford.nlp.trees.TreeCoreAnnotations;
import edu.stanford.nlp.util.CoreMap;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class SimpleAnalysisService {

    private final CoreNLPService coreNLPService;

    public SimpleAnalysisService(CoreNLPService coreNLPService) {
        this.coreNLPService = coreNLPService;
    }

    public SimpleAnalysisResult analyzeSimple(String text) {
        String sentence = extractFirstSentence(text);

        AnnotationResult ar = coreNLPService.annotateSentence(sentence);
        SemanticGraph basicDeps = ar.basicDeps;
        SemanticGraph enhancedDeps = ar.enhancedDeps;
        List<CoreLabel> tokens = ar.tokens;
        Tree parseTree = ar.parseTree;

        SemanticGraph deps = enhancedDeps != null ? enhancedDeps : basicDeps;

        String subject = extractByRelation(deps, "nsubj");
        if (subject == null) subject = extractByRelation(deps, "nsubj:pass");

        String directObject = extractByRelation(deps, "dobj");
        if (directObject == null) directObject = extractByRelation(deps, "obj");

        String verb = extractByRelation(deps, "root");
        if (verb == null) {
            verb = findMainVerbByGovernor(deps, subject);
        }
        if (verb == null && parseTree != null) {
            verb = findVerbFromTree(parseTree);
        }
        if (verb == null) {
            verb = findFirstVerbByPos(tokens);
        }

        if (subject == null) {
            subject = findSubjectFromTokens(tokens, verb);
        }

        if (directObject == null) {
            directObject = findObjectFromTokens(tokens, verb, subject);
        }

        if (verb == null) {
            String[] fallback = analyzeFlatDependencies(tokens);
            if (subject == null) subject = fallback[0];
            verb = fallback[1];
            if (directObject == null) directObject = fallback[2];
        }

        return new SimpleAnalysisResult(sentence, subject, verb, directObject);
    }

    private String[] analyzeFlatDependencies(List<CoreLabel> tokens) {
        String subject = null;
        String verb = null;
        String directObject = null;

        List<CoreLabel> contentTokens = tokens.stream()
                .filter(t -> {
                    String pos = t.get(CoreAnnotations.PartOfSpeechAnnotation.class);
                    return pos != null && !pos.equals("PUNCT") && !pos.equals("DET");
                })
                .collect(Collectors.toList());

        if (contentTokens.size() >= 3) {
            subject = contentTokens.get(0).get(CoreAnnotations.TextAnnotation.class);
            verb = contentTokens.get(1).get(CoreAnnotations.TextAnnotation.class);
            directObject = contentTokens.get(contentTokens.size() - 1).get(CoreAnnotations.TextAnnotation.class);
        } else if (contentTokens.size() == 2) {
            subject = contentTokens.get(0).get(CoreAnnotations.TextAnnotation.class);
            verb = contentTokens.get(1).get(CoreAnnotations.TextAnnotation.class);
        } else if (contentTokens.size() == 1) {
            verb = contentTokens.get(0).get(CoreAnnotations.TextAnnotation.class);
        }

        return new String[]{subject, verb, directObject};
    }

    private String extractByRelation(SemanticGraph dependencies, String relation) {
        if (dependencies == null) return null;
        for (SemanticGraphEdge edge : dependencies.edgeListSorted()) {
            if (edge.getRelation().toString().equals(relation)) {
                return edge.getDependent().word();
            }
        }
        return null;
    }

    private String findMainVerbByGovernor(SemanticGraph dependencies, String subject) {
        if (dependencies == null || subject == null) return null;
        for (SemanticGraphEdge edge : dependencies.edgeListSorted()) {
            if (edge.getDependent().word().equalsIgnoreCase(subject)
                    && (edge.getRelation().toString().equals("nsubj")
                        || edge.getRelation().toString().equals("flat"))) {
                String govPos = edge.getGovernor().get(CoreAnnotations.PartOfSpeechAnnotation.class);
                if (govPos != null && (govPos.startsWith("VERB") || govPos.startsWith("AUX"))) {
                    return edge.getGovernor().word();
                }
            }
        }
        return null;
    }

    private String findVerbFromTree(Tree tree) {
        if (tree == null) return null;
        Tree[] children = tree.children();
        for (Tree child : children) {
            String label = child.label().value();
            if (label.equals("grup.verb") || label.equals("VERB") || label.equals("AUX")) {
                Tree[] leaves = child.getLeaves().toArray(new Tree[0]);
                if (leaves.length > 0) {
                    return leaves[0].label().value();
                }
            }
        }
        for (Tree child : children) {
            String found = findVerbFromTree(child);
            if (found != null) return found;
        }
        return null;
    }

    private String findFirstVerbByPos(List<CoreLabel> tokens) {
        if (tokens == null) return null;
        for (CoreLabel token : tokens) {
            String pos = token.get(CoreAnnotations.PartOfSpeechAnnotation.class);
            if (pos != null && (pos.startsWith("VERB") || pos.startsWith("AUX"))) {
                return token.get(CoreAnnotations.TextAnnotation.class);
            }
        }
        return null;
    }

    private String findSubjectFromTokens(List<CoreLabel> tokens, String verb) {
        if (tokens == null) return null;
        boolean foundVerb = (verb == null);
        for (CoreLabel token : tokens) {
            String word = token.get(CoreAnnotations.TextAnnotation.class);
            if (verb != null && word.equalsIgnoreCase(verb)) {
                foundVerb = true;
                continue;
            }
            if (!foundVerb) continue;
            String pos = token.get(CoreAnnotations.PartOfSpeechAnnotation.class);
            if (pos != null && (pos.equals("PROPN") || pos.equals("NOUN") || pos.equals("PRON"))) {
                return word;
            }
        }
        return null;
    }

    private String findObjectFromTokens(List<CoreLabel> tokens, String verb, String subject) {
        if (tokens == null || verb == null) return null;
        boolean foundVerb = false;
        for (CoreLabel token : tokens) {
            String word = token.get(CoreAnnotations.TextAnnotation.class);
            if (word.equalsIgnoreCase(verb)) {
                foundVerb = true;
                continue;
            }
            if (!foundVerb) continue;
            String pos = token.get(CoreAnnotations.PartOfSpeechAnnotation.class);
            if (pos != null && pos.equals("PUNCT")) break;
            if (pos != null && (pos.equals("PROPN") || pos.equals("NOUN"))) {
                if (subject == null || !word.equalsIgnoreCase(subject)) {
                    return word;
                }
            }
        }
        return null;
    }

    private String extractFirstSentence(String text) {
        String trimmed = text.trim();
        if (trimmed.endsWith(".")) {
            return trimmed;
        }
        int periodIndex = trimmed.indexOf('.');
        if (periodIndex > 0) {
            return trimmed.substring(0, periodIndex + 1);
        }
        return trimmed;
    }

    static class AnnotationResult {
        SemanticGraph basicDeps;
        SemanticGraph enhancedDeps;
        List<CoreLabel> tokens;
        Tree parseTree;
    }
}
