package com.practica16.model;

public class ClassificationResult {

    private String sentence;
    private String sentenceType;
    private String semanticRelation;
    private String detectedConnector;

    public ClassificationResult() {}

    public ClassificationResult(String sentence, String sentenceType, String semanticRelation, String detectedConnector) {
        this.sentence = sentence;
        this.sentenceType = sentenceType;
        this.semanticRelation = semanticRelation;
        this.detectedConnector = detectedConnector;
    }

    public String getSentence() { return sentence; }
    public void setSentence(String sentence) { this.sentence = sentence; }

    public String getSentenceType() { return sentenceType; }
    public void setSentenceType(String sentenceType) { this.sentenceType = sentenceType; }

    public String getSemanticRelation() { return semanticRelation; }
    public void setSemanticRelation(String semanticRelation) { this.semanticRelation = semanticRelation; }

    public String getDetectedConnector() { return detectedConnector; }
    public void setDetectedConnector(String detectedConnector) { this.detectedConnector = detectedConnector; }
}
