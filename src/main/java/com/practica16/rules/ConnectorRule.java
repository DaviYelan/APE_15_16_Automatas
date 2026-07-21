package com.practica16.rules;

public class ConnectorRule {

    private final String word;
    private final ConnectorType type;
    private final SemanticRelation relation;

    public ConnectorRule(String word, ConnectorType type, SemanticRelation relation) {
        this.word = word;
        this.type = type;
        this.relation = relation;
    }

    public String getWord() {
        return word;
    }

    public ConnectorType getType() {
        return type;
    }

    public SemanticRelation getRelation() {
        return relation;
    }
}
