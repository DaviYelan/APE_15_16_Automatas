package com.practica16.model;

import java.util.List;
import java.util.Map;

public class AnalysisResult {

    private String sentence;
    private List<TokenInfo> tokens;
    private List<Map<String, String>> dependencies;
    private String syntacticTree;
    private long processingTimeMs;

    public AnalysisResult() {}

    public String getSentence() { return sentence; }
    public void setSentence(String sentence) { this.sentence = sentence; }

    public List<TokenInfo> getTokens() { return tokens; }
    public void setTokens(List<TokenInfo> tokens) { this.tokens = tokens; }

    public List<Map<String, String>> getDependencies() { return dependencies; }
    public void setDependencies(List<Map<String, String>> dependencies) { this.dependencies = dependencies; }

    public String getSyntacticTree() { return syntacticTree; }
    public void setSyntacticTree(String syntacticTree) { this.syntacticTree = syntacticTree; }

    public long getProcessingTimeMs() { return processingTimeMs; }
    public void setProcessingTimeMs(long processingTimeMs) { this.processingTimeMs = processingTimeMs; }
}
